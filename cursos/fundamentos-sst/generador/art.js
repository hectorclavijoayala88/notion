// Ilustraciones vectoriales planas con la paleta #HablemosClarodeSST
const C = {
  navy: "#1A2B4A", orange: "#E85D26", bone: "#F5F3EF", sky: "#5B8DB8",
  coal: "#2C2C2C", gray: "#9AA5B4", white: "#FFFFFF", skin: "#C98E6B", skin2: "#A8704F",
  light: "#DCE6F0",
};
const svg = (w, h, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`;

// Persona plana: (cx, base y), escala, colores
function person(cx, y, s = 1, o = {}) {
  const helmet = o.helmet || C.orange, shirt = o.shirt || C.navy, skin = o.skin || C.skin,
    vest = o.vest !== false, pants = o.pants || C.coal;
  const k = (v) => v * s;
  let b = `<g transform="translate(${cx},${y})">`;
  // piernas
  b += `<rect x="${k(-26)}" y="${k(-120)}" width="${k(22)}" height="${k(120)}" rx="${k(6)}" fill="${pants}"/>`;
  b += `<rect x="${k(4)}" y="${k(-120)}" width="${k(22)}" height="${k(120)}" rx="${k(6)}" fill="${pants}"/>`;
  b += `<rect x="${k(-30)}" y="${k(-10)}" width="${k(30)}" height="${k(12)}" rx="${k(5)}" fill="${C.coal}"/>`;
  b += `<rect x="${k(2)}" y="${k(-10)}" width="${k(30)}" height="${k(12)}" rx="${k(5)}" fill="${C.coal}"/>`;
  // torso
  b += `<rect x="${k(-40)}" y="${k(-250)}" width="${k(80)}" height="${k(140)}" rx="${k(22)}" fill="${shirt}"/>`;
  if (vest) {
    b += `<path d="M${k(-40)},${k(-225)} L${k(-12)},${k(-250)} L${k(-12)},${k(-110)} L${k(-40)},${k(-110)} Z" fill="${C.orange}"/>`;
    b += `<path d="M${k(40)},${k(-225)} L${k(12)},${k(-250)} L${k(12)},${k(-110)} L${k(40)},${k(-110)} Z" fill="${C.orange}"/>`;
    b += `<rect x="${k(-40)}" y="${k(-165)}" width="${k(28)}" height="${k(7)}" fill="${C.bone}"/>`;
    b += `<rect x="${k(12)}" y="${k(-165)}" width="${k(28)}" height="${k(7)}" fill="${C.bone}"/>`;
  }
  // brazos
  const armL = o.armUp ? `<rect x="${k(-58)}" y="${k(-330)}" width="${k(20)}" height="${k(100)}" rx="${k(10)}" fill="${shirt}"/><circle cx="${k(-48)}" cy="${k(-335)}" r="${k(11)}" fill="${skin}"/>`
    : `<rect x="${k(-58)}" y="${k(-240)}" width="${k(20)}" height="${k(110)}" rx="${k(10)}" fill="${shirt}"/><circle cx="${k(-48)}" cy="${k(-128)}" r="${k(11)}" fill="${skin}"/>`;
  b += armL;
  b += `<rect x="${k(38)}" y="${k(-240)}" width="${k(20)}" height="${k(110)}" rx="${k(10)}" fill="${shirt}"/><circle cx="${k(48)}" cy="${k(-128)}" r="${k(11)}" fill="${skin}"/>`;
  if (o.clipboard) b += `<rect x="${k(44)}" y="${k(-175)}" width="${k(40)}" height="${k(52)}" rx="${k(4)}" fill="${C.bone}" stroke="${C.coal}" stroke-width="${k(3)}"/><rect x="${k(52)}" y="${k(-162)}" width="${k(24)}" height="${k(4)}" fill="${C.gray}"/><rect x="${k(52)}" y="${k(-150)}" width="${k(24)}" height="${k(4)}" fill="${C.gray}"/><rect x="${k(52)}" y="${k(-138)}" width="${k(16)}" height="${k(4)}" fill="${C.gray}"/>`;
  // cuello y cabeza
  b += `<rect x="${k(-9)}" y="${k(-268)}" width="${k(18)}" height="${k(22)}" fill="${skin}"/>`;
  b += `<circle cx="0" cy="${k(-298)}" r="${k(32)}" fill="${skin}"/>`;
  b += `<circle cx="${k(-11)}" cy="${k(-298)}" r="${k(3.5)}" fill="${C.coal}"/><circle cx="${k(11)}" cy="${k(-298)}" r="${k(3.5)}" fill="${C.coal}"/>`;
  b += `<path d="M${k(-10)},${k(-282)} Q0,${k(-274)} ${k(10)},${k(-282)}" stroke="${C.coal}" stroke-width="${k(3)}" fill="none" stroke-linecap="round"/>`;
  if (o.glasses) b += `<rect x="${k(-24)}" y="${k(-306)}" width="${k(48)}" height="${k(14)}" rx="${k(6)}" fill="${C.sky}" opacity="0.55" stroke="${C.coal}" stroke-width="${k(2)}"/>`;
  // casco
  if (helmet !== "none") {
    b += `<path d="M${k(-36)},${k(-305)} A${k(36)},${k(36)} 0 0 1 ${k(36)},${k(-305)} Z" fill="${helmet}"/>`;
    b += `<rect x="${k(-44)}" y="${k(-310)}" width="${k(88)}" height="${k(9)}" rx="${k(4)}" fill="${helmet}"/>`;
    b += `<rect x="${k(-5)}" y="${k(-340)}" width="${k(10)}" height="${k(32)}" rx="${k(4)}" fill="${C.bone}" opacity="0.35"/>`;
  } else {
    b += `<path d="M${k(-33)},${k(-300)} A${k(33)},${k(33)} 0 0 1 ${k(33)},${k(-300)} Q0,${k(-318)} ${k(-33)},${k(-300)}Z" fill="${C.coal}"/>`;
  }
  b += `</g>`;
  return b;
}

// 1. Portada: trabajador con EPP + planta
function cover() {
  let b = `<rect width="900" height="900" fill="${C.navy}"/>`;
  b += `<circle cx="450" cy="470" r="360" fill="${C.sky}" opacity="0.18"/>`;
  b += `<circle cx="450" cy="470" r="270" fill="${C.sky}" opacity="0.22"/>`;
  // planta de fondo
  b += `<g opacity="0.55">`;
  b += `<rect x="90" y="470" width="200" height="300" fill="${C.sky}"/><rect x="130" y="330" width="34" height="150" fill="${C.sky}"/><rect x="200" y="380" width="34" height="100" fill="${C.sky}"/>`;
  b += `<rect x="610" y="430" width="220" height="340" fill="${C.sky}"/><path d="M610,430 L670,380 L730,430 L790,380 L830,430 Z" fill="${C.sky}"/>`;
  for (let i = 0; i < 4; i++) b += `<rect x="${630 + i * 50}" y="480" width="28" height="40" fill="${C.navy}" opacity="0.6"/>`;
  for (let i = 0; i < 3; i++) b += `<rect x="${110 + i * 60}" y="520" width="34" height="44" fill="${C.navy}" opacity="0.6"/>`;
  b += `</g>`;
  b += `<rect x="0" y="770" width="900" height="130" fill="${C.coal}" opacity="0.5"/>`;
  b += person(450, 800, 1.95, { glasses: true, clipboard: true });
  return svg(900, 900, b);
}

// 2. Revolución industrial: fábrica humeante
function factory() {
  let b = `<rect width="900" height="600" fill="${C.bone}"/>`;
  b += `<circle cx="740" cy="120" r="60" fill="${C.orange}" opacity="0.85"/>`;
  // humo
  const smoke = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="${C.gray}" opacity="0.55"/><circle cx="${x + 40}" cy="${y - 30}" r="48" fill="${C.gray}" opacity="0.45"/><circle cx="${x + 95}" cy="${y - 55}" r="58" fill="${C.gray}" opacity="0.35"/>`;
  b += smoke(170, 150) + smoke(330, 110) + smoke(480, 170);
  b += `<rect x="140" y="170" width="50" height="230" fill="${C.coal}"/><rect x="300" y="130" width="54" height="270" fill="${C.coal}"/><rect x="455" y="190" width="48" height="210" fill="${C.coal}"/>`;
  b += `<path d="M60,400 L60,300 L200,360 L200,300 L340,360 L340,300 L480,360 L480,300 L620,360 L620,300 L760,360 L760,400 Z" fill="${C.navy}"/>`;
  b += `<rect x="60" y="395" width="780" height="150" fill="${C.navy}"/>`;
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) b += `<rect x="${95 + i * 82}" y="${420 + r * 60}" width="44" height="38" fill="${C.orange}" opacity="${0.55 + ((i + r) % 3) * 0.15}"/>`;
  // engranaje
  b += `<g transform="translate(800,470)"><circle r="52" fill="${C.sky}"/><circle r="20" fill="${C.bone}"/>`;
  for (let i = 0; i < 8; i++) b += `<rect x="-11" y="-70" width="22" height="26" fill="${C.sky}" transform="rotate(${i * 45})"/>`;
  b += `</g>`;
  b += `<rect x="0" y="545" width="900" height="55" fill="${C.coal}"/>`;
  return svg(900, 600, b);
}

