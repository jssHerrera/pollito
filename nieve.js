// Nieve que cae todo el tiempo; nevar() suelta una nevada fuerte.
const lienzo = document.querySelector(".nieve");
const ctx = lienzo.getContext("2d");
const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
let copos = [];

function nuevoCopo(arriba, pasajero = false) {
  return {
    x: Math.random() * innerWidth,
    y: arriba ? -Math.random() * innerHeight * 0.6 : Math.random() * innerHeight,
    r: 1.2 + Math.random() * 3.3,
    v: 0.5 + Math.random() * 1.1 + (pasajero ? 2 : 0),
    fase: Math.random() * 6,
    pasajero, // los de la nevada no vuelven a salir
  };
}

function ajustarNieve() {
  const escala = Math.min(devicePixelRatio || 1, 2);
  lienzo.width = innerWidth * escala;
  lienzo.height = innerHeight * escala;
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
}

function nevar() {
  if (menosMovimiento.matches || copos.length > 300) return;
  for (let i = 0; i < 150; i++) copos.push(nuevoCopo(true, true));
}

let antes = performance.now();
function caer(ahora) {
  const paso = Math.min((ahora - antes) / 16.7, 3);
  antes = ahora;
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = "rgb(255 255 255 / 0.8)";
  ctx.beginPath();
  copos = copos.filter((c) => {
    c.y += c.v * paso;
    c.x += Math.sin(ahora / 900 + c.fase) * 0.4 * paso;
    if (c.y > innerHeight + 5) {
      if (c.pasajero) return false;
      c.y = -5;
      c.x = Math.random() * innerWidth;
    }
    ctx.moveTo(c.x + c.r, c.y);
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    return true;
  });
  ctx.fill();
  if (!menosMovimiento.matches) requestAnimationFrame(caer);
}

ajustarNieve();
copos = Array.from({ length: 55 }, () => nuevoCopo(false));
window.addEventListener("resize", ajustarNieve);
requestAnimationFrame(caer);
