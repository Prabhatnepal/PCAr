import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.179.1/build/three.module.js";
import { createScene } from './scene.js';
import { createCar } from './car.js';
import { setupControls } from './controls.js';
import { updateCar } from './physics.js';

const scene = createScene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const car = createCar();
scene.add(car);

camera.position.set(0, 5, 10);
camera.lookAt(car.position);

const keys = setupControls();

const clock = new THREE.Clock();

const speedElement = document.getElementById('speed');
const posElement = document.getElementById('pos');
const resetBtn = document.getElementById('reset');

// Example car velocity (you probably have your own speed calculation)
let currentSpeed = 0;

resetBtn.addEventListener('click', () => {
  // Reset car position & speed
  car.position.set(0, 0, 0);
  car.rotation.set(0, 0, 0);
  currentSpeed = 0;
});

let lastPosition = new THREE.Vector3();
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  const oldPos = car.position.clone();

  updateCar(car, keys, delta); // your existing car movement logic

   // Calculate speed (distance / time)
  const distance = oldPos.distanceTo(car.position);
  currentSpeed = distance / delta;

  
  // Update UI
  speedElement.textContent = currentSpeed.toFixed(2);
  posElement.textContent = `${car.position.x.toFixed(2)}, ${car.position.y.toFixed(2)}, ${car.position.z.toFixed(2)}`;

  // Update camera to follow car (from earlier)
  const relativeCameraOffset = new THREE.Vector3(0, 5, 10);
  const cameraOffset = relativeCameraOffset.applyMatrix4(car.matrixWorld);
  camera.position.lerp(cameraOffset, 0.1);
  camera.lookAt(car.position);

  renderer.render(scene, camera);
}
animate();


window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