// 3. Cuasi-accidente: grúa con carga que cae cerca de un trabajador
function nearMiss() {
  let b = `<rect width="900" height="700" fill="${C.bone}"/>`;
  // grúa
  b += `<rect x="120" y="120" width="40" height="500" fill="${C.navy}"/>`;
  for (let i = 0; i < 9; i++) b += `<line x1="120" y1="${140 + i * 52}" x2="160" y2="${190 + i * 52}" stroke="${C.sky}" stroke-width="6"/>`;
  b += `<rect x="100" y="100" width="640" height="34" fill="${C.navy}"/>`;
  for (let i = 0; i < 12; i++) b += `<line x1="${110 + i * 52}" y1="104" x2="${150 + i * 52}" y2="130" stroke="${C.sky}" stroke-width="5"/>`;
  b += `<rect x="60" y="134" width="70" height="60" fill="${C.coal}"/>`;
  // cable roto
  b += `<line x1="560" y1="134" x2="560" y2="250" stroke="${C.coal}" stroke-width="5"/>`;
  b += `<path d="M548,250 l12,18 l12,-18" stroke="${C.coal}" stroke-width="5" fill="none"/>`;
  b += `<path d="M556,282 l-14,14 M564,282 l14,14" stroke="${C.orange}" stroke-width="5"/>`;
  // carga cayendo
  b += `<g transform="rotate(12 560 470)"><rect x="480" y="410" width="160" height="110" fill="${C.orange}"/><rect x="480" y="440" width="160" height="10" fill="${C.navy}" opacity="0.4"/><rect x="480" y="480" width="160" height="10" fill="${C.navy}" opacity="0.4"/></g>`;
  // líneas de movimiento
  for (let i = 0; i < 3; i++) b += `<line x1="${505 + i * 50}" y1="330" x2="${505 + i * 50}" y2="390" stroke="${C.gray}" stroke-width="6" stroke-linecap="round"/>`;
  // impacto
  b += `<ellipse cx="560" cy="625" rx="110" ry="14" fill="${C.coal}" opacity="0.25"/>`;
  b += `<rect x="0" y="630" width="900" height="70" fill="${C.coal}"/>`;
  // trabajador
  b += person(770, 632, 1.0, { glasses: true, armUp: true });
  // cota 1 m
  b += `<line x1="650" y1="600" x2="738" y2="600" stroke="${C.navy}" stroke-width="4"/><path d="M650,592 v16 M738,592 v16" stroke="${C.navy}" stroke-width="4"/>`;
  b += `<text x="694" y="588" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="26" fill="${C.navy}">1 m</text>`;
  return svg(900, 700, b);
}

