import {
  ACESFilmicToneMapping, AmbientLight, Box3, Color, DirectionalLight, Group, HemisphereLight,
  MeshPhysicalMaterial, OrthographicCamera, PMREMGenerator, Scene, SRGBColorSpace, Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Tweak these to change the mouse interaction.
const MAX_ROLL_RADIANS = 0.08; // about 4.6 degrees each way; raise for more rotation
const TILT_EASING = 0.08; // 0..1, lower is smoother and slower
const ZOOM = 2; // 1 is the framing from laptop-camera.json; 2 makes the laptop twice as big

// The keyboard deck faces +Y in laptop.glb, so rotating about Y spins the laptop in the plane of the deck.
const MODEL_URL = '/public/models/laptop.glb';
const CAMERA_URL = '/public/models/laptop-camera.json';

const ALUMINUM_MATERIALS = new Set(['Aluminum', 'LaptopSilver']);
const ALUMINUM_COLOR = 0xd6d8db;
const DEPTH_MARGIN = 1.1; // slack around the model so rotation never clips it

const canvas = document.querySelector('.laptop__canvas');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let pointerX = 0;
let roll = 0;
let visible = false;
let frameId = 0;

/**
 * Sizes the orthographic frustum so the subject at the camera target fills
 * the same area the perspective camera framed. The wider axis is kept fixed
 * to the reference extent so a tall canvas does not crop the sides.
 * @param {number} halfExtent Half of the reference view size in world units.
 * @param {number} aspect Canvas width divided by height.
 * @returns {{halfWidth: number, halfHeight: number}} Half sizes of the frustum.
 */
const fitFrustum = (halfExtent, aspect) => (aspect >= 1
  ? { halfWidth: halfExtent * aspect, halfHeight: halfExtent }
  : { halfWidth: halfExtent, halfHeight: halfExtent / aspect });

/**
 * Loads the camera settings exported from laptop.blend.
 * @returns {Promise<object>} Parsed camera settings.
 */
const loadCameraSettings = async () => {
  const response = await fetch(CAMERA_URL);
  if (!response.ok) throw new Error(`Camera settings failed to load: ${response.status}`);
  return response.json();
};

/**
 * Builds an anodized brushed aluminum material from an exported material.
 * The export marks the body as dielectric with transmission, which reads as
 * frosted plastic, so metalness is set explicitly and transmission is dropped.
 * @param {MeshPhysicalMaterial} source Material exported in laptop.glb.
 * @returns {MeshPhysicalMaterial} Metallic replacement.
 */
const createAluminum = (source) => new MeshPhysicalMaterial({
  name: source.name,
  color: new Color(ALUMINUM_COLOR),
  metalness: 1,
  roughness: 0.32,
  anisotropy: 0.55,
  anisotropyRotation: Math.PI / 2,
  clearcoat: 0.06,
  clearcoatRoughness: 0.4,
  envMapIntensity: 1.25,
});

/**
 * Lights the screen from within so it stays bright under tone mapping
 * instead of picking up the studio environment like glass.
 * @param {MeshPhysicalMaterial} source Screen material exported in laptop.glb.
 * @returns {MeshPhysicalMaterial} Emissive replacement using the same texture.
 */
const createScreen = (source) => new MeshPhysicalMaterial({
  name: source.name,
  map: source.map,
  emissive: new Color(0xffffff),
  emissiveMap: source.map,
  emissiveIntensity: 0.85,
  metalness: 0,
  roughness: 0.2,
  clearcoat: 1,
  clearcoatRoughness: 0.08,
});

/**
 * Replaces exported materials with more realistic ones.
 * @param {Group} model Loaded laptop scene graph.
 */
const applyMaterials = (model) => {
  model.traverse((node) => {
    if (!node.isMesh) return;
    if (ALUMINUM_MATERIALS.has(node.material.name)) node.material = createAluminum(node.material);
    else if (node.material.name === 'LaptopScreenTexture') node.material = createScreen(node.material);
    else node.material.envMapIntensity = 0.8;
  });
};

/**
 * Loads the laptop model and wraps it in a group pivoting on its center.
 * @returns {Promise<Group>} Pivot group containing the laptop.
 */
const loadLaptop = async () => {
  const { scene: model } = await new GLTFLoader().loadAsync(MODEL_URL);
  applyMaterials(model);
  const center = new Box3().setFromObject(model).getCenter(new Vector3());
  model.position.sub(center);
  const pivot = new Group();
  pivot.position.copy(center);
  pivot.add(model);
  return pivot;
};

const start = async () => {
  const settings = await loadCameraSettings();
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new AmbientLight(0xffffff, 0.4));
  scene.add(new HemisphereLight(0xffffff, 0x888888, 0.6));
  const key = new DirectionalLight(0xffffff, 1.2);
  key.position.set(2, 3, 2);
  scene.add(key);

  const cameraTarget = new Vector3().fromArray(settings.target);
  const camera = new OrthographicCamera(-1, 1, 1, -1, settings.near, settings.far);
  camera.position.fromArray(settings.position);
  camera.lookAt(cameraTarget);
  const halfExtent = (Math.tan((settings.fov * Math.PI) / 360) * camera.position.distanceTo(cameraTarget)) / ZOOM;

  const pivot = await loadLaptop();
  scene.add(pivot);

  // Coplanar screen, bezel and lid faces z-fight when the depth range is wider than the model.
  const bounds = new Box3().setFromObject(pivot);
  const depthRadius = (bounds.getSize(new Vector3()).length() / 2) * DEPTH_MARGIN;
  const depthCenter = camera.position.distanceTo(bounds.getCenter(new Vector3()));
  camera.near = Math.max(depthCenter - depthRadius, 0.01);
  camera.far = depthCenter + depthRadius;

  // setSize clears the canvas and the observer fires after the frame's rAF, so redraw now to avoid a blank frame.
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const { halfWidth, halfHeight } = fitFrustum(halfExtent, width / height);
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  };

  const render = () => {
    const target = reducedMotion.matches ? 0 : pointerX * MAX_ROLL_RADIANS;
    roll += (target - roll) * TILT_EASING;
    pivot.rotation.y = roll;
    renderer.render(scene, camera);
    frameId = visible ? requestAnimationFrame(render) : 0;
  };

  const setVisible = (isVisible) => {
    visible = isVisible;
    if (visible && !frameId) frameId = requestAnimationFrame(render);
  };

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting)).observe(canvas);
  window.addEventListener('pointermove', (event) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1;
  }, { passive: true });
  resize();
};

if (canvas) {
  start().catch((error) => {
    canvas.hidden = true;
    console.error('Laptop scene failed to start', error);
  });
}
