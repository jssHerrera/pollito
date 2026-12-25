// ====== Textos: cámbialos a tu gusto ======
const SALUDO = "¡Brrr! Olvidé mi ropita... 🙈";
const FRASES_FRIO = [
  "¿Dónde dejé mi bufanda? 🤔",
  "Te iba a decir algo... ya lo olvidé 🙈",
  "¡Pío! Salí sin abrigo otra vez...",
  "¿A qué vine? Ah sí, ¡tengo frío! 🥶",
];
const FRASES_FELIZ = [
  "¿Qué día es hoy? ¡Ah, Navidad! 🎄",
  "¡Pío pío! De ti no me olvido 💛",
  "¡Qué calentito estoy!",
  "¿Ya te dije que te quiero? ¿No? 🙈",
];
const FRASE_OLVIDO = "Te traje algo... ¿dónde lo dejé? 🤔";
const FRASE_FINAL = "¡Ah, aquí está tu regalo! 🎁";
const FRASE_QUITAR = "¿Y mi ropita? ¿La olvidé otra vez? 🙈";
const FRASE_COLOR = "¡Uy, me gusta ese color! 🎨";
const TEXTO_FOTO = "¡Feliz Navidad!";
const PISTAS = [
  "Arrástrame ropita desde abajo 👇",
  "Toca mi ropita y cambia de color 🎨",
  "¡Mira los disfraces! 🎭",
  "Desliza la ropita, ¡hay más! 👉",
  "¡Agita el celular o toca Nieve! ❄️",
];

const $ = (s) => document.querySelector(s);
const escena = $("#escena");
const pollito = $("#pollito");
const ropero = $(".ropero");
const globo = $(".globo");
const alAzar = (lista) => lista[Math.floor(Math.random() * lista.length)];

// ====== Globito y pistas ======
let relojPista;
let pista = 0;

function decir(texto) {
  globo.textContent = texto;
  globo.classList.remove("aparece");
  void globo.offsetWidth; // reinicia la animación
  globo.classList.add("aparece");
  esperarPista();
}

function esperarPista() {
  clearTimeout(relojPista);
  relojPista = setTimeout(() => decir(PISTAS[pista++ % PISTAS.length]), 7000);
}

// ====== Sonido: un "pío" hecho con el navegador ======
let audio;
let conSonido = true;

function pio(veces = 1) {
  if (!conSonido) return;
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  for (let i = 0; i < veces; i++) {
    const t = audio.currentTime + 0.02 + i * 0.16;
    const tono = audio.createOscillator();
    const volumen = audio.createGain();
    tono.frequency.setValueAtTime(2100, t);
    tono.frequency.exponentialRampToValueAtTime(3300, t + 0.05);
    tono.frequency.exponentialRampToValueAtTime(2300, t + 0.11);
    volumen.gain.setValueAtTime(0.0001, t);
    volumen.gain.exponentialRampToValueAtTime(0.12, t + 0.03);
    volumen.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
    tono.connect(volumen).connect(audio.destination);
    tono.start(t);
    tono.stop(t + 0.13);
  }
}

$("#btn-sonido").addEventListener("click", (e) => {
  conSonido = !conSonido;
  e.currentTarget.textContent = conSonido ? "🔊" : "🔇";
  e.currentTarget.setAttribute("aria-pressed", conSonido);
  pio();
});

// ====== Gestos ======
const relojes = {};
function gesto(clase, ms) {
  clearTimeout(relojes[clase]);
  escena.classList.add(clase);
  relojes[clase] = setTimeout(() => escena.classList.remove(clase), ms);
}

function corazones(cantidad) {
  const r = pollito.getBoundingClientRect();
  for (let i = 0; i < cantidad; i++) {
    const el = document.createElement("span");
    el.className = "flotante";
    el.textContent = ["💛", "💖", "✨"][i % 3];
    el.style.left = `${r.left + r.width * (0.1 + Math.random() * 0.8)}px`;
    el.style.top = `${r.top + r.height * (0.2 + Math.random() * 0.4)}px`;
    el.style.animationDelay = `${i * 0.08}s`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1800 + i * 80);
  }
}

// ====== Vestirlo ======
const puesto = {}; // capa -> id de la prenda
const colorDe = Object.fromEntries(Object.keys(PRENDAS).map((id) => [id, 0]));
let yaCelebro = false;