// 4. Caso troqueladora
function press() {
  let b = `<rect width="900" height="700" fill="${C.bone}"/>`;
  b += `<rect x="0" y="620" width="900" height="80" fill="${C.coal}"/>`;
  // máquina
  b += `<rect x="150" y="80" width="380" height="80" rx="10" fill="${C.navy}"/>`;
  b += `<rect x="170" y="160" width="50" height="320" fill="${C.navy}"/><rect x="460" y="160" width="50" height="320" fill="${C.navy}"/>`;
  b += `<rect x="260" y="160" width="160" height="40" fill="${C.sky}"/><rect x="300" y="200" width="80" height="120" fill="${C.gray}"/>`;
  b += `<rect x="250" y="320" width="180" height="30" fill="${C.coal}"/>`;
  b += `<rect x="130" y="480" width="420" height="140" rx="8" fill="${C.navy}"/>`;
  b += `<rect x="230" y="420" width="220" height="60" fill="${C.sky}"/>`;
  // material atascado
  b += `<rect x="290" y="400" width="140" height="22" fill="${C.orange}" transform="rotate(-8 360 410)"/>`;
  // guarda rota (punteada)
  b += `<rect x="225" y="330" width="230" height="160" fill="none" stroke="${C.orange}" stroke-width="6" stroke-dasharray="18 14"/>`;
  b += `<line x1="225" y1="330" x2="455" y2="490" stroke="${C.orange}" stroke-width="6"/>`;
  // mano sin guante
  b += `<g transform="translate(560,400) rotate(-20)"><rect x="-40" y="-14" width="200" height="34" rx="16" fill="${C.navy}"/><ellipse cx="-50" cy="3" rx="34" ry="24" fill="${C.skin}"/>`;
  for (let i = 0; i < 4; i++) b += `<rect x="-112" y="${-15 + i * 10}" width="40" height="9" rx="4.5" fill="${C.skin}"/>`;
  b += `</g>`;
  // señal de advertencia
  b += `<g transform="translate(720,180)"><path d="M0,-90 L90,70 L-90,70 Z" fill="${C.orange}" stroke="${C.navy}" stroke-width="8" stroke-linejoin="round"/><rect x="-9" y="-35" width="18" height="60" rx="8" fill="${C.navy}"/><circle cx="0" cy="45" r="11" fill="${C.navy}"/></g>`;
  // calendario 3 semanas
  b += `<g transform="translate(690,480)"><rect width="150" height="110" rx="10" fill="${C.white}" stroke="${C.navy}" stroke-width="5"/><rect width="150" height="34" rx="10" fill="${C.navy}"/><text x="75" y="88" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="40" fill="${C.orange}">3 sem</text></g>`;
  return svg(900, 700, b);
}

