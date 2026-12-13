// Módulo 4 — Presentación con marca #HablemosClarodeSST
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");
const A = require("./art");

const P = { navy: "1A2B4A", orange: "E85D26", bone: "F5F3EF", sky: "5B8DB8", coal: "2C2C2C", gray: "9AA5B4", white: "FFFFFF" };
const HF = "Montserrat", BF = "Montserrat", QF = "Playfair Display";
const W = 13.333, H = 7.5;

const png = async (svgStr, w) => "data:image/png;base64," + (await sharp(Buffer.from(svgStr), { density: 200 }).resize(w).png().toBuffer()).toString("base64");
const pngFit = async (svgStr, w, ar) => "data:image/png;base64," + (await sharp(Buffer.from(svgStr), { density: 200 }).resize(w, Math.round(w / ar), { fit: "cover" }).png().toBuffer()).toString("base64");
const photo = async (file, wIn, hIn, pos = "centre", px = 1600) => {
  const w = Math.min(px, 1600), h = Math.round((w * hIn) / wIn);
  return "data:image/jpeg;base64," + (await sharp(require("path").join(__dirname, "img", file)).resize(w, h, { fit: "cover", position: pos }).jpeg({ quality: 86 }).toBuffer()).toString("base64");
};
const icon = async (name, color, size = 256) => {
  const I = fa[name]; if (!I) throw new Error("Icono no existe: " + name);
  const s = RDS.renderToStaticMarkup(React.createElement(I, { color: "#" + color, size: String(size) }));
  return png(s, size);
};