function actualizar() {
  const cuantas = Math.min(Object.keys(puesto).length, PRENDAS_PARA_REGALO);
  const abrigado = cuantas === PRENDAS_PARA_REGALO;
  escena.style.setProperty("--frio", `${(PRENDAS_PARA_REGALO - cuantas) * 0.5}px`);
  escena.style.setProperty("--calor", 0.15 + (cuantas / PRENDAS_PARA_REGALO) * 0.6);
  escena.classList.toggle("con-frio", !abrigado);
  escena.classList.toggle("abrigado", abrigado);
  escena.classList.toggle("sin-gorro", !puesto.cabeza);
  escena.classList.toggle("con-botas", Boolean(puesto.botas));
  escena.classList.toggle("con-medias", Boolean(puesto.medias));
  for (const boton of ropero.children) {
    const id = boton.dataset.id;
    boton.setAttribute("aria-pressed", puesto[PRENDAS[id].capa] === id);
  }
  encenderLuces(yaCelebro || abrigado);
  return abrigado;
}

function poner(id) {
  const { capa, frase } = PRENDAS[id];
  puesto[capa] = id;
  $(`#capa-${capa}`).replaceChildren(crearPrenda(id, colorDe[id]));
  const abrigado = actualizar();
  gesto("feliz", 1300);
  corazones(5);
  if (abrigado && !yaCelebro) {
    celebrar();
  } else {
    decir(frase);
    pio(2);
  }
}

function quitar(id) {
  const { capa } = PRENDAS[id];
  delete puesto[capa];
  $(`#capa-${capa}`).replaceChildren();
  actualizar();
  decir(FRASE_QUITAR);
  pio();
}

function cambiarColor(prenda) {
  const { id } = prenda.dataset;
  colorDe[id] = (colorDe[id] + 1) % PRENDAS[id].colores.length;
  pintarPrenda(prenda, colorDe[id]);
  pintarPrenda(ropero.querySelector(`[data-id="${id}"] .prenda`), colorDe[id]);
  decir(FRASE_COLOR);
  pio();
}

function celebrar() {
  yaCelebro = true;
  decir(FRASE_OLVIDO);
  pio(2);
  nevar();
  setTimeout(() => {
    decir(FRASE_FINAL);
    pio(5);
    corazones(14);
    gesto("feliz", 1300);
    escena.classList.add("con-regalo");
  }, 2200);
  setTimeout(() => ($("#btn-regalo").hidden = false), 3100);
}

// ====== Arbolito ======
const LUCES = [
  [342, 226], [376, 218], [360, 248], [326, 318], [356, 300], [392, 312],
  [374, 334], [310, 408], [340, 390], [372, 404], [408, 408], [386, 376],
];
const COLORES_LUZ = ["#ff5d73", "#ffe08a", "#7fd8e8", "#ffa94d"];
for (const [i, [x, y]] of LUCES.entries()) {
  const luz = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  luz.setAttribute("cx", x);
  luz.setAttribute("cy", y);
  luz.setAttribute("r", 7);
  luz.style.animationDelay = `${(i % 4) * 0.25}s`;
  $("#luces").appendChild(luz);
}

function encenderLuces(prendidas) {
  escena.classList.toggle("luces-prendidas", prendidas);
  [...$("#luces").children].forEach((luz, i) =>
    luz.setAttribute("fill", prendidas ? COLORES_LUZ[i % 4] : "#175f43")
  );
  $("#estrella").setAttribute("fill", prendidas ? "#ffe14d" : "#8b93a8");
}

// ====== Ropero: arrastrar con el dedo o solo tocar ======
let ignorarClicHasta = 0; // el "click" que llega después de algo ya atendido

function alternar(id) {
  if (puesto[PRENDAS[id].capa] === id) quitar(id);
  else poner(id);
}

for (const [grupo, ids] of Object.entries(GRUPOS)) {
  for (const id of ids) colgar(id, grupo);
}