// 5. Profesional SST caminando el proceso con el trabajador
function walkTogether() {
  let b = `<rect width="900" height="700" fill="${C.bone}"/>`;
  b += `<circle cx="450" cy="380" r="300" fill="${C.sky}" opacity="0.2"/>`;
  b += `<rect x="0" y="620" width="900" height="80" fill="${C.coal}"/>`;
  // banda transportadora
  b += `<rect x="560" y="470" width="300" height="26" rx="13" fill="${C.navy}"/><circle cx="580" cy="483" r="10" fill="${C.sky}"/><circle cx="840" cy="483" r="10" fill="${C.sky}"/>`;
  b += `<rect x="600" y="430" width="60" height="40" fill="${C.orange}"/><rect x="700" y="420" width="70" height="50" fill="${C.orange}" opacity="0.8"/>`;
  b += `<rect x="590" y="496" width="16" height="125" fill="${C.navy}"/><rect x="820" y="496" width="16" height="125" fill="${C.navy}"/>`;
  b += person(260, 632, 1.15, { helmet: C.white, shirt: C.sky, vest: false, clipboard: true, glasses: true });
  b += person(440, 632, 1.15, { glasses: true, skin: C.skin2 });
  // globos de diálogo
  b += `<g transform="translate(150,120)"><rect width="150" height="80" rx="20" fill="${C.white}" stroke="${C.navy}" stroke-width="4"/><path d="M60,80 l10,30 l20,-30" fill="${C.white}" stroke="${C.navy}" stroke-width="4"/><text x="75" y="55" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="40" fill="${C.navy}">¿?</text></g>`;
  b += `<g transform="translate(400,100)"><rect width="150" height="80" rx="20" fill="${C.orange}"/><path d="M50,80 l-10,30 l30,-30" fill="${C.orange}"/><circle cx="45" cy="40" r="9" fill="${C.navy}"/><circle cx="75" cy="40" r="9" fill="${C.navy}"/><circle cx="105" cy="40" r="9" fill="${C.navy}"/></g>`;
  return svg(900, 700, b);
}

