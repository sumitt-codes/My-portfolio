// js/cursor.js

const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursorDot.style.top = `${mouseY}px`;
  cursorDot.style.left = `${mouseX}px`;
});

// Smooth follow effect for outline
function animateCursor() {
  outlineX += (mouseX - outlineX) / 8;
  outlineY += (mouseY - outlineY) / 8;

  cursorOutline.style.top = `${outlineY}px`;
  cursorOutline.style.left = `${outlineX}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

// Scale cursor on hover
const hoverTargets = document.querySelectorAll('a, button');

hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
  });
});
