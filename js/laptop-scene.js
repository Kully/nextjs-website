import {
  ACESFilmicToneMapping, AmbientLight, Box3, DirectionalLight, Group, HemisphereLight,
  OrthographicCamera, PMREMGenerator, Scene, SRGBColorSpace, Vector3, WebGLRenderer,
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
 * Loads the laptop model and wraps it in a group pivoting on its center.
 * @returns {Promise<Group>} Pivot group containing the laptop.
 */
const loadLaptop = async () => {
  const { scene: model } = await new GLTFLoader().loadAsync(MODEL_URL);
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