// 6. Técnico "de la foto" (mito)
function photoMyth() {
  let b = `<rect width="700" height="700" fill="${C.bone}"/>`;
  b += `<rect x="0" y="620" width="700" height="80" fill="${C.coal}"/>`;
  b += person(300, 632, 1.15, { helmet: C.white, shirt: C.gray, vest: false });
  // cámara frente a la cara
  b += `<g transform="translate(300,285)"><rect x="-55" y="-35" width="110" height="70" rx="10" fill="${C.coal}"/><circle r="22" fill="${C.sky}" stroke="${C.bone}" stroke-width="6"/><rect x="-40" y="-48" width="30" height="14" rx="4" fill="${C.coal}"/></g>`;
  // flash
  b += `<path d="M390,250 l40,-20 M392,285 l48,0 M390,318 l40,20" stroke="${C.orange}" stroke-width="8" stroke-linecap="round"/>`;
  // papeles volando
  for (let i = 0; i < 4; i++) b += `<g transform="translate(${470 + (i % 2) * 90},${150 + i * 95}) rotate(${-15 + i * 12})"><rect width="70" height="90" fill="${C.white}" stroke="${C.gray}" stroke-width="4"/><rect x="12" y="18" width="46" height="5" fill="${C.gray}"/><rect x="12" y="34" width="46" height="5" fill="${C.gray}"/><rect x="12" y="50" width="30" height="5" fill="${C.gray}"/></g>`;
  return svg(700, 700, b);
}

// Pirámide (niveles de arriba hacia abajo)
function pyramid(levels, colors) {
  const W = 800, H = 640, n = levels.length;
  let b = ``;
  const lh = H / n;
  for (let i = 0; i < n; i++) {
    const y0 = i * lh, y1 = (i + 1) * lh - 8;
    const w0 = (W * (i * lh)) / H, w1 = (W * ((i + 1) * lh - 8)) / H;
    const x0 = (W - w0) / 2, x1 = (W - w1) / 2;
    b += `<path d="M${x0},${y0} L${x0 + w0},${y0} L${x1 + w1},${y1} L${x1},${y1} Z" fill="${colors[i]}"/>`;
  }
  return svg(W, H, b);
}

// Fichas de dominó cayendo (5)
function dominoes() {
  let b = ``;
  const rots = [52, 38, 22, 8, 0];
  const cols = [C.navy, C.navy, C.sky, C.sky, C.orange];
  for (let i = 0; i < 5; i++) {
    const x = 90 + i * 175;
    b += `<g transform="rotate(${rots[i]} ${x + 70} 400)"><rect x="${x}" y="80" width="70" height="320" rx="10" fill="${cols[i]}"/>`;
    b += `<text x="${x + 35}" y="270" text-anchor="middle" font-family="Montserrat" font-weight="800" font-size="56" fill="${i === 4 ? C.navy : "#FFFFFF"}">${i + 1}</text></g>`;
  }
  b += `<rect x="40" y="400" width="900" height="12" rx="6" fill="${C.coal}"/>`;
  return svg(980, 420, b);
}

// Iceberg: lo visible vs lo invisible
function iceberg() {
  let b = `<rect width="800" height="700" fill="${C.bone}"/>`;
  b += `<rect y="230" width="800" height="470" fill="${C.sky}" opacity="0.35"/>`;
  b += `<path d="M300,230 L370,110 L420,150 L470,90 L520,230 Z" fill="${C.white}" stroke="${C.navy}" stroke-width="5"/>`;
  b += `<path d="M300,230 L520,230 L640,420 L560,620 L250,650 L150,450 Z" fill="${C.navy}" opacity="0.85"/>`;
  b += `<line x1="0" y1="230" x2="800" y2="230" stroke="${C.navy}" stroke-width="4" stroke-dasharray="14 10"/>`;
  return svg(800, 700, b);
}

module.exports = { cover, factory, nearMiss, press, walkTogether, photoMyth, pyramid, dominoes, iceberg, C };
