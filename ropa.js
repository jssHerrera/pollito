// Cada prenda: en qué capa va, qué dice el pollito, sus colores y su dibujo.
// En el dibujo, c1 y c2 marcan las partes que cambian de color al tocarla.
const zigzag = (y) =>
  "M" + Array.from({ length: 17 }, (_, i) => `${104 + i * 12},${y + (i % 2 ? -8 : 8)}`).join(" L");

const bota = `
  <path class="c1" d="M150,416 H182 V474 H136 Q126,474 128,461 Q132,449 150,447Z"/>
  <path d="M128,466 H182 V474 H136 Q128,474 128,466Z" fill="#3f1c0d" stroke="none"/>
  <rect class="c2" x="144" y="414" width="44" height="17" rx="8"/>`;

const cuerno = `
  <path d="M152,182 C148,140 132,118 118,82 M141,128 C124,128 110,118 100,104" stroke="#4a2810" stroke-width="22" fill="none" stroke-linecap="round"/>
  <path d="M152,182 C148,140 132,118 118,82 M141,128 C124,128 110,118 100,104" stroke="#a8693a" stroke-width="10" fill="none" stroke-linecap="round"/>
  <circle class="c2" cx="118" cy="82" r="11"/><circle class="c2" cx="100" cy="104" r="11"/>`;

