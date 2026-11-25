import {
  ACESFilmicToneMapping,
  AmbientLight,
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  Mesh,
  MeshPhysicalMaterial,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Texture,
  Vector3,
  WebGLRenderer,
} from "three"
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js"
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js"

const MAX_ROLL_RADIANS = 0.08
const TILT_EASING = 0.08
const ZOOM = 2
const DEPTH_MARGIN = 1.1
const MODEL_URL = "/models/laptop.glb"
const CAMERA_URL = "/models/laptop-camera.json"
const ALUMINUM_MATERIALS = new Set(["Aluminum", "LaptopSilver"])
const ALUMINUM_COLOR = 0xd6d8db

type CameraSettings = {
  fov: number
  near: number
  far: number
  position: [number, number, number]
  target: [number, number, number]
}

type TexturedMaterial = Material & { map?: Texture | null }

function fitFrustum(halfExtent: number, aspect: number) {
  return aspect >= 1
    ? { halfWidth: halfExtent * aspect, halfHeight: halfExtent }
    : { halfWidth: halfExtent, halfHeight: halfExtent / aspect }
}

async function loadCameraSettings(): Promise<CameraSettings> {
  const response = await fetch(CAMERA_URL)
  if (!response.ok) {
    throw new Error(`Camera settings failed to load: ${response.status}`)
  }
  return response.json()
}

// The glb export marks the body dielectric with transmission, which reads as frosted plastic.
function createAluminum(source: Material) {
  return new MeshPhysicalMaterial({
    name: source.name,
    color: new Color(ALUMINUM_COLOR),
    metalness: 1,
    roughness: 0.32,
    anisotropy: 0.55,
    anisotropyRotation: Math.PI / 2,
    clearcoat: 0.06,
    clearcoatRoughness: 0.4,
    envMapIntensity: 1.25,
  })
}

// Emissive so the screen stays bright under tone mapping instead of reflecting the studio like glass.
function createScreen(source: TexturedMaterial) {
  return new MeshPhysicalMaterial({
    name: source.name,
    map: source.map,
    emissive: new Color(0xffffff),
    emissiveMap: source.map,
    emissiveIntensity: 0.85,
    metalness: 0,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  })
}

function applyMaterials(model: Group) {
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return
    const material = node.material as TexturedMaterial
    if (ALUMINUM_MATERIALS.has(material.name)) {
      node.material = createAluminum(material)
    } else if (material.name === "LaptopScreenTexture") {
      node.material = createScreen(material)
    } else if ("envMapIntensity" in material) {
      material.envMapIntensity = 0.8
    }
  })
}

async function loadLaptop() {
  const { scene: model } = await new GLTFLoader().loadAsync(MODEL_URL)
  applyMaterials(model)
  const center = new Box3().setFromObject(model).getCenter(new Vector3())
  model.position.sub(center)
  const pivot = new Group()
  pivot.position.copy(center)
  pivot.add(model)
  return pivot
}

function disposeScene(scene: Scene) {
  scene.traverse((node) => {
    if (!(node instanceof Mesh)) return
    node.geometry.dispose()
    const materials = Array.isArray(node.material) ? node.material : [node.material]
    materials.forEach((material: TexturedMaterial) => {
      material.map?.dispose()
      material.dispose()
    })
  })
  scene.environment?.dispose()
}

/**
 * Starts the interactive laptop scene on a canvas.
 * @param canvas Canvas that receives the WebGL context.
 * @param isCancelled Returns true when the caller unmounted during loading.
 * @returns A function that stops rendering and releases all GPU resources.
 */
export async function startLaptopScene(
  canvas: HTMLCanvasElement,
  isCancelled: () => boolean
): Promise<() => void> {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  const settings = await loadCameraSettings()
  const pivot = await loadLaptop()
  if (isCancelled()) return () => {}

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.1
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  const pmrem = new PMREMGenerator(renderer)
  const scene = new Scene()
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.add(new AmbientLight(0xffffff, 0.4))
  scene.add(new HemisphereLight(0xffffff, 0x888888, 0.6))
  const key = new DirectionalLight(0xffffff, 1.2)
  key.position.set(2, 3, 2)
  scene.add(key)
  scene.add(pivot)

  const cameraTarget = new Vector3().fromArray(settings.target)
  const camera = new OrthographicCamera(-1, 1, 1, -1, settings.near, settings.far)
  camera.position.fromArray(settings.position)
  camera.lookAt(cameraTarget)
  const halfExtent =
    (Math.tan((settings.fov * Math.PI) / 360) *
      camera.position.distanceTo(cameraTarget)) /
    ZOOM

  // Coplanar screen, bezel and lid faces z-fight when the depth range is wider than the model.
  const bounds = new Box3().setFromObject(pivot)
  const depthRadius = (bounds.getSize(new Vector3()).length() / 2) * DEPTH_MARGIN
  const depthCenter = camera.position.distanceTo(bounds.getCenter(new Vector3()))
  camera.near = Math.max(depthCenter - depthRadius, 0.01)
  camera.far = depthCenter + depthRadius

  let pointerX = 0
  let roll = 0
  let visible = false
  let frameId = 0

  // setSize clears the canvas and the observer fires after the frame's rAF, so redraw now to avoid a blank frame.
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas
    if (!width || !height) return
    renderer.setSize(width, height, false)
    const { halfWidth, halfHeight } = fitFrustum(halfExtent, width / height)
    camera.left = -halfWidth
    camera.right = halfWidth
    camera.top = halfHeight
    camera.bottom = -halfHeight
    camera.updateProjectionMatrix()
    renderer.render(scene, camera)
  }

  const render = () => {
    const target = reducedMotion.matches ? 0 : pointerX * MAX_ROLL_RADIANS
    roll += (target - roll) * TILT_EASING
    pivot.rotation.y = roll
    renderer.render(scene, camera)
    frameId = visible ? requestAnimationFrame(render) : 0
  }

  const resizeObserver = new ResizeObserver(resize)
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible && !frameId) frameId = requestAnimationFrame(render)
  })
  const onPointerMove = (event: PointerEvent) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1
  }

  resizeObserver.observe(canvas)
  intersectionObserver.observe(canvas)
  window.addEventListener("pointermove", onPointerMove, { passive: true })
  resize()

  return () => {
    visible = false
    cancelAnimationFrame(frameId)
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    window.removeEventListener("pointermove", onPointerMove)
    disposeScene(scene)
    pmrem.dispose()
    renderer.dispose()
  }
}
