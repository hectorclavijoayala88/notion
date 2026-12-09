// Módulo 1 — Presentación con marca #HablemosClarodeSST
const pptxgen = require("pptxgenjs");
const sharp = require("sharp");
const React = require("react");
const RDS = require("react-dom/server");
const fa = require("react-icons/fa");
const A = require("./art");

const P = { navy: "1A2B4A", orange: "E85D26", bone: "F5F3EF", sky: "5B8DB8", coal: "2C2C2C", gray: "9AA5B4", white: "FFFFFF" };
const HF = "Montserrat", BF = "Inter", QF = "Playfair Display";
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
  pres.title = "Módulo 1 — Introducción a la SST";

  const img = {
    logo: await png(logoSvg, 400),
    domino: await png(A.dominoes(), 1400),
    iceberg: await png(A.iceberg(), 1000),
    pyrH: await png(A.pyramid(["", "", "", ""], ["#E85D26", "#5B8DB8", "#1A2B4A", "#9AA5B4"]), 900),
    pyrB: await png(A.pyramid(["", "", "", ""], ["#E85D26", "#5B8DB8", "#1A2B4A", "#9AA5B4"]), 900),
  };
  const ph = {
    cover: await photo("canva/C1.png", 5.933, 7.5),
    d1: await photo("wiki/mill.jpg", 6.0, 7.5, "centre", 900),
    d2: await photo("canva/C2.png", 6.0, 7.5, "centre", 900),
    d3: await photo("canva/C4.png", 6.0, 7.5, "west", 900),
    d4: await photo("canva/C5.png", 6.0, 7.5, "centre", 900),
    d5: await photo("canva/C9.png", 6.0, 7.5, "centre", 900),
    ramazzini: await photo("wiki/ramazzini.jpg", 1.7, 2.1, "north", 700),
    breaker: await photo("wiki/breaker.jpg", 6.6, 7.5, "centre", 1000),
    crane: await photo("canva/C3.png", 5.35, 4.16),
    myth: await photo("canva/C6.png", 3.9, 3.9, "centre", 800),
    walk: await photo("canva/C7.png", 6.4, 7.5, "centre", 642),
    press: await photo("canva/C8.png", 5.6, 4.2),
    hz1: await photo("canva/C2.png", 5.9, 3.32),
    hz2: await photo("canva/C3.png", 5.9, 3.32),
  };
  const ic = {};
  const need = {
    FaHistory: P.orange, FaBook: P.orange, FaProjectDiagram: P.orange, FaUsers: P.orange, FaUserTie: P.orange,
    FaCheck: P.white, FaFeatherAlt: P.navy, FaMountain: P.navy, FaStethoscope: P.navy, FaExclamationTriangle: P.orange,
    FaDiceFive: P.navy, FaBolt: P.orange, FaHourglassHalf: P.navy, FaQuestion: P.navy, FaInfo: P.white,
    FaBullhorn: P.white, FaBalanceScale: P.white, FaSyncAlt: P.white, FaGraduationCap: P.white, FaEye: P.white,
    FaCogs: P.navy, FaHandPaper: P.navy, FaPlug: P.navy, FaLightbulb: P.navy, FaBoxes: P.navy, FaSignOutAlt: P.navy, FaWrench: P.navy,
    FaTint: P.navy, FaHardHat: P.orange, FaClipboardList: P.orange, FaChalkboardTeacher: P.orange, FaGavel: P.orange,
    FaTimes: P.white, FaCheckCircle: P.orange, FaTimesCircle: P.gray, FaUserShield: P.navy, FaUserGraduate: P.navy,
    FaIdCard: P.navy, FaHandshake: P.navy, FaPenFancy: P.orange, FaClock: P.navy, FaFlagCheckered: P.orange,
    FaArrowRight: P.orange, FaBoltNavy: null, FaChartLineW: null, FaSearch: P.white, FaShieldAlt: P.white, FaQuoteLeft: P.orange, FaChartLine: P.navy,
  };
  for (const [k, c] of Object.entries(need)) if (c) ic[k] = await icon(k, c);
  ic.FaBoltNavy = await icon("FaBolt", P.navy);
  ic.FaChartLineW = await icon("FaChartLine", P.white);
  ic.FaCheckNavy = await icon("FaCheck", P.navy);
  ic.FaHardHatW = await icon("FaHardHat", P.white);
  ic.FaHistoryW = await icon("FaHistory", P.navy);
  for (const [k, n2, c] of [["acStop", "FaStopwatch", P.navy], ["acWalk", "FaWalking", P.navy], ["acEye", "FaEye", P.navy], ["acMug", "FaMugHot", P.navy], ["acChat", "FaComments", P.navy], ["acSearch", "FaSearch", P.navy], ["acPoll", "FaPoll", P.navy], ["acCheck", "FaClipboardCheck", P.navy], ["acChatW", "FaComments", P.white]]) ic[k] = await icon(n2, c);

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
  const activityTag = (s, mins, x = 0.6, y = 0.32) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.6, h: 0.42, fill: { color: P.orange }, rectRadius: 0.21 });
    s.addImage({ data: ic.acStop, x: x + 0.15, y: y + 0.08, w: 0.26, h: 0.26 });
    s.addText("ACTIVIDAD · " + mins + " MIN", { x: x + 0.5, y, w: 2.05, h: 0.42, fontFace: HF, bold: true, fontSize: 11, color: P.navy, charSpacing: 2, valign: "middle", margin: 0 });
  };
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

  const pausa = (num, back) => {
    const s = pres.addSlide(); bg(s, P.bone);
    s.addText("PAUSA ACTIVA " + num, { x: 0.6, y: 0.4, w: 6, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 4, margin: 0 });
    s.addShape(pres.shapes.OVAL, { x: 0.9, y: 1.3, w: 4.6, h: 4.6, fill: { color: P.navy } });
    s.addShape(pres.shapes.OVAL, { x: 1.2, y: 1.6, w: 4.0, h: 4.0, fill: { color: P.navy }, line: { color: P.orange, width: 6 } });
    s.addText("10:00", { x: 1.2, y: 2.6, w: 4.0, h: 1.3, fontFace: HF, bold: true, fontSize: 66, color: P.white, align: "center", valign: "middle", margin: 0 });
    s.addText("minutos", { x: 1.2, y: 3.85, w: 4.0, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
    s.addText("Practica lo que enseñamos: cuida tu cuerpo", { x: 6.4, y: 1.3, w: 6.3, h: 1.0, fontFace: HF, bold: true, fontSize: 26, color: P.navy, margin: 0, valign: "top" });
    [["acWalk", "Ponte de pie y estira", "Cuello, hombros, espalda y muñecas"], ["acEye", "Descansa la vista", "Aléjate de la pantalla y mira a lo lejos"], ["acMug", "Hidrátate", "Un vaso de agua antes de volver"]].forEach(([k, t, d], i) => {
      const y = 2.6 + i * 1.05;
      s.addShape(pres.shapes.OVAL, { x: 6.4, y, w: 0.8, h: 0.8, fill: { color: P.white } });
      s.addImage({ data: ic[k], x: 6.6, y: y + 0.2, w: 0.4, h: 0.4 });
      s.addText([{ text: t, options: { bold: true, color: P.navy, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: 7.4, y: y - 0.05, w: 5.3, h: 0.9, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
    });
    s.addText("Al volver: " + back, { x: 6.4, y: 5.85, w: 6.3, h: 0.5, fontFace: HF, bold: true, fontSize: 14, color: P.orange, margin: 0 });
    footer(s);
    s.addNotes("Activa el temporizador de la plataforma (Zoom, Meet o Teams) o un cronómetro en pantalla compartida. Pide que dejen la cámara encendida si es posible.");
    return s;
  };

  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, "Imagen referencial generada con IA", 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 01", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Introducción a la SST", { x: 0.6, y: 2.95, w: 6.7, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0 });
  s.addText("historia, conceptos y cultura de seguridad", { x: 0.6, y: 3.85, w: 6.7, h: 0.6, fontFace: QF, italic: true, fontSize: 24, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.75, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "4 horas", options: { bold: true, color: P.white } }, { text: "   ·   Nivel básico   ·   Normativa Ecuador + OSHA", options: { color: P.gray } }],
    { x: 0.6, y: 5.05, w: 6.7, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida. Presentarse brevemente (Ing. en SST + especialidad). Explicar la dinámica: 4 horas, 5 temas, una actividad práctica y una evaluación de 10 preguntas (aprobación 7/10).");

  // ============ 2. AGENDA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Agenda · 4 horas"); title(s, "Cómo vamos a usar el tiempo");
  const agenda = [
    ["0:00", "Bienvenida y rompehielos", "20 min", 0], ["0:20", "01 · Historia de la SST", "20 min", 0], ["0:40", "02 · Conceptos fundamentales", "35 min", 0],
    ["1:15", "Pausa activa", "10 min", 1], ["1:25", "03 · Triángulo de Bird y causalidad", "35 min", 0],
    ["2:00", "04 · Cultura de seguridad", "30 min", 0], ["2:30", "Pausa activa", "10 min", 1], ["2:40", "05 · Rol del profesional SST", "20 min", 0],
    ["3:00", "Actividad práctica: caso troqueladora", "45 min", 2], ["3:45", "Puntos clave y evaluación", "15 min", 2],
  ];
  agenda.forEach(([t, name, d, kind], i) => {
    const col = i < 5 ? 0 : 1, row = i % 5;
    const x = 0.6 + col * 6.2, y = 1.8 + row * 0.92;
    const fill = kind === 1 ? P.bone : P.white;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 0.78, fill: { color: fill }, line: { color: kind === 1 ? P.gray : P.white, width: 1, dashType: kind === 1 ? "dash" : "solid" }, rectRadius: 0.08 });
    s.addText(t, { x: x + 0.15, y: y + 0.14, w: 0.95, h: 0.5, fontFace: HF, bold: true, fontSize: 14, color: kind === 2 ? P.navy : P.white, fill: { color: kind === 2 ? P.orange : kind === 1 ? P.gray : P.navy }, align: "center", valign: "middle", margin: 0 });
    s.addText(name, { x: x + 1.3, y, w: 3.4, h: 0.78, fontFace: kind === 1 ? BF : HF, bold: kind !== 1, italic: kind === 1, fontSize: 14, color: kind === 1 ? "6B7686" : P.navy, valign: "middle", margin: 0 });
    s.addText(d, { x: x + 4.7, y, w: 1.1, h: 0.78, fontFace: BF, fontSize: 12, color: kind === 2 ? P.orange : "6B7686", bold: kind === 2, align: "right", valign: "middle", margin: 0 });
  });
  s.addText("Horas contadas desde el inicio de la sesión · 4 actividades interactivas a lo largo de la clase", { x: 0.6, y: 6.5, w: 12, h: 0.3, fontFace: BF, italic: true, fontSize: 11, color: "6B7686", margin: 0 });
  footer(s);
  s.addNotes("Agenda de referencia para 4 horas (240 min). Ajusta en vivo: si un tema se alarga, recorta el tiempo de discusión del siguiente, no la actividad práctica ni la evaluación.\nTemas 2, 3 y 4 incluyen una actividad de 10 minutos cada uno; el rompehielos va en la bienvenida.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Conocer", "la evolución histórica de la SST"], ["Dominar", "peligro, riesgo, incidente, accidente y enfermedad profesional"], ["Comprender", "el Triángulo de Bird y la causalidad de pérdidas"], ["Identificar", "los factores de una cultura de seguridad positiva"], ["Reconocer", "el rol estratégico del profesional SST"]];
  objs.forEach(([v, t], i) => {
    const y = 1.85 + i * 0.92;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.55, h: 0.55, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheckNavy, x: 0.74, y: y + 0.14, w: 0.27, h: 0.27 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.35, y: y - 0.05, w: 6.6, h: 0.65, fontFace: BF, fontSize: 16, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Una base sólida para entender por qué prevenir y qué papel cumple el profesional SST en cualquier organización.", { x: 9.1, y: 2.2, w: 3.7, h: 2.8, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general: proporcionar los fundamentos históricos, conceptuales y filosóficos de la SST, para comprender la importancia de la prevención y el rol del profesional SST.\nCompetencias — Saber: historia y marco conceptual, teorías de causalidad, elementos de cultura. Saber hacer: distinguir peligro de riesgo, aplicar el modelo de Bird, identificar comportamientos seguros e inseguros. Saber ser: valorar la seguridad como derecho, postura proactiva, compromiso con la mejora continua.");

  // ============ ROMPEHIELOS ============
  s = pres.addSlide(); bg(s, P.navy);
  activityTag(s, 10);
  s.addText("¿Cuál es su oficio?", { x: 0.6, y: 1.1, w: 7.4, h: 1.2, fontFace: QF, italic: true, fontSize: 48, color: P.white, margin: 0, valign: "middle" });
  s.addText("Preséntate en 3 datos:", { x: 0.6, y: 2.55, w: 7, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, margin: 0 });
  [["1", "Tu nombre y tu puesto"], ["2", "Dónde trabajas: sector o actividad"], ["3", "Un peligro que enfrentas a diario"]].forEach(([k, t], i) => {
    const y = 3.2 + i * 0.85;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.62, h: 0.62, fill: { color: P.orange } });
    s.addText(k, { x: 0.6, y, w: 0.62, h: 0.62, fontFace: HF, bold: true, fontSize: 18, color: P.navy, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: 1.45, y, w: 6.4, h: 0.62, fontFace: BF, fontSize: 18, color: P.white, valign: "middle", margin: 0 });
  });
  s.addText("Grupos grandes: respóndelo en el chat · máximo 30 segundos por persona", { x: 0.6, y: 5.95, w: 7.4, h: 0.4, fontFace: BF, italic: true, fontSize: 12, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.6, y: 1.1, w: 4.15, h: 5.2, fill: { color: P.bone }, rectRadius: 0.14 });
  s.addImage({ data: ic.acChat, x: 9.95, y: 1.5, w: 1.4, h: 1.4 });
  s.addText("Ramazzini hacía esta misma pregunta a cada paciente hace más de 300 años.", { x: 8.95, y: 3.15, w: 3.5, h: 1.5, fontFace: BF, fontSize: 15, color: P.navy, margin: 0, valign: "top", align: "center" });
  s.addText("Hoy empieza por ti.", { x: 8.95, y: 4.9, w: 3.5, h: 0.8, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0, align: "center", valign: "middle" });
  footer(s, true);
  s.addNotes("Objetivo: romper el hielo y obtener un diagnóstico del grupo (sectores, puestos y peligros frecuentes).\nAnota en una lista los peligros que mencionen: los reutilizarás en el tema 2 (peligro vs. riesgo) y en la actividad práctica.\nNo reveles todavía quién es Ramazzini: se presenta en la diapositiva de Los orígenes y conecta con esta pregunta.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Historia de la SST", "Del accidente laboral al derecho del trabajador", "d1", "Lewis W. Hine, 1908 · Dominio público (Wikimedia Commons)");
  s.addNotes("La SST no nació como disciplina estructurada: es el resultado de siglos de sufrimiento, luchas obreras y reconocimiento progresivo de que el trabajo no debería costar la vida ni la salud.");

  // ============ 5. ORÍGENES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "01 · Los orígenes"); title(s, "Antes de las fábricas ya se veía el daño");
  const orig = [["FaStethoscope", "460–370 a.C.", "Hipócrates", "Describió enfermedades en mineros y metalúrgicos"], ["FaMountain", "Siglo XVI", "Agricola", "Documentó enfermedades respiratorias en mineros"], ["FaFeatherAlt", "1700", "Ramazzini", "De Morbis Artificum Diatriba: primer tratado de enfermedades profesionales"]];
  s.addShape(pres.shapes.LINE, { x: 1.4, y: 2.55, w: 6.2, h: 0, line: { color: P.gray, width: 2, dashType: "dash" } });
  orig.forEach(([k, yr, who, what], i) => {
    const x = 0.6 + i * 2.55;
    circleIcon(s, k, x + 0.5, 1.95, 1.2, i === 2 ? P.orange : P.white);
    s.addText(yr, { x, y: 3.3, w: 2.3, h: 0.35, fontFace: HF, bold: true, fontSize: 13, color: P.orange, align: "center", margin: 0 });
    s.addText(who, { x, y: 3.65, w: 2.3, h: 0.45, fontFace: HF, bold: true, fontSize: 18, color: P.navy, align: "center", margin: 0 });
    s.addText(what, { x, y: 4.15, w: 2.3, h: 1.2, fontFace: BF, fontSize: 12, color: P.coal, align: "center", margin: 0, valign: "top" });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.55, y: 1.6, w: 4.2, h: 4.6, fill: { color: P.navy } });
  s.addImage({ data: ph.ramazzini, x: 8.85, y: 1.85, w: 1.7, h: 2.1 });
  s.addText("“¿Cuál es su oficio?”", { x: 10.7, y: 1.85, w: 1.9, h: 2.1, fontFace: QF, italic: true, fontSize: 22, color: P.white, margin: 0, valign: "middle" });
  credit(s, "Grabado, 1717 · Dominio público", 8.85, 3.98, 1.7);
  s.addText("La pregunta que Ramazzini hacía a cada paciente, y que todo profesional de salud ocupacional debería hacer hoy.", { x: 8.85, y: 4.35, w: 3.6, h: 1.0, fontFace: BF, fontSize: 13, color: P.gray, margin: 0, valign: "top" });
  s.addText("Ramazzini (1633–1714) · padre de la medicina del trabajo", { x: 8.85, y: 5.45, w: 3.6, h: 0.6, fontFace: HF, bold: true, fontSize: 10, color: P.orange, margin: 0 });
  footer(s);
  s.addNotes("Pregunta al grupo: ¿alguien sabe qué enfermedades sufrían los mineros en la antigüedad? Conectar la pregunta de Ramazzini con la anamnesis laboral actual.");

  // ============ 6. REVOLUCIÓN INDUSTRIAL ============
  s = pres.addSlide(); bg(s, P.white);
  s.addImage({ data: ph.breaker, x: 0, y: 0, w: 6.6, h: 7.5 });
  credit(s, "Breaker boys, Pensilvania · Lewis W. Hine, 1910 · Dominio público", 0.2, 7.1, 6.2);
  s.addText("1760–1840", { x: 7.1, y: 0.4, w: 5.5, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Revolución Industrial: el punto de quiebre", { x: 7.1, y: 0.72, w: 5.7, h: 1.2, fontFace: HF, bold: true, fontSize: 28, color: P.navy, margin: 0, valign: "top" });
  const stats = [["14–16 h", "jornadas de trabajo"], ["5 años", "edad de inicio del trabajo infantil"], ["0", "protecciones en la maquinaria"]];
  stats.forEach(([big, small], i) => {
    const y = 2.25 + i * 1.3;
    s.addText(big, { x: 7.1, y, w: 2.4, h: 1.0, fontFace: HF, bold: true, fontSize: 38, color: P.orange, margin: 0, valign: "middle" });
    s.addText(small, { x: 9.55, y, w: 3.2, h: 1.0, fontFace: BF, fontSize: 15, color: P.coal, margin: 0, valign: "middle" });
  });
  s.addText("Las lesiones y muertes se normalizaron como “parte del trabajo”.", { x: 7.1, y: 6.0, w: 5.7, h: 0.6, fontFace: QF, italic: true, fontSize: 16, color: P.navy, margin: 0 });
  footer(s, false, 7.1);
  s.addNotes("Fábricas con cientos de trabajadores en condiciones inhumanas: jornadas de 14–16 h, trabajo infantil desde los 5 años, maquinaria sin protecciones y ambientes insalubres.\nPregunta: ¿qué de esto sigue pasando hoy en algunos sectores?");

  // ============ 7. LÍNEA DE TIEMPO MUNDIAL ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "01 · Hitos en el mundo"); title(s, "De la primera ley de fábricas a ISO 45001");
  const world = [["1833", "Reino Unido", "Factory Act: regula el trabajo infantil y las fábricas"], ["1867", "Francia", "Ley sobre trabajo de niños y mujeres en la industria"], ["1884", "Alemania", "Bismarck crea el primer seguro obligatorio de accidentes"], ["1919", "OIT", "Nace para proteger los derechos de los trabajadores"], ["1970", "EE.UU.", "OSH Act y creación de OSHA"], ["2018", "ISO 45001", "Primer estándar internacional de gestión de SST"]];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.0, w: 12.15, h: 0.06, fill: { color: P.navy } });
  world.forEach(([yr, who, what], i) => {
    const x = 0.6 + i * 2.05, up = i % 2 === 0;
    s.addShape(pres.shapes.OVAL, { x: x + 0.75, y: 3.78, w: 0.5, h: 0.5, fill: { color: i >= 3 ? P.orange : P.sky }, line: { color: P.bone, width: 3 } });
    s.addText(yr, { x, y: up ? 2.55 : 4.5, w: 2.0, h: 0.55, fontFace: HF, bold: true, fontSize: 24, color: P.navy, align: "center", margin: 0 });
    s.addText(who, { x, y: up ? 3.1 : 5.05, w: 2.0, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, align: "center", margin: 0 });
    s.addText(what, { x: x + 0.05, y: up ? 1.6 : 5.4, w: 1.9, h: up ? 0.9 : 1.0, fontFace: BF, fontSize: 10.5, color: P.coal, align: "center", margin: 0, valign: up ? "bottom" : "top" });
  });
  footer(s);
  s.addNotes("1833 Factory Act (Reino Unido). 1867 Francia: ley sobre trabajo de niños y mujeres. 1884 Alemania: primer seguro obligatorio de accidentes de trabajo del mundo. 1919 OIT: su primer convenio reguló las horas de trabajo. 1970 OSH Act y OSHA. 2018 ISO 45001: consolida el enfoque preventivo y sistémico.");

  // ============ 8. LÍNEA DE TIEMPO ECUADOR ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "01 · Hitos en Ecuador"); title(s, "Así llegamos al marco vigente");
  const ec = [["1938", "Código del Trabajo", "Accidentes y enfermedades profesionales"], ["1986", "D.E. 2393", "Marco general de SST por casi cuatro décadas"], ["2008", "Constitución, Art. 326", "La salud en el trabajo como derecho"], ["2016", "CD 513 IESS", "Seguro General de Riesgos del Trabajo"], ["2017", "MDT-2017-0135 · MDT-2017-0082", "Obligaciones en el SUT · programa psicosocial"], ["2024", "D.E. 255 · AM MDT-2024-196", "Nuevo Reglamento de SST · cumplimiento y control"]];
  ec.forEach(([yr, norm, what], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.6 + col * 4.1, y = 1.8 + row * 2.45;
    const last = i === 5;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.85, h: 2.2, fill: { color: last ? P.navy : P.bone }, rectRadius: 0.1 });
    s.addText(yr, { x: x + 0.25, y: y + 0.15, w: 2, h: 0.65, fontFace: HF, bold: true, fontSize: 30, color: P.orange, margin: 0 });
    s.addText(norm, { x: x + 0.25, y: y + 0.85, w: 3.4, h: 0.55, fontFace: HF, bold: true, fontSize: 13, color: last ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(what, { x: x + 0.25, y: y + 1.4, w: 3.4, h: 0.65, fontFace: BF, fontSize: 12, color: last ? P.gray : P.coal, margin: 0, valign: "top" });
  });
  s.addText("VIGENTE", { x: 10.95, y: 4.45, w: 1.6, h: 0.35, fontFace: HF, bold: true, fontSize: 10, color: P.navy, fill: { color: P.orange }, align: "center", margin: 0 });
  footer(s);
  s.addNotes("D.E. 255 (2024): nuevo Reglamento de SST; deroga al D.E. 2393 y es el marco vigente. AM MDT-2024-196: normas de cumplimiento y control de obligaciones de SST (registro en el SUT, inspecciones y sanciones); deroga el capítulo de SST (Cap. IV) del MDT-2017-0135. CD 513: reglamento vigente del Seguro General de Riesgos del Trabajo.");

  // ============ 9. REACCIÓN → PREVENCIÓN ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "01 · Siglo XXI"); title(s, "De la reacción a la prevención", { color: P.white });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.9, w: 5.4, h: 2.9, fill: { color: P.coal }, rectRadius: 0.12 });
  s.addText("AYER", { x: 0.95, y: 2.15, w: 3, h: 0.35, fontFace: HF, bold: true, fontSize: 12, color: P.gray, charSpacing: 4, margin: 0 });
  s.addText("Evitar accidentes", { x: 0.95, y: 2.6, w: 4.8, h: 0.7, fontFace: HF, bold: true, fontSize: 26, color: P.white, margin: 0 });
  s.addText("Actuar después del daño", { x: 0.95, y: 3.35, w: 4.8, h: 0.5, fontFace: BF, fontSize: 15, color: P.gray, margin: 0 });
  s.addImage({ data: ic.FaArrowRight, x: 6.25, y: 2.95, w: 0.8, h: 0.8 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 7.3, y: 1.9, w: 5.45, h: 2.9, fill: { color: P.bone }, rectRadius: 0.12 });
  s.addText("HOY", { x: 7.65, y: 2.15, w: 3, h: 0.35, fontFace: HF, bold: true, fontSize: 12, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Gestionar riesgos", { x: 7.65, y: 2.6, w: 4.9, h: 0.7, fontFace: HF, bold: true, fontSize: 26, color: P.navy, margin: 0 });
  s.addText("Bienestar integral y organizaciones saludables", { x: 7.65, y: 3.35, w: 4.9, h: 0.9, fontFace: BF, fontSize: 15, color: P.coal, margin: 0, valign: "top" });
  s.addText("“La diferencia entre una empresa que cumple con la ley y una que genuinamente cuida a su gente no está en los papeles: está en la cultura.”", { x: 0.6, y: 5.2, w: 12.1, h: 1.2, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, align: "center", valign: "middle" });
  footer(s, true);
  s.addNotes("ISO 45001:2018, primer estándar internacional de sistemas de gestión de SST, consolidó el enfoque preventivo y sistémico. La transformación cultural es el objetivo más ambicioso de la SST moderna.");

  // ============ 10. DIVISOR 02 ============
  s = divider("02", "Conceptos fundamentales", "El lenguaje de la SST, sin confusiones", "d2", "Imagen referencial generada con IA");
  s.addNotes("Confundir peligro con riesgo, o incidente con accidente, genera errores que se trasladan a decisiones incorrectas en el campo.");

  // ============ 11. PELIGRO vs RIESGO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "02 · Peligro ≠ Riesgo"); title(s, "El peligro existe; el riesgo depende de la exposición");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.9, w: 5.8, h: 4.4, fill: { color: P.white }, rectRadius: 0.12 });
  circleIcon(s, "FaExclamationTriangle", 0.95, 2.2, 1.1, P.navy);
  s.addText("PELIGRO", { x: 2.25, y: 2.35, w: 3.8, h: 0.8, fontFace: HF, bold: true, fontSize: 28, color: P.navy, margin: 0, valign: "middle" });
  s.addText("Fuente, situación o acto con potencial de causar daño.", { x: 0.95, y: 3.55, w: 5.2, h: 0.9, fontFace: BF, fontSize: 16, color: P.coal, margin: 0, valign: "top" });
  s.addText("Máquina sin guarda · químico corrosivo · piso resbaladizo · trabajo en altura", { x: 0.95, y: 4.6, w: 5.2, h: 0.9, fontFace: BF, fontSize: 13, italic: true, color: P.sky, margin: 0, valign: "top" });
  s.addText("ISO 45001:2018, 3.19", { x: 0.95, y: 5.7, w: 5, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.95, y: 1.9, w: 5.8, h: 4.4, fill: { color: P.navy }, rectRadius: 0.12 });
  s.addText("RIESGO", { x: 7.3, y: 2.25, w: 5, h: 0.6, fontFace: HF, bold: true, fontSize: 28, color: P.white, margin: 0 });
  s.addText([{ text: "P", options: { color: P.orange } }, { text: " × ", options: { color: P.gray } }, { text: "C", options: { color: P.orange } }], { x: 7.3, y: 2.95, w: 5.1, h: 1.3, fontFace: HF, bold: true, fontSize: 72, margin: 0, valign: "middle" });
  s.addText("Probabilidad de que ocurra el evento o la exposición × severidad del daño.", { x: 7.3, y: 4.35, w: 5.1, h: 0.9, fontFace: BF, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  s.addText("ISO 45001:2018, 3.21", { x: 7.3, y: 5.7, w: 5, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, margin: 0 });
  footer(s);
  s.addNotes("Peligro (hazard): fuente, situación o acto con potencial de causar daño en términos de lesión o enfermedad (ISO 45001:2018, 3.19).\nRiesgo (risk): combinación de la probabilidad de un evento o exposición peligrosa y la severidad de la lesión o daño (ISO 45001:2018, 3.21). Un peligro siempre existe; el riesgo depende de la exposición.\nEjercicio: pedir al grupo un peligro de su puesto y preguntar qué haría subir o bajar el riesgo.");

  // ============ ACTIVIDAD: ENCUENTRA EL PELIGRO ============
  s = pres.addSlide(); bg(s, P.white);
  activityTag(s, 10);
  title(s, "Encuentra el peligro");
  [["hz1", "A"], ["hz2", "B"]].forEach(([k, L], i) => {
    const x = 0.6 + i * 6.25;
    s.addImage({ data: ph[k], x, y: 1.65, w: 5.9, h: 3.32 });
    s.addText(L, { x: x + 0.15, y: 1.8, w: 0.6, h: 0.6, fontFace: HF, bold: true, fontSize: 22, color: P.navy, fill: { color: P.orange }, align: "center", valign: "middle", margin: 0 });
    credit(s, "Imagen referencial generada con IA", x, 4.72, 5.9);
  });
  [["acSearch", "¿Qué peligros identificas en cada imagen?"], ["acEye", "¿Quién está expuesto y con qué frecuencia?"], ["acPoll", "¿El riesgo es alto o bajo? ¿Qué lo haría subir o bajar?"]].forEach(([k, t], i) => {
    const x = 0.6 + i * 4.15;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.25, w: 3.9, h: 1.2, fill: { color: P.bone }, rectRadius: 0.1 });
    s.addImage({ data: ic[k], x: x + 0.2, y: 5.6, w: 0.5, h: 0.5 });
    s.addText(t, { x: x + 0.85, y: 5.25, w: 2.9, h: 1.2, fontFace: BF, fontSize: 13, color: P.navy, valign: "middle", margin: 0 });
  });
  footer(s);
  s.addNotes("Dinámica: 3 min en silencio para que cada uno anote peligros; luego 7 min de puesta en común en el chat o por micrófono.\nRefuerza la diferencia: el peligro es la fuente (carga suspendida, energía eléctrica, materiales inflamables, superficies); el riesgo depende de la exposición y de la severidad (Riesgo = P × C).\nImagen A: pasillo con señalización de riesgo eléctrico, inflamable y mecánico. Imagen B: izaje con zona delimitada.\nPregunta de cierre: en la imagen B, ¿qué controles ya existen? (delimitación, señalización) ¿Qué pasaría con el riesgo si alguien cruza la cinta?");

  // ============ 12. INCIDENTE / CUASI / ACCIDENTE ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "02 · Incidente y accidente"); title(s, "Todo accidente es un incidente…");
  s.addText("…pero no todo incidente es un accidente.", { x: 0.6, y: 1.45, w: 8, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.orange, margin: 0 });
  s.addShape(pres.shapes.OVAL, { x: 0.6, y: 2.2, w: 6.4, h: 4.3, fill: { color: P.sky, transparency: 80 }, line: { color: P.sky, width: 2 } });
  s.addText("INCIDENTE", { x: 2.3, y: 2.4, w: 3, h: 0.4, fontFace: HF, bold: true, fontSize: 16, color: P.navy, align: "center", margin: 0 });
  s.addShape(pres.shapes.OVAL, { x: 1.1, y: 3.0, w: 2.7, h: 2.7, fill: { color: P.navy } });
  s.addText("Accidente", { x: 1.1, y: 3.7, w: 2.7, h: 0.5, fontFace: HF, bold: true, fontSize: 17, color: P.white, align: "center", margin: 0 });
  s.addText("con lesión, enfermedad o muerte", { x: 1.35, y: 4.2, w: 2.2, h: 0.8, fontFace: BF, fontSize: 11, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.OVAL, { x: 3.95, y: 3.0, w: 2.7, h: 2.7, fill: { color: P.orange } });
  s.addText("Cuasi-accidente", { x: 3.95, y: 3.7, w: 2.7, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: P.navy, align: "center", margin: 0 });
  s.addText("near miss: pudo dañar y no dañó", { x: 4.2, y: 4.2, w: 2.2, h: 0.8, fontFace: BF, fontSize: 11, color: P.navy, align: "center", margin: 0 });
  s.addImage({ data: ph.crane, x: 7.4, y: 1.9, w: 5.35, h: 4.16 });
  credit(s, "Imagen referencial generada con IA", 7.4, 5.81, 5.35);
  s.addText("Si una carga suspendida cae a 1 m de un trabajador sin herir a nadie: cuasi-accidente. ¡Se reporta!", { x: 7.4, y: 6.1, w: 5.35, h: 0.5, fontFace: BF, fontSize: 12, bold: true, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Incidente: evento relacionado con el trabajo que resulta o tiene el potencial de resultar en lesión, enfermedad o fatalidad. Incluye los cuasi-accidentes (ISO 45001:2018, 3.35 / D.E. 255).\nLos cuasi-accidentes son señales de alerta de que el sistema está fallando: oportunidades de oro para prevenir el accidente que aún no ha ocurrido.");

  // ============ 13. ACCIDENTE vs ENFERMEDAD ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "02 · Accidente de trabajo vs. enfermedad profesional"); title(s, "Repentino o progresivo: esa es la diferencia");
  const cards = [
    ["FaBoltNavy", "Accidente de trabajo", "Suceso imprevisto y repentino, por causa o con ocasión del trabajo, que produce lesión, perturbación funcional, invalidez o muerte.", "D.E. 255, Art. 3, num. 1  ·  CD 513, Art. 11", P.navy, P.white],
    ["FaHourglassHalf", "Enfermedad profesional", "Afección crónica causada de manera directa por la ocupación, por exposición a factores de riesgo.", "CD 513, Art. 6  ·  D.E. 255, Art. 70", P.white, P.navy],
  ];
  cards.forEach(([k, t, d, src, fill, tc], i) => {
    const x = 0.6 + i * 6.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.85, w: 5.95, h: 3.4, fill: { color: fill }, rectRadius: 0.12 });
    circleIcon(s, k, x + 0.35, 2.15, 1.0, i === 0 ? P.orange : P.bone);
    s.addText(t, { x: x + 1.55, y: 2.15, w: 4.2, h: 1.0, fontFace: HF, bold: true, fontSize: 22, color: tc, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.35, y: 3.35, w: 5.3, h: 1.2, fontFace: BF, fontSize: 14, color: tc, margin: 0, valign: "top" });
    s.addText(src, { x: x + 0.35, y: 4.7, w: 5.3, h: 0.35, fontFace: HF, bold: true, fontSize: 10, color: i === 0 ? P.orange : P.sky, margin: 0 });
  });
  const ex = [["Silicosis", "sílice"], ["Hipoacusia", "ruido"], ["Dermatitis", "químicos"]];
  s.addText("Ejemplos de enfermedad profesional:", { x: 0.6, y: 5.55, w: 4, h: 0.6, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  ex.forEach(([a, b], i) => {
    const x = 4.7 + i * 2.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 5.55, w: 2.5, h: 0.6, fill: { color: P.white }, line: { color: P.sky, width: 1.5 }, rectRadius: 0.3 });
    s.addText([{ text: a, options: { bold: true, color: P.navy } }, { text: "  ·  " + b, options: { color: P.sky } }], { x, y: 5.55, w: 2.5, h: 0.6, fontFace: BF, fontSize: 12, align: "center", valign: "middle", margin: 0 });
  });
  footer(s);
  s.addNotes("Accidente de trabajo: todo suceso imprevisto y repentino que sobrevenga por causa, consecuencia o con ocasión del trabajo y que produzca lesión corporal, perturbación funcional, invalidez o muerte. En Ecuador: D.E. 255, Art. 3, num. 1, y CD 513, Art. 11 (cobertura). Referencia OSHA: 29 CFR 1904.\nEnfermedad profesional: afección crónica causada de manera directa por el ejercicio de la profesión u ocupación, como resultado de la exposición a factores de riesgo, que produce o no incapacidad laboral (CD 513, Art. 6; D.E. 255, Art. 70).");

  // ============ 14. RETO RÁPIDO ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "02 · Reto rápido"); title(s, "¿Cómo lo clasificas?", { color: P.white });
  const qs = [["Una carga suspendida cae a un metro de un trabajador, sin herir a nadie."], ["Un operario desarrolla pérdida auditiva tras años expuesto a ruido."], ["Un piso mojado, sin señalizar, en un pasillo de la planta."]];
  qs.forEach(([q], i) => {
    const x = 0.6 + i * 4.1;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.9, w: 3.85, h: 3.6, fill: { color: P.bone }, rectRadius: 0.12 });
    s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: 2.2, w: 0.8, h: 0.8, fill: { color: P.orange } });
    s.addText(String.fromCharCode(65 + i), { x: x + 0.3, y: 2.2, w: 0.8, h: 0.8, fontFace: HF, bold: true, fontSize: 22, color: P.navy, align: "center", valign: "middle", margin: 0 });
    s.addText(q, { x: x + 0.3, y: 3.2, w: 3.3, h: 2.0, fontFace: BF, fontSize: 16, color: P.navy, margin: 0, valign: "top" });
  });
  s.addText("Opciones:  accidente  ·  cuasi-accidente  ·  enfermedad profesional  ·  condición insegura", { x: 0.6, y: 5.8, w: 12.1, h: 0.5, fontFace: HF, bold: true, fontSize: 14, color: P.orange, align: "center", margin: 0 });
  footer(s, true);
  s.addNotes("Respuestas (no mostrar en pantalla): A) cuasi-accidente; B) enfermedad profesional (hipoacusia por ruido); C) condición insegura (piso mojado sin señalización).\nUsar el chat o una encuesta en vivo para que todos voten antes de revelar.");

  // ============ PAUSA 1 ============
  pausa(1, "Triángulo de Bird y causalidad");

  // ============ 15. DIVISOR 03 ============
  s = divider("03", "Triángulo de Bird y causalidad", "¿Por qué ocurren los accidentes?", "d3", "Imagen referencial generada con IA");
  s.addNotes("Varios investigadores del siglo XX desarrollaron modelos para explicar la causalidad de los accidentes. Comprenderlos es fundamental para diseñar estrategias preventivas efectivas.");

  // ============ 16. HEINRICH vs BIRD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "03 · Dos pirámides"); title(s, "Heinrich (1931) y Bird (1969)");
  const pyr = (x, label, sub, nums, words) => {
    s.addText(label, { x, y: 1.55, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 18, color: P.navy, margin: 0 });
    s.addText(sub, { x, y: 1.98, w: 6, h: 0.35, fontFace: BF, fontSize: 11, color: "6B7686", margin: 0 });
    s.addImage({ data: img.pyrH, x, y: 2.5, w: 3.6, h: 2.88 });
    nums.forEach((nn, i) => {
      const y = 2.5 + i * 0.72;
      s.addText(nn, { x: x + 3.75, y, w: 1.0, h: 0.64, fontFace: HF, bold: true, fontSize: 22, color: [P.orange, P.sky, P.navy, P.gray][i], margin: 0, valign: "middle" });
      s.addText(words[i], { x: x + 4.7, y, w: 1.4, h: 0.64, fontFace: BF, fontSize: 10.5, color: P.coal, margin: 0, valign: "middle" });
    });
  };
  pyr(0.6, "Heinrich · 1931", "Más de 75.000 accidentes analizados", ["1", "29", "300", "Miles"], ["Accidente grave o fatal", "Accidentes con lesión leve", "Incidentes sin lesión", "Actos y condiciones inseguras"]);
  pyr(6.85, "Bird · 1969", "1.753.498 accidentes · 297 empresas · 21 industrias", ["1", "10", "30", "600"], ["Lesión grave o con baja", "Lesiones menores", "Daños a la propiedad", "Incidentes sin lesión ni daño"]);
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 5.7, w: 12.15, h: 0.75, fill: { color: P.bone }, rectRadius: 0.1 });
  s.addText([{ text: "Lección: ", options: { bold: true, color: P.orange } }, { text: "se actúa en la base de la pirámide para prevenir la punta.", options: { color: P.navy } }], { x: 0.9, y: 5.7, w: 11.6, h: 0.75, fontFace: BF, fontSize: 16, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("Heinrich, ingeniero de seguros, analizó más de 75.000 accidentes y propuso en 1931 la proporción 1-29-300: si se controlan los miles de actos y condiciones inseguras, se previene el accidente grave.\nBird Jr. (Loffland Brothers) analizó 1.753.498 accidentes de 297 empresas en 21 industrias (1969): 1-10-30-600. Su innovación: incluir los daños a la propiedad como categoría separada. Desarrolló además la Teoría de Causalidad de Pérdidas (modelo ILCI).");

  // ============ 17. CALLOUT 600 ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addText("600", { x: 0.6, y: 1.0, w: 7, h: 3.2, fontFace: HF, bold: true, fontSize: 200, color: P.orange, margin: 0, valign: "middle" });
  s.addText("incidentes sin lesión ni daño por cada lesión grave", { x: 0.6, y: 4.2, w: 6.8, h: 1.1, fontFace: HF, bold: true, fontSize: 24, color: P.white, margin: 0, valign: "top" });
  s.addText("Cada uno es una alarma que suena antes del accidente.", { x: 0.6, y: 5.4, w: 6.8, h: 0.6, fontFace: QF, italic: true, fontSize: 18, color: P.gray, margin: 0 });
  s.addImage({ data: img.iceberg, x: 7.9, y: 0.9, w: 4.85, h: 4.24 });
  s.addText("Lo que se ve: la lesión", { x: 7.9, y: 5.25, w: 4.85, h: 0.35, fontFace: BF, fontSize: 12, color: P.white, margin: 0 });
  s.addText("Lo que no se ve: lo que nadie reporta", { x: 7.9, y: 5.6, w: 4.85, h: 0.35, fontFace: BF, fontSize: 12, color: P.orange, margin: 0 });
  source(s, "Fuente: Bird (1969), proporción 1-10-30-600.", true);
  footer(s, true);
  s.addNotes("Pregunta: en tu empresa, ¿se reportan los cuasi-accidentes? ¿Cuántos se registraron el último mes?");

  // ============ ACTIVIDAD: TU PROPIA PIRÁMIDE ============
  s = pres.addSlide(); bg(s, P.bone);
  activityTag(s, 10);
  title(s, "Tu propia pirámide");
  s.addText("Encuesta en vivo", { x: 0.6, y: 1.45, w: 6, h: 0.4, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0 });
  s.addText("¿Cuántos cuasi-accidentes se reportaron en tu área el último mes?", { x: 0.6, y: 1.85, w: 7.2, h: 1.1, fontFace: HF, bold: true, fontSize: 22, color: P.navy, margin: 0, valign: "top" });
  ["0", "1 a 5", "6 a 20", "Más de 20", "No sé / no se registran"].forEach((t, i) => {
    const y = 3.15 + i * 0.66;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 7.2, h: 0.54, fill: { color: P.white }, line: { color: P.sky, width: 1.25 }, rectRadius: 0.27 });
    s.addText(String.fromCharCode(65 + i), { x: 0.68, y: y + 0.06, w: 0.42, h: 0.42, fontFace: HF, bold: true, fontSize: 13, color: P.white, fill: { color: P.navy }, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: 1.3, y, w: 6.3, h: 0.54, fontFace: BF, fontSize: 15, color: P.coal, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.3, y: 1.45, w: 4.45, h: 4.95, fill: { color: P.navy }, rectRadius: 0.14 });
  s.addImage({ data: img.pyrH, x: 9.3, y: 1.8, w: 2.45, h: 1.96 });
  s.addText("Para reflexionar", { x: 8.6, y: 4.0, w: 3.9, h: 0.4, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0 });
  s.addText("Si tu respuesta fue A o E, la base de tu pirámide es invisible: los avisos existen, pero nadie los está escuchando.", { x: 8.6, y: 4.4, w: 3.9, h: 1.8, fontFace: BF, fontSize: 14, color: P.white, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Usa la función de encuesta de la plataforma o pide que respondan con la letra en el chat.\nNo se trata de comparar empresas: un número bajo casi nunca significa que no ocurren, sino que no se reportan (cultura de reporte, tema 4).\nPregunta de cierre: ¿qué impide que en tu área se reporten los cuasi-accidentes? Anota las respuestas: se retoman en el autodiagnóstico de cultura.");

  // ============ 18. CADENA ILCI ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "03 · Modelo de causalidad de pérdidas (ILCI)"); title(s, "La cadena de cinco eslabones");
  s.addImage({ data: img.domino, x: 0.9, y: 1.6, w: 7.0, h: 3.0 });
  const ilci = [["Falta de control", "Sistema de gestión ausente o deficiente"], ["Causas básicas", "Factores personales y del trabajo"], ["Causas inmediatas", "Actos y condiciones inseguras"], ["Incidente / contacto", "Contacto con energía o sustancia"], ["Pérdida", "Personas, propiedad, proceso, ambiente"]];
  ilci.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.48;
    s.addText(String(i + 1), { x, y: 4.85, w: 0.5, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: i === 4 ? P.navy : P.white, fill: { color: i === 4 ? P.orange : i < 2 ? P.navy : P.sky }, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: x + 0.6, y: 4.8, w: 1.8, h: 0.6, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x, y: 5.5, w: 2.3, h: 0.9, fontFace: BF, fontSize: 11, color: P.coal, margin: 0, valign: "top" });
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.4, y: 1.7, w: 4.35, h: 2.7, fill: { color: P.navy }, rectRadius: 0.12 });
  s.addText("Si retiras la primera ficha, la cadena no cae.", { x: 8.7, y: 1.9, w: 3.8, h: 1.3, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("La causa raíz casi siempre está en la falta de control.", { x: 8.7, y: 3.25, w: 3.8, h: 0.9, fontFace: BF, bold: true, fontSize: 13, color: P.orange, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("1. Falta de control: programas inadecuados, estándares inexistentes, cumplimiento deficiente.\n2. Causas básicas: factores personales (conocimiento, habilidad, motivación) y factores de trabajo (entorno, equipos, materiales).\n3. Causas inmediatas: actos inseguros y condiciones inseguras.\n4. Incidente/contacto: contacto con energía o sustancia (impacto, calor, electricidad, químico).\n5. Pérdida: lesión, daño a la propiedad, pérdida de proceso o ambiental.");

  // ============ 19. LA PREGUNTA CORRECTA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "03 · Aplicación práctica"); title(s, "Al investigar, cambia la pregunta");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 1.9, w: 5.6, h: 1.6, fill: { color: P.bone }, rectRadius: 0.12 });
  s.addImage({ data: ic.FaTimesCircle, x: 0.9, y: 2.35, w: 0.7, h: 0.7 });
  s.addText("¿Qué hizo mal el trabajador?", { x: 1.8, y: 1.9, w: 4.3, h: 1.6, fontFace: HF, bold: true, fontSize: 20, color: P.gray, margin: 0, valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 3.75, w: 5.6, h: 1.9, fill: { color: P.navy }, rectRadius: 0.12 });
  s.addImage({ data: ic.FaCheckCircle, x: 0.9, y: 4.35, w: 0.7, h: 0.7 });
  s.addText("¿Por qué el sistema permitió que eso ocurriera?", { x: 1.8, y: 3.75, w: 4.2, h: 1.9, fontFace: HF, bold: true, fontSize: 20, color: P.white, margin: 0, valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.75, y: 1.9, w: 6.0, h: 1.75, fill: { color: P.white }, line: { color: P.sky, width: 1.5 }, rectRadius: 0.1 });
  s.addText([{ text: "🇪🇨  D.E. 255 (2024), Art. 15, num. 8", options: { bold: true, color: P.navy, breakLine: true, fontFace: HF } }, { text: "El empleador debe investigar los accidentes de trabajo y la presunción de enfermedades profesionales.", options: { color: P.coal } }],
    { x: 7.05, y: 1.95, w: 5.5, h: 1.65, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.75, y: 3.9, w: 6.0, h: 1.75, fill: { color: P.white }, line: { color: P.gray, width: 1.5 }, rectRadius: 0.1 });
  s.addText([{ text: "🇺🇸  OSHA 29 CFR 1904", options: { bold: true, color: P.navy, breakLine: true, fontFace: HF } }, { text: "Registro e investigación de accidentes. Análisis de causa raíz (Root Cause Analysis).", options: { color: P.coal } }],
    { x: 7.05, y: 3.95, w: 5.5, h: 1.65, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("El modelo ILCI dice que cuando ocurre un accidente, la causa raíz casi siempre está en la falta de control del sistema de gestión. La investigación debe ir más allá del acto inseguro del trabajador.");

  // ============ 20. DIVISOR 04 ============
  s = divider("04", "Cultura de seguridad", "“La forma en que hacemos las cosas aquí”", "d4", "Imagen referencial generada con IA");
  s.addNotes("Cultura de seguridad: conjunto de creencias, valores, actitudes y comportamientos compartidos por todos los miembros de una organización respecto a la seguridad y la salud.");

  // ============ 21. REASON: 5 SUBCULTURAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "04 · Modelo de James Reason"); title(s, "Cinco subculturas que trabajan juntas");
  const cx = 3.6, cy = 4.15, R = 2.05;
  s.addShape(pres.shapes.OVAL, { x: cx - 1.05, y: cy - 1.05, w: 2.1, h: 2.1, fill: { color: P.navy } });
  s.addText("Cultura de seguridad", { x: cx - 1.0, y: cy - 0.5, w: 2.0, h: 1.0, fontFace: HF, bold: true, fontSize: 13, color: P.white, align: "center", valign: "middle", margin: 0 });
  const subs = [["FaInfo", "Informada", "Los líderes saben lo que pasa"], ["FaBullhorn", "De reporte", "Se reporta sin miedo"], ["FaBalanceScale", "Justa", "Error ≠ violación deliberada"], ["FaSyncAlt", "Flexible", "Se adapta sin bajar la guardia"], ["FaGraduationCap", "De aprendizaje", "Convierte errores en mejoras"]];
  subs.forEach(([k, t, d], i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    const x = cx + R * Math.cos(a) - 0.5, y = cy + R * Math.sin(a) - 0.5;
    circleIcon(s, k, x, y, 1.0, i % 2 === 0 ? P.orange : P.sky);
    const ty = 1.85 + i * 0.95;
    s.addShape(pres.shapes.OVAL, { x: 7.0, y: ty + 0.12, w: 0.45, h: 0.45, fill: { color: i % 2 === 0 ? P.orange : P.sky } });
    s.addText([{ text: "Cultura " + t.toLowerCase(), options: { bold: true, color: P.navy, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: 7.65, y: ty, w: 5.1, h: 0.8, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("Informada: los líderes saben lo que está pasando; los trabajadores reportan sin miedo a represalias.\nDe reporte: existe un sistema que permite y fomenta reportar incidentes, cuasi-accidentes y condiciones inseguras.\nJusta: diferencia errores humanos (capacitación) de violaciones deliberadas (consecuencias).\nFlexible: se adapta a alta demanda o emergencia sin comprometer la seguridad.\nDe aprendizaje: aprende de sus errores y los transforma en mejoras concretas.");

  // ============ ACTIVIDAD: AUTODIAGNÓSTICO DE CULTURA ============
  s = pres.addSlide(); bg(s, P.white);
  activityTag(s, 10);
  title(s, "¿Qué tan sólida es la cultura de tu organización?");
  s.addText("Califica de 1 (no existe) a 5 (es sólida) cada subcultura de Reason", { x: 0.6, y: 1.5, w: 12, h: 0.4, fontFace: BF, fontSize: 14, color: P.coal, margin: 0 });
  const subs2 = [["Informada", "Los líderes saben lo que realmente pasa"], ["De reporte", "Se reporta sin miedo a represalias"], ["Justa", "Se distingue el error de la violación deliberada"], ["Flexible", "Se adapta a la presión sin bajar la guardia"], ["De aprendizaje", "Cada evento se convierte en una mejora"]];
  subs2.forEach(([t, d], i) => {
    const y = 2.1 + i * 0.78;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 12.15, h: 0.66, fill: { color: i % 2 ? P.white : P.bone }, rectRadius: 0.08 });
    s.addText([{ text: "Cultura " + t.toLowerCase() + "  ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: d, options: { color: P.coal } }], { x: 0.85, y, w: 7.6, h: 0.66, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
    for (let k = 1; k <= 5; k++) {
      const cx = 8.7 + (k - 1) * 0.8;
      s.addShape(pres.shapes.OVAL, { x: cx, y: y + 0.1, w: 0.46, h: 0.46, fill: { color: P.white }, line: { color: k <= 2 ? P.orange : k === 3 ? P.gray : P.sky, width: 1.5 } });
      s.addText(String(k), { x: cx, y: y + 0.1, w: 0.46, h: 0.46, fontFace: HF, bold: true, fontSize: 12, color: P.navy, align: "center", valign: "middle", margin: 0 });
    }
  });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y: 6.05, w: 12.15, h: 0.55, fill: { color: P.navy }, rectRadius: 0.08 });
  s.addText([{ text: "Para compartir: ", options: { bold: true, color: P.orange } }, { text: "¿cuál es tu subcultura más débil y qué acción concreta la mejoraría?", options: { color: P.white } }], { x: 0.85, y: 6.05, w: 11.7, h: 0.55, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("Dinámica: 3 min de autoevaluación individual (pueden anotar sus puntajes); 7 min para que 3 o 4 voluntarios compartan su subcultura más débil y una acción concreta.\nConecta con la encuesta de cuasi-accidentes: una puntuación baja en 'de reporte' explica una base de pirámide invisible.\nEs una reflexión, no una medición formal de cultura: no la presentes como un instrumento validado.");

  // ============ 22. ACTO SEGURO vs INSEGURO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "04 · Comportamiento"); title(s, "Seguro o inseguro: se decide en segundos");
  const pairs = [["Usar el EPP completo y bien", "No usar casco, guantes o arnés"], ["Reportar la condición insegura", "Ignorarla o normalizarla"], ["Seguir el procedimiento escrito", "Improvisar o tomar atajos"], ["Detener la tarea si no es segura", "Seguir bajo presión"], ["Participar en capacitaciones", "“Esto ya lo sé”"]];
  s.addText("COMPORTAMIENTO SEGURO", { x: 0.6, y: 1.65, w: 5.9, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: P.navy, charSpacing: 3, margin: 0 });
  s.addText("ACTO INSEGURO", { x: 6.85, y: 1.65, w: 5.9, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: P.orange, charSpacing: 3, margin: 0 });
  pairs.forEach(([a, b], i) => {
    const y = 2.15 + i * 0.87;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w: 5.9, h: 0.72, fill: { color: P.navy }, rectRadius: 0.08 });
    s.addImage({ data: ic.FaCheck, x: 0.82, y: y + 0.21, w: 0.3, h: 0.3 });
    s.addText(a, { x: 1.3, y, w: 5.1, h: 0.72, fontFace: BF, fontSize: 14, color: P.white, margin: 0, valign: "middle" });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.85, y, w: 5.9, h: 0.72, fill: { color: P.bone }, line: { color: P.orange, width: 1.5 }, rectRadius: 0.08 });
    s.addText("✕", { x: 7.0, y, w: 0.4, h: 0.72, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0, valign: "middle" });
    s.addText(b, { x: 7.5, y, w: 5.1, h: 0.72, fontFace: BF, fontSize: 14, color: P.coal, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("Pregunta: ¿cuál de estos actos inseguros has visto esta semana? ¿Qué hubo detrás: falta de capacitación, presión, un procedimiento poco claro?");

  // ============ 23. CONDICIONES INSEGURAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "04 · Condición insegura"); title(s, "Cuando el entorno también falla");
  s.addText("Característica física del entorno que puede causar un accidente: es una falla del sistema, no del comportamiento.", { x: 0.6, y: 1.45, w: 12, h: 0.5, fontFace: BF, fontSize: 14, color: P.coal, margin: 0 });
  const conds = [["FaCogs", "Maquinaria sin guardas"], ["FaTint", "Pisos mojados o irregulares sin señalizar"], ["FaPlug", "Instalaciones eléctricas en mal estado"], ["FaLightbulb", "Iluminación inadecuada"], ["FaBoxes", "Almacenamiento incorrecto de materiales o químicos"], ["FaSignOutAlt", "Señalización ausente o deteriorada"], ["FaWrench", "Equipos defectuosos o sin mantenimiento"]];
  conds.forEach(([k, t], i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 0.6 + col * 3.08 + (row === 1 ? 1.54 : 0), y = 2.25 + row * 2.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 2.85, h: 1.95, fill: { color: P.white }, rectRadius: 0.1, shadow: { type: "outer", color: "000000", blur: 6, offset: 2, angle: 90, opacity: 0.1 } });
    s.addShape(pres.shapes.OVAL, { x: x + 0.25, y: y + 0.25, w: 0.75, h: 0.75, fill: { color: P.bone } });
    s.addImage({ data: ic[k], x: x + 0.42, y: y + 0.42, w: 0.41, h: 0.41 });
    s.addText(t, { x: x + 0.25, y: y + 1.05, w: 2.4, h: 0.8, fontFace: HF, bold: true, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Referencia Ecuador: D.E. 255 (2024), Art. 15, num. 2: el empleador debe identificar peligros, evaluar y controlar los riesgos laborales para evitar que se trabaje en condiciones inseguras.\nReferencia OSHA: General Duty Clause, Sección 5(a): lugar de trabajo libre de peligros reconocidos.");

  // ============ 24. 88 / 10 ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "04 · El dato de Heinrich");
  s.addText("88%", { x: 0.6, y: 1.0, w: 5, h: 2.0, fontFace: HF, bold: true, fontSize: 110, color: P.orange, margin: 0, valign: "middle" });
  s.addText("de los accidentes, por actos inseguros", { x: 0.6, y: 3.0, w: 5.2, h: 0.6, fontFace: BF, fontSize: 16, color: P.white, margin: 0 });
  s.addText("10%", { x: 0.6, y: 3.8, w: 5, h: 1.5, fontFace: HF, bold: true, fontSize: 80, color: P.sky, margin: 0, valign: "middle" });
  s.addText("por condiciones inseguras", { x: 0.6, y: 5.3, w: 5.2, h: 0.5, fontFace: BF, fontSize: 16, color: P.white, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.6, y: 1.4, w: 6.15, h: 4.5, fill: { color: P.bone }, rectRadius: 0.14 });
  s.addText("Pero detrás del acto inseguro casi siempre hay una falla del sistema:", { x: 7.0, y: 1.7, w: 5.4, h: 0.9, fontFace: BF, fontSize: 15, color: P.coal, margin: 0, valign: "top" });
  s.addText("capacitación insuficiente · presión de producción · procedimientos poco claros", { x: 7.0, y: 2.6, w: 5.4, h: 1.0, fontFace: BF, italic: true, fontSize: 14, color: P.sky, margin: 0, valign: "top" });
  s.addText("No culpes al trabajador: mejora el sistema.", { x: 7.0, y: 3.9, w: 5.4, h: 1.6, fontFace: HF, bold: true, fontSize: 26, color: P.navy, margin: 0, valign: "middle" });
  source(s, "Fuente: Heinrich, H. W. (1931). Industrial Accident Prevention.", true);
  footer(s, true);

  // ============ PAUSA 2 ============
  pausa(2, "El rol del profesional SST");

  // ============ 25. DIVISOR 05 ============
  s = divider("05", "El rol del profesional SST", "Agente de cambio, no inspector de cascos", "d5", "Imagen referencial generada con IA");

  // ============ 26. FUNCIONES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "05 · Funciones"); title(s, "Cuatro sombreros del profesional SST");
  const roles = [["FaHardHat", "Técnicas", "Identificar peligros · evaluar riesgos · diseñar controles · investigar incidentes · inspeccionar"], ["FaClipboardList", "De gestión", "Sistema de gestión · Reglamento Interno de SST · programa anual · indicadores · Comité o delegado"], ["FaChalkboardTeacher", "De formación", "Plan de capacitación · inducción · brigadas de emergencia · liderazgo visible"], ["FaGavel", "Legales", "Registros en el SUT · reportes al IESS en plazo · registros obligatorios · inspecciones"]];
  roles.forEach(([k, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.6 + col * 6.2, y = 1.75 + row * 2.45;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 5.95, h: 2.2, fill: { color: i === 0 || i === 3 ? P.bone : P.white }, line: { color: P.bone, width: 1.5 }, rectRadius: 0.12 });
    circleIcon(s, k, x + 0.3, y + 0.35, 1.1, P.navy);
    s.addText(t, { x: x + 1.65, y: y + 0.3, w: 4.1, h: 0.55, fontFace: HF, bold: true, fontSize: 20, color: P.navy, margin: 0 });
    s.addText(d, { x: x + 1.65, y: y + 0.9, w: 4.1, h: 1.15, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Técnicas: identificar peligros y evaluar riesgos; diseñar controles operacionales; supervisar el cumplimiento; investigar incidentes con metodologías de análisis causal; inspecciones y auditorías internas.\nDe gestión: diseñar, implementar y mantener el SG-SST; elaborar y actualizar el Reglamento Interno de SST (obligatorio en Ecuador); programa anual; indicadores de frecuencia, gravedad e incidencia; coordinar con Comité o delegado y personal de salud.\nDe formación: planes de capacitación, materiales e inducción, brigadas de emergencia, cultura y liderazgo visible.\nLegales y administrativas: registros en el SUT, reportes al IESS dentro de plazo, registros obligatorios, coordinación con inspectores del MDT y auditores del IESS.");

  // ============ 27. MITO DEL TÉCNICO DE LA FOTO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "05 · Desmitificando el rol"); title(s, "El mito del “técnico de la foto”", { w: 7.5 });
  s.addImage({ data: ph.myth, x: 0.6, y: 1.75, w: 3.9, h: 3.9 });
  credit(s, "Imagen referencial generada con IA", 0.6, 5.4, 3.9);
  s.addText("“Viene a multarnos, toma fotos, llena papeles y solo interrumpe el trabajo.”", { x: 0.6, y: 5.75, w: 3.9, h: 0.9, fontFace: QF, italic: true, fontSize: 13, color: "6B7686", margin: 0, valign: "top" });
  const myths = [["Tomar fotos y retirarse", "Caminar el proceso con el trabajador"], ["Observaciones sin seguimiento", "Soluciones técnicas hasta el cierre"], ["Prohibir sin explicar", "Educar y generar conciencia del riesgo"], ["Ser el “policía” de la seguridad", "Ser el asesor de confianza"], ["Ver la SST como un costo", "Demostrar con indicadores que reduce costos"]];
  s.addText("NO ES SST", { x: 4.9, y: 1.65, w: 3.6, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("SST DE ALTO VALOR", { x: 8.85, y: 1.65, w: 3.9, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 3, margin: 0 });
  myths.forEach(([a, b], i) => {
    const y = 2.1 + i * 0.86;
    s.addText(a, { x: 4.9, y, w: 3.6, h: 0.72, fontFace: BF, fontSize: 13, color: "6B7686", margin: 0, valign: "middle", strike: "sngStrike" });
    s.addImage({ data: ic.FaArrowRight, x: 8.45, y: y + 0.24, w: 0.26, h: 0.26 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 8.85, y, w: 3.9, h: 0.72, fill: { color: P.navy }, rectRadius: 0.08 });
    s.addText(b, { x: 9.05, y, w: 3.6, h: 0.72, fontFace: BF, bold: true, fontSize: 12.5, color: P.white, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("La percepción tiene una causa: en muchas organizaciones el técnico SST fue contratado solo para cumplir con la ley, sin autoridad ni herramientas. Resultado: un profesional reactivo y burocrático.\nOtras dos filas de la tabla del PDF: levantar observaciones vs. usar los datos de los registros para decisiones preventivas; actuar solo después del accidente vs. eliminar peligros antes de que se conviertan en accidentes.");

  // ============ 28. LA VERDAD ============
  s = pres.addSlide(); bg(s, P.white);
  s.addImage({ data: ph.walk, x: 0, y: 0, w: 6.4, h: 7.5 });
  credit(s, "Imagen referencial generada con IA", 0.2, 7.1, 6.0);
  s.addText("05 · LA VERDAD", { x: 7.0, y: 0.4, w: 5.5, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Un buen profesional SST no interrumpe la producción: la protege.", { x: 7.0, y: 0.9, w: 5.75, h: 2.2, fontFace: HF, bold: true, fontSize: 28, color: P.navy, margin: 0, valign: "top" });
  const val = [["FaShieldAlt", "Reduce accidentes y ausentismo"], ["FaGavel", "Evita sanciones legales"], ["FaChartLineW", "Hace la organización más resiliente"]];
  val.forEach(([k, t], i) => {
    const y = 3.35 + i * 0.85;
    circleIcon(s, k === "FaShieldAlt" ? "FaShieldAlt" : k, 7.0, y, 0.6, P.navy);
    s.addText(t, { x: 7.8, y, w: 4.9, h: 0.6, fontFace: BF, fontSize: 15, color: P.coal, margin: 0, valign: "middle" });
  });
  s.addText("Su valor se mide en vidas protegidas, no en fotos tomadas.", { x: 7.0, y: 6.0, w: 5.75, h: 0.6, fontFace: QF, italic: true, fontSize: 17, color: P.orange, margin: 0 });
  footer(s, false, 7.0);

  // ============ 29. PERFIL SEGÚN D.E. 255 ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "05 · Perfil según la normativa ecuatoriana"); title(s, "Responsables de SST en el D.E. 255 (Art. 18)");
  const perf = [["FaUserShield", "Art. 19", "Monitor de seguridad e higiene", "Trabajador designado que acredita competencias en SST; actúa solo en su centro de trabajo."], ["FaUserGraduate", "Art. 20", "Técnico de seguridad e higiene", "Título de tercer y/o cuarto nivel en SST, registrado por el órgano rector de Educación Superior."], ["FaIdCard", "Art. 24", "Registro", "Los responsables de SST se registran en la plataforma del ente rector del trabajo."], ["FaHandshake", "Art. 25", "Servicios externos", "La asesoría puede prestarse por servicios externos, según la normativa del MDT."]];
  perf.forEach(([k, art, t, d], i) => {
    const x = 0.6 + i * 3.08;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 1.85, w: 2.85, h: 4.0, fill: { color: P.white }, rectRadius: 0.12 });
    circleIcon(s, k, x + 0.3, 2.15, 0.95, P.bone);
    s.addText(art, { x: x + 1.4, y: 2.35, w: 1.3, h: 0.5, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0, valign: "middle" });
    s.addText(t, { x: x + 0.3, y: 3.25, w: 2.4, h: 0.8, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.3, y: 4.1, w: 2.4, h: 1.6, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  s.addText("Los responsables se definen según el número de trabajadores y el nivel de riesgo de la empresa.", { x: 0.6, y: 6.05, w: 12, h: 0.4, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Además, la calificación como Organismo Consultor y Capacitador (OCC) ante el Ministerio del Trabajo permite prestar servicios formales de capacitación y consultoría en SST. Se suma la actualización continua en normativa nacional e internacional (OSHA, ISO 45001).");

  // ============ 30. ACTIVIDAD PRÁCTICA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 30 min de trabajo + 15 de puesta en común"); title(s, "Caso: la troqueladora", { w: 6 });
  s.addImage({ data: ph.press, x: 0.6, y: 1.6, w: 5.6, h: 4.2 });
  credit(s, "Imagen referencial generada con IA", 0.6, 5.55, 5.6);
  const facts = ["Lesión en la mano al destrabar material", "Máquina sin guarda de protección", "Sin guantes: “incomodaban”", "Guarda averiada hace 3 semanas, sin reportar por presión de producción", "Sin procedimiento escrito para destrabar"];
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.6, y: 1.6, w: 6.15, h: 2.15, fill: { color: P.bone }, rectRadius: 0.1 });
  s.addText(facts.map((f, i) => ({ text: f, options: { bullet: true, breakLine: i < facts.length - 1 } })), { x: 6.8, y: 1.7, w: 5.8, h: 1.95, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "middle", paraSpaceAfter: 2 });
  const steps = ["¿Incidente o accidente?", "3 peligros y su tipo", "Cadena ILCI: falta de control, causas básicas, causas inmediatas", "Medidas con la jerarquía de controles", "¿Qué debió hacer el técnico SST?"];
  steps.forEach((t, i) => {
    const y = 3.95 + i * 0.5;
    s.addShape(pres.shapes.OVAL, { x: 6.6, y: y + 0.04, w: 0.38, h: 0.38, fill: { color: P.orange } });
    s.addText(String(i + 1), { x: 6.6, y: y + 0.04, w: 0.38, h: 0.38, fontFace: HF, bold: true, fontSize: 12, color: P.navy, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: 7.15, y, w: 5.6, h: 0.46, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  });
  s.addText("Individual o en pareja · entrega máx. 2 páginas", { x: 6.6, y: 6.5, w: 6.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, margin: 0 });
  footer(s);
  s.addNotes("Caso: en una empresa manufacturera, un operario se lesiona la mano al retirar material atascado en una troqueladora. La máquina no tenía guarda. No usaba guantes porque 'incomodaban'. El supervisor sabía que la guarda estaba averiada desde hace 3 semanas, pero no lo reportó por presión de producción. No existía procedimiento escrito para el destascado.\nInstrucciones: 1) Clasificar el evento con las definiciones del módulo. 2) Identificar al menos 3 peligros y clasificarlos (mecánico, organizacional, comportamental…). 3) Modelo ILCI: a) falta de control; b) causas básicas; c) causas inmediatas. 4) Medidas preventivas con la jerarquía de controles (eliminación, sustitución, ingeniería, administrativos, EPP). 5) Rol del técnico SST: ¿qué acciones concretas habrían generado valor real?");

  // ============ 31. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = [["La SST es un derecho constitucional, no un favor"], ["Peligro ≠ Riesgo"], ["Los cuasi-accidentes son alarmas: repórtalos"], ["Actúa en la base de la pirámide"], ["La causa raíz es casi siempre la falta de control"], ["Cultura = liderazgo + reporte sin miedo + aprendizaje"]];
  keys.forEach(([t], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.85, h: 2.05, fill: { color: i === 4 ? P.bone : P.coal }, rectRadius: 0.12 });
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.1, fontFace: HF, bold: true, fontSize: 15, color: i === 4 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Repasar también: Bird demuestra que por cada accidente grave hay 600 incidentes sin lesión; el modelo ILCI tiene 5 eslabones; el profesional SST en Ecuador tiene obligaciones técnicas, de gestión, formativas y legales.");

  // ============ 32. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 1 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Introducción a la SST: historia, conceptos y cultura de seguridad", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 2"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 4.65, w: 3.3, h: 1.3, fill: { color: P.coal }, rectRadius: 0.12 });
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_01_Fundamentos_SST_v2.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