const PRENDAS = {
  gorro: {
    nombre: "Gorrito navideño",
    capa: "cabeza",
    frase: "¡Pío! Soy Papá Pollito Noel 🎅",
    colores: [["#e23b57", "#ffffff"], ["#2f9e6e", "#fff3c4"], ["#5b7be0", "#ffffff"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M130,178 C135,100 175,60 225,62 C275,64 305,95 314,132 C292,114 272,114 262,124 C268,140 270,160 270,178 Q200,148 130,178Z"/>
      <path class="c2" d="M120,170 Q200,134 280,170 Q294,188 283,204 Q200,170 117,204 Q106,188 120,170Z"/>
      <circle class="c2" cx="314" cy="140" r="18"/>`,
  },
  cuernos: {
    nombre: "Cuernitos de reno",
    capa: "cabeza",
    frase: "¡Pío! ¿Ahora soy un reno? 🦌",
    colores: [["#e23b57", "#ffe08a"], ["#2f9e6e", "#e23b57"], ["#8a63d2", "#7fd8e8"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      ${cuerno}<g transform="translate(400 0) scale(-1 1)">${cuerno}</g>
      <path class="c1" d="M117,194 Q200,118 283,194 L276,208 Q200,142 124,208Z"/>`,
  },
  orejeras: {
    nombre: "Orejeras",
    capa: "orejas",
    frase: "¡Qué suavecitas! ¿Qué dijiste? 🎧",
    colores: [["#ff8fb8", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#e23b57", "#ffe08a"], ["#b48cf2", "#fff3c4"]],
    dibujo: `
      <path d="M84,240 A125,132 0 0 1 316,240" fill="none" stroke-width="22"/>
      <path class="c2 trazo" d="M84,240 A125,132 0 0 1 316,240" fill="none" stroke-width="10"/>
      <ellipse class="c1" cx="82" cy="244" rx="25" ry="31"/>
      <ellipse class="c1" cx="318" cy="244" rx="25" ry="31"/>
      <ellipse class="c2" cx="82" cy="244" rx="10" ry="14" stroke="none"/>
      <ellipse class="c2" cx="318" cy="244" rx="10" ry="14" stroke="none"/>`,
  },
  bufanda: {
    nombre: "Bufanda",
    capa: "bufanda",
    frase: "¡Mi cuellito ya no tiene frío! 🧣",
    colores: [["#2f9e6e", "#fff3c4"], ["#e23b57", "#ffffff"], ["#5b7be0", "#ffe08a"], ["#b48cf2", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M238,344 L276,338 L290,412 L250,419Z"/>
      <path class="c2" d="M244,376 L282,370 L285,386 L247,393Z" stroke="none"/>
      <path d="M254,419 l2,13 M266,417 l2,13 M279,414 l3,13" fill="none"/>
      <path class="c1" d="M74,306 Q200,350 326,306 Q336,322 325,339 Q200,385 75,339 Q64,322 74,306Z"/>
      <path class="c2" d="M112,317 l18,5 l-2,31 l-18,-5Z M168,327 l20,1 v32 l-20,-1Z M288,317 l-18,5 l2,31 l18,-5Z" stroke="none"/>
      <rect class="c1" x="234" y="320" width="40" height="42" rx="12"/>`,
  },
  sueter: {
    nombre: "Suéter navideño",
    capa: "sueter",
    frase: "¡Es feíto pero calentito! Jaja 🎄",
    // En el ropero se dibuja como suéter completo para que se reconozca
    icono: `
      <path class="c1" d="M66,8 L30,24 L2,108 L34,120 L50,78 V154 H150 V78 L166,120 L198,108 L170,24 L134,8 Q100,34 66,8Z"/>
      <path class="c2 trazo" d="M56,62 L67,48 L78,62 L89,48 L100,62 L111,48 L122,62 L133,48 L144,62" fill="none" stroke-width="7"/>
      <path class="c2" d="M100,78 L126,122 H74Z" stroke="none"/>
      <path class="c2" d="M50,138 H150 V154 H50Z M2,108 L34,120 L38,107 L7,95Z M198,108 L166,120 L162,107 L193,95Z"/>`,
    colores: [["#e23b57", "#ffffff"], ["#2f9e6e", "#ffe08a"], ["#5b7be0", "#ffffff"], ["#8a63d2", "#ffb3cf"]],
    dibujo: `
      <path class="c1" d="M81,330 Q200,362 319,330 A125,130 0 0 1 81,330Z"/>
      <path class="c2 trazo" d="${zigzag(366)}" fill="none" stroke-width="6"/>
      <path class="c2" d="M200,378 L220,408 H180Z" stroke="none"/>
      <g class="c2" stroke="none"><circle cx="142" cy="391" r="6"/><circle cx="162" cy="399" r="5"/><circle cx="238" cy="399" r="5"/><circle cx="258" cy="391" r="6"/></g>`,
  },
  botas: {
    nombre: "Botitas",
    capa: "botas",
    frase: "¡Pío pío! Ya puedo saltar en la nieve 👢",
    colores: [["#8a5a3a", "#ffffff"], ["#e23b57", "#ffffff"], ["#5b7be0", "#ffe08a"], ["#ff8fb8", "#fff3c4"]],
    dibujo: `${bota}<g transform="translate(400 0) scale(-1 1)">${bota}</g>`,
  },

  // ====== Disfraces ======
  corona: {
    nombre: "Corona de princesa",
    capa: "cabeza",
    frase: "¡Soy la realeza de los pollitos! 👑",
    colores: [["#ffd23f", "#ff5d8f"], ["#ff9dbf", "#ffffff"], ["#cfd8ea", "#5b7be0"], ["#b48cf2", "#ffe08a"]],
    dibujo: `
      <path class="c1" d="M138,186 L130,112 L166,146 L200,92 L234,146 L270,112 L262,186 Q200,152 138,186Z"/>
      <circle class="c2" cx="130" cy="110" r="8"/><circle class="c2" cx="200" cy="92" r="9"/><circle class="c2" cx="270" cy="110" r="8"/>
      <path class="c2" d="M200,164 C184,150 190,138 200,146 C210,138 216,150 200,164Z" stroke-width="4"/>`,
  },
  conejo: {
    nombre: "Orejitas de conejo",
    capa: "cabeza",
    frase: "¿Era pollito o conejito? Lo olvidé 🐰",
    colores: [["#ffffff", "#ffb3cf"], ["#c9a07a", "#ffe3c4"], ["#ffb3cf", "#ffffff"], ["#a9b4cc", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M152,178 C124,130 124,54 146,50 C172,50 184,120 178,166Z"/>
      <path class="c2" d="M156,156 C140,120 140,78 149,74 C160,78 168,120 166,152Z" stroke="none"/>
      <path class="c1" d="M248,178 C276,130 276,54 254,50 C228,50 216,120 222,166Z"/>
      <path class="c2" d="M244,156 C260,120 260,78 251,74 C240,78 232,120 234,152Z" stroke="none"/>
      <path class="c2" d="M117,194 Q200,118 283,194 L276,208 Q200,142 124,208Z"/>`,
  },
  lentes: {
    nombre: "Lentes de corazón",
    capa: "ojos",
    frase: "¡Los tenía puestos y los buscaba! 😎",
    colores: [["#ff5d8f", "#ff5d8f"], ["#5b7be0", "#5b7be0"], ["#8a63d2", "#8a63d2"], ["#2b2b3a", "#2b2b3a"]],
    dibujo: `
      <path d="M184,240 Q200,230 216,240 M122,238 L92,230 M278,238 L308,230" fill="none"/>
      <path class="c1" fill-opacity="0.6" d="M156,284 C108,254 116,214 140,216 C150,217 156,226 156,232 C156,226 162,217 172,216 C196,214 204,254 156,284Z"/>
      <path class="c1" fill-opacity="0.6" d="M244,284 C196,254 204,214 228,216 C238,217 244,226 244,232 C244,226 250,217 260,216 C284,214 292,254 244,284Z"/>
      <path d="M130,236 q2,-9 9,-10 M218,236 q2,-9 9,-10" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>`,
  },
  mono: {
    nombre: "Moñito elegante",
    capa: "bufanda",
    frase: "¡Qué elegancia! ¿A dónde íbamos? 🎀",
    colores: [["#ff5d8f", "#ffd1e0"], ["#2b2b3a", "#ffffff"], ["#5b7be0", "#ffe08a"], ["#8a63d2", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M200,334 C176,304 148,296 144,310 V358 C148,372 176,364 200,334 C224,304 252,296 256,310 V358 C252,372 224,364 200,334Z"/>
      <g class="c2" stroke="none"><circle cx="158" cy="322" r="5"/><circle cx="160" cy="346" r="5"/><circle cx="176" cy="334" r="4"/><circle cx="242" cy="322" r="5"/><circle cx="240" cy="346" r="5"/><circle cx="224" cy="334" r="4"/></g>
      <rect class="c1" x="187" y="318" width="26" height="32" rx="9"/>`,
  },
  tutu: {
    nombre: "Tutú de bailarina",
    capa: "sueter",
    frase: "¡Pío! Olvidé los pasos, pero bailo 🩰",
    colores: [["#ff9dbf", "#ffd1e0"], ["#b48cf2", "#e2d3ff"], ["#7fd8e8", "#d8f5fa"], ["#ffffff", "#ffe08a"]],
    dibujo: `
      <path class="c2" d="M88,352 Q200,384 312,352 L346,408 Q330,428 312,416 Q296,440 274,426 Q256,446 236,430 Q218,448 200,432 Q182,448 164,430 Q144,446 126,426 Q104,440 88,416 Q70,428 54,408Z"/>
      <path class="c1" d="M88,352 Q200,384 312,352 L334,386 Q318,404 300,393 Q282,414 260,402 Q242,420 222,406 Q210,416 200,408 Q190,416 178,406 Q158,420 140,402 Q118,414 100,393 Q82,404 66,386Z"/>
      <path class="c2" d="M86,344 Q200,376 314,344 L312,360 Q200,392 88,360Z"/>`,
  },
  capa: {
    nombre: "Capa de superhéroe",
    capa: "espalda",
    frase: "¡Súper Pollito! ¿Cuál era mi misión? 🦸",
    colores: [["#e23b57", "#ffd23f"], ["#5b7be0", "#ffffff"], ["#8a63d2", "#ffe08a"], ["#2b2b3a", "#e23b57"]],
    dibujo: `
      <path class="c1" d="M96,300 C70,350 48,400 32,440 Q58,462 84,444 Q112,466 142,446 Q170,466 200,448 Q230,466 258,446 Q288,466 316,444 Q342,462 368,440 C352,400 330,350 304,300Z"/>
      <path class="c2 trazo" d="M44,430 Q62,446 84,430 Q112,450 142,432 M258,432 Q288,450 316,430 Q338,446 356,430" fill="none" stroke-width="6"/>`,
  },
};

// Con esta cantidad de prendas, las que sean, ya no tiene frío y trae el regalo.
const PRENDAS_PARA_REGALO = 5;

function crearPrenda(id, color = 0, dibujo = PRENDAS[id].dibujo) {
  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("class", "prenda");
  g.setAttribute("stroke", "#3f1c0d");
  g.setAttribute("stroke-width", "6");
  g.setAttribute("stroke-linejoin", "round");
  g.dataset.id = id;
  g.innerHTML = dibujo;
  pintarPrenda(g, color);
  return g;
}

function pintarPrenda(g, color) {
  const [c1, c2] = PRENDAS[g.dataset.id].colores[color];
  for (const [clase, valor] of [["c1", c1], ["c2", c2]]) {
    for (const el of g.querySelectorAll(`.${clase}`)) {
      el.setAttribute(el.classList.contains("trazo") ? "stroke" : "fill", valor);
    }
  }
}

// Mide el dibujo para que el ícono quede centrado (hace falta que esté en la página).
const vistas = {};
function medir(id) {
  if (!vistas[id]) {
    const prueba = crearPrenda(id, 0, PRENDAS[id].icono);
    const escena = document.querySelector("#escena");
    escena.appendChild(prueba);
    const { x, y, width, height } = prueba.getBBox();
    prueba.remove();
    vistas[id] = { x: x - 8, y: y - 8, ancho: width + 16, alto: height + 16 };
  }
  return vistas[id];
}

function crearIcono(id, color) {
  const { x, y, ancho, alto } = medir(id);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `${x} ${y} ${ancho} ${alto}`);
  svg.setAttribute("aria-hidden", "true");
  svg.appendChild(crearPrenda(id, color, PRENDAS[id].icono));
  return svg;
}