function colgar(id, grupo) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "percha";
  boton.dataset.id = id;
  boton.dataset.grupo = grupo;
  boton.setAttribute("aria-label", PRENDAS[id].nombre);
  boton.appendChild(crearIcono(id, 0));
  ropero.appendChild(boton);

  let inicio = null;
  let fantasma = null;
  let deslizando = false;

  boton.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || inicio) return;
    ignorarClicHasta = 0; // empieza un toque nuevo
    deslizando = false;
    inicio = { x: e.clientX, y: e.clientY, puntero: e.pointerId, scroll: ropero.scrollLeft };
    boton.setPointerCapture(e.pointerId);
  });
  boton.addEventListener("pointermove", (e) => {
    if (e.pointerId !== inicio?.puntero) return;
    const dx = e.clientX - inicio.x;
    const dy = e.clientY - inicio.y;
    if (!fantasma) {
      // Hacia los lados se desliza el ropero; hacia arriba se saca la prenda.
      // Con el dedo lo desliza el navegador; con el mouse, estas líneas.
      if (deslizando) {
        ropero.scrollLeft = inicio.scroll - dx;
        return;
      }
      if (Math.hypot(dx, dy) < 8) return;
      if (Math.abs(dx) > Math.abs(dy) * 1.5) {
        deslizando = e.pointerType !== "touch";
        return;
      }
      // La prenda viaja con el mismo tamaño que tendrá puesta
      const escala = escena.getScreenCTM().a;
      fantasma = crearIcono(id, colorDe[id]);
      fantasma.setAttribute("class", "fantasma");
      fantasma.style.width = `${medir(id).ancho * escala}px`;
      document.body.appendChild(fantasma);
    }
    fantasma.style.left = `${e.clientX}px`;
    fantasma.style.top = `${e.clientY - (e.pointerType === "touch" ? 35 : 0)}px`;
  });
  const soltar = (e) => {
    if (e.pointerId !== inicio?.puntero) return;
    const quieto = Math.hypot(e.clientX - inicio.x, e.clientY - inicio.y) < 10;
    inicio = null;
    if (deslizando) ignorarClicHasta = Date.now() + 400;
    if (!fantasma) {
      // Con el dedo se atiende aquí: el navegador a veces no manda el "click"
      // si se toca justo después de arrastrar otra prenda.
      if (e.type === "pointerup" && e.pointerType === "touch" && quieto) {
        ignorarClicHasta = Date.now() + 400;
        alternar(id);
      }
      return;
    }
    fantasma.remove();
    fantasma = null;
    ignorarClicHasta = Date.now() + 400;
    const r = pollito.getBoundingClientRect();
    const encima =
      e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 20 && e.clientY < r.bottom + 10;
    if (e.type === "pointerup" && encima) poner(id);
  };
  boton.addEventListener("pointerup", soltar);
  boton.addEventListener("pointercancel", soltar);
  boton.addEventListener("click", (e) => {
    // El teclado manda detail 0: ese siempre cuenta
    if (e.detail !== 0 && Date.now() < ignorarClicHasta) return;
    alternar(id);
  });
}

// ====== Pestañas del ropero ======
function mostrarGrupo(grupo) {
  for (const percha of ropero.children) percha.hidden = percha.dataset.grupo !== grupo;
  for (const pestana of document.querySelectorAll(".pestana")) {
    pestana.setAttribute("aria-pressed", pestana.dataset.grupo === grupo);
  }
  ropero.scrollLeft = 0;
}

// La rueda del mouse también desliza el ropero
ropero.addEventListener(
  "wheel",
  (e) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    e.preventDefault();
    ropero.scrollLeft += e.deltaY;
  },
  { passive: false }
);
for (const pestana of document.querySelectorAll(".pestana")) {
  pestana.addEventListener("click", () => mostrarGrupo(pestana.dataset.grupo));
}
mostrarGrupo("ropita");

// ====== Tocar al pollito ======
escena.addEventListener("click", (e) => {
  const prenda = e.target.closest(".prenda");
  if (prenda) return cambiarColor(prenda);
  if (e.target.closest("#regalo") && escena.classList.contains("con-regalo")) return $("#carta").showModal();
  if (!e.target.closest("#pollito")) return;
  gesto("feliz", 900);
  pio(2);
  decir(alAzar(escena.classList.contains("abrigado") ? FRASES_FELIZ : FRASES_FRIO));
});

// Sigue el dedo con la mirada
for (const evento of ["pointerdown", "pointermove"]) {
  window.addEventListener(evento, (e) => {
    esperarPista();
    const r = pollito.getBoundingClientRect();
    const dx = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / 150));
    const dy = Math.max(-1, Math.min(1, (e.clientY - r.top - r.height / 2) / 150));
    $("#brillos").setAttribute("transform", `translate(${5 + dx * 5} ${5 + dy * 5})`);
  });
}

