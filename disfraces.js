// Más ropita. Para agregar otra, copia una y cambia el dibujo.
// Capas: cabeza, orejas, ojos, cara, bufanda (cuello), sueter (cuerpo), medias, botas, mano y espalda.
const espejo = (dibujo) => `${dibujo}<g transform="translate(400 0) scale(-1 1)">${dibujo}</g>`;

const flor = (x, y, r = 9) => {
  const petalos = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    return `<circle class="c1" cx="${(x + Math.cos(a) * r).toFixed(1)}" cy="${(y + Math.sin(a) * r).toFixed(1)}" r="${r * 0.8}"/>`;
  }).join("");
  return `<g stroke-width="4">${petalos}<circle class="c2" cx="${x}" cy="${y}" r="${r * 0.6}" stroke="none"/></g>`;
};

const estrella = (x, y, r) =>
  "M" +
  Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const radio = i % 2 ? r * 0.48 : r;
    return `${(x + Math.cos(a) * radio).toFixed(1)},${(y + Math.sin(a) * radio).toFixed(1)}`;
  }).join(" L") +
  "Z";

const VINCHA = "M117,194 Q200,118 283,194 L276,208 Q200,142 124,208Z";
const CUERPO = "M81,330 Q200,362 319,330 A125,130 0 0 1 81,330Z";
const CAPUCHA = `<path class="c1" d="M82,240 A125,133 0 0 1 318,240 Q292,198 200,194 Q108,198 82,240Z"/>`;

