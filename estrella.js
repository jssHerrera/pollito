// Una estrella fugaz cruza el cielo cada cierto tiempo. Si la tocan, se pide un deseo.
const FRASE_ESTRELLA = "¡Mira, una estrella fugaz! ¡Tócala! 🌠";
const FRASE_DESEO = "Cierra los ojos y pide un deseo... ✨";
const FRASES_DESPUES = [
  "Yo pedí... ¡ay, ya lo olvidé! 🙈",
  "Pedí que se cumpla el tuyo 💛",
  "Pedí no olvidar este momento 🥹",
];
const SEGUNDOS_PRIMERA = 6;
const SEGUNDOS_ENTRE = [14, 24];

let estrellasVistas = 0;
let deseos = 0;

function lanzarEstrella({ tocable = false, segundos = 3.6, alto = 0.2, espera = 0, tam = 1 } = {}) {
  const el = document.createElement("div");
  el.className = "fugaz";
  el.textContent = "⭐";
  const dx = innerWidth + 260;
  const dy = innerHeight * 0.14;
  el.style.top = `${innerHeight * alto}px`;
  el.style.setProperty("--dx", `${dx}px`);
  el.style.setProperty("--dy", `${dy}px`);
  el.style.setProperty("--angulo", `${Math.atan2(dy, dx)}rad`);
  el.style.setProperty("--tam", tam);
  el.style.animationDuration = `${segundos}s`;
  el.style.animationDelay = `${espera}s`;
  if (tocable) {
    el.classList.add("tocable");
    el.addEventListener("pointerdown", () => pedirDeseo(el), { once: true });
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), (segundos + espera) * 1000);
}

function pedirDeseo(el) {
  el.remove();
  gesto("deseo", 3000);
  decir(FRASE_DESEO);
  pio(3);
  // Lluvia de estrellas
  for (let i = 0; i < 12; i++) {
    lanzarEstrella({
      segundos: 1.2 + Math.random(),
      alto: Math.random() * 0.5 - 0.05,
      espera: i * 0.17,
      tam: 0.4 + Math.random() * 0.5,
    });
  }
  setTimeout(() => {
    decir(FRASES_DESPUES[deseos++ % FRASES_DESPUES.length]);
    corazones(8);
  }, 3000);
}

function programarEstrella(segundos) {
  setTimeout(() => {
    // Si está leyendo la cartita o viendo la foto, la estrella espera
    if (!document.hidden && !document.querySelector("dialog[open]")) {
      lanzarEstrella({ tocable: true, alto: 0.13 + Math.random() * 0.08 });
      if (estrellasVistas++ < 2) decir(FRASE_ESTRELLA);
    }
    const [min, max] = SEGUNDOS_ENTRE;
    programarEstrella(min + Math.random() * (max - min));
  }, segundos * 1000);
}

programarEstrella(SEGUNDOS_PRIMERA);
