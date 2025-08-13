let velocity = 0;  // global or module-level variable to track speed

export function updateCar(car, keys, delta) {
  const maxSpeed = 100;
  const acceleration = 50;
  const deceleration = 30;
  const turnSpeed = 2;

  // Accelerate or decelerate
  if (keys.forward) {
    velocity += acceleration * delta;
  } else if (keys.backward) {
    velocity -= acceleration * delta;
  } else {
    // Apply friction to gradually slow down
    if (velocity > 0) velocity -= deceleration * delta;
    else if (velocity < 0) velocity += deceleration * delta;

    // Clamp near zero
    if (Math.abs(velocity) < 0.1) velocity = 0;
  }

  // Clamp velocity to max speed
  velocity = Math.max(-maxSpeed, Math.min(maxSpeed, velocity));

  // Turn car
  if (keys.left) car.rotation.y += turnSpeed * delta;
  if (keys.right) car.rotation.y -= turnSpeed * delta;

  // Move car based on velocity and rotation
  car.position.x -= velocity * delta * Math.sin(car.rotation.y);
  car.position.z -= velocity * delta * Math.cos(car.rotation.y);
}