// ====== Nevada: botón o agitar el celular ======
let ultimaNevada = 0;
function nevada() {
  if (Date.now() - ultimaNevada < 1500) return;
  ultimaNevada = Date.now();
  nevar();
  decir("¡Wiii, está nevando! ❄️");
  pio(3);
}

function alAgitar(e) {
  const a = e.accelerationIncludingGravity;
  if (a && Math.hypot(a.x, a.y, a.z) > 24) nevada();
}

const pideP = window.DeviceMotionEvent?.requestPermission;
if (!pideP) window.addEventListener("devicemotion", alAgitar);

let permisoPedido = false;
$("#btn-nieve").addEventListener("click", async () => {
  nevada();
  // En iPhone hay que pedir permiso para detectar que lo agitan
  if (!pideP || permisoPedido) return;
  permisoPedido = true;
  try {
    if ((await DeviceMotionEvent.requestPermission()) === "granted") {
      window.addEventListener("devicemotion", alAgitar);
    }
  } catch {
    // Sin permiso, el botón sigue funcionando
  }
});

// ====== Regalo ======
$("#btn-regalo").addEventListener("click", () => {
  $("#carta").showModal();
  pio(3);
});

// ====== Foto ======
// Copia la escena tal como se ve ahora, sin depender de style.css.
function copiarEscena() {
  const copia = escena.cloneNode(true);
  const originales = [escena, ...escena.querySelectorAll("*")];
  const copias = [copia, ...copia.querySelectorAll("*")];
  originales.forEach((el, i) => {
    const estilo = getComputedStyle(el);
    if (estilo.display === "none") copias[i].setAttribute("display", "none");
    copias[i].setAttribute("opacity", estilo.opacity);
    copias[i].removeAttribute("style");
  });
  copia.setAttribute("width", 880);
  copia.setAttribute("height", 960);
  return copia;
}

async function tomarFoto() {
  const imagen = new Image();
  const texto = new XMLSerializer().serializeToString(copiarEscena());
  imagen.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(texto)}`;
  await imagen.decode();

  const papel = document.createElement("canvas");
  papel.width = 960;
  papel.height = 1200;
  const c = papel.getContext("2d");
  const cielo = c.createLinearGradient(0, 0, 0, 1200);
  cielo.addColorStop(0, "#1d2b5e");
  cielo.addColorStop(1, "#7d9be0");
  c.fillStyle = cielo;
  c.fillRect(0, 0, 960, 1200);
  c.fillStyle = "rgb(255 255 255 / 0.75)";
  for (let i = 0; i < 90; i++) {
    c.beginPath();
    c.arc(Math.random() * 960, Math.random() * 1200, 2 + Math.random() * 6, 0, 7);
    c.fill();
  }
  c.drawImage(imagen, 40, 190);
  c.fillStyle = "#ffffff";
  c.textAlign = "center";
  c.font = '700 92px "Baloo 2", sans-serif';
  c.fillText(TEXTO_FOTO, 480, 140);
  c.strokeStyle = "#ffffff";
  c.lineWidth = 24;
  c.strokeRect(12, 12, 936, 1176);
  return papel;
}

let archivoFoto = null;
$("#btn-foto").addEventListener("click", async () => {
  try {
    const papel = await tomarFoto();
    const blob = await new Promise((listo) => papel.toBlob(listo, "image/png"));
    archivoFoto = new File([blob], "pollito-navidad.png", { type: "image/png" });
    $("#foto img").src = papel.toDataURL("image/png");
    const puedeCompartir = navigator.canShare?.({ files: [archivoFoto] });
    $("#btn-guardar").textContent = puedeCompartir ? "Compartir 💌" : "Descargar 💾";
    $("#foto").showModal();
  } catch (error) {
    console.error(error);
    decir("¡Uy! La foto no salió 🙈");
  }
});

$("#btn-guardar").addEventListener("click", async () => {
  if (navigator.canShare?.({ files: [archivoFoto] })) {
    // Si cierra el menú de compartir no pasa nada
    await navigator.share({ files: [archivoFoto] }).catch(() => {});
    return;
  }
  const enlace = document.createElement("a");
  enlace.href = $("#foto img").src;
  enlace.download = archivoFoto.name;
  enlace.click();
});

// ====== Inicio ======
actualizar();
decir(SALUDO);