// Logo HC (círculo navy con borde, H en navy y C en naranja sobre hueso)
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><circle cx="200" cy="200" r="190" fill="#F5F3EF" stroke="#E85D26" stroke-width="10"/><circle cx="200" cy="200" r="165" fill="none" stroke="#1A2B4A" stroke-width="3"/><text x="200" y="245" text-anchor="middle" font-family="Playfair Display" font-style="italic" font-weight="700" font-size="140"><tspan fill="#1A2B4A">H</tspan><tspan fill="#E85D26">C</tspan></text></svg>`;

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = "Ing. Héctor Clavijo Ayala";
  pres.title = "Módulo 4 — Higiene industrial";

  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/H1.png", 5.933, 7.5, "centre", 642),
    d1: await photo("canva/H2.png", 6.0, 7.5, "centre", 900),
    d2: await photo("canva/H3.png", 6.0, 7.5, "centre", 900),
    d3: await photo("canva/H4_div.png", 6.0, 7.5, "centre", 722),
    d4: await photo("canva/H5.png", 6.0, 7.5, "centre", 900),
    caseImg: await photo("canva/H6.png", 4.6, 3.45),
  };
  const ic = {};
  const need = {
    FaRulerCombined: P.orange, FaVolumeUp: P.orange, FaFlask: P.orange, FaBiohazard: P.orange, FaMicroscope: P.orange, FaStethoscope: P.orange, FaClipboardList: P.orange,
    FaQuoteLeft: P.orange, FaArrowRight: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaCalculator: P.orange, FaLightbulb: P.orange, FaFire: P.orange,
    FaSearch: P.navy, FaEye: P.navy, FaChartBar: P.navy, FaShieldAlt: P.navy, FaCheck: P.navy, FaWaveSquare: P.navy, FaSun: P.navy,
    FaThermometerHalf: P.navy, FaRadiationAlt: P.navy, FaWind: P.navy, FaCloud: P.navy, FaSmog: P.navy, FaTint: P.navy, FaSprayCan: P.navy,
    FaLungs: P.navy, FaHandPaper: P.navy, FaUtensils: P.navy, FaSyringe: P.navy, FaFileAlt: P.navy, FaLock: P.navy, FaUserMd: P.navy,
    FaHeadphones: P.navy, FaIndustry: P.navy, FaExclamationTriangle: P.navy, FaVial: P.navy, FaHeartbeat: P.navy, FaUserShield: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaLungsW = await icon("FaLungs", P.white);
  ic.FaLockW = await icon("FaLock", P.white);
  // ---------- helpers ----------
  let n = 0;
  const footer = (s, dark = false, fx = 0.6) => {
    n++;
    s.addText([{ text: "Ing. Héctor Clavijo  ", options: { bold: true } }, { text: "·  #HablemosClarodeSST", options: { color: P.orange } }],
      { x: fx, y: 7.0, w: 6, h: 0.3, fontFace: BF, fontSize: 9, color: dark ? P.gray : P.navy, margin: 0 });
    s.addText(String(n).padStart(2, "0"), { x: W - 1.2, y: 7.0, w: 0.6, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: dark ? P.gray : P.navy, align: "right", margin: 0 });
  };
  const kicker = (s, t, color = P.orange) =>
    s.addText(t.toUpperCase(), { x: 0.6, y: 0.4, w: 9, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color, charSpacing: 4, margin: 0 });
  const title = (s, t, o = {}) =>
    s.addText(t, { x: 0.6, y: 0.72, w: o.w || 12, h: o.h || 0.8, fontFace: HF, bold: true, fontSize: o.size || 30, color: o.color || P.navy, margin: 0, valign: "top" });
  const credit = (s, t, x, y, w, dark = true) =>
    s.addText(t, { x, y, w, h: 0.25, fontFace: BF, fontSize: 8, italic: true, color: dark ? "FFFFFF" : "6B7686", margin: [0, 4, 0, 4], fill: dark ? { color: P.navy, transparency: 30 } : undefined, align: "right" });
  const bg = (s, c) => (s.background = { color: c });
  const circleIcon = (s, key, x, y, d, fill) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill } });
    s.addImage({ data: ic[key], x: x + d * 0.25, y: y + d * 0.25, w: d * 0.5, h: d * 0.5 });
  };
  const source = (s, t, dark = false) =>
    s.addText(t, { x: 0.6, y: 6.55, w: 12, h: 0.3, fontFace: BF, fontSize: 9, italic: true, color: dark ? P.gray : "6B7686", margin: 0 });
  const dividers = [];
  const divider = (num, name, sub, photoKey, cap) => {
    const s = pres.addSlide(); bg(s, P.navy);
    s.addImage({ data: ph[photoKey], x: 7.333, y: 0, w: 6.0, h: 7.5 });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.333, y: 0, w: 6.0, h: 7.5, fill: { color: P.navy, transparency: 70 } });
    s.addShape(pres.shapes.RECTANGLE, { x: 7.333, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
    s.addText(num, { x: 0.6, y: 0.9, w: 6.5, h: 3.2, fontFace: HF, bold: true, fontSize: 200, color: P.orange, margin: 0, valign: "middle" });
    s.addText(name, { x: 0.6, y: 4.2, w: 6.5, h: 1.3, fontFace: HF, bold: true, fontSize: 36, color: P.white, margin: 0, valign: "top" });
    s.addText(sub, { x: 0.6, y: 5.5, w: 6.5, h: 0.8, fontFace: QF, italic: true, fontSize: 20, color: P.gray, margin: 0, valign: "top" });
    credit(s, cap, 7.6, 6.65, 5.5);
    footer(s, true);
    dividers.push(n);
    return s;
  };

  const card = (s, x, y, w, h, fill, r = 0.12) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, fill: { color: fill }, rectRadius: r });
  const badge = (s, t, x, y, d, fill = P.orange, color = P.navy, size = 13) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill } });
    s.addText(t, { x, y, w: d, h: d, fontFace: HF, bold: true, fontSize: size, color, align: "center", valign: "middle", margin: 0 });
  };
  const tbl = (s, head, body, o) => {
    const h = head.map((t, j) => ({ text: t, options: { bold: true, color: P.white, fill: { color: P.navy }, fontFace: HF, fontSize: o.hs || 12, align: j === 0 ? "left" : "center" } }));
    const b = body.map((r, i) => r.map((t, j) => ({ text: t, options: { fill: { color: i % 2 ? P.white : P.bone }, bold: j === 0, color: j === 0 ? P.navy : P.coal, fontFace: j === 0 ? HF : BF } })));
    s.addTable([h, ...b], { x: o.x || 0.6, y: o.y || 1.75, w: o.w || 12.15, colW: o.colW, rowH: o.rowH || 0.55, fontFace: BF, fontSize: o.fs || 12, color: P.coal, valign: "middle", border: { type: "solid", pt: 0.5, color: "DDDDDD" }, margin: [3, 8, 3, 8] });
  };
  const AI = "Imagen referencial generada con IA";
  const pill = (s, t, x, y, w, fill = P.orange, color = P.navy) => {
    card(s, x, y, w, 0.42, fill, 0.2);
    s.addText(t, { x, y, w, h: 0.42, fontFace: HF, bold: true, fontSize: 11, color, align: "center", valign: "middle", margin: 0 });
  };
  const formula = (s, label, f, x, y, w, h, dark = true, fs = 20) => {
    card(s, x, y, w, h, dark ? P.navy : P.bone, 0.1);
    s.addText(label, { x: x + 0.3, y: y + 0.15, w: w - 0.6, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
    s.addText(f, { x: x + 0.3, y: y + 0.45, w: w - 0.6, h: h - 0.55, fontFace: HF, bold: true, fontSize: fs, color: dark ? P.white : P.navy, margin: 0, valign: "middle" });
  };

  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, AI, 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 04", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Higiene industrial", { x: 0.6, y: 2.95, w: 6.7, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0 });
  s.addText("agentes físicos, químicos y biológicos", { x: 0.6, y: 3.85, w: 6.7, h: 0.6, fontFace: QF, italic: true, fontSize: 24, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.75, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "3 horas", options: { bold: true, color: P.white } }, { text: "   ·   Anexo 3 del AM 196 · ACGIH · OSHA 29 CFR 1910 · INSST", options: { color: P.gray } }],
    { x: 0.6, y: 5.05, w: 6.7, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 4: Higiene industrial. 3 horas, 8 subtemas (del 0 al 7), un caso práctico (fábrica de muebles) y una evaluación de 10 preguntas (aprobación 7/10) que se rinde en la plataforma.\nIdea fuerza (Introducción del material): la higiene industrial busca anticipar, reconocer, evaluar y controlar los factores ambientales del lugar de trabajo que pueden causar enfermedad, deterioro de la salud o malestar significativo. A diferencia de la seguridad industrial —orientada a prevenir accidentes— se enfoca en los efectos crónicos y a largo plazo: pérdida auditiva, enfermedades respiratorias, intoxicaciones y cáncer ocupacional, entre otros.\nMarco: D.E. 255 (2024) y el Anexo 3 del AM MDT-2024-196, que lo desarrolla (Norma Técnica en Seguridad e Higiene del Trabajo). Referente internacional: los TLV que publica cada año la ACGIH, adoptados como referente técnico en Ecuador, y OSHA 29 CFR.\n\nREPASO DEL M3 (2 min): ¿cuál es el último recurso en la jerarquía de controles? (el EPP). Hoy veremos por qué, en higiene industrial, medir es la única forma de saber si los controles funcionan.");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Del lenguaje técnico a la vigilancia de la salud");
  const ruta = [["FaRulerCombined", "0", "Conceptos y unidades"], ["FaLightbulb", "1", "Concepto y objetivos"], ["FaVolumeUp", "2", "Agentes físicos"], ["FaFlask", "3", "Agentes químicos y HDS"], ["FaBiohazard", "4", "Agentes biológicos"], ["FaMicroscope", "5", "Evaluación higiénica"], ["FaCalculator", "6", "Valores límite"], ["FaStethoscope", "7", "Vigilancia de la salud"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.53;
    card(s, x, 2.0, 1.4, 3.2, P.white);
    s.addText(num, { x: x + 0.18, y: 2.2, w: 1.1, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.18, y: 2.9, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.18, y: 3.7, w: 1.15, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "evaluación higiénica de una fábrica de muebles  ·  evaluación de 10 preguntas en la plataforma (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (3 h = 180 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M3, objetivos y rompehielos (10 min)\n0:10 Bloque 01 · Conceptos y unidades (una diapositiva por concepto: qué es y cómo se mide) + referencia rápida + concepto y objetivos de la higiene industrial (40 min)\n0:50 Bloque 02 · Agentes físicos + dinámica «¿Cuánto tiempo puedo estar aquí?» (20 min)\n1:10 PAUSA ACTIVA (10 min)\n1:20 Bloque 03 · Agentes químicos, HDS y agentes biológicos + dinámica «Encuentra la sección 8» (20 min)\n1:40 Bloque 04 · Evaluación higiénica, valores límite y vigilancia de la salud (25 min)\n2:05 Caso práctico: fábrica de muebles (30 min de trabajo + 15 de puesta en común)\n2:50 Puntos clave y cierre (10 min)\nLa evaluación (10 preguntas, unos 20 min según el material) se rinde en la plataforma al terminar la sesión.\nEl material propone 60–90 min para el caso; en esta sesión de 3 h se reduce a 45 min. Si el tiempo no alcanza, los pasos 5 y 6 del caso (exámenes médicos y párrafo para la gerencia) pueden quedar como tarea.\nSi un bloque se alarga, recorta radiaciones y agentes biológicos (se presentan como panorama), no el ruido, la HDS ni el IE, que se usan en el caso.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Comprender", "las unidades y conceptos fundamentales de la higiene industrial"], ["Definir", "el concepto, alcance y objetivos de la higiene industrial"], ["Clasificar", "los agentes físicos, químicos y biológicos y sus efectos"], ["Aplicar", "valores límite de exposición (TLV-ACGIH, VLA-INSST)"], ["Seleccionar", "métodos de evaluación higiénica para cada agente"], ["Interpretar", "hojas de datos de seguridad (HDS) según el SGA"], ["Describir", "el programa de vigilancia de la salud exigido en Ecuador"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14.5, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Identificar, evaluar y proponer controles frente a los agentes físicos, químicos y biológicos del ambiente laboral.", { x: 9.1, y: 2.2, w: 3.7, h: 2.8, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general: desarrollar en el participante la capacidad de identificar, evaluar y proponer medidas de control frente a los agentes físicos, químicos y biológicos presentes en el ambiente laboral, aplicando la normativa ecuatoriana vigente y los estándares técnicos internacionales (ACGIH, OSHA, INSST).\nCompetencias — Saber: unidades y conceptos fundamentales; clasificación de agentes; marco normativo (Anexo 3 del AM 196, OSHA 1910, ACGIH TLV); metodologías de evaluación y control. Saber hacer: interpretar mediciones (dB, ppm, lux) y compararlas con límites; identificar agentes en campo; aplicar TLV/VLA; proponer controles según la jerarquía. Saber ser: rigor técnico y ética profesional; compromiso con la salud del trabajador; comunicar los riesgos de forma clara y oportuna; promover una cultura de prevención de enfermedades ocupacionales.\n\nROMPEHIELOS «¿Qué se mide en tu empresa?» (5 min): encuesta en el chat — A) ruido; B) iluminación; C) polvo o químicos; D) nada que yo sepa. Pide a quienes marcaron D que piensen qué agente medirían primero. Al final del módulo vuelve a la pregunta: sin medición no hay evaluación higiénica.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Conceptos y unidades", "El lenguaje del higienista", "d1", AI);
  s.addNotes("Antes de hablar de agentes, construimos el lenguaje técnico del módulo. La higiene industrial trabaja con unidades propias —decibeles, luxes, partes por millón, porcentajes de explosividad— que tienen su propia lógica. Entender qué mide cada unidad y por qué se usa es el primer paso para interpretar correctamente un informe de evaluación higiénica.");

  // ---------- plantilla de concepto: ¿qué es? / ¿cómo se mide? ----------
  const RX = 5.65, RW = 7.1;
  const concept = (k, ttl, sym, def, how, o = {}) => {
    const s = pres.addSlide(); bg(s, o.bg || P.white);
    kicker(s, k); title(s, ttl);
    card(s, 0.6, 1.7, 4.7, 4.85, P.navy);
    s.addText(sym, { x: 0.9, y: 1.85, w: 4.1, h: 0.85, fontFace: HF, bold: true, fontSize: o.symSize || 36, color: P.orange, margin: 0, valign: "middle" });
    s.addText("¿QUÉ ES?", { x: 0.9, y: 2.8, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
    s.addText(def, { x: 0.9, y: 3.12, w: 4.1, h: o.defH || 2.0, fontFace: BF, fontSize: o.defSize || 14, color: P.white, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: 5.2, w: 0.8, h: 0.05, fill: { color: P.orange } });
    s.addText("¿CÓMO SE MIDE?", { x: 0.9, y: 5.32, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
    s.addText(how, { x: 0.9, y: 5.62, w: 4.1, h: 0.85, fontFace: BF, fontSize: 12, color: "D6DCE4", margin: 0, valign: "top" });
    return s;
  };
  const key = (s, t, y = 5.85, h = 0.7) => {
    card(s, RX, y, RW, h, P.orange, 0.08);
    s.addText([{ text: "Dato clave:  ", options: { bold: true } }, { text: t }], { x: RX + 0.25, y, w: RW - 0.5, h, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  };
  const sub = (s, t, x, y, w) => s.addText(t, { x, y, w, h: 0.35, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0 });

  // ============ 5. DECIBEL ============
  s = concept("0.1 · Unidad del ruido", "Decibel (dB)", "dB",
    "La unidad que mide la intensidad del sonido. No es lineal: es una escala logarítmica. Si la intensidad física se duplica, el nivel sube solo 3 dB; si se multiplica por 10, sube 10 dB.",
    "Con sonómetro o dosímetro. La escala va de 0 dB (umbral de audición) a 140 dB (umbral del dolor).");
  card(s, RX, 1.7, 2.3, 4.0, P.bone);
  s.addText([{ text: "60 dB", options: { breakLine: true } }, { text: "+ 60 dB", options: { breakLine: true } }, { text: "= 63 dB", options: { color: P.orange, fontSize: 30, breakLine: true } }], { x: RX + 0.2, y: 1.85, w: 1.95, h: 2.4, fontFace: HF, bold: true, fontSize: 22, color: P.navy, margin: 0, valign: "top" });
  s.addText("no 120 dB: los decibeles no se suman de forma aritmética", { x: RX + 0.2, y: 4.3, w: 1.95, h: 1.3, fontFace: QF, italic: true, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  const dbs = [[30, "Biblioteca, susurro", P.sky], [60, "Conversación a 1 m", P.sky], [80, "Tráfico intenso, aspiradora", P.sky], [85, "Límite de acción OSHA (8 h)", "F4A27F"], [90, "Límite permisible OSHA (8 h)", "F4A27F"], [100, "Motosierra: máx. 15 min sin EPP", P.orange], [110, "Martillo neumático: máx. ≈ 1,5 min", P.orange], [130, "Umbral del dolor", P.navy], [140, "Daño instantáneo posible", P.navy]];
  dbs.forEach(([v, t, c], i) => {
    const y = 1.7 + i * 0.445, x0 = RX + 3.25, bw = (v / 140) * 1.5;
    s.addText(v + " dB", { x: RX + 2.5, y, w: 0.75, h: 0.4, fontFace: HF, bold: true, fontSize: 10.5, color: P.navy, margin: 0, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: x0, y: y + 0.09, w: bw, h: 0.22, fill: { color: c } });
    s.addText(t, { x: x0 + bw + 0.1, y, w: RX + RW - (x0 + bw + 0.1), h: 0.4, fontFace: BF, fontSize: 10, color: P.coal, margin: 0, valign: "middle" });
  });
  key(s, "dos ruidos iguales juntos suman 3 dB; tiempos máximos según ACGIH (tasa de intercambio de 3 dB).", 5.9, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (0.1 del material): el decibel mide la intensidad del sonido. No es una unidad lineal: es una escala logarítmica. Cada vez que la intensidad física del sonido se duplica, el nivel en decibeles solo aumenta 3 dB; cuando la intensidad se multiplica por 10, el nivel aumenta 10 dB. Por eso no se pueden «sumar decibeles» de forma aritmética: 60 dB + 60 dB = 63 dB, no 120 dB.\n¿Por qué logarítmica? El oído percibe desde 0 dB (umbral de audición) hasta 140 dB (umbral del dolor). En escala lineal, el sonido más fuerte sería 10.000.000.000.000 veces más intenso que el más suave; la escala logarítmica comprime ese rango de 0 a 140.\nTabla completa: 0 dB silencio absoluto; 30 dB biblioteca, susurro; 60 dB conversación a 1 m; 80 dB tráfico intenso, aspiradora (riesgo leve con exposición prolongada); 85 dB límite de acción OSHA (8 h; audiometría obligatoria en OSHA); 90 dB límite permisible OSHA (8 h; controles obligatorios); 100 dB motosierra, taladro neumático (máx. 15 min sin EPP, ACGIH, tasa de 3 dB); 110 dB concierto de rock, martillo neumático (máx. ≈ 1,5 min sin EPP, ACGIH); 130 dB despegue de avión a 30 m (umbral del dolor); 140 dB disparo junto al oído (daño instantáneo posible).\nPregunta al grupo: si dos compresores de 90 dB funcionan juntos, ¿cuánto marca el sonómetro? (93 dB).");

  // ============ 6. dB(A) ============
  s = concept("0.1 · Ponderación A", "dB(A): el decibel como lo oye el oído", "dB(A)",
    "Nivel sonoro al que se le aplica la ponderación A: un filtro matemático que aproxima el resultado a lo que el oído humano realmente percibe. El oído es más sensible a las frecuencias medias (1 000–4 000 Hz) y menos a las bajas y muy altas.",
    "Sonómetro configurado en filtro A y respuesta lenta (Slow), como se exige en las mediciones de higiene industrial.", { defSize: 13.5 });
  const cmp = [["dB", "Nivel sin ponderar: no considera cómo percibe el oído cada frecuencia.", P.bone, P.navy], ["dB(A)", "Nivel ponderado con el filtro A: se aproxima a la sensibilidad del oído humano.", P.navy, P.white]];
  cmp.forEach(([t, d, f, c], i) => {
    const x = RX + i * 3.65;
    card(s, x, 1.7, 3.45, 2.6, f);
    s.addText(t, { x: x + 0.25, y: 1.85, w: 3.0, h: 0.7, fontFace: HF, bold: true, fontSize: 28, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 2.6, w: 3.0, h: 1.6, fontFace: BF, fontSize: 13, color: c, margin: 0, valign: "top" });
  });
  card(s, RX, 4.5, RW, 1.15, P.bone, 0.08);
  s.addImage({ data: ic.FaHeadphones, x: RX + 0.3, y: 4.77, w: 0.6, h: 0.6 });
  s.addText("Por eso TODOS los límites de exposición ocupacional a ruido se expresan en dB(A).", { x: RX + 1.15, y: 4.5, w: RW - 1.4, h: 1.15, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  key(s, "si el sonómetro no está en filtro A y respuesta lenta, el resultado no es comparable con los límites.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.1 del material, «dB vs. dB(A)»): el oído humano es más sensible a las frecuencias medias (1 000–4 000 Hz) y menos a las bajas y muy altas. La ponderación A [dB(A)] aplica un filtro matemático para que el resultado se aproxime a lo que el oído realmente percibe. Por eso TODOS los límites de exposición ocupacional a ruido se expresan en dB(A).\nCómo se mide: en campo, el sonómetro siempre debe estar configurado en filtro A y respuesta lenta (Slow) para mediciones de higiene industrial.\nConexión con la evaluación del módulo (pregunta 1): un sonómetro registra 85 dB(A); la «A» indica que el nivel fue ponderado con el filtro A para aproximarse a la sensibilidad del oído. No es un modo digital, ni un promedio de jornada, ni un filtro de frecuencias bajas.");

  // ============ 7. LUX ============
  s = concept("0.2 · Unidad de iluminación", "Lux (lx): la luz que llega al puesto", "lux",
    "Mide cuánta luz llega a una superficie: la iluminancia. 1 lux = 1 lumen por metro cuadrado.",
    "Con luxómetro, directamente sobre el plano de trabajo del operador.", { defH: 1.0 });
  s.addText([{ text: "No es el lumen ", options: { bold: true, color: P.orange } }, { text: "(luz que produce una fuente) ", options: { color: P.white } }, { text: "ni la candela ", options: { bold: true, color: P.orange } }, { text: "(intensidad luminosa en una dirección).", options: { color: P.white } }],
    { x: 0.9, y: 4.0, w: 4.1, h: 1.1, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  sub(s, "Niveles de referencia", RX, 1.7, RW);
  const lx = [["1 lx", "Luna llena en noche despejada"], ["50 lx", "Pasillo poco iluminado"], ["100 lx", "Almacenamiento general: bodega, pasillo de planta"], ["300 lx", "Oficina estándar: escritura, lectura, monitores"], ["500 lx", "Trabajo técnico medio: tornería, ensamble"], ["1 000 lx", "Precisión: electrónica, inspección visual fina"], ["10 000 lx", "Día nublado en exterior"], ["100 000 lx", "Sol directo al mediodía"]];
  lx.forEach(([v, t], i) => {
    const y = 2.1 + i * 0.44;
    if (i % 2 === 0) s.addShape(pres.shapes.RECTANGLE, { x: RX, y, w: RW, h: 0.44, fill: { color: P.bone } });
    s.addText(v, { x: RX + 0.15, y, w: 1.45, h: 0.44, fontFace: HF, bold: true, fontSize: 12, color: i === 3 ? P.orange : P.navy, margin: 0, valign: "middle" });
    s.addText(t, { x: RX + 1.65, y, w: RW - 1.8, h: 0.44, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "middle" });
  });
  key(s, "dos lámparas idénticas pueden dar resultados distintos según la altura de montaje, el color de las paredes y las sombras.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.2 del material): el lux mide cuánta luz llega a una superficie: la iluminancia. 1 lux = 1 lumen por metro cuadrado. No mide cuánta luz produce una fuente (eso es el lumen), ni la intensidad luminosa en una dirección (eso es la candela). Es lo que se mide con un luxómetro directamente sobre el plano de trabajo.\nEjemplo del material: 300 lux sobre un escritorio = nivel mínimo para trabajo de oficina (Anexo 3 del AM 196, Art. 10).\nTabla de referencia: 1 lx luna llena; 50 lx pasillo poco iluminado; 100 lx almacenamiento general (bodega, pasillo de planta); 300 lx oficina estándar; 500 lx trabajo técnico medio (tornería, ensamble general); 1 000 lx precisión (electrónica, inspección visual fina); 10 000 lx día nublado; 100 000 lx sol directo al mediodía.\nAtención: un luxómetro mide la luz que llega al plano de trabajo, no la que sale de la lámpara. Dos lámparas idénticas pueden dar resultados muy distintos según la altura de montaje, el color de las paredes y la presencia de sombras. Siempre se mide sobre el plano real de trabajo del operador.");

  // ============ 8. ppm y mg/m3 ============
  s = concept("0.3 · Concentración en el aire", "ppm y mg/m³: cuánto contaminante hay en el aire", "ppm · mg/m³",
    "ppm (partes por millón): de cada millón de partes de aire, una es la sustancia. Es una relación de volúmenes: 1 ppm = 1 mL por cada 1 000 000 mL de aire.\nmg/m³: masa del contaminante, en miligramos, en un metro cúbico de aire.",
    "Muestreo del aire; el laboratorio puede reportar el resultado en una unidad distinta a la del límite.", { symSize: 30, defSize: 13 });
  const un = [["ppm", "Gases y vapores", "TLV-TWA del tolueno = 20 ppm"], ["mg/m³", "Polvos, humos y neblinas (las partículas no tienen un volumen útil para ppm). También puede usarse para gases.", "TLV del polvo de madera dura = 1 mg/m³"]];
  un.forEach(([t, u, e], i) => {
    const x = RX + i * 3.65;
    card(s, x, 1.7, 3.45, 2.45, P.bone);
    s.addText(t, { x: x + 0.25, y: 1.8, w: 3.0, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText([{ text: "Se usa para: ", options: { bold: true, color: P.navy } }, { text: u, options: { color: P.coal, breakLine: true } }, { text: e, options: { italic: true, color: P.navy } }], { x: x + 0.25, y: 2.4, w: 3.0, h: 1.7, fontFace: BF, fontSize: 11.5, margin: 0, valign: "top" });
  });
  formula(s, "CONVERSIÓN A 25 °C Y 1 ATM", "mg/m³ = ppm × PM / 24,45", RX, 4.35, RW, 1.05);
  s.addText("Tolueno (PM 92 g/mol): 20 × 92 / 24,45 = 75,3 mg/m³  ·  inversa: ppm = mg/m³ × 24,45 / PM", { x: RX, y: 5.45, w: RW, h: 0.35, fontFace: BF, italic: true, fontSize: 11.5, color: P.navy, margin: 0 });
  key(s, "antes de comparar con el límite, verifica que el resultado y el límite estén en la misma unidad.", 5.9, 0.62);
  footer(s);
  s.addNotes("DEFINICIONES (0.3 del material): Partes por millón (ppm), para gases y vapores: de cada millón de partes de aire, una parte es la sustancia de interés. Es una relación de volúmenes: 1 ppm = 1 mL de gas o vapor por cada 1 000 000 mL de aire. Ejemplo: TLV-TWA del tolueno = 20 ppm.\nMiligramos por metro cúbico (mg/m³), para polvos, humos y neblinas: mide la masa de contaminante en un metro cúbico de aire. Se usa para partículas porque no tienen un «volumen» individual útil para expresar ppm. También puede usarse para gases. Ejemplo: TLV de polvo de madera dura = 1 mg/m³.\nConversión (a 25 °C y 1 atm): mg/m³ = (ppm × Peso Molecular) / 24,45 · ppm = (mg/m³ × 24,45) / Peso Molecular. Ejemplo: tolueno (PM = 92 g/mol), TLV-TWA = 20 ppm → 20 × 92 / 24,45 = 75,3 mg/m³. Es relevante cuando los reportes de laboratorio expresan el resultado en unidades distintas al límite consultado (pregunta 2 de la evaluación).");

  // ============ 9. TWA ============
  s = concept("0.4 · Promedio ponderado en el tiempo", "TWA: la exposición de toda la jornada", "TWA",
    "Time-Weighted Average: promedio de la concentración de un agente (o del nivel de ruido) a lo largo de una jornada de 8 horas, ponderado según el tiempo de exposición en cada nivel.",
    "Con la concentración Cᵢ medida en cada periodo Tᵢ (en horas) de la jornada.");
  formula(s, "FÓRMULA", "TWA = (C₁·T₁ + C₂·T₂ + … + Cₙ·Tₙ) / 8", RX, 1.7, RW, 1.3);
  s.addText("8 = jornada estándar de referencia", { x: RX, y: 3.05, w: RW, h: 0.3, fontFace: BF, italic: true, fontSize: 11, color: "6B7686", margin: 0 });
  card(s, RX, 3.45, RW, 1.6, P.bone);
  s.addText("EJEMPLO", { x: RX + 0.25, y: 3.55, w: 3, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "4 h a 40 ppm y 4 h a 10 ppm", options: { color: P.navy, breakLine: true } }, { text: "(40 × 4 + 10 × 4) / 8 = ", options: { color: P.navy } }, { text: "25 ppm", options: { color: P.orange, bold: true } }], { x: RX + 0.25, y: 3.85, w: RW - 0.5, h: 1.1, fontFace: HF, bold: true, fontSize: 17, margin: 0, valign: "top" });
  s.addText("No es un promedio simple: las exposiciones más largas pesan más que las cortas.", { x: RX, y: 5.15, w: RW, h: 0.6, fontFace: QF, italic: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
  key(s, "si el TWA supera el TLV-TWA de la sustancia, la exposición supera el límite y se requieren controles.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.4 del material): el TWA (Time-Weighted Average) es el promedio de la concentración de un agente (o del nivel de ruido) a lo largo de una jornada laboral de 8 horas, ponderado según el tiempo de exposición en cada nivel. No es un promedio simple: las exposiciones más largas pesan más que las cortas.\nFórmula: TWA = (C₁×T₁ + C₂×T₂ + … + Cₙ×Tₙ) / 8, donde Cᵢ es la concentración durante el período Tᵢ (en horas) y 8 es la jornada estándar de referencia. Si TWA > TLV-TWA de la sustancia, la exposición supera el límite y se requieren medidas de control.\nEjemplo: 4 h a 40 ppm y 4 h a 10 ppm → TWA = (40×4 + 10×4) / 8 = 25 ppm.\nMini ejercicio (2 min): 6 h a 15 ppm y 2 h a 50 ppm. ¿TWA? (15×6 + 50×2) / 8 = 23,75 ppm. ¿Supera los 20 ppm del tolueno? Sí.");

  // ============ 10. TLV PEL VLA ============
  s = concept("0.5 · Valores límite de exposición", "TLV, PEL y VLA: hasta dónde es seguro", "TLV · PEL · VLA",
    "Los tres expresan el mismo concepto: el nivel máximo de exposición que se considera seguro. Cambia el organismo que lo publica y su carácter legal.",
    "No se miden: se consultan (sección 8 de la HDS o publicaciones de ACGIH, OSHA e INSST) y se comparan con la exposición medida.", { symSize: 28, defH: 1.6 });
  const lim = [["TLV", "Threshold Limit Value · ACGIH (EE.UU.), anual", "Recomendación técnica. Referente adoptado en el Anexo 3 (AM MDT-2024-196).", "Benceno: 0,02 ppm (ACGIH 2024)"], ["PEL", "Permissible Exposure Limit · OSHA (EE.UU.)", "Límite legal en EE.UU. La mayoría data de 1971; NIOSH y ACGIH los consideran obsoletos.", "Benceno: 1 ppm (50 veces el TLV)"], ["VLA", "Valor Límite Ambiental · INSST (España), anual", "Sigue de cerca a los TLV. Referencia complementaria cuando no existe TLV.", "VLA-ED ≈ TLV-TWA · VLA-EC ≈ TLV-STEL"]];
  lim.forEach(([t, o, c, e], i) => {
    const y = 1.7 + i * 1.42;
    card(s, RX, y, RW, 1.3, i === 0 ? P.bone : P.white);
    s.addShape(pres.shapes.RECTANGLE, { x: RX, y, w: 0.1, h: 1.3, fill: { color: P.orange } });
    s.addText(t, { x: RX + 0.25, y, w: 1.1, h: 1.3, fontFace: HF, bold: true, fontSize: 22, color: P.navy, margin: 0, valign: "middle" });
    s.addText([{ text: o, options: { bold: true, color: P.navy, breakLine: true } }, { text: c, options: { color: P.coal, breakLine: true } }, { text: e, options: { italic: true, color: P.orange } }], { x: RX + 1.4, y: y + 0.05, w: RW - 1.55, h: 1.2, fontFace: BF, fontSize: 11, margin: 0, valign: "middle" });
  });
  key(s, "en Ecuador, los límites del Anexo 3 (AM MDT-2024-196) son obligatorios; el TLV es su referente técnico.", 6.0, 0.55);
  footer(s);
  s.addNotes("DEFINICIÓN (0.5 del material): los tres hacen referencia al mismo concepto —el nivel máximo de exposición que se considera seguro— pero provienen de organismos distintos con distinto carácter legal.\nTLV (Threshold Limit Value), ACGIH, publicado anualmente: RECOMENDACIÓN técnica, no norma legal en EE.UU. Es el referente más actualizado y reconocido mundialmente; Ecuador lo adopta como referente en el Anexo 3 (AM MDT-2024-196). Ejemplo: TLV-TWA del benceno = 0,02 ppm (ACGIH 2024).\nPEL (Permissible Exposure Limit), OSHA: límite legal obligatorio de OSHA. La mayoría de los PEL datan de 1971 y no se han actualizado; NIOSH y ACGIH los consideran obsoletos. En la práctica, los higienistas en EE.UU. usan los TLV como referencia más conservadora. PEL del benceno = 1 ppm frente a TLV = 0,02 ppm: diferencia de 50 veces.\nVLA (Valor Límite Ambiental), INSST: equivalente al TLV; se actualiza anualmente y sigue muy de cerca los TLV-ACGIH. Referencia complementaria cuando no existe TLV. VLA-ED equivale al TLV-TWA; VLA-EC equivale al TLV-STEL.\nCarácter legal en Ecuador (sección 6): los límites del Anexo 3 del AM 196, con referencia TLV, son OBLIGATORIOS en Ecuador.");

  // ============ 11. TIPOS DE TLV ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "0.5 · Tipos de TLV"); title(s, "Tres tipos de TLV según el tiempo de exposición");
  const tt = [["TLV-TWA", "Promedio ponderado", "8 h/día · 40 h/semana", "Límite para la exposición crónica diaria. Es el más usado.", P.navy, P.white, P.orange], ["TLV-STEL", "Exposición de corta duración", "15 min continuos · máx. 4 veces/día, con intervalos ≥ 60 min", "Controla los picos de exposición a sustancias irritantes o con efectos agudos.", P.white, P.coal, P.orange], ["TLV-C", "Techo (Ceiling)", "Ningún momento de la jornada", "Concentración que no puede superarse nunca: sustancias que pueden causar daño irreversible en segundos (p. ej., H₂S a concentraciones altas).", P.orange, P.navy, P.navy]];
  tt.forEach(([t, n, p, d, f, c, tc], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.85, 4.7, f);
    s.addText(t, { x: x + 0.3, y: 1.95, w: 3.3, h: 0.7, fontFace: HF, bold: true, fontSize: 26, color: tc, margin: 0 });
    s.addText(n, { x: x + 0.3, y: 2.65, w: 3.3, h: 0.45, fontFace: QF, italic: true, fontSize: 16, color: c, margin: 0 });
    s.addText("PERIODO", { x: x + 0.3, y: 3.3, w: 3.3, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: i === 2 ? P.navy : P.orange, charSpacing: 3, margin: 0 });
    s.addText(p, { x: x + 0.3, y: 3.6, w: 3.3, h: 0.8, fontFace: HF, bold: true, fontSize: 13, color: c, margin: 0, valign: "top" });
    s.addText("¿CUÁNDO SE USA?", { x: x + 0.3, y: 4.45, w: 3.3, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: i === 2 ? P.navy : P.orange, charSpacing: 3, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 4.75, w: 3.3, h: 1.6, fontFace: BF, fontSize: 12.5, color: c, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Tipos de TLV (tabla de la sección 0.5): TLV-TWA: 8 h/día, 40 h/semana; exposición crónica diaria, el más usado. TLV-STEL: 15 minutos continuos (máx. 4 veces al día con intervalos ≥ 60 min); controla picos de exposición a sustancias irritantes o con efectos agudos. TLV-C (Ceiling): ningún momento de la jornada puede superarlo; sustancias que pueden causar daño irreversible en segundos (p. ej., H₂S a concentraciones altas).\nPregunta al grupo: un trabajador cumple el TLV-TWA de una sustancia, pero tiene picos de 15 minutos muy altos al abrir un reactor. ¿Qué límite hay que revisar además? (El STEL, y el techo si la sustancia lo tiene).");

  // ============ 12. LEL ============
  s = concept("0.6 · Límite de explosividad", "LEL / LIE: el límite de la explosión", "LEL · UEL",
    "LEL / LIE (límite inferior de explosividad): la MÍNIMA concentración de un gas o vapor en el aire por debajo de la cual la mezcla no es explosiva.\nUEL / LSE (límite superior): la máxima, por encima de la cual hay demasiado combustible y poco oxígeno.",
    "Con detector de gases, que alarma al 10–20 % del LEL como advertencia temprana.", { symSize: 30, defSize: 12.5, defH: 2.05 });
  s.addShape(pres.shapes.RECTANGLE, { x: RX, y: 1.75, w: 1.6, h: 0.55, fill: { color: P.sky } });
  s.addShape(pres.shapes.RECTANGLE, { x: RX + 1.6, y: 1.75, w: 3.9, h: 0.55, fill: { color: P.orange } });
  s.addShape(pres.shapes.RECTANGLE, { x: RX + 5.5, y: 1.75, w: 1.6, h: 0.55, fill: { color: P.sky } });
  s.addText("Demasiado poco combustible", { x: RX, y: 1.75, w: 1.6, h: 0.55, fontFace: BF, fontSize: 9, color: P.white, align: "center", valign: "middle", margin: 2 });
  s.addText("ZONA EXPLOSIVA", { x: RX + 1.6, y: 1.75, w: 3.9, h: 0.55, fontFace: HF, bold: true, fontSize: 13, color: P.navy, align: "center", valign: "middle", margin: 0 });
  s.addText("Demasiado combustible", { x: RX + 5.5, y: 1.75, w: 1.6, h: 0.55, fontFace: BF, fontSize: 9, color: P.white, align: "center", valign: "middle", margin: 2 });
  s.addText("LEL", { x: RX + 1.1, y: 2.32, w: 1.0, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", margin: 0 });
  s.addText("UEL", { x: RX + 5.0, y: 2.32, w: 1.0, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", margin: 0 });
  const lel = [["Hidrógeno", "4 %", "75 %"], ["Metano", "5 %", "15 %"], ["Propano", "2,1 %", "9,5 %"], ["Gasolina (vapores)", "1,4 %", "7,6 %"], ["Acetileno", "2,5 %", "100 %"], ["Alcohol etílico", "3,3 %", "19 %"]];
  tbl(s, ["Sustancia", "LEL", "UEL"], lel, { x: RX, y: 2.75, w: 3.6, colW: [1.8, 0.9, 0.9], rowH: 0.36, fs: 10.5, hs: 10.5 });
  card(s, RX + 3.85, 2.75, 3.25, 2.9, P.navy);
  s.addText([{ text: "Tolueno", options: { color: P.gray, fontSize: 12, breakLine: true } }, { text: "TLV 20 ppm", options: { color: P.white, breakLine: true } }, { text: "LEL 11 000 ppm", options: { color: P.white, breakLine: true } }, { text: "550 veces", options: { color: P.orange, fontSize: 24, breakLine: true } }, { text: "el límite de salud antes de ser explosivo", options: { color: P.white, fontSize: 11, bold: false } }],
    { x: RX + 4.1, y: 2.85, w: 2.8, h: 2.7, fontFace: HF, bold: true, fontSize: 15, margin: 0, valign: "middle" });
  key(s, "el LEL NO es un límite de salud: protege contra incendios y explosiones. Ambas protecciones se complementan.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.6 del material): el LEL (Lower Explosive Limit) o LIE (Límite Inferior de Explosividad) es la MÍNIMA concentración de un gas o vapor en el aire por debajo de la cual la mezcla no es explosiva: hay «demasiado poco combustible» para sostener una llama. El UEL / LSE (Límite Superior) es la concentración máxima por encima de la cual hay «demasiado combustible y poco oxígeno». La zona peligrosa es la que está ENTRE el LEL y el UEL. Ejemplo: LEL del metano = 5 %; por eso los detectores de gas alarman al 10–20 % del LEL como advertencia temprana.\nTabla: hidrógeno 4–75 % (muy alto, rango amplísimo); metano 5–15 % (moderado, gas natural doméstico); propano 2,1–9,5 % (alto, GLP); gasolina 1,4–7,6 % (alto, muy volátil); acetileno 2,5–100 % (muy alto, UEL prácticamente ilimitado); alcohol etílico 3,3–19 % (moderado).\nImportante: el LEL/LIE NO es un límite de salud; es un límite de SEGURIDAD CONTRA INCENDIOS Y EXPLOSIONES. Las concentraciones peligrosas para la salud (TLV) de muchos solventes son varias veces inferiores al LEL. El TLV-TWA del tolueno es 20 ppm, pero su LEL es 11 000 ppm (1,1 %): cuando hay suficiente vapor para ser explosivo, ya hay 550 veces más del límite de salud. La protección contra explosiones y la protección de la salud son complementarias, NO sustitutivas (pregunta 5 de la evaluación).");

  // ============ 13. WBGT ============
  s = concept("0.7 · Estrés térmico", "WBGT: el índice de estrés térmico por calor", "WBGT",
    "Wet Bulb Globe Temperature (temperatura de globo y bulbo húmedo). Combina tres mediciones para estimar la carga térmica total sobre el cuerpo: temperatura del aire (bulbo seco), humedad (bulbo húmedo natural) y radiación térmica (globo negro).",
    "Monitor WBGT portátil (ISO 7243).", { defSize: 13 });
  formula(s, "EXTERIOR (CON SOL)", "0,7 Tbh + 0,2 Tg + 0,1 Tbs", RX, 1.7, 3.45, 1.35, true, 15);
  formula(s, "INTERIOR (SIN SOL)", "0,7 Tbh + 0,3 Tg", RX + 3.65, 1.7, 3.45, 1.35, true, 15);
  s.addText("Tbh: bulbo húmedo natural  ·  Tg: globo negro  ·  Tbs: bulbo seco", { x: RX, y: 3.1, w: RW, h: 0.3, fontFace: BF, italic: true, fontSize: 11, color: "6B7686", margin: 0 });
  card(s, RX, 3.5, RW, 2.15, P.bone);
  s.addImage({ data: ic.FaTint, x: RX + 0.3, y: 3.75, w: 0.55, h: 0.55 });
  s.addText("¿Por qué la humedad pesa 70 %?", { x: RX + 1.05, y: 3.65, w: RW - 1.3, h: 0.5, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  s.addText("El cuerpo se enfría sobre todo al evaporar el sudor. Con humedad alta, el sudor no se evapora bien y el cuerpo no puede enfriarse. Un ambiente a 30 °C, húmedo y al sol, puede ser más peligroso que uno a 35 °C, seco y a la sombra.", { x: RX + 1.05, y: 4.2, w: RW - 1.3, h: 1.4, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  key(s, "en la Costa y la Amazonía de Ecuador, la humedad hace crítico el calor aunque la temperatura no sea extrema.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.7 del material): el WBGT (Wet Bulb Globe Temperature — Temperatura de Globo y Bulbo Húmedo) combina tres mediciones para estimar la carga térmica total sobre el cuerpo humano: temperatura del aire (bulbo seco), humedad relativa (bulbo húmedo natural) y radiación térmica (globo negro). Un ambiente a 30 °C con alta humedad y sol directo puede ser mucho más peligroso que uno a 35 °C seco y sombreado.\nFórmulas: WBGT exterior (con carga solar) = 0,7 × Tbh + 0,2 × Tg + 0,1 × Tbs. WBGT interior (sin sol) = 0,7 × Tbh + 0,3 × Tg.\n¿Por qué pondera tanto la humedad (70 %)? El mecanismo principal de disipación de calor del cuerpo es la evaporación del sudor. Con humedad alta, el sudor no se evapora bien y el cuerpo no puede enfriarse. En Ecuador, las regiones costeras y amazónicas con alta humedad son especialmente críticas aunque la temperatura no sea extrema (pregunta 7 de la evaluación).\nInstrumento (tabla 5.1): monitor WBGT portátil; ISO 7243 / ACGIH TLV Heat.");

  // ============ 14. VIBRACIÓN m/s2 ============
  s = concept("0.8 · Aceleración vibratoria", "m/s² y A(8): cómo se expresa la vibración", "m/s² · A(8)",
    "La vibración se mide como ACELERACIÓN, en metros por segundo al cuadrado. El valor que se reporta es el A(8): la aceleración equivalente continua, ponderada en frecuencia, durante 8 horas.",
    "Se reporta como A(8) en m/s² y se compara con los valores de acción y límite del Anexo 3.", { symSize: 32 });
  card(s, RX, 1.7, RW, 1.4, P.bone);
  s.addText([{ text: "¿Por qué aceleración y no velocidad ni desplazamiento?  ", options: { bold: true, color: P.navy, breakLine: true } }, { text: "Porque el daño al tejido biológico está más relacionado con la aceleración que con la amplitud.", options: { color: P.coal } }], { x: RX + 0.25, y: 1.7, w: RW - 0.5, h: 1.4, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  sub(s, "Ejemplo: martillo neumático (mano-brazo)", RX, 3.3, RW);
  const sc = 6.6 / 25;
  s.addShape(pres.shapes.RECTANGLE, { x: RX, y: 3.85, w: 25 * sc, h: 0.5, fill: { color: P.bone } });
  s.addShape(pres.shapes.RECTANGLE, { x: RX + 8 * sc, y: 3.85, w: 17 * sc, h: 0.5, fill: { color: P.orange } });
  s.addShape(pres.shapes.RECTANGLE, { x: RX + 5 * sc, y: 3.7, w: 0.05, h: 0.8, fill: { color: P.navy } });
  s.addShape(pres.shapes.RECTANGLE, { x: RX + 2.5 * sc, y: 3.7, w: 0.05, h: 0.8, fill: { color: P.sky } });
  s.addText("▲ Valor de acción: 2,5 m/s²", { x: RX + 2.5 * sc - 0.05, y: 4.85, w: 3.0, h: 0.3, fontFace: BF, fontSize: 10, color: P.sky, bold: true, margin: 0, valign: "top" });
  s.addText("▲ Valor límite: 5 m/s²", { x: RX + 5 * sc - 0.05, y: 4.55, w: 3.0, h: 0.3, fontFace: BF, fontSize: 10, color: P.navy, bold: true, margin: 0, valign: "top" });
  s.addText("Martillo neumático: 8–25 m/s²", { x: RX + 8 * sc, y: 3.85, w: 17 * sc, h: 0.5, fontFace: HF, bold: true, fontSize: 12, color: P.navy, align: "center", valign: "middle", margin: 0 });
  s.addText("Escala 0–25 m/s² · A(8) · mano-brazo (Anexo 3 del AM 196)", { x: RX, y: 5.15, w: RW, h: 0.3, fontFace: BF, italic: true, fontSize: 10.5, color: "6B7686", margin: 0 });
  key(s, "un martillo neumático típico (8–25 m/s²) supera el valor límite de 5 m/s².", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.8 del material): las vibraciones se miden en términos de ACELERACIÓN (no de velocidad ni de desplazamiento) porque el daño al tejido biológico está más correlacionado con la aceleración que con la amplitud. El valor reportado es el A(8): aceleración equivalente continua ponderada en frecuencia durante 8 horas.\nEjemplo del material: martillo neumático, vibración mano-brazo típica de 8–25 m/s². Valor límite (VMB): 5 m/s² en A(8) según Anexo 3 del AM 196. El valor de acción de 2,5 m/s² está en la sección 2.2 (tabla de vibraciones).\nConexión con la evaluación (pregunta 8): un operador con A(8) de 6,2 m/s² supera el valor límite de 5 m/s² y requiere medidas de control obligatorias.");

  // ============ 15. FRACCIONES ============
  s = concept("0.9 · Tamaño de partícula", "Fracción inhalable, torácica y respirable", "µm",
    "Las partículas se clasifican por su diámetro aerodinámico. Cuanto más pequeñas, más profundo llegan en la vía respiratoria: la fracción respirable alcanza los alvéolos, donde ocurre el intercambio gaseoso.",
    "Muestreo personal de la fracción que corresponde; para sílice, siempre fracción respirable, con ciclón.");
  tbl(s, ["Fracción", "Diámetro", "Dónde se deposita", "Enfermedades asociadas"], [
    ["Inhalable", "< 100 µm", "Vía aérea superior (nariz, boca, laringe)", "Rinitis, sinusitis, irritación de vías superiores"],
    ["Torácica", "< 10 µm (PM10)", "Tráquea y bronquios principales", "Bronquitis crónica, asma ocupacional"],
    ["Respirable", "< 4 µm (PM4)", "Alvéolos pulmonares", "Neumoconiosis, silicosis, asbestosis, EPOC"]],
    { x: RX, y: 1.7, w: RW, colW: [1.35, 1.25, 2.15, 2.35], rowH: [0.45, 0.95, 0.95, 0.95], fs: 11, hs: 11 });
  card(s, RX, 5.1, RW, 0.6, P.bone, 0.08);
  s.addText("Mucho polvo visible no siempre significa mucho polvo respirable, que es el verdaderamente peligroso.", { x: RX + 0.25, y: 5.1, w: RW - 0.5, h: 0.6, fontFace: QF, italic: true, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  key(s, "para sílice libre cristalina se muestrea la fracción respirable, no el polvo total.", 5.85, 0.7);
  footer(s);
  s.addNotes("DEFINICIÓN (0.9 del material, tabla «Fracción inhalable vs. fracción respirable»): inhalable: diámetro aerodinámico < 100 µm; se deposita en toda la vía aérea superior (nariz, boca, laringe); rinitis, sinusitis, irritación de vías superiores. Torácica: < 10 µm (PM10); tráquea y bronquios principales; bronquitis crónica, asma ocupacional. Respirable: < 4 µm (PM4); alvéolos pulmonares (intercambio gaseoso); neumoconiosis, silicosis, asbestosis, EPOC.\nAtención: en la evaluación de polvo de sílice libre cristalina (causante de silicosis), el muestreo siempre debe ser de FRACCIÓN RESPIRABLE, no de polvo total. Un trabajador puede estar en un ambiente con mucho polvo visible (partículas grandes, inhalables) y relativamente poco polvo respirable, el verdaderamente peligroso. Por eso el muestreo personal con ciclón es el método estándar para sílice (pregunta 9 de la evaluación).");

  // ============ 16. REFERENCIA RÁPIDA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Referencia rápida de unidades"); title(s, "Cada unidad en una línea", { color: P.white });
  const glo = [["dB(A)", "Intensidad sonora percibida por el oído (escala logarítmica)"], ["lux", "Iluminancia sobre el plano de trabajo"], ["ppm", "Partes de gas o vapor por millón de partes de aire (v/v)"], ["mg/m³", "Masa de contaminante por m³ de aire"], ["TWA", "Promedio ponderado de una jornada de 8 h"], ["TLV-TWA", "Límite para 8 h/día"], ["TLV-STEL", "Límite de corta duración (15 min)"], ["TLV-C", "Concentración que jamás puede superarse"], ["LEL / LIE", "Concentración mínima explosiva"], ["WBGT", "Estrés térmico: temperatura + humedad + radiación"], ["m/s² A(8)", "Aceleración vibratoria equivalente en 8 h"], ["Respirable", "Partículas < 4 µm que llegan a los alvéolos"]];
  glo.forEach(([t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.7 + row * 1.2;
    card(s, x, y, 3.9, 1.05, P.coal, 0.08);
    s.addText(t, { x: x + 0.2, y, w: 1.45, h: 1.05, fontFace: HF, bold: true, fontSize: 14, color: P.orange, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 1.65, y, w: 2.15, h: 1.05, fontFace: BF, fontSize: 11, color: P.white, margin: 0, valign: "middle" });
  });
  footer(s, true);
  s.addNotes("Referencia rápida del material (cierre de la sección 0): dB(A): intensidad sonora percibida por el oído (escala logarítmica) · lux: iluminancia sobre el plano de trabajo · ppm: partes de gas/vapor por millón de partes de aire (v/v) · mg/m³: masa de contaminante por m³ de aire · TWA: promedio ponderado de una jornada de 8 h · TLV-TWA: límite para 8 h/día · TLV-STEL: límite de corta duración (15 min) · TLV-C: concentración que jamás puede superarse · LEL/LIE: concentración mínima explosiva · WBGT: estrés térmico (temperatura + humedad + radiación) · m/s² A(8): aceleración vibratoria equivalente en 8 h · Fracción respirable: partículas < 4 µm que llegan a los alvéolos.\nREPASO RELÁMPAGO (3 min): di la unidad y que el grupo responda en el chat qué mide. Sugiere que hagan captura de esta diapositiva: la usarán en el caso práctico.");

  // ============ 11. CONCEPTO Y 4 PASOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "1 · Concepto y objetivos"); title(s, "Cuatro pasos: anticipar, reconocer, evaluar y controlar");
  const steps = [["FaLightbulb", "Anticipar", "Prever riesgos en el diseño de procesos, instalaciones o equipos. La etapa más eficiente en costo-beneficio."], ["FaSearch", "Reconocer", "Identificar los agentes: inspección, HDS, entrevistas con trabajadores, investigación técnica."], ["FaChartBar", "Evaluar", "Cuantificar la exposición: muestreo, dosimetría, laboratorio. Comparar con TLV, VLA o el D.E. 255."], ["FaShieldAlt", "Controlar", "Ingeniería, medidas administrativas y EPP. Verificar la eficacia con una nueva evaluación."]];
  steps.forEach(([k, t, d], i) => {
    const x = 0.6 + i * 3.1;
    card(s, x, 1.8, 2.8, 3.3, i === 0 ? P.navy : P.bone);
    badge(s, String(i + 1), x + 0.25, 2.0, 0.6, P.orange, P.navy, 16);
    s.addImage({ data: i === 0 ? ic.FaLightbulb : ic[k], x: x + 2.0, y: 2.05, w: 0.5, h: 0.5 });
    s.addText(t, { x: x + 0.25, y: 2.75, w: 2.4, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: i === 0 ? P.white : P.navy, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.3, w: 2.4, h: 1.7, fontFace: BF, fontSize: 12, color: i === 0 ? P.white : P.coal, margin: 0, valign: "top" });
    if (i < 3) s.addImage({ data: ic.FaArrowRight, x: x + 2.83, y: 3.3, w: 0.24, h: 0.24 });
  });
  card(s, 0.6, 5.35, 12.15, 1.1, P.bone, 0.1);
  s.addText([{ text: "Seguridad industrial ", options: { bold: true, color: P.navy } }, { text: "previene accidentes (efectos agudos).   ", options: { color: P.coal } }, { text: "Higiene industrial ", options: { bold: true, color: P.orange } }, { text: "previene enfermedades ocupacionales (efectos crónicos, años o décadas después).", options: { color: P.coal } }],
    { x: 0.9, y: 5.35, w: 11.6, h: 1.1, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Definición (AIHA/ACGIH): la higiene industrial es la ciencia y el arte dedicados al reconocimiento, evaluación y control de aquellos factores ambientales o tensiones originados en o por el lugar de trabajo que pueden causar enfermedad, deterioro de la salud o bienestar significativo, o incomodidad e ineficiencia entre los trabajadores o los ciudadanos de la comunidad (AIHA, 2003).\nLos cuatro pasos: 1) Anticipación: identificar riesgos antes de que se materialicen, en el diseño de procesos, instalaciones o equipos; es la etapa más eficiente en costo-beneficio. 2) Reconocimiento: identificar y caracterizar los agentes con inspección, revisión de HDS, entrevistas e investigación técnica. 3) Evaluación: cuantificar la exposición con muestreo ambiental, dosimetría y análisis de laboratorio; comparar con TLV, VLA o los límites del D.E. 255. 4) Control: medidas técnicas (ingeniería), administrativas y de protección personal; verificar su eficacia con una reevaluación.\nNormativa ecuatoriana: el Anexo 3 (AM MDT-2024-196) (Norma Técnica en Seguridad e Higiene del Trabajo) fija los requisitos técnicos; el Art. 15 señala las obligaciones del empleador, entre ellas identificar y controlar factores físicos, químicos y biológicos. El IESS, mediante la CD 513, regula el Seguro General de Riesgos del Trabajo y la calificación de enfermedades profesionales.\nDiferencia clave: la seguridad previene accidentes (efectos agudos e inmediatos); la higiene previene enfermedades ocupacionales (efectos crónicos que pueden aparecer años o décadas después). Son complementarias e indispensables en un sistema de gestión SST integral.");

  // ============ 12. DIVISOR 02 ============
  s = divider("02", "Agentes físicos", "Energía que, sobre cierto umbral, daña", "d2", AI);
  s.addNotes("Los agentes físicos son formas de energía presentes en el ambiente de trabajo que, al superar ciertos umbrales, pueden dañar la salud: ruido, vibraciones, iluminación, condiciones termohigrométricas y radiaciones ionizantes y no ionizantes.");

  // ============ 13. RUIDO TABLA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.1 · Ruido"); title(s, "Tres referentes para el mismo puesto");
  tbl(s, ["Parámetro", "Ecuador (Anexo 3 del AM 196, Art. 4)", "ACGIH", "OSHA 1910.95"], [
    ["Umbral de evaluación", "Evaluar todo puesto con NPSeq ≥ 80 dB(A)", "—", "—"],
    ["Límite para 8 h", "85 dB(A)", "85 dB(A)", "90 dB(A) (PEL) · acción 85 dB(A)"],
    ["Exposiciones variables", "Dosis diaria D = Σ(Te/Tp) ≤ 1 (100 %)", "Tasa de intercambio 3 dB", "Tasa de intercambio 5 dB"],
    ["Nivel de pico", "No fija valor", "140 dB(C)", "140 dB (pico)"],
    ["Audiometría", "Según el programa de vigilancia (criterio médico)", "Recomendada desde 85 dB(A)", "Obligatoria desde 85 dB(A), anual"]],
    { colW: [2.45, 3.9, 2.6, 3.2], rowH: 0.62, fs: 12 });
  s.addText("El Anexo 3 no fija la tasa de intercambio; en la práctica se aplica el criterio ACGIH de 3 dB, el más protector.", { x: 0.6, y: 5.75, w: 12.15, h: 0.5, fontFace: BF, italic: true, fontSize: 12.5, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("El ruido es cualquier sonido no deseado que puede afectar la salud auditiva y extrauditiva. La exposición crónica produce hipoacusia neurosensorial inducida por ruido (HSNIR), una de las enfermedades profesionales más frecuentes. Efectos extrauditivos: hipertensión, estrés, trastornos del sueño y menor concentración.\nTabla del módulo (Ecuador / ACGIH / OSHA): umbral de evaluación en Ecuador: todo puesto con NPSeq ≥ 80 dB(A). Límite para 8 h: 85 dB(A) en Ecuador y ACGIH; 90 dB(A) PEL en OSHA, con nivel de acción de 85. Exposiciones variables: Ecuador usa la dosis diaria D = Σ(Te/Tp) ≤ 1; ACGIH, tasa de intercambio de 3 dB; OSHA, 5 dB. Pico: Ecuador no fija valor; ACGIH 140 dB(C); OSHA 140 dB. Audiometría: en Ecuador según el programa de vigilancia (criterio médico); ACGIH la recomienda desde 85 dB(A); OSHA la exige desde 85 dB(A), anual.\nNota del material: el Anexo 3 no fija explícitamente la tasa de intercambio para calcular los tiempos permitidos (Tp); en la práctica se aplica el criterio ACGIH de 3 dB por ser el más protector.");

  // ============ 14. TASA DE INTERCAMBIO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.1 · Tasa de intercambio"); title(s, "Cada 3 dB más, la mitad del tiempo");
  const ex = [[85, 8], [88, 4], [91, 2], [94, 1]];
  s.addText("Criterio ACGIH (85 dB(A) · 3 dB)", { x: 0.6, y: 1.7, w: 7.4, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0 });
  ex.forEach(([db, h], i) => {
    const y = 2.25 + i * 0.85, bw = (h / 8) * 5.2;
    s.addText(db + " dB(A)", { x: 0.6, y, w: 1.5, h: 0.6, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: 2.15, y: y + 0.08, w: bw, h: 0.45, fill: { color: i === 1 ? P.orange : P.sky } });
    s.addText(h + " h", { x: 2.25 + bw, y, w: 1.0, h: 0.6, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 8.4, 1.75, 4.35, 4.7, P.navy);
  s.addText("¿Y con OSHA?", { x: 8.7, y: 1.95, w: 3.8, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0 });
  s.addText("90 dB(A) · 5 dB", { x: 8.7, y: 2.45, w: 3.8, h: 0.4, fontFace: BF, fontSize: 13, color: P.gray, margin: 0 });
  s.addText([{ text: "88 dB(A)", options: { bold: true, color: P.white, fontSize: 26, breakLine: true } }, { text: "≈ 10,6 h permitidas", options: { color: P.orange, bold: true, fontSize: 18 } }], { x: 8.7, y: 3.05, w: 3.8, h: 1.3, fontFace: HF, margin: 0, valign: "top" });
  s.addText("Ni siquiera alcanza el PEL. Con ACGIH, el mismo puesto tiene solo 4 h.", { x: 8.7, y: 4.5, w: 3.8, h: 1.6, fontFace: QF, italic: true, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  s.addText("El criterio ACGIH, aplicado en Ecuador, es más protector.", { x: 0.6, y: 5.75, w: 7.4, h: 0.5, fontFace: QF, italic: true, fontSize: 15, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Tasa de intercambio: la ACGIH usa 3 dB (cada vez que la energía sonora se duplica, el nivel sube 3 dB y el tiempo máximo permitido se reduce a la mitad); OSHA usa 5 dB.\nConsecuencia práctica (material): con el criterio ACGIH (85 dB(A) y 3 dB), a 88 dB(A) el tiempo máximo es 4 h y a 91 dB(A) es 2 h; con el criterio OSHA (90 dB(A) y 5 dB), 88 dB(A) ni siquiera alcanza el PEL (tiempo permitido ≈ 10,6 h). Por eso el criterio ACGIH, aplicado en Ecuador, es más protector.\n\nDINÁMICA «¿Cuánto tiempo puedo estar aquí?» (5 min): con el criterio ACGIH, pregunta en el chat: a 97 dB(A), ¿cuánto tiempo sin protección? (30 min: 85→8 h, 88→4 h, 91→2 h, 94→1 h, 97→30 min). Y a 100 dB(A)? (15 min, como en la tabla del decibel). Remata con el operador de sierra del caso: 88 dB(A) en 8 h supera el límite.");

  // ============ 15. VIBRACIONES E ILUMINACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.2 – 2.3 · Vibraciones e iluminación"); title(s, "Valores de referencia del Anexo 3");
  s.addText("Vibraciones · A(8)", { x: 0.6, y: 1.7, w: 5.8, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0 });
  const vib = [["Mano-brazo (VMB)", "2,5", "5", "Herramientas vibrantes: Raynaud, túnel carpiano, osteoartropatía"], ["Cuerpo entero (VCE)", "0,5", "1,15", "Vehículos y maquinaria pesada: lumbalgia crónica, trastornos digestivos y del equilibrio"]];
  vib.forEach(([t, va, vl, d], i) => {
    const y = 2.2 + i * 2.05;
    card(s, 0.6, y, 5.8, 1.85, P.bone);
    s.addText(t, { x: 0.85, y: y + 0.12, w: 5.3, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0 });
    s.addText([{ text: "Acción ", options: { color: P.coal } }, { text: va + " m/s²", options: { bold: true, color: P.navy } }, { text: "    Límite ", options: { color: P.coal } }, { text: vl + " m/s²", options: { bold: true, color: P.orange } }], { x: 0.85, y: y + 0.55, w: 5.3, h: 0.45, fontFace: HF, fontSize: 15, margin: 0 });
    s.addText(d, { x: 0.85, y: y + 1.05, w: 5.3, h: 0.7, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  s.addText("ISO 5349 · ISO 2631 · Anexo 3 del AM 196", { x: 0.6, y: 6.3, w: 5.8, h: 0.3, fontFace: BF, italic: true, fontSize: 10, color: "6B7686", margin: 0 });
  s.addText("Iluminación · Anexo 3, Art. 10", { x: 6.85, y: 1.7, w: 5.9, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0 });
  const ilu = [["100–200 lx", "Circulación y pasillos", P.sky], ["300 lx", "Tareas generales y oficina", P.sky], ["750 lx", "Mayor atención al detalle: laboratorios, líneas de producción", P.orange], ["1 500–2 000 lx", "Precisión extrema: inspección de piezas finas", P.navy]];
  ilu.forEach(([v, t, c], i) => {
    const y = 2.2 + i * 0.95;
    s.addShape(pres.shapes.RECTANGLE, { x: 6.85, y, w: 0.12, h: 0.8, fill: { color: c } });
    s.addText(v, { x: 7.15, y, w: 2.0, h: 0.8, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addText(t, { x: 9.15, y, w: 3.6, h: 0.8, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "middle" });
  });
  s.addText("Escaleras fijas de servicio de uso nocturno: al menos 50 lx.", { x: 6.85, y: 6.0, w: 5.9, h: 0.45, fontFace: BF, italic: true, fontSize: 11.5, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Vibraciones. Mano-brazo (VMB): herramientas vibrantes (motosierras, martillos neumáticos, pulidoras); causa síndrome de Raynaud, túnel carpiano y osteoartropatía. Valor de acción 2,5 m/s² y valor límite 5 m/s² en A(8) (ISO 5349 / Anexo 3 del AM 196). Cuerpo entero (VCE): vehículos y maquinaria pesada; lumbalgia crónica, afecciones digestivas y trastornos del equilibrio. Valor de acción 0,5 m/s² y valor límite 1,15 m/s² en A(8) (ISO 2631 / Anexo 3 del AM 196).\nIluminación: la iluminación inadecuada produce fatiga visual, cefaleas y puede derivar en accidentes. Niveles mínimos del Anexo 3, Art. 10: circulación y pasillos 100–200 lux; tareas generales y oficina 300 lux; trabajos que requieren mayor atención al detalle (laboratorios, líneas de producción) 750 lux; precisión extrema (inspección de piezas finas) 1 500–2 000 lux. Escaleras fijas de servicio de uso nocturno: al menos 50 lux. Las mediciones deben seguir metodologías reconocidas nacional o internacionalmente.\nPregunta al grupo: un operario de línea de producción tiene 450 lux en su puesto. ¿Cumple? (No: requiere 750 lux).");

  // ============ 16. TÉRMICO Y RADIACIONES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.4 – 2.5 · Estrés térmico y radiaciones"); title(s, "Calor y radiaciones: efectos que no se ven a tiempo");
  card(s, 0.6, 1.75, 3.9, 4.7, P.navy);
  circleIcon(s, "FaThermometerHalf", 0.9, 2.0, 0.85, P.orange);
  s.addText("Estrés térmico", { x: 0.9, y: 3.0, w: 3.4, h: 0.5, fontFace: HF, bold: true, fontSize: 19, color: P.white, margin: 0 });
  s.addText("De la incomodidad al golpe de calor fatal. Se evalúa con el WBGT; los límites dependen de la carga metabólica y de la aclimatación del trabajador.", { x: 0.9, y: 3.55, w: 3.4, h: 2.7, fontFace: BF, fontSize: 13, color: P.white, margin: 0, valign: "top" });
  card(s, 4.75, 1.75, 3.9, 4.7, P.white);
  circleIcon(s, "FaRadiationAlt", 5.05, 2.0, 0.85, P.bone);
  s.addText("Ionizantes", { x: 5.05, y: 3.0, w: 3.4, h: 0.5, fontFace: HF, bold: true, fontSize: 19, color: P.navy, margin: 0 });
  s.addText("Rayos X, gamma, partículas alfa y beta: daño celular, mutaciones y cáncer. El Anexo 3 (Art. 6) exige un sistema de protección radiológica. OSHA 1910.1096.", { x: 5.05, y: 3.55, w: 3.4, h: 2.7, fontFace: BF, fontSize: 13, color: P.coal, margin: 0, valign: "top" });
  card(s, 8.9, 1.75, 3.85, 4.7, P.white);
  circleIcon(s, "FaSun", 9.2, 2.0, 0.85, P.bone);
  s.addText("No ionizantes", { x: 9.2, y: 3.0, w: 3.4, h: 0.5, fontFace: HF, bold: true, fontSize: 19, color: P.navy, margin: 0 });
  s.addText("UV, infrarroja, radiofrecuencias, campos electromagnéticos: quemaduras, cataratas, eritema solar. Reguladas en el Anexo 3 (AM MDT-2024-196).", { x: 9.2, y: 3.55, w: 3.35, h: 2.7, fontFace: BF, fontSize: 13, color: P.coal, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Condiciones termohigrométricas: la exposición a calor extremo puede producir desde incomodidad hasta golpe de calor fatal. El WBGT (sección 0.7) es el estándar para evaluar el estrés térmico. Los límites varían según la carga metabólica del trabajo y si el trabajador está aclimatado al calor o no.\nRadiaciones ionizantes: rayos X, gamma, partículas alfa y beta; producen daño celular, mutaciones y cáncer. En Ecuador, el control y licenciamiento corresponden a la autoridad nacional de control de aplicaciones nucleares (la antigua Comisión Ecuatoriana de Energía Atómica fue suprimida en 2008); el Anexo 3 (AM MDT-2024-196) (Art. 6) exige un sistema de protección radiológica. OSHA: 29 CFR 1910.1096.\nRadiaciones no ionizantes (RNI): UV, infrarroja, radiofrecuencias, campos electromagnéticos; producen quemaduras, cataratas y eritema solar. Reguladas en el Anexo 3 (AM MDT-2024-196).\n\nPAUSA ACTIVA (10 min) al terminar esta diapositiva: de pie, estiramientos de cuello, hombros y muñecas; ejercicio visual 20-20-20 (cada 20 min, mirar a 20 pies —unos 6 m— durante 20 s); hidratación. Al volver: agentes químicos y biológicos.");

  // ============ 17. DIVISOR 03 ============
  s = divider("03", "Agentes químicos y biológicos", "Lo que se respira, se toca o se contagia", "d3", AI);
  s.addNotes("Los agentes químicos comprenden todas las sustancias y mezclas que pueden dañar la salud por inhalación, contacto dérmico, ingestión o inyección; son el grupo con mayor diversidad de efectos y mayor número de enfermedades profesionales reconocidas. Los agentes biológicos son microorganismos que pueden provocar infección, alergia o toxicidad.");

  // ============ 18. CLASIFICACIÓN QUÍMICOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.1 · Clasificación"); title(s, "Seis formas en que un químico está en el aire");
  const qx = [["FaCloud", "Gases", "Gaseosos a temperatura y presión ambiente", "CO · SO₂ · H₂S · cloro · ozono"], ["FaTint", "Vapores", "Fase gaseosa de líquidos o sólidos", "Benceno · tolueno · xileno · acetona"], ["FaWind", "Polvos", "Partículas sólidas por ruptura mecánica", "Sílice · asbesto · madera · harina"], ["FaSmog", "Humos", "Partículas sólidas de procesos térmicos", "Soldadura · fundición"], ["FaSprayCan", "Neblinas", "Gotas líquidas por atomización", "Ácidos · aerosoles de pintura"], ["FaVial", "Fibras", "Partículas alargadas (largo/diámetro > 3:1)", "Asbesto · fibra de vidrio"]];
  qx.forEach(([k, t, d, e], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.75 + row * 2.4;
    card(s, x, y, 3.85, 2.2, P.bone);
    circleIcon(s, k, x + 0.25, y + 0.25, 0.8, i === 2 ? P.orange : P.white);
    s.addText(t, { x: x + 1.2, y: y + 0.25, w: 2.5, h: 0.8, fontFace: HF, bold: true, fontSize: 18, color: P.navy, margin: 0, valign: "middle" });
    s.addText([{ text: d, options: { color: P.coal, breakLine: true } }, { text: e, options: { color: P.orange, bold: true } }], { x: x + 0.25, y: y + 1.15, w: 3.4, h: 0.95, fontFace: BF, fontSize: 11.5, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Clasificación de agentes químicos (tabla 3.1 del módulo): gases (estado gaseoso a temperatura y presión ambiente: CO, SO₂, H₂S, cloro, ozono); vapores (fase gaseosa de líquidos o sólidos a temperatura ambiente: benceno, tolueno, xileno, acetona); polvos (partículas sólidas por ruptura mecánica: sílice, asbesto, madera, harina); humos (partículas sólidas de procesos térmicos por condensación: soldadura, fundición); neblinas (gotas líquidas por atomización o condensación: neblinas de ácido, aerosoles de pintura); fibras (partículas alargadas con relación longitud/diámetro > 3:1: asbesto, fibra de vidrio).\nPregunta al grupo: en una cabina de pintura, ¿qué formas aparecen? (vapores de solvente y neblina de pintura). Sirve para el caso del final.");

  // ============ 19. VÍAS DE ENTRADA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "3.2 · Vías de entrada"); title(s, "Cuatro puertas de entrada al organismo", { color: P.white });
  const vias = [["FaLungsW", "Inhalatoria", "La principal en higiene industrial. Las partículas respirables (< 4 µm) llegan a los alvéolos.", true], ["FaHandPaper", "Dérmica", "Disolventes y pesticidas atraviesan la piel intacta. Notación «Skin» en los TLV.", false], ["FaUtensils", "Digestiva", "Comer o fumar sin lavarse las manos. Relevante con metales pesados.", false], ["FaSyringe", "Parenteral", "Cortes o pinchazos accidentales: laboratorios y residuos hospitalarios.", false]];
  vias.forEach(([k, t, d, hl], i) => {
    const x = 0.6 + i * 3.1;
    card(s, x, 1.9, 2.85, 4.4, hl ? P.orange : P.coal);
    if (hl) { s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 2.15, w: 0.9, h: 0.9, fill: { color: P.navy } }); s.addImage({ data: ic.FaLungsW, x: x + 0.52, y: 2.37, w: 0.46, h: 0.46 }); }
    else circleIcon(s, k, x + 0.3, 2.15, 0.9, P.white);
    s.addText(t, { x: x + 0.3, y: 3.25, w: 2.4, h: 0.5, fontFace: HF, bold: true, fontSize: 19, color: hl ? P.navy : P.white, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 3.8, w: 2.35, h: 2.3, fontFace: BF, fontSize: 12.5, color: hl ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Vías de entrada: inhalatoria (respiratoria): la principal en higiene industrial; las partículas respirables (< 4 µm) llegan a los alvéolos; gases y vapores se absorben rápidamente. Dérmica: sustancias lipofílicas (disolventes, pesticidas) penetran la piel intacta; la notación «S» o «Skin» en los TLV-ACGIH señala absorción dérmica significativa. Digestiva (ingestión): por malos hábitos (comer o fumar sin lavarse las manos en áreas de trabajo); relevante con metales pesados. Parenteral (inyección): accidental, por cortes o pinchazos; relevante en laboratorios y residuos hospitalarios.\nMensaje: si una sustancia tiene notación «Skin», medir solo el aire no basta: hay que controlar también el contacto con la piel (guantes adecuados, ropa, higiene).");

  // ============ 20. HDS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.3 · Hoja de datos de seguridad"); title(s, "La HDS tiene 16 secciones; la 8 trae los límites");
  const hds = ["Identificación del producto y del proveedor", "Identificación de peligros (pictogramas SGA)", "Composición", "Primeros auxilios", "Incendio: aquí aparecen LEL y UEL", "Vertido accidental", "Manipulación y almacenamiento", "Controles de exposición y EPP: TLV, OEL, PEL", "Propiedades físicas y químicas"];
  hds.forEach((t, i) => {
    const col = i < 5 ? 0 : 1, row = i < 5 ? i : i - 5, x = 0.6 + col * 4.25, y = 1.8 + row * 0.82, hl = i === 7, mid = i === 4;
    card(s, x, y, 4.0, 0.68, hl ? P.orange : P.bone, 0.08);
    s.addText(String(i + 1), { x: x + 0.15, y, w: 0.55, h: 0.68, fontFace: HF, bold: true, fontSize: 18, color: hl ? P.navy : (mid ? P.orange : P.navy), margin: 0, valign: "middle" });
    s.addText(t, { x: x + 0.7, y, w: 3.2, h: 0.68, fontFace: BF, bold: hl, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 4.85, 5.08, 4.0, 0.68, P.bone, 0.08);
  s.addText([{ text: "10–16  ", options: { bold: true, fontFace: HF, fontSize: 15 } }, { text: "Estabilidad, toxicología, ecología, eliminación, transporte, reglamentación, otras", options: { fontSize: 10.5 } }], { x: 5.0, y: 5.08, w: 3.8, h: 0.68, fontFace: BF, color: P.navy, margin: 0, valign: "middle" });
  card(s, 9.1, 1.8, 3.65, 3.96, P.navy);
  s.addText("Sección 8", { x: 9.4, y: 2.05, w: 3.1, h: 0.6, fontFace: HF, bold: true, fontSize: 24, color: P.orange, margin: 0 });
  s.addText("Es la que un higienista abre primero: límites de exposición y la protección personal requerida.", { x: 9.4, y: 2.75, w: 3.1, h: 2.8, fontFace: QF, italic: true, fontSize: 16, color: P.white, margin: 0, valign: "top" });
  source(s, "Sistema Globalmente Armonizado (SGA / GHS). En Ecuador se denomina HDS; en inglés, SDS.");
  footer(s);
  s.addNotes("La SDS (Safety Data Sheet), llamada HDS en Ecuador, es el documento técnico fundamental de gestión de sustancias químicas. El Sistema Globalmente Armonizado (SGA/GHS) estandariza su formato en 16 secciones obligatorias: 1) identificación del producto y del proveedor; 2) identificación de peligros (clases GHS, pictogramas, palabras de advertencia); 3) composición; 4) primeros auxilios; 5) medidas en caso de incendio, donde aparece el LEL/UEL; 6) vertido accidental; 7) manipulación y almacenamiento; 8) controles de exposición y protección personal: aquí están los TLV/OEL/PEL; 9) propiedades físicas y químicas (punto de ebullición, densidad, presión de vapor); 10–16) estabilidad, toxicología, ecología, eliminación, transporte, reglamentación y otras.\n\nDINÁMICA «Encuentra la sección 8» (5 min): pide a los participantes que abran la HDS de un producto de su empresa o de su casa (cloro, desengrasante, thinner) y escriban en el chat qué límite de exposición y qué EPP indica la sección 8. Si la HDS no tiene sección 8 o no está en español, eso ya es un hallazgo.");

  // ============ 21. BIOLÓGICOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "4 · Agentes biológicos"); title(s, "Cuatro grupos de riesgo");
  const gb = [["1", "Poco probable que cause enfermedad", "Lactobacillus spp. · Saccharomyces cerevisiae", "Bajo / Bajo", P.sky, P.white], ["2", "Puede causar enfermedad; poca propagación; hay tratamiento", "Salmonella typhi · Hepatitis A · SARS-CoV-2", "Moderado / Bajo", "F4A27F", P.navy], ["3", "Enfermedad grave; propagación moderada; suele haber tratamiento", "M. tuberculosis · VIH · Hepatitis C", "Alto / Bajo–Moderado", P.orange, P.navy], ["4", "Enfermedad grave; alta propagación; sin tratamiento eficaz", "Ébola · Marburg · Lassa", "Alto / Alto", P.navy, P.white]];
  gb.forEach(([g, d, e, r, fill, tc], i) => {
    const x = 0.6 + i * 3.1;
    card(s, x, 1.75, 2.85, 3.3, P.white);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.75, w: 2.85, h: 0.75, fill: { color: fill } });
    s.addText("GRUPO " + g, { x: x + 0.2, y: 1.75, w: 2.5, h: 0.75, fontFace: HF, bold: true, fontSize: 18, color: tc, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.2, y: 2.6, w: 2.45, h: 1.0, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
    s.addText(e, { x: x + 0.2, y: 3.6, w: 2.45, h: 0.8, fontFace: BF, italic: true, fontSize: 11, color: P.navy, margin: 0, valign: "top" });
    s.addText("Individual / colectivo: " + r, { x: x + 0.2, y: 4.45, w: 2.45, h: 0.5, fontFace: HF, bold: true, fontSize: 9.5, color: P.orange, margin: 0, valign: "middle" });
  });
  s.addText("Controles", { x: 0.6, y: 5.3, w: 2, h: 0.4, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0 });
  const bc = ["Sustitución", "Cabinas de seguridad biológica", "Señalización", "Protocolos y capacitación", "Vacunación", "EPP según nivel"];
  bc.forEach((t, i) => pill(s, t, 0.6 + i * 2.03, 5.8, 1.93, i === 4 ? P.orange : P.navy, i === 4 ? P.navy : P.white));
  footer(s);
  s.addNotes("Agentes biológicos: microorganismos —incluidos los genéticamente modificados, cultivos celulares y endoparásitos humanos— que pueden provocar infección, alergia o toxicidad. Relevantes en salud, agroindustria, saneamiento, laboratorios y ganadería.\nGrupos de riesgo (tabla 4.1 del módulo): Grupo 1: poco probable que cause enfermedad (Lactobacillus spp., Saccharomyces cerevisiae); riesgo bajo/bajo. Grupo 2: puede causar enfermedad, poco riesgo de propagación, tratamiento eficaz disponible (Salmonella typhi, hepatitis A, SARS-CoV-2); moderado/bajo. Grupo 3: enfermedad grave, propagación moderada, generalmente con tratamiento (Mycobacterium tuberculosis, VIH, hepatitis C); alto/bajo–moderado. Grupo 4: enfermedades graves, alta propagación, sin tratamiento eficaz (Ébola, Marburg, Lassa); alto/alto.\nMedidas de control: eliminación o sustitución (agentes de menor virulencia cuando sea posible); ingeniería (cabinas de seguridad biológica, ventilación de dilución, autoclaves); señalización (pictogramas de riesgo biológico); administrativas (protocolos de trabajo seguro, capacitación en bioseguridad, descontaminación); vacunación (hepatitis B, tétanos, influenza, fiebre amarilla según sector); EPP (guantes, mascarillas N95/FFP2, gafas, batas impermeables, calzado cerrado según el nivel de riesgo).");

  // ============ 22. DIVISOR 04 ============
  s = divider("04", "Evaluación, límites y vigilancia", "Medir, comparar y cuidar la salud", "d4", AI);
  s.addNotes("La evaluación higiénica cuantifica la exposición de los trabajadores a los agentes del ambiente laboral. Sus resultados permiten compararla con los valores límite y priorizar los controles. La vigilancia de la salud es el componente médico: detecta precozmente alteraciones atribuibles a la exposición y confirma si los controles funcionan.");

  // ============ 23. MUESTREO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "5.1 · Muestreo ambiental"); title(s, "Cada agente tiene su método");
  tbl(s, ["Agente", "Método", "Instrumento / soporte", "Norma"], [
    ["Polvo total y respirable", "Gravimétrico personal", "Portacasete + bomba + filtro PVC", "NIOSH 0500 / ISO 7708"],
    ["Sílice libre cristalina", "Gravimétrico + DRX", "Ciclón + filtro PVC + difractómetro RX", "NIOSH 7500"],
    ["Disolventes orgánicos", "Adsorción en carbón activo", "Tubo de carbón activo + bomba / pasivo", "NIOSH 1501, 1400"],
    ["Metales (Pb, Cr, Mn)", "Filtro + digestión ácida + ICP-OES", "Filtro de membrana + bomba personal", "NIOSH 7082, 7300"],
    ["Ruido", "Dosimetría personal", "Dosímetro (IEC 61252) o sonómetro integrador clase 1 o 2 (IEC 61672), calibrado", "ISO 9612 / OSHA 1910.95"],
    ["Estrés térmico", "Medición directa", "Monitor WBGT portátil", "ISO 7243 / ACGIH"]],
    { colW: [2.6, 2.7, 4.1, 2.75], rowH: [0.5, 0.62, 0.62, 0.62, 0.62, 0.85, 0.62], fs: 11.5 });
  footer(s);
  s.addNotes("Tabla 5.1 del módulo: polvo total y fracción respirable: gravimétrico personal (portacasete, bomba y filtro de PVC; NIOSH 0500 / ISO 7708). Sílice libre cristalina: gravimétrico + difracción de rayos X (ciclón, filtro de PVC y difractómetro; NIOSH 7500). Disolventes orgánicos: adsorción en carbón activo (tubo con bomba o muestreador pasivo; NIOSH 1501, 1400). Metales (Pb, Cr, Mn): filtro, digestión ácida e ICP-OES (filtro de membrana y bomba personal; NIOSH 7082, 7300). Ruido: dosimetría personal (dosímetro IEC 61252 o sonómetro integrador clase 1 o 2 IEC 61672, con calibración vigente; ISO 9612 / OSHA 1910.95). WBGT: medición directa con monitor WBGT portátil (ISO 7243 / ACGIH TLV Heat).\nMensaje: el muestreo personal (en la zona de respiración o junto al oído del trabajador) representa su exposición real; una medición en el centro del galpón no.");

  // ============ 24. DOSIS E IE ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "5.2 · 6.1 · Interpretar resultados"); title(s, "Dosis de ruido e índice de exposición");
  const ds = [["D < 50 %", "Sin riesgo significativo", "Por debajo del límite de acción", P.sky, P.white], ["50 – 100 %", "Nivel de acción superado", "Programa de conservación auditiva", "F4A27F", P.navy], ["D > 100 %", "Límite superado", "Controles inmediatos obligatorios", P.orange, P.navy]];
  ds.forEach(([v, t, d, fill, tc], i) => {
    const y = 1.8 + i * 1.5;
    card(s, 0.6, y, 5.6, 1.3, fill, 0.1);
    s.addText(v, { x: 0.85, y, w: 1.9, h: 1.3, fontFace: HF, bold: true, fontSize: 20, color: tc, margin: 0, valign: "middle" });
    s.addText([{ text: t, options: { bold: true, breakLine: true } }, { text: d }], { x: 2.8, y, w: 3.3, h: 1.3, fontFace: BF, fontSize: 13, color: tc, margin: 0, valign: "middle" });
  });
  formula(s, "ÍNDICE DE EXPOSICIÓN · MEZCLAS ADITIVAS", "IE = C₁/TLV₁ + C₂/TLV₂ + … + Cₙ/TLVₙ", 6.6, 1.8, 6.15, 1.5);
  card(s, 6.6, 3.5, 2.95, 1.3, P.orange, 0.1);
  s.addText([{ text: "IE > 1", options: { bold: true, fontSize: 22, breakLine: true } }, { text: "Supera el límite", options: { fontSize: 13 } }], { x: 6.85, y: 3.5, w: 2.5, h: 1.3, fontFace: HF, color: P.navy, margin: 0, valign: "middle" });
  card(s, 9.8, 3.5, 2.95, 1.3, P.white, 0.1);
  s.addText([{ text: "IE ≤ 1", options: { bold: true, fontSize: 22, breakLine: true } }, { text: "Exposición aceptable", options: { fontSize: 13 } }], { x: 10.05, y: 3.5, w: 2.5, h: 1.3, fontFace: HF, color: P.navy, margin: 0, valign: "middle" });
  s.addText("Solo para efectos aditivos (mismo órgano diana). Si hay sinergia o potenciación, se aplica un criterio más conservador.", { x: 6.6, y: 5.0, w: 6.15, h: 1.0, fontFace: QF, italic: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Dosis de ruido (5.2): D < 50 %: sin riesgo significativo, por debajo del límite de acción. D entre 50 y 100 %: nivel de acción superado; implementar un programa de conservación auditiva. D > 100 %: límite permisible superado; medidas de control inmediatas obligatorias.\nÍndice de Exposición para mezclas con efectos aditivos (6.1): IE = (C₁/TLV₁) + (C₂/TLV₂) + … + (Cₙ/TLVₙ), donde Cᵢ es la concentración medida y TLVᵢ su valor límite. Si IE > 1, la exposición supera el límite permisible y se requieren controles; si IE ≤ 1, es aceptable. Aplica solo para efectos aditivos (mismo órgano diana). Si los efectos son sinérgicos o potenciadores, se aplica un criterio conservador.\nEste cálculo se usa en el paso 2 del caso práctico (cabina de pintura). No resuelvas aquí el caso: deja que los grupos lo hagan.");

  // ============ 25. VALORES LÍMITE POR ORGANISMO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6 · Valores límite en Ecuador"); title(s, "¿Cuál es obligatorio aquí?");
  tbl(s, ["Organismo", "Denominación", "Actualización", "Carácter legal"], [
    ["ACGIH (EE.UU.)", "TLV", "Anual", "Recomendación técnica (referente en Ecuador)"],
    ["OSHA (EE.UU.)", "PEL", "Última revisión amplia: 1971", "Obligatorio solo en EE.UU."],
    ["NIOSH (EE.UU.)", "REL", "Variable", "Recomendación federal en EE.UU."],
    ["INSST (España)", "VLA", "Anual", "Guía técnica complementaria"],
    ["Ecuador", "Límites del Anexo 3 del AM 196 / referencia TLV", "Con el D.E. 255 (2024)", "OBLIGATORIO en Ecuador"]],
    { colW: [2.4, 3.6, 2.7, 3.45], rowH: [0.5, 0.62, 0.62, 0.62, 0.62, 0.75], fs: 12.5 });
  footer(s);
  s.addNotes("Tabla 6 del módulo: ACGIH, TLV, actualización anual, recomendación técnica (referente en Ecuador). OSHA, PEL, última revisión amplia en 1971, obligatorio solo en EE.UU. NIOSH, REL, actualización variable, recomendación federal en EE.UU. INSST, VLA, anual, guía técnica complementaria. Ecuador: límites del Anexo 3 (AM MDT-2024-196) con referencia a los TLV, vigentes con el D.E. 255 (2024), de cumplimiento obligatorio en Ecuador.\nMensaje práctico: cuando un informe de laboratorio o un proveedor extranjero compare contra el PEL de OSHA, revisa también el TLV vigente: puede ser mucho más bajo (benceno: 1 ppm frente a 0,02 ppm).");

  // ============ 26. VIGILANCIA: MARCO Y TIPOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.1 – 7.2 · Vigilancia de la salud"); title(s, "Cinco momentos para evaluar al trabajador");
  const ex2 = [["Pre-empleo", "Antes del ingreso", "Estado basal y aptitud para el cargo"], ["Periódico", "Al menos una vez al año o según la exposición (FEMO)", "Detectar alteraciones por la exposición"], ["Reintegro", "Tras una ausencia prolongada", "Aptitud antes del retorno"], ["Retiro", "Al terminar la relación laboral", "Documentar el estado final de salud"], ["Cambio de ocupación", "Tareas con riesgos nuevos o mayores", "Reevaluar la aptitud (modalidad del reintegro)"]];
  ex2.forEach(([t, m, o], i) => {
    const x = 0.6 + i * 2.45;
    card(s, x, 1.75, 2.3, 3.0, i === 3 ? P.navy : P.white);
    badge(s, String(i + 1), x + 0.2, 1.95, 0.55, P.orange, P.navy, 15);
    s.addText(t, { x: x + 0.2, y: 2.6, w: 1.95, h: 0.6, fontFace: HF, bold: true, fontSize: 14, color: i === 3 ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText([{ text: m, options: { bold: true, color: i === 3 ? P.orange : P.orange, breakLine: true } }, { text: o, options: { color: i === 3 ? P.white : P.coal } }], { x: x + 0.2, y: 3.2, w: 1.95, h: 1.5, fontFace: BF, fontSize: 10.5, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.0, 12.15, 1.45, P.white, 0.1);
  s.addText([{ text: "Base legal  ", options: { bold: true, color: P.orange } }, { text: "D.E. 255, Arts. 3 y 15  ·  AM MDT-2024-196, Art. 4 num. 12: vigilancia de todos los trabajadores, sin costo para el trabajador; programa registrado en el SUT cada 12 meses (Arts. 19–20)  ·  Acuerdo MSP 00025-2025 (FEMO)  ·  IESS CD 513  ·  Código del Trabajo, Art. 410", options: { color: P.navy } }],
    { x: 0.9, y: 5.0, w: 11.6, h: 1.45, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("La vigilancia de la salud es el componente médico de la higiene industrial: detecta precozmente alteraciones atribuibles a la exposición laboral, evalúa la eficacia de las medidas de control y establece la aptitud del trabajador para su puesto.\nMarco normativo (7.1): D.E. 255 (2024), Art. 15: obliga al empleador a garantizar exámenes médicos ocupacionales. IESS, CD 513: regula el SGRT, la calificación de enfermedades profesionales y las prestaciones por incapacidad. D.E. 255, Art. 3: define las evaluaciones pre ocupacional de inicio, periódica, de reintegro (aptitud médica) y de retiro (condición de salud). AM MDT-2024-196, Art. 4, num. 12: obliga a garantizar la vigilancia de la salud de todos los trabajadores con evaluaciones de preempleo, periódicas, de reintegro y de retiro, sin costo para el trabajador; el programa de vigilancia se registra en el SUT cada 12 meses (Arts. 19–20). Acuerdo MSP 00025-2025 (FEMO, 4-sep-2025): única herramienta técnica obligatoria para las evaluaciones médicas ocupacionales de inicio, periódica, de reintegro y de retiro (se profundiza en el Módulo 7). Código del Trabajo, Art. 410: obligación general de proteger la salud de los trabajadores.\nTipos de examen (7.2): pre-empleo (antes del ingreso; estado basal y aptitud); periódico (al menos una vez al año o según la exposición al riesgo, Instructivo FEMO; detectar alteraciones); de reintegro (tras ausencia prolongada por enfermedad, accidente o licencia; aptitud antes del retorno); de retiro (al término de la relación laboral; documentar el estado final y detectar enfermedades subclínicas); por cambio de ocupación (modalidad del reintegro en el FEMO; ante tareas con riesgos nuevos o mayores).");

  // ============ 27. EXÁMENES POR AGENTE ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.3 · Exámenes específicos"); title(s, "Qué examen pide cada agente", { w: 8.2 });
  tbl(s, ["Agente", "Examen específico", "Periodicidad"], [
    ["Ruido", "Audiometría tonal liminar", "Basal; anual si ≥ 85 dB(A) o según criterio médico"],
    ["Sílice libre cristalina", "Rx de tórax PA (lectura OIT); espirometría", "Anual o según exposición"],
    ["Plomo inorgánico", "Plombemia; hemograma", "Trimestral si la exposición es significativa"],
    ["Disolventes orgánicos", "TGO, TGP; función renal; hemograma", "Anual"],
    ["Vibración mano-brazo", "Examen neurológico; test de Allen; Rx de muñeca", "Anual"]],
    { w: 8.2, colW: [2.2, 3.2, 2.8], rowH: [0.5, 0.78, 0.78, 0.78, 0.78, 0.78], fs: 11.5 });
  card(s, 9.1, 1.75, 3.65, 4.7, P.navy);
  s.addShape(pres.shapes.OVAL, { x: 9.4, y: 2.0, w: 0.85, h: 0.85, fill: { color: P.orange } });
  s.addImage({ data: ic.FaLock, x: 9.62, y: 2.22, w: 0.41, h: 0.41 });
  s.addText("Confidencialidad", { x: 9.4, y: 3.05, w: 3.1, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0 });
  s.addText("El empleador solo recibe la aptitud: apto, apto en observación, apto con limitaciones o no apto. Nunca el diagnóstico.", { x: 9.4, y: 3.6, w: 3.1, h: 2.0, fontFace: BF, fontSize: 13, color: P.white, margin: 0, valign: "top" });
  s.addText("D.E. 255, Art. 68 · Constitución, Art. 66 num. 20", { x: 9.4, y: 5.75, w: 3.1, h: 0.5, fontFace: BF, italic: true, fontSize: 10, color: P.gray, margin: 0 });
  footer(s);
  s.addNotes("Exámenes específicos por agente (tabla 7.3): ruido industrial: audiometría tonal liminar (ATL); basal al ingreso y anual en expuestos a ≥ 85 dB(A) o según criterio médico. Sílice libre cristalina: radiografía de tórax PA con lectura OIT y espirometría; anual o según el nivel de exposición. Plomo inorgánico: plombemia (plomo en sangre) y hemograma; trimestral si la exposición es significativa. Disolventes orgánicos: TGO y TGP (función hepática), función renal y hemograma; anual. Vibración mano-brazo: examen neurológico, test de Allen y Rx de muñeca; anual.\nConfidencialidad: los resultados son estrictamente confidenciales. El médico ocupacional solo informa al empleador la aptitud del trabajador para el puesto (apto, apto en observación, apto con limitaciones o no apto, según el FEMO), sin revelar diagnósticos ni condiciones de salud específicas (D.E. 255, Art. 68 — protección y privacidad de la información de salud; Constitución, Art. 66, num. 20).\nPregunta al grupo: el jefe de producción pide ver la audiometría de un operario. ¿Qué le respondes? (Solo puede recibir la aptitud; el resultado clínico es del trabajador y del médico).");

  // ============ 28. CASO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 45 min"); title(s, "Caso: la fábrica de muebles", { w: 12 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 4.6, h: 3.45 });
  credit(s, AI, 0.6, 4.8, 4.6);
  s.addText([{ text: "45 trabajadores", options: { bold: true, color: P.navy } }, { text: "  ·  jornada de 8 h  ·  corte, lijado, ensamble y pintura", options: { color: P.coal } }], { x: 0.6, y: 5.15, w: 4.6, h: 0.6, fontFace: BF, fontSize: 11.5, margin: 0, valign: "top" });
  const cm = [["Operador de sierra", "Ruido (LEX,8h)", "88 dB(A)", "85 dB(A) — ACGIH"], ["Lijado mecánico", "Polvo de madera (respirable)", "2,8 mg/m³", "1 mg/m³ — ACGIH"], ["Cabina de pintura", "Tolueno — TWA", "45 ppm", "20 ppm — ACGIH 2024"], ["Cabina de pintura", "Xileno (mezcla) — TWA", "60 ppm", "100 ppm — ACGIH"], ["Área de ensamble", "MDI (isocianato) — TWA", "0,005 ppm", "0,005 ppm — ACGIH TLV-C"], ["Área general", "Iluminación promedio", "180 lux", "300 lux — Anexo 3 del AM 196"]];
  tbl(s, ["Puesto", "Agente", "Medido", "Límite", "¿Supera?"], cm.map((r) => [...r, "¿?"]), { x: 5.5, y: 1.6, w: 7.25, colW: [1.45, 1.85, 0.95, 2.05, 0.95], rowH: [0.4, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], fs: 9.5, hs: 10 });
  card(s, 5.5, 5.55, 7.25, 1.0, P.navy, 0.1);
  s.addText([{ text: "Tu tarea: ", options: { bold: true, color: P.orange } }, { text: "¿supera o no? · IE de la cabina de pintura · urgencia de intervención · 2 controles por agente según la jerarquía · exámenes médicos · párrafo para la gerencia", options: { color: P.white } }], { x: 5.75, y: 5.55, w: 6.8, h: 1.0, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo en esta sesión: 30 min de trabajo + 15 min de puesta en común (el material propone 60–90 min; ver la agenda en la diapositiva 2).\nCaso: usted es el higienista industrial de una empresa mediana que fabrica muebles de madera prensada con recubrimiento de melamina. Operaciones: corte de tableros (sierra circular), lijado mecánico, ensamble con adhesivos de poliuretano y cabina de pintura con solventes. 45 trabajadores en jornada diaria de 8 horas.\nResultados de mediciones: operador de sierra, ruido (LEX,8h) 88 dB(A), límite 85 dB(A) ACGIH. Lijado mecánico, polvo de madera (fracción respirable) 2,8 mg/m³, límite 1 mg/m³ ACGIH. Cabina de pintura, tolueno TWA 45 ppm, límite 20 ppm ACGIH 2024. Cabina de pintura, xileno (mezcla) TWA 60 ppm, límite 100 ppm ACGIH. Área de ensamble, MDI (isocianato) TWA 0,005 ppm, límite 0,005 ppm ACGIH TLV-C. Área general, iluminación promedio 180 lux, límite 300 lux Anexo 3 del AM 196.\nInstrucciones: 1) Complete la columna «¿Supera límite?» para cada agente y justifique. 2) Para la cabina de pintura (tolueno + xileno con efectos aditivos), calcule el Índice de Exposición (IE). ¿La mezcla supera el límite? 3) Ordene los puestos de mayor a menor urgencia de intervención. 4) Para cada agente que supera el límite, proponga al menos 2 medidas de control según la jerarquía. 5) Indique los exámenes médicos específicos para los puestos críticos y su periodicidad. 6) Redacte un párrafo breve (5–7 líneas) para la gerencia explicando la urgencia de intervención.\nDinámica sugerida: parejas o grupos de 3 en salas paralelas. Si el tiempo no alcanza, los pasos 5 y 6 quedan como tarea. En la puesta en común, pide primero el IE de la cabina y la priorización: ahí suelen aparecer las diferencias de criterio.");

  // ============ 29. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["Los decibeles no se suman: 60 + 60 = 63 dB", "El LEL es un límite de explosión, no de salud", "Anticipar, reconocer, evaluar y controlar", "85 dB(A) en 8 h · cada 3 dB, la mitad del tiempo", "La sección 8 de la HDS trae los límites", "IE > 1: la mezcla supera el límite"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 15, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del material: unidades fundamentales (el dB(A) usa escala logarítmica y ponderación del oído; el lux mide iluminancia en el plano de trabajo; ppm para gases y vapores, mg/m³ para partículas; el TWA promedia la exposición ponderada en 8 h; el LEL/LIE es un límite de explosividad, no de salud). TLV, PEL y VLA: los TLV-ACGIH se actualizan cada año y son el referente técnico adoptado en Ecuador; los PEL de OSHA datan de 1971; Ecuador aplica los límites del Anexo 3 (AM MDT-2024-196) con carácter obligatorio. Cuatro pasos: anticipar → reconocer → evaluar → controlar; la anticipación es la más eficiente en costo-beneficio. Ruido: el Anexo 3 fija 85 dB(A) para 8 h, obliga a evaluar puestos desde 80 dB(A) y a calcular la dosis diaria (≤ 1); el criterio ACGIH de 3 dB es más protector que los 5 dB de OSHA. Químicos: la sección 8 de la HDS contiene los TLV/PEL/VLA; para mezclas aditivas, IE = Σ(Cᵢ/TLVᵢ); si IE > 1, supera el límite. Biológicos: 4 grupos de riesgo; control con barreras de contención, protocolos y vacunación. Vigilancia de la salud: evaluaciones pre ocupacional, periódica, de reintegro y de retiro (D.E. 255, Arts. 3 y 15); resultados confidenciales; el empleador solo recibe el dictamen de aptitud.\nEVALUACIÓN: 10 preguntas, mínimo 7/10, unos 20 min, en la plataforma. Las respuestas están en el material del instructor; no las muestres en pantalla.");

  // ============ 30. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 4 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Higiene industrial", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 5"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo. Marco normativo: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo, y el Anexo 3 del AM MDT-2024-196, que lo desarrolla (Arts. 4, 5, 6 y 10); IESS CD 513 (2016); AM MDT-2024-196; Acuerdo MSP 00025-2025 (FEMO); OSHA 29 CFR 1910. Bibliografía técnica: ACGIH (2024) TLVs and BEIs; AIHA (2003) The Occupational Environment; INSST (2024) Valores Límite Ambientales; NIOSH (2007) Pocket Guide to Chemical Hazards; ISO 45001:2018; ISO 9612:2009; ONU (2015) SGA/GHS, 6.ª ed.; OPS/OMS (2001) Manual de Salud para Trabajadores de América Latina y el Caribe.");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_04_Higiene_industrial.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
