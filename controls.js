 export function setupControls() {
  const keys = { forward: false, backward: false, left: false, right: false };

  window.addEventListener('keydown', e => {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.forward = true;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.backward = true;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
  });

  window.addEventListener('keyup', e => {
    if (e.code === 'ArrowUp' || e.code === 'KeyW') keys.forward = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') keys.backward = false;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
  });

  return keys;
}
