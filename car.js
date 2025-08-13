import * as THREE from 'three';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.179.1/examples/jsm/loaders/GLTFLoader.js';
export function createCar() {
  const car = new THREE.Group();

  const loader = new GLTFLoader();
  loader.load('1979_porsche_935/scene.gltf', function(gltf) {
    const carModel = gltf.scene;
    carModel.scale.set(5, 5, 5);

    carModel.rotation.y = Math.PI; // Rotate to face forward
    carModel.position.set(0, -1, 10); // Center the car
    carModel.traverse(function(node) {
      if (node.isMesh) {
        node.castShadow = true;
        node.receiveShadow = true;
      }
    });
    const wheelFL = carModel.getObjectByName('Wheel_FL');
  const wheelFR = carModel.getObjectByName('Wheel_FR');
  const wheelRL = carModel.getObjectByName('Wheel_RL');
  const wheelRR = carModel.getObjectByName('Wheel_RR');

  // Store them for animation
  car.userData.wheels = [wheelFL, wheelFR, wheelRL, wheelRR];
    car.add(carModel);
  });

  return car;
}

function animate() {
  requestAnimationFrame(animate);

  if (car.userData.wheels) {
    car.userData.wheels.forEach(wheel => {
      if (wheel) wheel.rotation.x -= 0.1; // spin forward
    });
  }

  renderer.render(scene, camera);
}