Object.assign(PRENDAS, {
  // ====== Más Navidad ======
  duende: {
    nombre: "Gorro de duende",
    capa: "cabeza",
    frase: "¡Soy tu duende! ¿Qué juguete era? 🧝",
    colores: [["#2f9e6e", "#e23b57"], ["#e23b57", "#2f9e6e"], ["#8a63d2", "#ffe08a"], ["#ff8fb8", "#7fd8e8"]],
    dibujo: `
      <path class="c1" d="M130,178 C140,120 170,84 236,52 C232,100 262,130 270,178 Q200,148 130,178Z"/>
      <path class="c2" d="M112,196 L122,166 Q200,130 278,166 L288,196 L262,184 L246,200 L224,178 L200,196 L176,178 L154,200 L138,184Z"/>
      <circle cx="238" cy="50" r="13" fill="#ffd23f"/>`,
  },
  estrellita: {
    nombre: "Vincha de estrellas",
    capa: "cabeza",
    frase: "¡Brillo más que el arbolito! ⭐",
    colores: [["#ffd23f", "#e23b57"], ["#7fd8e8", "#ffffff"], ["#ff8fb8", "#8a63d2"], ["#ffffff", "#2f9e6e"]],
    dibujo: `
      <path d="M158,166 L142,112 M242,166 L258,112" fill="none"/>
      <path class="c1" d="${estrella(140, 96, 27)}"/><path class="c1" d="${estrella(260, 96, 27)}"/>
      <path class="c2" d="${VINCHA}"/>`,
  },
  barba: {
    nombre: "Barba navideña",
    capa: "cara",
    frase: "¡Jo jo jo! ¿O era pío pío pío? 🎅",
    colores: [["#ffffff", "#ffffff"], ["#c98a4b", "#c98a4b"], ["#ff9dbf", "#ff9dbf"], ["#5a4636", "#5a4636"]],
    dibujo: `
      <path class="c1" d="M106,268 Q128,300 176,288 Q200,304 224,288 Q272,300 294,268 Q306,304 284,322 Q286,350 256,354 Q246,382 220,374 Q200,396 180,374 Q154,382 144,354 Q114,350 116,322 Q94,304 106,268Z"/>
      <path class="c1" d="M200,296 C184,282 160,292 150,306 C170,318 192,314 200,302 C208,314 230,318 250,306 C240,292 216,282 200,296Z"/>`,
  },
  nariz: {
    nombre: "Nariz de reno",
    capa: "cara",
    frase: "¡Mi piquito brilla! 🔴",
    colores: [["#ff3b4e", "#ffffff"], ["#ffd23f", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#ff8fb8", "#ffffff"]],
    dibujo: `<circle class="c1" cx="200" cy="266" r="19"/><circle class="c2" cx="193" cy="259" r="5" stroke="none"/>`,
  },
  baston: {
    nombre: "Bastón de caramelo",
    capa: "mano",
    frase: "¡Un dulcecito! ¿Quién me lo dio? 🍭",
    colores: [["#ffffff", "#e23b57"], ["#ffffff", "#2f9e6e"], ["#ffd1e0", "#8a63d2"], ["#fff3c4", "#5b7be0"]],
    dibujo: `
      <path d="M346,434 V320 C346,284 394,284 394,322" fill="none" stroke-width="28" stroke-linecap="round"/>
      <path class="c1 trazo" d="M346,434 V320 C346,284 394,284 394,322" fill="none" stroke-width="16" stroke-linecap="round"/>
      <path class="c2 trazo" d="M346,432 V320 C346,284 394,284 394,322" fill="none" stroke-width="16" stroke-dasharray="12 14"/>`,
  },
  cascabel: {
    nombre: "Collar de cascabel",
    capa: "bufanda",
    frase: "¡Tilín tilín! Así no me pierdo 🔔",
    colores: [["#e23b57", "#ffd23f"], ["#2f9e6e", "#ffd23f"], ["#5b7be0", "#e4e9f5"], ["#ff8fb8", "#ffd23f"]],
    dibujo: `
      <path class="c1" d="M76,308 Q200,352 324,308 Q330,318 325,328 Q200,374 75,328 Q70,318 76,308Z"/>
      <circle class="c2" cx="200" cy="360" r="23"/>
      <path d="M178,356 H222 M200,366 V382" fill="none" stroke-width="5"/><circle cx="200" cy="366" r="5" fill="#3f1c0d" stroke="none"/>`,
  },

  // ====== Más disfraces ======
  mago: {
    nombre: "Sombrero de mago",
    capa: "cabeza",
    frase: "Abracada... ¿cómo seguía? 🧙",
    colores: [["#5b4bc4", "#ffd23f"], ["#2b2b3a", "#b48cf2"], ["#2f7fc4", "#ffffff"], ["#d2438a", "#ffe08a"]],
    dibujo: `
      <path class="c1" d="M140,182 L212,42 L262,182 Q200,150 140,182Z"/>
      <g class="c2" stroke="none"><path d="${estrella(206, 92, 13)}"/><path d="${estrella(182, 136, 11)}"/><path d="${estrella(228, 140, 14)}"/></g>
      <path class="c1" d="M110,184 Q200,140 290,184 Q298,200 284,207 Q200,168 116,207 Q102,200 110,184Z"/>`,
  },
  anteojos: {
    nombre: "Anteojos redondos",
    capa: "ojos",
    frase: "¡Ahora sí veo! ¿Qué buscaba? 🤓",
    colores: [["#3f1c0d", "#dff3ff"], ["#d9a520", "#fff6d6"], ["#e23b57", "#ffe3ea"], ["#5b7be0", "#e3ebff"]],
    dibujo: `
      <g fill-opacity="0.35"><circle class="c2" cx="158" cy="248" r="29"/><circle class="c2" cx="242" cy="248" r="29"/></g>
      <path class="c1 trazo" d="M187,244 Q200,234 213,244 M129,244 L92,232 M271,244 L308,232 M187,248 a29,29 0 1 0 -58,0 a29,29 0 1 0 58,0 M271,248 a29,29 0 1 0 -58,0 a29,29 0 1 0 58,0" fill="none"/>`,
  },
  varita: {
    nombre: "Varita mágica",
    capa: "mano",
    frase: "¡Que aparezca mi memoria! 🪄",
    colores: [["#ffd23f", "#ff8fb8"], ["#7fd8e8", "#ffffff"], ["#ff8fb8", "#8a63d2"], ["#ffffff", "#5b7be0"]],
    dibujo: `
      <path d="M336,400 L374,312" fill="none" stroke-width="18" stroke-linecap="round"/>
      <path class="c2 trazo" d="M336,400 L374,312" fill="none" stroke-width="8" stroke-linecap="round"/>
      <path class="c1" d="${estrella(382, 290, 34)}"/>`,
  },
  pirata: {
    nombre: "Sombrero pirata",
    capa: "cabeza",
    frase: "¡Arr! Olvidé dónde está el tesoro 🏴‍☠️",
    colores: [["#2b2b3a", "#ffd23f"], ["#a32638", "#ffd23f"], ["#27508f", "#ffffff"], ["#5b3a8c", "#ff9dbf"]],
    dibujo: `
      <path class="c1" d="M98,190 C96,146 140,132 158,104 Q200,76 242,104 C260,132 304,146 302,190 Q200,138 98,190Z"/>
      <path class="c2 trazo" d="M112,174 Q200,126 288,174" fill="none" stroke-width="6"/>
      <path d="M186,122 C184,98 216,98 214,122 L208,132 H192Z" fill="#ffffff" stroke-width="4"/>
      <circle cx="194" cy="117" r="4" fill="#3f1c0d" stroke="none"/><circle cx="206" cy="117" r="4" fill="#3f1c0d" stroke="none"/>`,
  },
  parche: {
    nombre: "Parche pirata",
    capa: "ojos",
    frase: "¡Veo la mitad y recuerdo menos! 🦜",
    colores: [["#2b2b3a", "#ffffff"], ["#a32638", "#ffd23f"], ["#ff8fb8", "#ffffff"], ["#27508f", "#ffffff"]],
    dibujo: `
      <path d="M92,226 L146,236 M178,232 Q250,206 296,206" fill="none" stroke-width="7"/>
      <path class="c1" d="M132,232 Q160,222 186,232 Q188,276 159,280 Q130,276 132,232Z"/>
      <path class="c2" d="M159,268 C145,257 149,246 159,253 C169,246 173,257 159,268Z" stroke="none"/>`,
  },
  vaquero: {
    nombre: "Sombrero vaquero",
    capa: "cabeza",
    frase: "¡Yija! ¿Y mi caballo? 🤠",
    colores: [["#a8693a", "#e23b57"], ["#ff9dbf", "#ffffff"], ["#2b2b3a", "#ffd23f"], ["#f2e3c6", "#5b7be0"]],
    dibujo: `
      <path class="c1" d="M142,182 C138,118 160,84 182,94 Q200,108 218,94 C240,84 262,118 258,182Z"/>
      <path class="c2" d="M141,156 Q200,140 259,156 V182 H141Z"/>
      <path class="c1" d="M84,168 C112,190 156,172 200,170 C244,172 288,190 316,168 C314,206 252,204 200,198 C148,204 86,206 84,168Z"/>`,
  },
  panuelo: {
    nombre: "Pañuelo vaquero",
    capa: "bufanda",
    frase: "¡Este pueblo es muy chico, pío! 🌵",
    colores: [["#e23b57", "#ffffff"], ["#5b7be0", "#ffffff"], ["#2f9e6e", "#ffe08a"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M78,308 Q200,350 322,308 L318,326 Q270,350 200,408 Q130,350 82,326Z"/>
      <g class="c2" stroke="none"><circle cx="130" cy="337" r="5"/><circle cx="165" cy="346" r="5"/><circle cx="200" cy="350" r="5"/><circle cx="235" cy="346" r="5"/><circle cx="270" cy="337" r="5"/><circle cx="182" cy="368" r="5"/><circle cx="218" cy="368" r="5"/><circle cx="200" cy="386" r="5"/></g>`,
  },
  chef: {
    nombre: "Gorro de chef",
    capa: "cabeza",
    frase: "¡Olvidé las galletas en el horno! 👨‍🍳",
    colores: [["#ffffff", "#e4e9f5"], ["#ffd1e0", "#ff8fb8"], ["#fff3c4", "#ffa94d"], ["#d8f5fa", "#7fd8e8"]],
    dibujo: `
      <path class="c1" d="M146,172 L142,136 C106,130 110,82 150,86 C162,50 238,50 250,86 C290,82 294,130 258,136 L254,172Z"/>
      <path class="c2" d="M138,154 Q200,128 262,154 V186 Q200,156 138,186Z"/>`,
  },
  bigote: {
    nombre: "Bigote elegante",
    capa: "cara",
    frase: "¿Nos conocemos? Soy Don Pollito 🥸",
    colores: [["#3f1c0d", "#3f1c0d"], ["#c98a4b", "#c98a4b"], ["#ffffff", "#ffffff"], ["#ff5d8f", "#ff5d8f"]],
    dibujo: `<path class="c1" d="M200,294 C186,280 164,284 154,298 C146,308 134,306 130,296 C126,320 150,328 170,320 C184,316 196,310 200,302 C204,310 216,316 230,320 C250,328 274,320 270,296 C266,306 254,308 246,298 C236,284 214,280 200,294Z" stroke-width="4"/>`,
  },
  esmoquin: {
    nombre: "Esmoquin",
    capa: "sueter",
    frase: "Pollito. James Pollito. Creo... 🕴️",
    colores: [["#2b2b3a", "#ffffff"], ["#27508f", "#ffffff"], ["#a32638", "#fff3c4"], ["#ffffff", "#ffd1e0"]],
    dibujo: `
      <path class="c1" d="${CUERPO}"/>
      <path class="c2" d="M146,344 Q200,352 254,344 L200,418Z"/>
      <circle cx="200" cy="366" r="4.5" fill="#3f1c0d" stroke="none"/><circle cx="200" cy="384" r="4.5" fill="#3f1c0d" stroke="none"/>`,
  },
  astronauta: {
    nombre: "Casco de astronauta",
    capa: "cabeza",
    frase: "Houston, olvidé cómo volver 🚀",
    colores: [["#ffffff", "#bfe6ff"], ["#ffb3cf", "#ffe3ea"], ["#ffd23f", "#fff6d6"], ["#8a93ab", "#d8f5fa"]],
    dibujo: `
      <ellipse class="c2" cx="200" cy="236" rx="140" ry="122" fill-opacity="0.25" stroke="none" pointer-events="none"/>
      <ellipse cx="200" cy="236" rx="140" ry="122" fill="none" stroke-width="24"/>
      <ellipse class="c1 trazo" cx="200" cy="236" rx="140" ry="122" fill="none" stroke-width="12"/>
      <path d="M108,178 Q126,146 158,134" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" pointer-events="none"/>
      <path d="M200,110 V84" fill="none"/><circle cx="200" cy="74" r="12" fill="#ff5d73"/>`,
  },
  ranita: {
    nombre: "Gorro de ranita",
    capa: "cabeza",
    frase: "¡Croac! Digo... ¡pío! 🐸",
    colores: [["#6cc04a", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#ff9dbf", "#ffffff"], ["#ffa94d", "#ffffff"]],
    dibujo: `
      <circle class="c1" cx="146" cy="152" r="28"/><circle class="c1" cx="254" cy="152" r="28"/>
      ${CAPUCHA}
      <g stroke="none"><circle class="c2" cx="146" cy="150" r="16"/><circle class="c2" cx="254" cy="150" r="16"/><circle cx="148" cy="152" r="9" fill="#3f1c0d"/><circle cx="252" cy="152" r="9" fill="#3f1c0d"/></g>`,
  },
  osito: {
    nombre: "Gorro de osito",
    capa: "cabeza",
    frase: "¿Pollito u osito? Ya me confundí 🐻",
    colores: [["#e07320", "#ee9e5c"], ["#ffffff", "#ffb3cf"], ["#8a5a3a", "#d9b08c"], ["#ff9dbf", "#ffe3ea"]],
    dibujo: `
      <circle class="c1" cx="122" cy="160" r="30"/><circle class="c2" cx="122" cy="160" r="15" stroke="none"/>
      <circle class="c1" cx="278" cy="160" r="30"/><circle class="c2" cx="278" cy="160" r="15" stroke="none"/>
      ${CAPUCHA}`,
  },
  dino: {
    nombre: "Gorro de dinosaurio",
    capa: "cabeza",
    frase: "¡Rawr! Me extinguí del susto 🦖",
    colores: [["#4fb286", "#ffd23f"], ["#8a63d2", "#7fd8e8"], ["#ff8fb8", "#ffffff"], ["#5b7be0", "#ffa94d"]],
    dibujo: `
      <path class="c2" d="M112,196 L104,146 L146,166Z M144,172 L154,112 L188,160Z M178,166 L200,96 L222,166Z M212,160 L246,112 L256,172Z M254,166 L296,146 L288,196Z"/>
      ${CAPUCHA}`,
  },
  gatito: {
    nombre: "Orejitas de gato",
    capa: "cabeza",
    frase: "¡Miau! Shhh, no digas nada 🐱",
    colores: [["#2b2b3a", "#ff9dbf"], ["#ffffff", "#ffb3cf"], ["#ffa94d", "#fff3c4"], ["#a9b4cc", "#ffffff"]],
    dibujo: `
      ${espejo(`<path class="c1" d="M118,192 L114,112 L178,152Z"/><path class="c2" d="M130,170 L127,134 L157,152Z" stroke="none"/>`)}
      <path class="c1" d="${VINCHA}"/>`,
  },
  unicornio: {
    nombre: "Cuerno de unicornio",
    capa: "cabeza",
    frase: "¡Soy un pollicornio! 🦄",
    colores: [["#ffd23f", "#ff9dbf"], ["#ff9dbf", "#7fd8e8"], ["#7fd8e8", "#b48cf2"], ["#ffffff", "#ffd23f"]],
    dibujo: `
      <path class="c1" d="M176,164 L200,58 L224,164Z"/>
      <path d="M184,130 L212,112 M179,152 L219,130 M191,102 L206,92" fill="none" stroke-width="5"/>
      <path class="c2" d="${VINCHA}"/>
      ${flor(150, 172)}${flor(250, 172)}${flor(178, 160, 7)}${flor(222, 160, 7)}`,
  },
  flores: {
    nombre: "Corona de flores",
    capa: "cabeza",
    frase: "¡Me florecieron las ideas! 🌸",
    colores: [["#ff9dbf", "#ffd23f"], ["#ffffff", "#ffd23f"], ["#b48cf2", "#fff3c4"], ["#ff6b5e", "#ffe08a"]],
    dibujo: `
      <path d="M114,204 Q200,124 286,204" fill="none" stroke="#2f7a4f" stroke-width="10"/>
      ${flor(116, 200, 11)}${flor(143, 180, 12)}${flor(172, 167, 13)}${flor(202, 162, 14)}${flor(232, 168, 13)}${flor(260, 181, 12)}${flor(285, 201, 11)}`,
  },
  hawaiano: {
    nombre: "Collar hawaiano",
    capa: "bufanda",
    frase: "¡Aloha! ¿No era Navidad? 🌺",
    colores: [["#ff6b9d", "#ffd23f"], ["#ffa94d", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#b48cf2", "#ffd23f"]],
    dibujo: [82, 111, 141, 170, 200, 230, 259, 289, 318]
      .map((x) => flor(x, Math.round(314 + 32 * (1 - ((x - 200) / 118) ** 2)), 12))
      .join(""),
  },
  antenas: {
    nombre: "Antenitas de abeja",
    capa: "cabeza",
    frase: "¡Bzzz! Olvidé dónde hay miel 🐝",
    colores: [["#2b2b3a", "#ffd23f"], ["#e23b57", "#2b2b3a"], ["#8a63d2", "#ff9dbf"], ["#2f9e6e", "#ffe08a"]],
    dibujo: `
      <path d="M168,162 C164,126 150,108 132,104 M232,162 C236,126 250,108 268,104" fill="none" stroke-width="8"/>
      <circle class="c2" cx="128" cy="102" r="16"/><circle class="c2" cx="272" cy="102" r="16"/>
      <path class="c1" d="${VINCHA}"/>`,
  },
  abeja: {
    nombre: "Traje de abeja",
    capa: "sueter",
    frase: "¡La abejita más despistada! 🍯",
    colores: [["#ffb627", "#2b2b3a"], ["#e23b57", "#2b2b3a"], ["#ff9dbf", "#ffffff"], ["#7fd8e8", "#5b7be0"]],
    dibujo: `
      <path class="c1" d="${CUERPO}"/>
      <path class="c2 trazo" d="M98,362 Q200,386 302,362 M126,392 Q200,412 274,392" fill="none" stroke-width="13"/>
      <path d="${CUERPO}" fill="none"/>`,
  },
  alitas: {
    nombre: "Alitas de hada",
    capa: "espalda",
    frase: "¡Ya tenía alas! Se me olvidó 🧚",
    colores: [["#d8f5fa", "#ffffff"], ["#ffd1e0", "#ffffff"], ["#e2d3ff", "#ff9dbf"], ["#fff3c4", "#ffd23f"]],
    dibujo: espejo(`
      <path class="c1" d="M108,340 C40,330 24,380 40,408 C66,430 104,392 116,356Z"/>
      <path class="c1" d="M104,330 C80,214 0,170 2,246 C4,312 60,336 104,338Z"/>
      <path class="c2" d="M76,304 C62,246 22,220 22,254 C24,288 50,304 76,304Z" stroke="none"/>`),
  },
  murcielago: {
    nombre: "Alas de murciélago",
    capa: "espalda",
    frase: "¡Bu! ¿O eso era en Halloween? 🦇",
    colores: [["#4a3a6b", "#8a63d2"], ["#a32638", "#ff8a5c"], ["#2f7a5c", "#a6e07a"], ["#ff8fb8", "#ffd1e0"]],
    dibujo: espejo(`
      <path class="c1" d="M104,320 C78,250 40,220 2,214 C16,250 10,290 4,326 C22,316 40,326 44,350 C60,338 80,348 86,372 L112,360Z"/>
      <path class="c2 trazo" d="M96,322 C66,274 40,248 20,234 M94,332 C74,316 56,318 44,336" fill="none" stroke-width="5"/>`),
  },
  oscuros: {
    nombre: "Lentes oscuros",
    capa: "ojos",
    frase: "Muy cool... ¿por qué está oscuro? 🕶️",
    colores: [["#2b2b3a", "#ffffff"], ["#a32638", "#ffffff"], ["#27508f", "#ffffff"], ["#5b3a8c", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M94,226 L122,224 H278 L306,226 L306,236 L282,240 C280,274 262,284 240,282 C220,280 212,262 208,244 H192 C188,262 180,280 160,282 C138,284 120,274 118,240 L94,236Z"/>
      <path class="c2 trazo" d="M134,262 L156,238 M150,268 L170,246 M226,262 L248,238" fill="none" stroke-width="5" stroke-linecap="round"/>`,
  },
  audifonos: {
    nombre: "Audífonos de DJ",
    capa: "orejas",
    frase: "¡Temazo! ¿Cómo se llamaba? 🎧",
    colores: [["#2b2b3a", "#5cf2c7"], ["#ffffff", "#ff5d8f"], ["#8a63d2", "#ffd23f"], ["#e23b57", "#ffffff"]],
    dibujo: `
      <path d="M84,240 A125,132 0 0 1 316,240" fill="none" stroke-width="26"/>
      <path class="c1 trazo" d="M84,240 A125,132 0 0 1 316,240" fill="none" stroke-width="14"/>
      ${espejo(`<rect class="c1" x="54" y="206" width="44" height="78" rx="18"/><rect class="c2" x="64" y="224" width="12" height="42" rx="6" stroke="none"/>`)}`,
  },
  microfono: {
    nombre: "Micrófono",
    capa: "mano",
    frase: "🎵 La la la... ¡olvidé la letra! 🎤",
    colores: [["#2b2b3a", "#c3cbdc"], ["#ff5d8f", "#ffffff"], ["#ffd23f", "#fff3c4"], ["#5b7be0", "#d8f5fa"]],
    dibujo: `
      <g transform="rotate(22 350 370)"><path class="c1" d="M338,334 H364 L359,420 H343Z"/>
      <circle class="c2" cx="351" cy="312" r="25"/><path d="M330,304 H372 M330,320 H372 M343,290 V334 M359,290 V334" fill="none" stroke-width="3"/>
      <rect class="c1" x="333" y="330" width="36" height="13" rx="5"/></g>`,
  },
  flotador: {
    nombre: "Flotador",
    capa: "sueter",
    frase: "¡Olvidé que no es verano! 🏖️",
    colores: [["#ffffff", "#ff5d73"], ["#fff3c4", "#7fd8e8"], ["#ffffff", "#ff9dbf"], ["#ffe08a", "#ff8a3d"]],
    dibujo: `
      <path class="c1" d="M72,340 Q200,388 328,340 C358,352 354,392 322,402 Q200,440 78,402 C46,392 42,352 72,340Z"/>
      <path class="c2" d="M96,348 L132,358 L126,414 L88,405Z M178,364 H222 V420 H178Z M304,348 L268,358 L274,414 L312,405Z" stroke="none"/>
      <path d="M72,340 Q200,388 328,340 C358,352 354,392 322,402 Q200,440 78,402 C46,392 42,352 72,340Z" fill="none"/>`,
  },
  tenis: {
    nombre: "Tenis",
    capa: "botas",
    frase: "¡Listos! ¿Hacia dónde corría? 👟",
    colores: [["#e23b57", "#ffffff"], ["#5b7be0", "#ffe08a"], ["#ff8fb8", "#ffffff"], ["#2b2b3a", "#5cf2c7"]],
    dibujo: espejo(`
      <path class="patita" d="M165,412 V440" fill="none" stroke="#e07b1a" stroke-width="10"/>
      <path class="c1" d="M150,434 H184 V464 H122 Q120,450 138,447Z"/>
      <path class="c2" d="M118,462 H186 V474 H126 Q116,472 118,462Z"/>
      <path class="c2 trazo" d="M144,448 L152,456 M154,443 L162,451" fill="none" stroke-width="4"/>`),
  },
  aletas: {
    nombre: "Aletas de buceo",
    capa: "botas",
    frase: "¡Pato! No... ¡pollito! 🤿",
    colores: [["#ffa94d", "#ffe08a"], ["#2f9e6e", "#a6e07a"], ["#5b7be0", "#7fd8e8"], ["#ff5d8f", "#ffd1e0"]],
    dibujo: espejo(`
      <path class="patita" d="M165,412 V446" fill="none" stroke="#e07b1a" stroke-width="10"/>
      <path class="c1" d="M154,438 H180 L188,474 H88 Q92,458 110,456 Q136,452 154,438Z"/>
      <path class="c2 trazo" d="M112,466 L146,455 M136,468 L160,455" fill="none" stroke-width="5"/>`),
  },
});

// ====== Ropita de todos los días ======
Object.assign(PRENDAS, {
  gorra: {
    nombre: "Gorra",
    capa: "cabeza",
    frase: "¡La buscaba y la tenía puesta! 🧢",
    colores: [["#5b7be0", "#ffffff"], ["#e23b57", "#ffe08a"], ["#ff8fb8", "#ffffff"], ["#2b2b3a", "#5cf2c7"]],
    dibujo: `
      <path class="c1" d="M126,188 C124,122 160,94 200,94 C240,94 276,122 274,188 Q200,150 126,188Z"/>
      <path d="M200,96 V158 M164,104 Q150,134 152,170 M236,104 Q250,134 248,170" fill="none" stroke-width="4"/>
      <circle class="c2" cx="200" cy="92" r="9"/>
      <path class="c2" d="M130,184 Q200,144 270,184 C312,186 334,200 330,212 C300,214 262,200 200,184 Q160,180 126,196Z"/>`,
  },
  boina: {
    nombre: "Boina",
    capa: "cabeza",
    frase: "¡Oh là là! ¿Cómo se decía pío? 🥐",
    colores: [["#e23b57", "#a32638"], ["#2b2b3a", "#5a5a70"], ["#b48cf2", "#8a63d2"], ["#c98a4b", "#8a5a3a"]],
    dibujo: `
      <path d="M204,108 L212,86" fill="none" stroke-width="11" stroke-linecap="round"/>
      <path class="c1" d="M128,182 C84,172 88,120 156,108 C224,94 312,108 308,152 C304,178 284,182 270,184 Q200,150 128,182Z"/>
      <path class="c2" d="M126,178 Q200,140 274,178 L276,194 Q200,158 124,194Z"/>`,
  },
  lana: {
    nombre: "Gorro de lana",
    capa: "cabeza",
    frase: "¡Calientito para mis ideas! 🧶",
    colores: [["#7fd8e8", "#ffffff"], ["#ff8fb8", "#ffe3ea"], ["#ffa94d", "#fff3c4"], ["#8a63d2", "#e2d3ff"]],
    dibujo: `
      <path class="c1" d="M128,180 C126,112 164,88 200,88 C236,88 274,112 272,180 Q200,146 128,180Z"/>
      <path class="c2 trazo" d="M138,136 L152,122 L168,136 L184,122 L200,136 L216,122 L232,136 L248,122 L262,136" fill="none"/>
      <circle class="c2" cx="200" cy="78" r="20"/>
      <path class="c2" d="M120,172 Q200,132 280,172 L284,202 Q200,166 116,202Z"/>
      <path d="M150,162 L148,186 M176,154 L175,178 M200,152 V176 M224,154 L225,178 M250,162 L252,186" fill="none" stroke-width="4"/>`,
  },
  lazo: {
    nombre: "Lacito",
    capa: "cabeza",
    frase: "¿Me veo bonita? ¡Pío! 🎀",
    colores: [["#ff5d8f", "#ffd1e0"], ["#e23b57", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#b48cf2", "#fff3c4"]],
    dibujo: `
      <g transform="rotate(14 246 160)"><path class="c1" d="M246,160 C224,128 194,120 190,136 V184 C194,200 224,192 246,160 C268,128 298,120 302,136 V184 C298,200 268,192 246,160Z"/>
      <g class="c2" stroke="none"><circle cx="206" cy="148" r="5"/><circle cx="208" cy="172" r="5"/><circle cx="286" cy="148" r="5"/><circle cx="284" cy="172" r="5"/></g>
      <rect class="c1" x="233" y="144" width="26" height="32" rx="9"/></g>`,
  },
  rayas: {
    nombre: "Polo a rayas",
    capa: "sueter",
    frase: "¡Combina con todo! ¿O no? 👕",
    colores: [["#ffffff", "#5b7be0"], ["#ffffff", "#e23b57"], ["#ffe08a", "#ff8a3d"], ["#ffd1e0", "#ff5d8f"]],
    icono: `
      <path class="c1" d="M66,8 L22,28 L4,72 L40,86 L50,70 V150 H150 V70 L160,86 L196,72 L178,28 L134,8 Q100,34 66,8Z"/>
      <path class="c2 trazo" d="M54,62 H146 M54,90 H146 M54,118 H146" fill="none" stroke-width="12"/>`,
    dibujo: `
      <path class="c1" d="${CUERPO}"/>
      <path class="c2 trazo" d="M98,358 Q200,384 302,358 M113,381 Q200,404 287,381 M144,403 Q200,416 256,403" fill="none" stroke-width="10"/>
      <path d="${CUERPO}" fill="none"/>`,
  },
  overol: {
    nombre: "Overol",
    capa: "sueter",
    frase: "¡Tiene bolsillo! ¿Qué guardé ahí? 👖",
    colores: [["#4f7fd1", "#ffd23f"], ["#e07a9b", "#ffffff"], ["#5aa469", "#ffe08a"], ["#8a5a3a", "#ffd23f"]],
    dibujo: `
      <path class="c1" d="M81,340 Q112,350 136,352 L130,308 H150 L156,336 H244 L250,308 H270 L264,352 Q288,350 319,340 A125,130 0 0 1 81,340Z"/>
      <path class="c1" d="M172,356 H228 V382 Q200,398 172,382Z"/>
      <circle class="c2" cx="146" cy="340" r="8"/><circle class="c2" cx="254" cy="340" r="8"/>
      <path class="c2" d="M200,380 C187,370 190,361 200,367 C210,361 213,370 200,380Z" stroke="none"/>`,
  },
  vestido: {
    nombre: "Faldita",
    capa: "sueter",
    frase: "¡Da vueltas! ¡Uy, me mareé! 👗",
    colores: [["#ff8fb8", "#ffffff"], ["#ffd23f", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#e23b57", "#ffe08a"]],
    dibujo: `
      <path class="c1" d="M84,332 Q200,364 316,332 L346,420 Q322,444 298,426 Q274,448 249,430 Q225,450 200,432 Q175,450 151,430 Q126,448 102,426 Q78,444 54,420Z"/>
      <path class="c2" d="M84,332 Q200,364 316,332 L321,348 Q200,382 79,348Z"/>
      <g class="c2" stroke="none"><circle cx="104" cy="386" r="7"/><circle cx="142" cy="396" r="7"/><circle cx="180" cy="388" r="7"/><circle cx="220" cy="402" r="7"/><circle cx="258" cy="390" r="7"/><circle cx="298" cy="386" r="7"/><circle cx="122" cy="414" r="6"/><circle cx="278" cy="414" r="6"/></g>`,
  },
  medias: {
    nombre: "Medias de abejita",
    capa: "medias",
    frase: "¡Bzz! ¡Encontré las dos medias! 🐝",
    colores: [["#ffd23f", "#2b2b3a"], ["#ffffff", "#e23b57"], ["#ffd1e0", "#ff5d8f"], ["#7fd8e8", "#5b7be0"]],
    dibujo: espejo(`
      <path class="c1" d="M151,402 H179 V474 H136 Q126,474 128,461 Q132,449 151,447Z"/>
      <path class="c2" d="M151,421 H179 V430 H151Z M151,439 H179 V448 H151Z M150,448 H160 V474 H150Z M136,474 Q126,474 128,461 Q130,454 139,450 V474Z" stroke="none"/>
      <path d="M151,402 H179 V474 H136 Q126,474 128,461 Q132,449 151,447Z" fill="none"/>`),
  },
  impermeable: {
    nombre: "Botas de lluvia",
    capa: "botas",
    frase: "¡Splash! Olvidé el paraguas ☔",
    colores: [["#ffd23f", "#ff8a3d"], ["#e23b57", "#ffffff"], ["#5b7be0", "#7fd8e8"], ["#ff8fb8", "#ffffff"]],
    dibujo: espejo(`
      <path class="c1" d="M146,414 H186 V474 H130 Q120,474 122,461 Q126,449 146,447Z"/>
      <path class="c2" d="M144,412 H188 V424 H144Z M122,464 H186 V474 H130 Q122,474 122,464Z"/>`),
  },
  mochila: {
    nombre: "Mochila",
    capa: "espalda",
    frase: "¡Llevo todo! Menos la tarea... 🎒",
    colores: [["#e23b57", "#ffd23f"], ["#5b7be0", "#ffffff"], ["#ff8fb8", "#ffffff"], ["#5aa469", "#ffe08a"]],
    icono: `
      <path d="M70,24 C70,-4 130,-4 130,24" fill="none" stroke-width="9"/>
      <rect class="c1" x="30" y="18" width="140" height="150" rx="36"/>
      <rect class="c2" x="50" y="92" width="100" height="58" rx="14"/><path d="M50,112 H150" fill="none"/>`,
    dibujo: `
      <rect class="c1" x="48" y="226" width="304" height="196" rx="52"/>
      <rect class="c2" x="40" y="330" width="42" height="70" rx="14"/><rect class="c2" x="318" y="330" width="42" height="70" rx="14"/>`,
  },
  globito: {
    nombre: "Globo",
    capa: "mano",
    frase: "¡No lo sueltes! ¿O ya lo solté? 🎈",
    colores: [["#ff5d73", "#ffffff"], ["#7fd8e8", "#ffffff"], ["#ffd23f", "#ffffff"], ["#b48cf2", "#ffffff"]],
    dibujo: `
      <path d="M350,388 C338,350 372,320 364,268" fill="none" stroke-width="4"/>
      <path class="c1" d="M364,262 C330,240 318,206 328,180 C338,154 390,154 400,180 C410,206 398,240 364,262 L356,274 H372Z"/>
      <path class="c2 trazo" d="M342,204 Q342,186 354,180" fill="none" stroke-width="6" stroke-linecap="round"/>`,
  },
  florcita: {
    nombre: "Ramito de flores",
    capa: "mano",
    frase: "¡Son para ti! No lo olvidé 💐",
    colores: [["#ff8fb8", "#ffd23f"], ["#ffffff", "#ffd23f"], ["#b48cf2", "#fff3c4"], ["#ff6b5e", "#ffe08a"]],
    dibujo: `
      <path d="M352,400 L340,322 M352,400 L366,306 M352,400 L392,330" fill="none" stroke="#2f7a4f" stroke-width="7"/>
      ${flor(338, 318, 12)}${flor(394, 326, 12)}${flor(366, 300, 13)}
      <path d="M326,346 L398,352 L360,414 H344Z" fill="#fff3c4"/>`,
  },
});

// ====== Disfraces originales: Capitán Relámpago, inventor y perrito ======
const RAYO = "M210,346 L176,382 H196 L186,412 L226,374 H205 L218,346Z";

Object.assign(PRENDAS, {
  antifaz: {
    nombre: "Antifaz del Capitán Relámpago",
    capa: "ojos",
    frase: "¡Capitán Relámpago! ¿A quién salvo? ⚡",
    colores: [["#17a398", "#ffb627"], ["#8a63d2", "#a6e07a"], ["#ff8a3d", "#fff3c4"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      <path class="c1" fill-rule="evenodd" d="M200,226 C176,208 130,204 84,186 C92,214 96,232 104,252 C112,284 176,290 200,258 C224,290 288,284 296,252 C304,232 308,214 316,186 C270,204 224,208 200,226Z M181,248 a23,21 0 1 0 -46,0 a23,21 0 1 0 46,0Z M265,248 a23,21 0 1 0 -46,0 a23,21 0 1 0 46,0Z"/>
      <path class="c2" d="M206,204 L186,230 H198 L192,250 L216,222 H203 L212,204Z" stroke-width="4"/>`,
  },
  relampago: {
    nombre: "Traje del Capitán Relámpago",
    capa: "sueter",
    frase: "¡Más rápido que mi memoria! ⚡",
    colores: [["#17a398", "#ffb627"], ["#8a63d2", "#a6e07a"], ["#ff8a3d", "#fff3c4"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      <path class="c1" d="${CUERPO}"/>
      <path class="c2 trazo" d="M112,350 L134,372 L122,390 M288,350 L266,372 L278,390" fill="none" stroke-width="8"/>
      <path class="c2" d="${RAYO}" stroke-width="5"/>`,
  },
  inventor: {
    nombre: "Casco de inventor",
    capa: "cabeza",
    frase: "¡Inventé algo! ¿Para qué servía? 💡",
    colores: [["#b5653a", "#a6e07a"], ["#5aa469", "#ffd1e0"], ["#8a63d2", "#ffe08a"], ["#e07a9b", "#d8f5fa"]],
    dibujo: `
      <path d="M200,100 V74" fill="none"/>
      <path d="M186,70 C176,40 224,40 214,70 L210,80 H190Z" fill="#ffe98a"/>
      <path class="c1" d="M112,204 C108,130 152,98 200,98 C248,98 292,130 288,204 Q200,160 112,204Z"/>
      <path d="M116,184 Q200,142 284,184" fill="none" stroke-width="16"/>
      <path d="M154,190 L146,132 L188,122 L192,172Z M246,190 L254,132 L212,122 L208,172Z" fill="#d9a520"/>
      <path class="c2" d="M162,174 L157,142 L179,136 L182,164Z M238,174 L243,142 L221,136 L218,164Z" stroke-width="4"/>`,
  },
  delantal: {
    nombre: "Delantal de inventor",
    capa: "sueter",
    frase: "¡Traigo herramientas! Menos una... 🔧",
    colores: [["#f2e3c6", "#b5653a"], ["#d8f5fa", "#5aa469"], ["#e2d3ff", "#8a63d2"], ["#ffe3ea", "#e07a9b"]],
    dibujo: `
      <path class="c2" d="M80,326 Q200,358 320,326 L317,344 Q200,376 83,344Z"/>
      <path class="c1" d="M126,346 Q200,364 274,346 L268,394 Q200,440 132,394Z"/>
      <path d="M176,384 V360 M224,384 V358" fill="none" stroke-width="9" stroke-linecap="round"/>
      <circle cx="224" cy="358" r="8" fill="#c3cbdc" stroke-width="4"/>
      <path class="c2" d="M154,378 H246 L240,408 Q200,420 160,408Z"/>
      <path d="M200,380 V412" fill="none" stroke-width="4"/>`,
  },
  perrito: {
    nombre: "Gorro de perrito",
    capa: "cabeza",
    frase: "¡Guau! ¿Dónde enterré mi hueso? 🐶",
    colores: [["#d99a5b", "#8a4f2d"], ["#a9b4cc", "#5a6480"], ["#fff3c4", "#e07320"], ["#ffb3cf", "#b48cf2"]],
    dibujo: `
      ${CAPUCHA}
      <path class="c2" d="M216,153 C248,157 274,174 292,198 C262,202 220,192 216,153Z" stroke="none"/>
      <path d="M82,240 A125,133 0 0 1 318,240 Q292,198 200,194 Q108,198 82,240Z" fill="none"/>
      ${espejo(`<path class="c2" d="M126,136 C84,120 44,160 42,214 C40,254 72,264 88,238 C100,214 112,180 126,136Z"/>`)}`,
  },
  huesito: {
    nombre: "Collar con huesito",
    capa: "bufanda",
    frase: "¡Aquí dice mi nombre! Qué alivio 🦴",
    colores: [["#17a398", "#ffffff"], ["#8a63d2", "#ffd1e0"], ["#ff8a3d", "#ffffff"], ["#ff8fb8", "#ffffff"]],
    dibujo: `
      <path class="c1" d="M76,308 Q200,352 324,308 Q330,318 325,328 Q200,374 75,328 Q70,318 76,308Z"/>
      <circle cx="200" cy="350" r="7" fill="#c3cbdc" stroke-width="4"/>
      <path class="c2" d="M180,362 H220 C222,348 242,350 240,364 C252,370 244,386 232,382 C226,390 220,386 220,378 H180 C180,386 174,390 168,382 C156,386 148,370 160,364 C158,350 178,348 180,362Z" stroke-width="5"/>`,
  },
});

// ====== Disfraz de conejo: combina con las orejitas de ropa.js ======
const COLORES_CONEJO = [["#ffffff", "#ffb3cf"], ["#c9a07a", "#ffe3c4"], ["#ffb3cf", "#ffffff"], ["#a9b4cc", "#ffffff"]];

Object.assign(PRENDAS, {
  trajeconejo: {
    nombre: "Traje de conejo",
    capa: "sueter",
    frase: "¡Qué peludito! ¿Siempre fui así? 🐰",
    colores: COLORES_CONEJO,
    dibujo: `
      <path class="c1" d="${CUERPO}"/>
      <path class="c2" d="M150,352 Q200,362 250,352 C262,384 236,410 200,410 C164,410 138,384 150,352Z" stroke="none"/>
      <path class="c1" d="M78,322 Q90,316 100,328 Q114,322 124,335 Q138,329 149,340 Q162,334 174,343 Q187,336 200,344 Q213,336 226,343 Q238,334 251,340 Q262,329 276,335 Q286,322 300,328 Q310,316 322,322 Q332,336 318,344 Q308,356 294,350 Q284,362 270,356 Q258,367 244,360 Q232,370 220,362 Q210,371 200,363 Q190,371 180,362 Q168,370 156,360 Q142,367 130,356 Q116,362 106,350 Q92,356 82,344 Q68,336 78,322Z"/>`,
  },
  patitasconejo: {
    nombre: "Patitas de conejo",
    capa: "botas",
    frase: "¡Salto, salto! ¿A dónde iba? 🐾",
    colores: COLORES_CONEJO,
    dibujo: espejo(`
      <path class="c1" d="M150,408 H180 V446 C194,456 192,476 176,476 H122 C102,476 102,450 124,446 Q142,444 150,434Z"/>
      <g class="c2" stroke="none"><ellipse cx="146" cy="464" rx="13" ry="7"/><circle cx="121" cy="462" r="4.5"/><circle cx="128" cy="454" r="4.5"/><circle cx="139" cy="451" r="4.5"/></g>`),
  },
  dientitos: {
    nombre: "Dientitos y bigotes",
    capa: "cara",
    frase: "¡Ñam ñam! ¿Los pollitos tienen dientes? 🦷",
    colores: [["#ffffff", "#ff8fb8"], ["#ffffff", "#8a4f2d"], ["#ffffff", "#e23b57"], ["#ffffff", "#5a6480"]],
    dibujo: `
      <path d="M150,284 L104,278 M150,294 L102,298 M154,304 L110,316 M250,284 L296,278 M250,294 L298,298 M246,304 L290,316" fill="none" stroke-width="4" stroke-linecap="round"/>
      <path class="c1" d="M186,288 H214 V308 Q214,314 208,314 H192 Q186,314 186,308Z" stroke-width="5"/>
      <path d="M200,288 V313" fill="none" stroke-width="4"/>
      <path class="c2" d="M200,272 C186,264 186,252 200,254 C214,252 214,264 200,272Z" stroke-width="4"/>`,
  },
  zanahoria: {
    nombre: "Zanahoria",
    capa: "mano",
    frase: "¡Mi merienda! ¿Ya la mordí? 🥕",
    colores: [["#ff8a3d", "#5aa469"], ["#b48cf2", "#5aa469"], ["#ffd23f", "#2f9e6e"], ["#ff6b5e", "#a6e07a"]],
    dibujo: `
      <g transform="rotate(18 352 360)">
      <path class="c2" d="M350,308 C326,298 318,274 326,264 C340,268 346,280 348,292 C342,270 346,250 354,244 C364,252 366,272 360,292 C364,278 374,268 386,266 C390,280 378,300 358,308Z"/>
      <path class="c1" d="M326,320 C326,300 380,300 380,320 C380,356 366,402 353,420 C340,402 326,356 326,320Z"/>
      <path d="M328,336 H346 M378,352 H362 M334,370 H348" fill="none" stroke-width="4" stroke-linecap="round"/></g>`,
  },
});

// ====== Pestañas del ropero: qué hay en cada una y en qué orden ======
const GRUPOS = {
  ropita: [
    "gorra", "lazo", "medias", "rayas", "bufanda", "anteojos", "tenis", "overol", "lana", "orejeras", "vestido", "mochila",
    "oscuros", "globito", "boina", "panuelo", "audifonos", "botas", "florcita", "flores", "impermeable", "lentes", "mono",
  ],
  disfraz: [
    "conejo", "trajeconejo", "patitasconejo", "dientitos", "zanahoria",
    "antifaz", "relampago", "inventor", "delantal", "perrito", "huesito",
    "corona", "capa", "varita", "mago", "astronauta", "ranita", "pirata", "parche", "tutu", "alitas",
    "unicornio", "dino", "osito", "gatito", "antenas", "abeja", "vaquero", "chef", "bigote", "esmoquin", "microfono",
    "murcielago", "hawaiano", "flotador", "aletas",
  ],
  navidad: ["gorro", "cuernos", "sueter", "duende", "barba", "nariz", "estrellita", "baston", "cascabel"],
};
