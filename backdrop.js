import { createBackdrop } from './shaders.js';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.getElementById('backdrop');
try {
  createBackdrop(canvas, () => motion.matches);
} catch (error) {
  console.warn('Fundo animado indisponível.', error);
  canvas.remove();
}
canvas.addEventListener('webglcontextlost', () => canvas.remove());
