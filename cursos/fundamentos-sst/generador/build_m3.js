// Módulo 3 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 3 — Peligros y riesgos";


  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/R1.png", 5.933, 7.5, "centre", 642),
    d1: await photo("canva/R2.png", 6.0, 7.5, "centre", 900),
    d2: await photo("canva/R3_div.png", 6.0, 7.5, "centre", 760),
    d3: await photo("canva/R4.png", 6.0, 7.5, "centre", 900),
    d4: await photo("canva/R5.png", 6.0, 7.5, "centre", 900),
    caseImg: await photo("canva/R6.png", 5.6, 3.9),
  };
  const ic = {};
  const need = {
    FaLightbulb: P.orange, FaLayerGroup: P.orange, FaSearch: P.orange, FaBalanceScale: P.orange, FaCalculator: P.orange, FaSitemap: P.orange, FaLaptop: P.orange,
    FaQuoteLeft: P.orange, FaArrowRight: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaSyncAlt: P.orange,
    FaVolumeUp: P.navy, FaFlask: P.navy, FaBiohazard: P.navy, FaCogs: P.navy, FaPeopleCarry: P.navy, FaBrain: P.navy,
    FaWalking: P.navy, FaClipboardCheck: P.navy, FaListOl: P.navy, FaCamera: P.navy, FaComments: P.navy, FaFileAlt: P.navy,
    FaBan: P.navy, FaExchangeAlt: P.navy, FaTools: P.navy, FaClipboardList: P.navy, FaHardHat: P.navy,
    FaExclamationTriangle: P.navy, FaUserInjured: P.navy, FaChartBar: P.navy, FaWeightHanging: P.navy, FaRedo: P.navy,
    FaIndustry: P.navy, FaFileSignature: P.navy, FaStethoscope: P.navy, FaCheck: P.navy, FaBoxes: P.navy, FaUserMd: P.navy,
    FaThermometerHalf: P.navy, FaWaveSquare: P.navy, FaRadiation: P.navy, FaSun: P.navy, FaTint: P.navy, FaPlus: P.navy, FaBuilding: P.navy, FaBolt: P.navy, FaFireAlt: P.navy,
    FaVirus: P.navy, FaBacterium: P.navy, FaBug: P.navy, FaDna: P.navy, FaDisease: P.navy, FaSmog: P.navy, FaDumbbell: P.navy, FaStreetView: P.navy, FaUsers: P.navy, FaUserClock: P.navy, FaWind: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaSeedlingN = await icon("FaSeedling", P.navy);
  ic.FaLightbulbN = await icon("FaLightbulb", P.navy);
  ic.FaExclW = await icon("FaExclamationTriangle", P.white);
  ic.FaHardHatW = await icon("FaHardHat", P.white);
  ic.FaCalcW = await icon("FaCalculator", P.white);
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

  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, "Imagen referencial generada con IA", 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 03", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Peligros y riesgos", { x: 0.6, y: 2.95, w: 6.7, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0 });
  s.addText("identificar, evaluar y controlar", { x: 0.6, y: 3.85, w: 6.7, h: 0.6, fontFace: QF, italic: true, fontSize: 24, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.75, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "5 horas", options: { bold: true, color: P.white } }, { text: "   ·   D.E. 255 · OSHA 29 CFR · ISO 45001:2018", options: { color: P.gray } }],
    { x: 0.6, y: 5.05, w: 6.7, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 3: Identificación de peligros y evaluación de riesgos. 5 horas, 7 subtemas, una actividad práctica de 60 min (bodega de materiales) y una evaluación de 10 preguntas (aprobación 7/10).\nIdea fuerza (Introducción del PDF): identificar peligros y evaluar riesgos es el punto de partida de cualquier sistema de gestión de SST. Sin este diagnóstico, ninguna medida de control puede ser técnicamente fundamentada ni legalmente suficiente.\nBase legal: D.E. 255, Art. 15 (num. 2) — identificar peligros, evaluar y controlar los riesgos; Art. 47 — aplicar metodologías reconocidas. Se alinea con ISO 45001:2018 (cláusula 6.1) y OSHA 29 CFR 1910.\n\nREPASO DEL M2 (3 min): ¿qué artículo del D.E. 255 contiene los deberes del empleador? (Art. 15). ¿Qué Anexo es la lista de verificación? (Anexo 1). Hoy bajamos el numeral 2 del Art. 15 a la práctica.");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Del concepto a la matriz y al control");
  const ruta = [["FaLightbulb", "3.1", "Conceptos clave"], ["FaLayerGroup", "3.2", "Clasificación de peligros"], ["FaSearch", "3.3", "Metodologías de identificación"], ["FaBalanceScale", "3.4", "Matriz GTC-45 / INSST"], ["FaCalculator", "3.5", "Métodos cuantitativos"], ["FaSitemap", "3.6", "Jerarquía de controles"], ["FaLaptop", "3.7", "Documentación en el SUT"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.75;
    card(s, x, 2.0, 1.6, 3.2, P.white);
    s.addText(num, { x: x + 0.2, y: 2.2, w: 1.3, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.2, y: 2.9, w: 0.6, h: 0.6 });
    s.addText(t, { x: x + 0.2, y: 3.7, w: 1.35, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "evaluación de riesgos de una bodega de materiales  ·  evaluación de 10 preguntas (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (5 h = 300 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M2 y rompehielos (15 min)\n0:15 3.1 Conceptos clave (25 min)\n0:40 3.2 Clasificación de peligros + dinámica «¿De qué tipo es?» (30 min)\n1:10 PAUSA ACTIVA 1 (10 min)\n1:20 3.3 Metodologías de identificación + mini AST (25 min)\n1:45 3.4 Matriz GTC-45 / INSST + ejemplo guiado (40 min)\n2:25 PAUSA ACTIVA 2 (10 min)\n2:35 3.5 Métodos cuantitativos: FINE, RAMP, NIOSH (30 min)\n3:05 3.6 Jerarquía de controles + reto «Sube un escalón» (20 min)\n3:25 3.7 Documentación en el SUT (15 min)\n3:40 PAUSA BREVE (5 min)\n3:45 Actividad práctica: bodega de materiales (40 min de trabajo + 20 de puesta en común)\n4:45 Puntos clave y cierre (15 min)\nLa evaluación (10 preguntas, unos 20 min según el PDF) puede rendirse en la plataforma al terminar la sesión. Si un tema se alarga, recorta RAMP (se profundiza en el Módulo 5), no la matriz ni la actividad práctica.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Distinguir", "peligro, riesgo, factor de riesgo y daño"], ["Clasificar", "los peligros según la tipología ecuatoriana e internacional"], ["Aplicar", "metodologías de identificación en contextos reales"], ["Evaluar", "riesgos con la matriz GTC-45 / INSST"], ["Reconocer", "cuándo aplicar FINE, RAMP o NIOSH"], ["Implementar", "la jerarquía de controles"], ["Documentar", "la evaluación conforme al D.E. 255 y al AM MDT-2024-196"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14.5, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Identificar peligros y evaluar riesgos con metodologías reconocidas en Ecuador y en el ámbito internacional.", { x: 9.1, y: 2.2, w: 3.7, h: 2.8, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general: capacitar al participante en los fundamentos técnicos y normativos de la identificación de peligros y evaluación de riesgos laborales, aplicando metodologías reconocidas en Ecuador y en el ámbito internacional.\nCompetencias — Saber: conceptos de peligro, riesgo y factor de riesgo; normativa ecuatoriana (D.E. 255, Código del Trabajo, IESS/CD 513) y estándares internacionales (OSHA 29 CFR, ISO 45001:2018). Saber hacer: identificar peligros en una tarea o puesto, aplicar la matriz GTC-45/INSST, priorizar controles según la jerarquía y documentar para el SUT y la inspección. Saber ser: actitud crítica y proactiva; la evaluación no es un trámite sino la base de toda acción preventiva.\n\nROMPEHIELOS «¿Quién tiene matriz?» (8 min): encuesta en el chat — A) mi empresa tiene matriz de riesgos y la uso; B) existe, pero nadie la mira; C) no existe o no sé. Pide a dos o tres participantes de la opción B que cuenten por qué no se usa. Retómalo en la diapositiva de documentación: una matriz guardada no controla ningún riesgo.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Peligros y factores de riesgo", "Llamar a cada cosa por su nombre", "d1", "Imagen referencial generada con IA");
  s.addNotes("Antes de identificar o evaluar cualquier riesgo, el profesional SST debe dominar el vocabulario técnico con precisión. La confusión entre estos términos genera diagnósticos incorrectos y medidas de control inadecuadas.");

  // ---------- plantilla de concepto (igual que M4 y M5) ----------
  const RX = 5.65, RW = 7.1;
  const concept = (k, ttl, sym, def, how, o = {}) => {
    const s = pres.addSlide(); bg(s, o.bg || P.white);
    kicker(s, k); title(s, ttl);
    card(s, 0.6, 1.7, 4.7, 4.85, P.navy);
    s.addText(sym, { x: 0.9, y: 1.85, w: 4.1, h: 0.85, fontFace: HF, bold: true, fontSize: o.symSize || 32, color: P.orange, margin: 0, valign: "middle" });
    s.addText("¿QUÉ ES?", { x: 0.9, y: 2.8, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
    s.addText(def, { x: 0.9, y: 3.12, w: 4.1, h: o.defH || 2.0, fontFace: BF, fontSize: o.defSize || 14, color: P.white, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: 5.2, w: 0.8, h: 0.05, fill: { color: P.orange } });
    s.addText(o.howLabel || "FUENTE", { x: 0.9, y: 5.32, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
    s.addText(how, { x: 0.9, y: 5.62, w: 4.1, h: 0.85, fontFace: BF, fontSize: o.howSize || 12, color: "D6DCE4", margin: 0, valign: "top" });
    return s;
  };
  const key = (s, t, y = 5.85, h = 0.7) => {
    card(s, RX, y, RW, h, P.orange, 0.08);
    s.addText([{ text: "Dato clave:  ", options: { bold: true } }, { text: t }], { x: RX + 0.25, y, w: RW - 0.5, h, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  };
  const sub = (s, t, x, y, w) => s.addText(t, { x, y, w, h: 0.35, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0 });
  const example = (s, t, y, h = 1.0) => {
    card(s, RX, y, RW, h, P.bone, 0.08);
    s.addText([{ text: "EJEMPLO  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.navy } }], { x: RX + 0.25, y, w: RW - 0.5, h, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  };
  // cuadrícula de agentes / clases con ícono
  const cells = (s, items, cols, y, ch, fill = P.bone, fs = 12.5) => {
    const gap = 0.15, cw = (RW - gap * (cols - 1)) / cols;
    items.forEach(([k, t], i) => {
      const x = RX + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
      card(s, x, yy, cw, ch, fill, 0.08);
      circleIcon(s, k, x + 0.15, yy + (ch - 0.5) / 2, 0.5, P.white);
      s.addText(t, { x: x + 0.8, y: yy, w: cw - 0.9, h: ch, fontFace: HF, bold: true, fontSize: fs, color: P.navy, margin: 0, valign: "middle" });
    });
  };
  // tarjeta con título y texto (lado derecho)
  const tcard = (s, x, y, w, h, t, d, fill = P.bone, tc = P.navy, fs = 12) => {
    card(s, x, y, w, h, fill, 0.08);
    s.addText(t, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: 0.35, fontFace: HF, bold: true, fontSize: 13, color: fill === P.navy ? P.orange : tc, margin: 0 });
    s.addText(d, { x: x + 0.2, y: y + 0.5, w: w - 0.4, h: h - 0.6, fontFace: BF, fontSize: fs, color: fill === P.navy ? P.white : P.coal, margin: 0, valign: "top" });
  };

  // ============ 5. PELIGRO ============
  s = concept("3.1 · Concepto 1 de 4", "Peligro: lo que puede hacer daño", "Peligro",
    "Amenaza, fuente, situación, condición o característica que potencialmente pone en riesgo la vida, la seguridad y la salud de los trabajadores, así como la infraestructura o el entorno.",
    "D.E. 255 (2024), Art. 3, num. 41.\nISO 45001:2018, término 3.19.");
  sub(s, "Dos referentes, la misma idea", RX, 1.7, RW);
  tcard(s, RX, 2.15, 3.45, 2.0, "Ecuador · D.E. 255", "Amplía el alcance: el peligro amenaza a las personas, pero también a la infraestructura y al entorno.");
  tcard(s, RX + 3.65, 2.15, 3.45, 2.0, "ISO 45001:2018 · 3.19", "«Fuente con un potencial para causar lesiones y deterioro de la salud». Se centra en las personas.");
  example(s, "En Industrias del Litoral S.A., una máquina de corte sin guarda es un peligro aunque nadie se haya lesionado todavía.", 4.35, 1.3);
  key(s, "el peligro existe o no existe: se identifica, no se calcula.");
  footer(s);
  s.addNotes("Definición legal en Ecuador — D.E. 255 (2024), Art. 3, num. 41: «Peligro: es la amenaza, fuente, situación, condición o características que potencialmente pongan en riesgo la vida, afectar la seguridad y salud de los trabajadores, así como la infraestructura o el entorno».\nISO 45001:2018, 3.19: «fuente con un potencial para causar lesiones y deterioro de la salud». La nota de la norma aclara que incluye fuentes, situaciones peligrosas y circunstancias de exposición.\nCorrección respecto del texto anterior del módulo: la frase «fuente, situación o acto con potencial de causar daño en términos de lesiones o enfermedades, daño a la propiedad, daño al ambiente de trabajo…» corresponde a la antigua OHSAS 18001, no a la ISO 45001:2018. Si un participante la trae, explica que es la definición derogada.\nPregunta al grupo: nombren un peligro de su puesto. Comprueba que nombren la fuente (la máquina, el químico, la altura), no el accidente.");

  // ============ 6. RIESGO ============
  s = concept("3.1 · Concepto 2 de 4", "Riesgo: cuánto y qué tan grave", "Riesgo laboral",
    "Probabilidad de que ocurra un evento o la exposición a peligros, y la severidad de la lesión o enfermedad que pueda producir ese evento o exposición, de modo que afecte la capacidad de trabajar de forma temporal o permanente.",
    "D.E. 255 (2024), Art. 3, num. 51.\nISO 45001:2018, 3.21: «riesgo para la SST».", { defSize: 13, symSize: 30 });
  card(s, RX, 1.7, RW, 1.05, P.navy, 0.1);
  s.addText("RIESGO = PROBABILIDAD × CONSECUENCIA", { x: RX + 0.3, y: 1.7, w: RW - 0.6, h: 1.05, fontFace: HF, bold: true, fontSize: 19, color: P.white, margin: 0, valign: "middle", align: "center" });
  tcard(s, RX, 2.95, 3.45, 1.35, "Probabilidad", "¿Qué tan posible es que el evento o la exposición ocurra?");
  tcard(s, RX + 3.65, 2.95, 3.45, 1.35, "Consecuencia", "Si ocurre, ¿qué tan grave sería la lesión o la enfermedad?");
  example(s, "Mismo peligro, distinto riesgo: la cortadora sin guarda que se usa 10 minutos a la semana frente a la que se opera toda la jornada.", 4.5, 1.2);
  key(s, "el riesgo se calcula; por eso dos puestos con el mismo peligro pueden tener prioridades distintas.");
  footer(s);
  s.addNotes("Definición legal — D.E. 255 (2024), Art. 3, num. 51: «Riesgo laboral: es la probabilidad de que ocurra un evento o la exposición a peligros y la severidad de la lesión o enfermedad, que fuera producida por el evento o exposición; y que, afecten la posibilidad de cumplir las labores de manera temporal o permanente».\nISO 45001:2018 distingue dos términos: 3.20 «riesgo» (efecto de la incertidumbre, en sentido general) y 3.21 «riesgo para la SST» (combinación de la probabilidad de que ocurran eventos o exposiciones peligrosas relacionados con el trabajo y la severidad de las lesiones y deterioro de la salud que pueden causar). El que usamos en este curso es el 3.21.\nPuente: la matriz GTC-45 / INSST del bloque 03 es justamente una forma de poner números a esta multiplicación.");

  // ============ 7. FACTOR DE RIESGO ============
  s = concept("3.1 · Concepto 3 de 4", "Factor de riesgo: lo que inclina la balanza", "Factor de riesgo",
    "Elemento agresor o conjunto de ellos que, estando presente en las condiciones de trabajo, puede aumentar la probabilidad de que ocurra un accidente, un incidente de trabajo o una enfermedad profesional.",
    "D.E. 255 (2024), Art. 3, num. 30.", { symSize: 30 });
  sub(s, "Del peligro al factor de riesgo", RX, 1.7, RW);
  const fr = [["Peligro", "Máquina con partes móviles", P.navy, P.white], ["Factores de riesgo", "Guarda retirada · sin mantenimiento · operador sin capacitación", P.sky, P.white], ["Efecto", "Sube la probabilidad de atrapamiento", P.orange, P.navy]];
  fr.forEach(([t, d, f, tc], i) => {
    const x = RX + i * 2.42;
    card(s, x, 2.15, 2.2, 2.1, f, 0.08);
    s.addText(t, { x: x + 0.15, y: 2.25, w: 1.9, h: 0.45, fontFace: HF, bold: true, fontSize: 13, color: tc, margin: 0 });
    s.addText(d, { x: x + 0.15, y: 2.75, w: 1.9, h: 1.4, fontFace: BF, fontSize: 12, color: tc, margin: 0, valign: "top" });
    if (i < 2) s.addImage({ data: ic.FaArrowRight, x: x + 2.22, y: 3.05, w: 0.18, h: 0.18 });
  });
  tcard(s, RX, 4.45, RW, 1.2, "Uso frecuente en Ecuador", "«Factor de riesgo» también nombra las categorías: factores físicos, químicos, biológicos, de seguridad, ergonómicos y psicosociales.", P.bone, P.navy, 12);
  key(s, "corregir los factores de riesgo baja la probabilidad; eliminar el peligro quita el riesgo de raíz.");
  footer(s);
  s.addNotes("Definición legal — D.E. 255 (2024), Art. 3, num. 30: «Factor de riesgo: es el elemento agresor o conjunto de ellos que, estando presente en las condiciones de trabajo, puede aumentar la probabilidad de ocurrencia de un accidente, incidente de trabajo o enfermedad profesional».\nCorrección: el texto anterior del módulo citaba una definición de terminología INSST «adaptada». Ya no hace falta: el D.E. 255 tiene definición propia y es la que debe usarse en Ecuador.\nEl mismo D.E. 255 usa «factores de riesgo» para las categorías (p. ej., Art. 3, num. 15, «factores de riesgo ergonómicos y psicosociales»), y la CD 513 del IESS habla de factores de riesgo químico, físico, biológico, ergonómico y psicosocial (Art. 9). Por eso en la práctica se oyen ambos usos.\nPregunta al grupo: con el peligro que nombraron antes, ¿qué factores de riesgo lo hacen más probable en su empresa?");

  // ============ 8. DAÑO ============
  s = concept("3.1 · Concepto 4 de 4", "Daño: el riesgo que se materializó", "Daño",
    "Daños derivados del trabajo: enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo.",
    "D.E. 255 (2024), Art. 3, num. 21 (y nums. 1 y 25 para accidente y enfermedad profesional).", { howSize: 11.5 });
  sub(s, "Dos formas de llegar al daño", RX, 1.7, RW);
  tcard(s, RX, 2.15, 3.45, 2.3, "Accidente de trabajo", "Suceso imprevisto y repentino, por causa o con ocasión del trabajo. Lesión inmediata.\nEj.: fractura por atrapamiento.");
  tcard(s, RX + 3.65, 2.15, 3.45, 2.3, "Enfermedad profesional", "Patología o daño por exposición a factores de riesgo propios de la actividad. Aparece con el tiempo.\nEj.: pérdida auditiva por ruido.");
  tcard(s, RX, 4.65, RW, 1.0, "Lo que el daño nos dice", "Que el control falló o no existía. Por eso se investiga y se actualiza la evaluación (D.E. 255, Art. 47).", P.bone, P.navy, 12);
  key(s, "prevenir es actuar antes del daño; investigar es aprender después de él.");
  footer(s);
  s.addNotes("Definición legal — D.E. 255 (2024), Art. 3, num. 21: «Daños derivados del trabajo: son las enfermedades, patologías o lesiones sufridas con motivo u ocasión del trabajo».\nAccidente de trabajo (Art. 3, num. 1): «todo suceso imprevisto y repentino que sobreviene por causa, consecuencia o con ocasión del trabajo originado por la actividad laboral…». Enfermedad profesional (Art. 3, num. 25): «la patología médica contraída o daño sufrido, como resultado de la exposición a factores de riesgo inherentes a la actividad laboral, que el trabajador realiza por cuenta ajena».\nCorrección: el texto anterior del módulo dejaba el concepto de daño sin fuente; ahora tiene su base legal.\nArt. 47: la identificación y evaluación se actualiza de inmediato cuando ocurren accidentes de trabajo o enfermedades profesionales.");

  // ============ 9. CADENA CONCEPTOS (referencia rápida) ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.1 · Referencia rápida"); title(s, "Cuatro conceptos, una misma historia");
  const cc = [["Peligro", "Fuente o condición con potencial dañino", "Máquina sin guarda de protección", P.navy, P.white], ["Factor de riesgo", "Lo que aumenta la probabilidad del evento", "Ausencia de mantenimiento preventivo", P.sky, P.white], ["Riesgo", "Probabilidad × consecuencia del evento dañino", "Alta probabilidad de atrapamiento con consecuencia grave", P.orange, P.navy], ["Daño", "Lesión o enfermedad al materializarse el riesgo", "Fractura por atrapamiento en la máquina sin guarda", P.coal, P.white]];
  cc.forEach(([t, d, e, fill, tc], i) => {
    const x = 0.6 + i * 3.1;
    card(s, x, 1.8, 2.75, 2.35, fill);
    s.addText(t, { x: x + 0.25, y: 1.95, w: 2.3, h: 0.6, fontFace: HF, bold: true, fontSize: 19, color: tc, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 2.6, w: 2.3, h: 1.4, fontFace: BF, fontSize: 13, color: tc, margin: 0, valign: "top" });
    if (i < 3) s.addImage({ data: ic.FaArrowRight, x: x + 2.8, y: 2.8, w: 0.26, h: 0.26 });
    card(s, x, 4.35, 2.75, 1.5, P.white);
    s.addText("EJEMPLO", { x: x + 0.25, y: 4.5, w: 2.3, h: 0.3, fontFace: HF, bold: true, fontSize: 9, color: P.orange, charSpacing: 3, margin: 0 });
    s.addText(e, { x: x + 0.25, y: 4.8, w: 2.3, h: 0.95, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  });
  source(s, "Definiciones: D.E. 255 (2024), Art. 3, nums. 41, 30, 51 y 21 · ISO 45001:2018, 3.19 y 3.21 · Tabla 3.1 del módulo.");
  footer(s);
  s.addNotes("Diapositiva de repaso: los cuatro conceptos en una sola historia, con el mismo ejemplo de principio a fin (Tabla 3.1 del módulo).\nPregunta al grupo: con un peligro de su propio puesto, ¿cuál sería el factor de riesgo, el riesgo y el daño? Pide dos o tres ejemplos y corrige en voz alta si confunden peligro con daño («caída» es el evento; «la escalera dañada» es el peligro).");

  // ============ 10. CALLOUT ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "3.1 · Error frecuente");
  s.addText([{ text: "El peligro ", options: { color: P.white } }, { text: "EXISTE.", options: { color: P.orange } }], { x: 0.6, y: 1.6, w: 12.1, h: 1.3, fontFace: HF, bold: true, fontSize: 54, margin: 0, valign: "middle" });
  s.addText([{ text: "El riesgo ", options: { color: P.white } }, { text: "SE CALCULA.", options: { color: P.orange } }], { x: 0.6, y: 2.9, w: 12.1, h: 1.3, fontFace: HF, bold: true, fontSize: 54, margin: 0, valign: "middle" });
  s.addText("Usar «peligro» y «riesgo» como sinónimos lleva a evaluar mal la prioridad de las intervenciones.", { x: 0.6, y: 4.7, w: 10, h: 1.0, fontFace: QF, italic: true, fontSize: 20, color: P.gray, margin: 0, valign: "top" });
  footer(s, true);
  s.addNotes("Alerta del módulo: muchos trabajadores y técnicos usan «peligro» y «riesgo» como sinónimos. Es incorrecto y puede llevar a evaluar incorrectamente la prioridad de las intervenciones. El peligro EXISTE (es objetivo); el riesgo SE CALCULA (combina probabilidad y consecuencia).");

  // ============ 11. TERMINOLOGÍA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.1 · Terminología"); title(s, "Ecuador e ISO 45001: la misma idea");
  tbl(s, ["Término", "Ecuador · D.E. 255 (2024), Art. 3", "ISO 45001:2018"], [
    ["Peligro", "Amenaza, fuente, situación, condición o característica que puede poner en riesgo la vida, la seguridad y salud, la infraestructura o el entorno (num. 41)", "Fuente con un potencial para causar lesiones y deterioro de la salud (3.19)"],
    ["Riesgo", "Probabilidad de un evento o exposición a peligros y severidad de la lesión o enfermedad que produciría (num. 51)", "Riesgo para la SST: probabilidad de eventos o exposiciones peligrosas y severidad de sus consecuencias (3.21)"],
    ["Evaluación de riesgos", "Proceso para estimar la magnitud de los riesgos que no se pudieron evitar, para decidir medidas preventivas (num. 28)", "Proceso de valoración de los riesgos para la SST (6.1.2.2)"]],
    { colW: [2.15, 5.3, 4.7], rowH: [0.55, 1.25, 1.25, 1.25], fs: 12.5 });
  footer(s);
  s.addNotes("Tabla 3.2 del módulo, corregida con los textos oficiales. Mensaje: ambos referentes coinciden en lo esencial; el D.E. 255 amplía el peligro a la infraestructura y al entorno.\nEvaluación de riesgos — D.E. 255, Art. 3, num. 28: «proceso dirigido a estimar la magnitud de aquellos riesgos de la actividad laboral que no hayan podido evitarse, obteniendo la información necesaria para que el empleador esté en condiciones de tomar una decisión sobre la necesidad de adoptar medidas preventivas».\nOSHA: en la guía OSHA 3071 (Job Hazard Analysis) se usa «hazard» como el potencial de daño y el JHA como herramienta equivalente al AST. En una multinacional escucharás «hazard», «risk» y «JHA»: es el mismo trabajo que exige el D.E. 255. Se retiró la columna de OSHA porque las citas que tenía no estaban verificadas en una norma 29 CFR.");

  // ============ 12. SEIS CATEGORÍAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.2 · D.E. 255, Art. 40"); title(s, "Seis categorías de riesgos laborales");
  const cat = [["FaVolumeUp", "Físicos", "Art. 41", "Temperaturas extremas · ruido · vibraciones · iluminación · radiaciones · humedad relativa"], ["FaFlask", "Químicos", "Art. 42", "Elementos o compuestos químicos, naturales o sintéticos, solos o en mezcla"], ["FaBiohazard", "Biológicos", "Art. 43", "Virus · bacterias · parásitos · hongos · vectores"], ["FaCogs", "De seguridad", "Art. 44", "Locativos · mecánicos · eléctricos · industriales mayores"], ["FaPeopleCarry", "Ergonómicos", "Art. 45", "Esfuerzo físico excesivo · movimientos repetitivos · posturas poco naturales"], ["FaBrain", "Psicosociales", "Art. 46", "Deficiencias en el diseño, la organización y la gestión del trabajo"]];
  cat.forEach(([k, t, a, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.75 + row * 2.4;
    card(s, x, y, 3.85, 2.2, P.white);
    circleIcon(s, k, x + 0.25, y + 0.25, 0.85, i === 3 ? P.orange : P.bone);
    s.addText([{ text: t, options: { bold: true, color: P.navy, breakLine: true } }, { text: a, options: { color: P.orange, fontSize: 12 } }], { x: x + 1.25, y: y + 0.2, w: 2.5, h: 0.95, fontFace: HF, fontSize: 18, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.25, y: y + 1.2, w: 3.4, h: 0.9, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  s.addText("El «riesgo mecánico» es solo una de las clases de los riesgos de seguridad (Art. 44, num. 2).", { x: 0.6, y: 6.55, w: 12, h: 0.35, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("El D.E. 255 (2024), Art. 40, reconoce seis categorías: físicos, químicos, biológicos, de seguridad, ergonómicos y psicosociales, definidas en los Arts. 41 a 46. El Anexo 3 (Norma Técnica), Art. 2, repite la misma clasificación.\nCorrecciones respecto del texto anterior del módulo:\n• La lista legal de agentes físicos (Art. 41) incluye la humedad relativa y no menciona la presión atmosférica (que solo entraría como «otros que fueran determinados en instrumentos técnicos»).\n• Los riesgos de seguridad no son sinónimo de «mecánicos»: el Art. 44 los divide en locativos, mecánicos, eléctricos, industriales mayores y otros.\nA continuación vemos cada categoría con su definición legal, una por diapositiva.");

  // ============ 13. FÍSICOS ============
  s = concept("3.2 · D.E. 255, Art. 41", "Riesgos físicos: energía en el ambiente", "Físicos",
    "Se producen por la exposición a agentes físicos —formas de energía presentes en el ambiente de trabajo— que pueden producir efectos nocivos sobre la seguridad y salud de los trabajadores.",
    "Se miden (sonómetro, dosímetro, luxómetro…) y se comparan con los límites del Anexo 3 (Art. 48).", { howLabel: "¿CÓMO SE EVALÚA?" });
  sub(s, "Agentes que enumera el Art. 41", RX, 1.7, RW);
  cells(s, [["FaThermometerHalf", "Temperaturas extremas"], ["FaVolumeUp", "Ruido"], ["FaWaveSquare", "Vibraciones"], ["FaLightbulbN", "Iluminación"], ["FaRadiation", "Radiaciones ionizantes"], ["FaSun", "Radiaciones no ionizantes"], ["FaTint", "Humedad relativa"], ["FaPlus", "Otros (instrumentos técnicos)"]], 2, 2.1, 0.62);
  example(s, "Compresor junto a la línea de envasado: ruido. Techo de zinc en la bodega: calor.", 5.12, 0.6);
  key(s, "el Anexo 3 desarrolla los principales: ruido Art. 4, vibración Art. 5, calor Art. 8 e iluminación Art. 10.");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 41: «Los riesgos físicos son aquellos que se producen debido a la exposición a agentes físicos, y que pueden producir efectos nocivos sobre la seguridad y salud de los trabajadores, siendo estos agentes los siguientes: 1. Temperaturas extremas: frío o calor; 2. Ruido; 3. Vibraciones; 4. Iluminación; 5. Radiaciones ionizantes; 6. Radiaciones no ionizantes; 7. Humedad relativa del ambiente; y, 8. Otros que fueran determinados en instrumentos técnicos nacionales e internacionales».\nAgente físico (Art. 3, num. 8): formas de energía presentes en el ambiente de trabajo con capacidad de generar daños.\nAnexo 3 (Norma Técnica): ruido Art. 4; vibración Art. 5; radiaciones ionizantes Art. 6; radiaciones no ionizantes Art. 7; calor Art. 8; frío Art. 9; iluminación Art. 10. Los límites y la medición se ven a fondo en el Módulo 4 (Higiene industrial).\nPregunta: ¿qué agente físico hay en su puesto y alguna vez se ha medido?");

  // ============ 14. QUÍMICOS ============
  s = concept("3.2 · D.E. 255, Art. 42", "Riesgos químicos: sustancias que dañan", "Químicos",
    "Se producen por la exposición a agentes —elementos o compuestos químicos, naturales o sintéticos, solos o mezclados— que pueden causar efectos nocivos sobre la seguridad y salud de los trabajadores.",
    "Se identifican con la ficha de datos de seguridad; se mide la concentración y se compara con el límite (Art. 48).", { howLabel: "¿CÓMO SE EVALÚA?" });
  sub(s, "Cómo se presentan (ejemplos)", RX, 1.7, RW);
  cells(s, [["FaSmog", "Polvos y humos"], ["FaWind", "Gases y vapores"], ["FaTint", "Líquidos y nieblas"]], 3, 2.1, 0.75);
  sub(s, "Por dónde entran al cuerpo", RX, 3.1, RW);
  ["Inhalación", "Piel", "Ingestión", "Parenteral"].forEach((t, i) => {
    const x = RX + i * 1.81;
    card(s, x, 3.5, 1.66, 0.55, i === 0 ? P.navy : P.bone, 0.08);
    s.addText(t, { x, y: 3.5, w: 1.66, h: 0.55, fontFace: HF, bold: true, fontSize: 12, color: i === 0 ? P.white : P.navy, align: "center", valign: "middle", margin: 0 });
  });
  example(s, "Ácidos y bases de limpieza guardados sin segregar y sin ficha de seguridad visible (caso de la bodega).", 4.3, 1.2);
  key(s, "el peligro depende de las propiedades de la sustancia y de cómo se usa (Art. 3, num. 9).");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 42: «Los riesgos químicos son aquellos que se producen debido a la exposición a agentes, ya sea como elementos o compuestos químicos, naturales o sintéticos, por sí solos o mezclados que pueden causar efectos nocivos sobre la seguridad y salud de los trabajadores».\nAgente químico (Art. 3, num. 9): todo elemento o compuesto químico que puede presentar un riesgo por sus propiedades físico-químicas, químicas o toxicológicas y por la forma en que se utiliza o se halla presente en el ambiente de trabajo.\nAnexo 3: riesgos químicos Art. 11; clasificación de contaminantes Art. 12; evaluación por inhalación Art. 13; transporte, almacenamiento y manejo Art. 14.\nLas formas de presentación y las vías de entrada son contenido técnico general (higiene industrial), no una lista del D.E. 255. La inhalación es la vía principal en la industria; por eso aparece resaltada.");

  // ============ 15. BIOLÓGICOS ============
  s = concept("3.2 · D.E. 255, Art. 43", "Riesgos biológicos: agentes vivos", "Biológicos",
    "Se producen por la exposición a agentes biológicos que pueden causar efectos nocivos sobre la seguridad y salud de los trabajadores.",
    "Por la actividad y la vía de contacto (personas, animales, fluidos, residuos). No siempre se mide.", { howLabel: "¿CÓMO SE EVALÚA?" });
  sub(s, "Agentes que enumera el Art. 43", RX, 1.7, RW);
  cells(s, [["FaVirus", "Virus"], ["FaBacterium", "Bacterias"], ["FaDisease", "Parásitos"], ["FaSeedlingN", "Hongos"], ["FaDna", "Genéticamente modificados"], ["FaBug", "Vectores"]], 2, 2.1, 0.62);
  example(s, "Personal de limpieza que retira residuos de los servicios higiénicos; trabajo de campo con picaduras de mosquitos (vectores).", 4.45, 1.2);
  key(s, "el Art. 43 incluye también a los vectores y a los organismos genéticamente modificados.");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 43: «Los riesgos biológicos son aquellos que se producen debido a la exposición a agentes biológicos que pueden causar efectos nocivos sobre la seguridad y salud de los trabajadores, siendo estos agentes: virus, bacterias, parásitos, hongos, con inclusión de los genéticamente modificados, vectores y otros que fueran determinados en instrumentos técnicos nacionales o internacionales».\nAgente biológico (Art. 3, num. 6): microorganismos con un determinado ciclo de vida que pueden originar alteraciones en la salud.\nAnexo 3: riesgos biológicos Art. 15; aspectos de la evaluación Art. 16; vertidos y desechos Art. 17.\nEjemplos del módulo: tuberculosis y brucelosis (bacterias); hepatitis B y C, VIH (virus); picaduras y mordeduras; fluidos biológicos en centros de salud.");

  // ============ 16. DE SEGURIDAD ============
  s = concept("3.2 · D.E. 255, Art. 44", "Riesgos de seguridad: cuatro clases", "De seguridad",
    "Factores o circunstancias del entorno, presentes en una actividad laboral dentro o fuera de una locación, con probabilidad de causar daño o lesión al trabajador por la exposición a ellos.",
    "Por observación e inspección; se valoran con la matriz (GTC-45 / INSST) o con FINE.", { howLabel: "¿CÓMO SE EVALÚA?" });
  const seg = [["FaBuilding", "Locativos", "Instalaciones y sus condiciones físicas: pisos, escaleras, estanterías."], ["FaCogs", "Mecánicos", "Acción de máquinas, herramientas, piezas o materiales proyectados."], ["FaBolt", "Eléctricos", "Toda posibilidad de contacto del cuerpo con la corriente eléctrica."], ["FaFireAlt", "Industriales mayores", "Energías o fallos con sustancias peligrosas: incendio, explosión."]];
  seg.forEach(([k, t, d], i) => {
    const x = RX + (i % 2) * 3.625, y = 1.7 + Math.floor(i / 2) * 1.95;
    card(s, x, y, 3.475, 1.8, P.bone, 0.08);
    circleIcon(s, k, x + 0.2, y + 0.2, 0.6, i === 1 ? P.orange : P.white);
    s.addText(t, { x: x + 0.95, y: y + 0.2, w: 2.4, h: 0.6, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.2, y: y + 0.9, w: 3.1, h: 0.8, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  key(s, "«riesgo mecánico» no es sinónimo de riesgo de seguridad: es una de sus clases (num. 2).");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 44: «Los riesgos de seguridad son aquellos factores o circunstancias del entorno, presentes en una actividad laboral, dentro o fuera de una locación, con probabilidad de causar daño o lesión al trabajador debido a la exposición a éstos». Clases:\n1. Locativos: factores derivados de las instalaciones y de sus condiciones físicas que, bajo circunstancias no adecuadas, pueden causar daño a la salud del trabajador y al centro de trabajo.\n2. Mecánicos: conjunto de factores con posibilidad de causar daño o lesión por la acción mecánica de elementos de máquinas, herramientas, piezas a trabajar o materiales proyectados, sólidos o fluidos.\n3. Eléctricos: toda posibilidad de contacto entre el cuerpo humano y la corriente eléctrica.\n4. Industriales mayores: factores derivados del empleo de energías y de fallos en el almacenamiento o transformación de sustancias peligrosas, con posibilidad de causar daños a los trabajadores, al centro de trabajo, al ambiente y a la población del entorno.\n5. Otros, conforme al desarrollo científico y a instrumentos nacionales e internacionales.\nLos ejemplos de la tarjeta (pisos, escaleras, incendio, explosión) son ilustrativos, no texto legal.\nAnexo 3: clasificación Art. 29; locativos desde el Art. 30 (orden y limpieza Art. 64); herramientas y máquinas Arts. 65–81 (resguardos Arts. 69–72); eléctricos Arts. 82–90; incendios desde el Art. 91 y explosivos desde el Art. 98.\nCorrección: el texto anterior presentaba «de seguridad» y «mecánicos» como equivalentes.");

  // ============ 17. ERGONÓMICOS ============
  s = concept("3.2 · D.E. 255, Art. 45", "Riesgos ergonómicos: el trabajo y el cuerpo", "Ergonómicos",
    "Causados por esfuerzo físico excesivo, movimientos repetitivos o posturas poco naturales que pueden provocar cansancio, errores, accidentes, enfermedades profesionales o trastornos musculoesqueléticos, por un diseño inadecuado del trabajo.",
    "Con métodos reconocidos: RULA, REBA, ecuación NIOSH, RAMP (Módulo 5).", { howLabel: "¿CÓMO SE EVALÚA?", defSize: 13 });
  sub(s, "Las tres causas del Art. 45", RX, 1.7, RW);
  cells(s, [["FaDumbbell", "Esfuerzo físico excesivo"], ["FaRedo", "Movimientos repetitivos"], ["FaStreetView", "Posturas poco naturales"]], 3, 2.1, 0.9, P.bone, 12);
  tcard(s, RX, 3.2, RW, 1.15, "El origen: un diseño inadecuado", "De las instalaciones, las máquinas, los equipos, las herramientas o los puestos de trabajo.", P.navy);
  example(s, "Auxiliar de bodega que levanta cajas de 25 kg desde el piso varias veces por hora.", 4.55, 1.1);
  key(s, "el Anexo 3 regula cargas (Art. 20), repetitividad (Art. 21) y postura forzada (Art. 22).");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 45: «Los riesgos ergonómicos son los causados por un esfuerzo físico excesivo, movimientos repetitivos o posturas poco naturales durante el desempeño de un trabajo que pueden provocar cansancio, errores, accidentes, enfermedades profesionales o trastornos músculo-esqueléticos como consecuencia de un diseño inadecuado de las instalaciones, las máquinas, los equipos, las herramientas o los puestos de trabajo».\nAnexo 3: riesgos ergonómicos Art. 18; antropometría y diseño de puestos Art. 19; manipulación de cargas Art. 20; movimientos repetitivos Art. 21; postura forzada Art. 22; trabajadoras en periodo gestacional Art. 23; personal sanitario Art. 24; confort térmico Art. 25; confort acústico Art. 26; metodología de evaluación Art. 27.\nMensaje: la definición legal pone la causa en el diseño, no en el trabajador. Se profundiza en el Módulo 5.");

  // ============ 18. PSICOSOCIALES ============
  s = concept("3.2 · D.E. 255, Art. 46", "Riesgos psicosociales: cómo se organiza", "Psicosociales",
    "Se derivan de deficiencias en el diseño, la organización y la gestión del trabajo, y de un escaso contexto social, y pueden producir resultados psicológicos, físicos y sociales negativos para el trabajador.",
    "Con cuestionarios validados (p. ej., CoPsoQ-istas21, F-PSICO) — Módulo 5.", { howLabel: "¿CÓMO SE EVALÚA?" });
  sub(s, "Dos fuentes que señala el Art. 46", RX, 1.7, RW);
  tcard(s, RX, 2.15, 3.45, 2.1, "Diseño, organización y gestión", "Carga y ritmo de trabajo, turnos y jornadas, autonomía, claridad del rol.");
  tcard(s, RX + 3.65, 2.15, 3.45, 2.1, "Escaso contexto social", "Poco apoyo de compañeros y jefes, liderazgo deficiente, conflictos, acoso.");
  example(s, "Atención al cliente con metas imposibles y sin pausas: la causa es la organización, no la persona.", 4.45, 1.2);
  key(s, "el programa de prevención es obligatorio (AM MDT-2017-0082) y se registra en el SUT.");
  footer(s);
  s.addNotes("D.E. 255 (2024), Art. 46: «Los riesgos psicosociales son aquellos que se derivan de las deficiencias en el diseño, la organización y la gestión del trabajo, así como de un escaso contexto social del trabajo pudiendo producir resultados psicológicos, físicos y sociales negativos para el trabajador y la relación con su entorno».\nAnexo 3, Art. 28: de los riesgos psicosociales. AM MDT-2017-0082: programa de prevención de riesgos psicosociales. El AM MDT-2024-196 incluye este programa entre los registros del SUT para empleadores con más de 10 trabajadores (vigencia 12 meses).\nLos ejemplos de cada tarjeta son ilustrativos (factores habituales en los cuestionarios), no una lista del Art. 46.\nEjemplos del módulo: alta demanda con bajo control, turno nocturno y de fin de semana, acoso laboral, burnout, falta de apoyo y reconocimiento. Se profundiza en el Módulo 5.");

  // ============ 19. ECUADOR vs OSHA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.2 · Referencias normativas"); title(s, "Dónde buscar cada categoría");
  tbl(s, ["Categoría", "Ecuador (D.E. 255 y Anexo 3 del AM 196)", "OSHA 29 CFR"], [
    ["Físicos", "Art. 41 · Anexo 3, Arts. 4–10 (ruido 4, vibración 5, radiaciones 6–7, calor y frío 8–9, iluminación 10)", "1910 Subpart G (ruido 1910.95, radiaciones)"],
    ["Químicos", "Art. 42 · Anexo 3, Arts. 11–14", "1910 Subpart Z (PEL) y 1910.1200 (HazCom)"],
    ["Biológicos", "Art. 43 · Anexo 3, Arts. 15–17", "1910.1030 (patógenos de transmisión sanguínea)"],
    ["De seguridad", "Art. 44 · Anexo 3, Art. 29 y ss. (locativos, mecánicos, eléctricos, incendios)", "1910 Subparts D (superficies), O (máquinas) y S (eléctrico)"],
    ["Ergonómicos", "Art. 45 · Anexo 3, Arts. 18–27", "Sin norma específica (1910.900 revocada en 2001); Deber General y NIOSH"],
    ["Psicosociales", "Art. 46 · Anexo 3, Art. 28 · AM MDT-2017-0082", "Cláusula de Deber General; NIOSH"]],
    { colW: [2.15, 5.6, 4.4], rowH: 0.62, fs: 12 });
  footer(s);
  s.addNotes("Tabla 3.3 del módulo, con los artículos del Anexo 3 verificados en el texto oficial. Dato útil: OSHA no tiene norma específica de ergonomía (la 1910.900 fue revocada en 2001) ni de riesgo psicosocial; usa la Cláusula de Deber General y las guías de NIOSH. Ecuador, en cambio, sí los regula de forma expresa en el D.E. 255 y el Anexo 3 (AM MDT-2024-196), y el programa psicosocial viene del AM MDT-2017-0082.\nSe añadió la Subpart S de OSHA (electricidad) porque los riesgos eléctricos forman parte de los riesgos de seguridad del Art. 44.\n\nDINÁMICA «¿De qué tipo es?» (8 min): di en voz alta un peligro y que voten la categoría en el chat. Sugerencias: soldadura en espacio cerrado (químico: humos metálicos), digitador 8 h (ergonómico), enfermera que maneja jeringas (biológico), escalera portátil dañada (de seguridad: locativo), tablero eléctrico sin tapa (de seguridad: eléctrico), atención al público con metas imposibles (psicosocial), compresor junto al puesto (físico: ruido). Pide que justifiquen las respuestas divididas: muchos peligros tienen más de una categoría.\n\nPAUSA ACTIVA 1 (10 min) al terminar esta diapositiva: de pie, estiramientos de cuello, hombros, espalda y muñecas; descanso visual; hidratación. Al volver: metodologías de identificación.");

  // ============ 10. DIVISOR 02 ============
  s = divider("02", "Identificación de peligros", "Recorrer, verificar y analizar la tarea", "d2", "Imagen referencial generada con IA");
  s.addNotes("La identificación de peligros es el primer paso operativo de la evaluación de riesgos. En la práctica ecuatoriana se aplican principalmente tres enfoques: recorridos de inspección, listas de verificación y el Análisis de Seguridad en el Trabajo (AST / JSA).");

  // ============ 11. RECORRIDO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.3.1 · Recorrido de inspección (walk-through survey)"); title(s, "Ver el trabajo donde ocurre", { w: 8 });
  const rec = [["FaClipboardList", "Planificar", "Áreas, horarios y equipo inspector"], ["FaClipboardCheck", "Recorrer", "Con lista de verificación como guía"], ["FaCamera", "Registrar", "Fotos y observaciones"], ["FaComments", "Entrevistar", "Brevemente, a trabajadores in situ"], ["FaFileAlt", "Informar", "Hallazgos y priorización inicial"]];
  rec.forEach(([k, t, d], i) => {
    const x = 0.6 + i * 2.48;
    card(s, x, 1.85, 2.25, 2.9, P.white);
    badge(s, String(i + 1), x + 0.25, 2.1, 0.5);
    s.addImage({ data: ic[k], x: x + 1.45, y: 2.12, w: 0.5, h: 0.5 });
    s.addText(t, { x: x + 0.25, y: 2.85, w: 1.9, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.4, w: 1.85, h: 1.2, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.05, 12.15, 1.4, P.navy);
  s.addText([{ text: "En Ecuador:  ", options: { bold: true, color: P.orange } }, { text: "el D.E. 255 asigna las inspecciones periódicas al técnico de seguridad e higiene (Art. 28) y a los organismos paritarios (Art. 39), como parte del deber del Art. 15, num. 2.", options: { color: P.white } }], { x: 0.9, y: 5.05, w: 11.6, h: 1.4, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Recorrido de inspección: visita sistemática y planificada a los puestos de trabajo para observar directamente las condiciones laborales. Es la metodología más inmediata y aplicada en las empresas ecuatorianas.\nPasos: 1) planificación: áreas, horarios y equipo inspector; 2) recorrido con lista de verificación como guía; 3) registro fotográfico y de observaciones; 4) entrevista breve a trabajadores in situ; 5) informe de hallazgos y priorización inicial.\nNorma ecuatoriana: el D.E. 255 asigna al técnico de seguridad e higiene (Art. 28) y a los organismos paritarios (Art. 39) la realización de inspecciones periódicas a instalaciones, máquinas, equipos y herramientas.");

  // ============ 12. CHECKLISTS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.3.2 · Listas de verificación"); title(s, "Preguntas cerradas para no olvidar nada");
  const opt = [["Cumple", P.navy, P.white], ["No cumple", P.orange, P.navy], ["No aplica", P.gray, P.navy]];
  opt.forEach(([t, f, c], i) => s.addText(t, { x: 0.6 + i * 2.15, y: 1.75, w: 2.0, h: 0.55, fontFace: HF, bold: true, fontSize: 14, color: c, fill: { color: f }, align: "center", valign: "middle", margin: 0 }));
  const pc = [["FaCheck", "No se omiten peligros conocidos"], ["FaChartBar", "Comparables entre períodos y establecimientos"], ["FaClipboardCheck", "Fácilmente auditables"]];
  pc.forEach(([k, t], i) => {
    const y = 2.7 + i * 0.85;
    circleIcon(s, k, 0.6, y, 0.6, P.bone);
    s.addText(t, { x: 1.4, y, w: 5.2, h: 0.6, fontFace: BF, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 0.6, 5.35, 6.0, 1.05, P.bone);
  s.addImage({ data: ic.FaExclamationTriangle, x: 0.85, y: 5.6, w: 0.5, h: 0.5 });
  s.addText([{ text: "Limitación: ", options: { bold: true, color: P.orange } }, { text: "solo detecta lo que está en la lista.", options: { color: P.navy } }], { x: 1.55, y: 5.35, w: 4.9, h: 1.05, fontFace: BF, fontSize: 15, margin: 0, valign: "middle" });
  card(s, 7.1, 1.75, 5.65, 4.65, P.navy);
  s.addText("Anexo 1 del AM MDT-2024-196", { x: 7.45, y: 2.0, w: 5, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0 });
  s.addText("La Lista de Verificación de Cumplimiento oficial: las empresas la usan para autoevaluar su nivel de cumplimiento en SST.", { x: 7.45, y: 2.6, w: 5.0, h: 1.6, fontFace: BF, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  s.addText("Cubre los elementos del sistema de gestión de prevención de riesgos laborales.", { x: 7.45, y: 4.4, w: 5.0, h: 1.2, fontFace: QF, italic: true, fontSize: 16, color: P.gray, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Listas de verificación: instrumentos estandarizados que guían al inspector mediante preguntas cerradas (cumple / no cumple / no aplica) organizadas por área, proceso o factor de riesgo.\nVentajas: garantizan que no se omitan peligros conocidos, permiten comparar resultados entre períodos o establecimientos y son fácilmente auditables. Limitación principal: no detectan peligros no contemplados en el instrumento.\nEl Anexo 1 del AM MDT-2024-196, que desarrolla el D.E. 255, es la Lista de Verificación de Cumplimiento oficial (pregunta 8 de la evaluación).");

  // ============ 13. AST ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.3.3 · Análisis de Seguridad en el Trabajo (AST / JSA)"); title(s, "La tarea, paso a paso: cambio de disco en amoladora", { w: 12.1 });
  const ast = [["Seleccionar la tarea", "Alto riesgo o alta frecuencia", "Cambio de disco en amoladora angular"], ["Descomponer en pasos", "Cada acción, en secuencia", "Desconectar · retirar disco viejo · instalar nuevo · reconectar"], ["Identificar peligros", "¿Qué puede salir mal en cada paso?", "Paso 3: corte por disco; proyección de partículas"], ["Definir controles", "Con la jerarquía de controles", "Guantes anticorte + gafas; revisión visual del disco"]];
  ast.forEach(([t, d, e], i) => {
    const x = 0.6 + i * 3.1;
    card(s, x, 1.85, 2.85, 4.5, i === 3 ? P.navy : P.white);
    s.addText(String(i + 1), { x: x + 0.25, y: 2.0, w: 1, h: 0.8, fontFace: HF, bold: true, fontSize: 40, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.25, y: 2.85, w: 2.4, h: 0.7, fontFace: HF, bold: true, fontSize: 15, color: i === 3 ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.25, y: 3.55, w: 2.4, h: 0.75, fontFace: BF, fontSize: 12, color: i === 3 ? P.gray : "6B7686", margin: 0, valign: "top" });
    s.addShape(pres.shapes.LINE, { x: x + 0.25, y: 4.4, w: 2.35, h: 0, line: { color: P.orange, width: 1.5 } });
    s.addText(e, { x: x + 0.25, y: 4.55, w: 2.4, h: 1.6, fontFace: BF, italic: true, fontSize: 12.5, color: i === 3 ? P.white : P.navy, margin: 0, valign: "top" });
  });
  source(s, "Referencia: OSHA 3071, Job Hazard Analysis (2002), guía de acceso público.");
  footer(s);
  s.addNotes("El AST (Job Safety Analysis, JSA, o Job Hazard Analysis, JHA) descompone una tarea en pasos secuenciales para identificar los peligros de cada paso y definir controles (pregunta 5 de la evaluación). OSHA publicó la guía «Job Hazard Analysis» (OSHA 3071), de acceso público y compatible con el sistema ecuatoriano.\n\nMINI AST (7 min): pide al grupo que haga en el chat el AST de una tarea cotidiana, por ejemplo «cambiar una llanta del vehículo»: 4 pasos, un peligro por paso y un control. Corrige en vivo: ¿el control propuesto es EPP o algo más alto en la jerarquía?");

  // ============ 14. COMPARACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.3 · Comparación"); title(s, "¿Qué metodología uso y cuándo?");
  const met = [["FaWalking", "Recorrido de inspección", "Diagnóstico inicial o inspecciones periódicas", "Detecta condiciones reales en el momento", "Puede pasar por alto peligros no visibles"], ["FaClipboardCheck", "Lista de verificación", "Auditorías, cumplimiento legal, SUT", "Sistemática, comparable, auditable", "Solo detecta lo que está en la lista"], ["FaListOl", "AST / JSA", "Tareas críticas, trabajos no rutinarios", "Análisis profundo por pasos de la tarea", "Requiere tiempo y conocimiento de la tarea"]];
  met.forEach(([k, t, w, a, l], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.8, 3.85, 4.6, P.bone);
    circleIcon(s, k, x + 0.3, 2.05, 0.85, P.white);
    s.addText(t, { x: x + 1.3, y: 2.05, w: 2.4, h: 0.85, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0, valign: "middle" });
    const rows = [["CUÁNDO", w, P.sky], ["VENTAJA", a, P.navy], ["LIMITACIÓN", l, P.orange]];
    rows.forEach(([h, t2, c], j) => {
      const y = 3.15 + j * 1.05;
      s.addText(h, { x: x + 0.3, y, w: 3.3, h: 0.28, fontFace: HF, bold: true, fontSize: 9, color: c, charSpacing: 3, margin: 0 });
      s.addText(t2, { x: x + 0.3, y: y + 0.3, w: 3.3, h: 0.7, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
    });
  });
  footer(s);
  s.addNotes("Tabla 3.4 del módulo. No son excluyentes: en la práctica se combinan. El recorrido da la foto real; la lista asegura que no se olvide lo conocido; el AST profundiza en las tareas críticas.");

  // ============ 15. DIVISOR 03 ============
  s = divider("03", "Evaluación de riesgos", "Matriz GTC-45 / INSST y métodos cuantitativos", "d3", "Imagen referencial generada con IA");
  s.addNotes("La evaluación cualitativa es el método más utilizado en las empresas ecuatorianas. Se aplica ampliamente la GTC-45 (Guía Técnica Colombiana, adoptada como referente regional) y la del INSST de España, cuyos principios son compatibles.");

  // ============ 16. FÓRMULA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "3.4 · Matriz GTC-45 / INSST"); title(s, "Tres multiplicaciones, un nivel de riesgo", { color: P.white });
  const fbox = (x, y, w, t, sub, fill, tc) => {
    card(s, x, y, w, 1.35, fill);
    s.addText([{ text: t, options: { bold: true, fontSize: 30, breakLine: true } }, { text: sub, options: { fontSize: 11 } }], { x, y, w, h: 1.35, fontFace: HF, color: tc, align: "center", valign: "middle", margin: 0 });
  };
  const op = (x, y, t) => s.addText(t, { x, y, w: 0.6, h: 1.35, fontFace: HF, bold: true, fontSize: 30, color: P.gray, align: "center", valign: "middle", margin: 0 });
  fbox(0.6, 2.0, 2.3, "ND", "Nivel de deficiencia", P.bone, P.navy); op(2.9, 2.0, "×");
  fbox(3.5, 2.0, 2.3, "NE", "Nivel de exposición", P.bone, P.navy); op(5.8, 2.0, "=");
  fbox(6.4, 2.0, 2.3, "NP", "Nivel de probabilidad", P.sky, P.white);
  fbox(0.6, 4.1, 2.3, "NP", "Nivel de probabilidad", P.sky, P.white); op(2.9, 4.1, "×");
  fbox(3.5, 4.1, 2.3, "NC", "Nivel de consecuencia", P.bone, P.navy); op(5.8, 4.1, "=");
  fbox(6.4, 4.1, 2.3, "NR", "Nivel de riesgo", P.orange, P.navy);
  s.addText("NR = NP × NC", { x: 9.2, y: 2.4, w: 3.6, h: 0.8, fontFace: HF, bold: true, fontSize: 26, color: P.orange, margin: 0 });
  s.addText("La probabilidad combina cuánto falla el sistema (ND) y cuánto se expone el trabajador (NE).", { x: 9.2, y: 3.3, w: 3.5, h: 2.0, fontFace: QF, italic: true, fontSize: 17, color: P.gray, margin: 0, valign: "top" });
  footer(s, true);
  s.addNotes("La evaluación cualitativa estima el nivel de riesgo combinando la probabilidad de que el peligro cause daño y la consecuencia esperada.\nSecuencia: 1) Nivel de Deficiencia (ND); 2) Nivel de Exposición (NE); 3) NP = ND × NE (pregunta 2 de la evaluación); 4) Nivel de Consecuencia (NC); 5) NR = NP × NC, y con el NR se prioriza.");

  // ============ 17. ND y NE ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.4 · Pasos 1 y 2"); title(s, "¿Cuánto falla el control? ¿Cuánto se expone?");
  const scale = (x, head, rows) => {
    s.addText(head, { x, y: 1.75, w: 5.9, h: 0.5, fontFace: HF, bold: true, fontSize: 17, color: P.navy, margin: 0 });
    rows.forEach(([v, t, d], i) => {
      const y = 2.35 + i * 1.0;
      s.addText(v, { x, y, w: 0.95, h: 0.85, fontFace: HF, bold: true, fontSize: 26, color: P.navy, fill: { color: i === 0 ? P.orange : P.white }, align: "center", valign: "middle", margin: 0 });
      s.addText([{ text: t, options: { bold: true, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal, fontSize: 11 } }], { x: x + 1.1, y, w: 4.8, h: 0.85, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
    });
  };
  scale(0.6, "Nivel de deficiencia (ND)", [["10", "Muy deficiente", "Eficacia de las medidas preventivas nula"], ["6", "Deficiente", "Eficacia de las medidas reducida"], ["2", "Mejorable", "Eficacia no reducida de forma apreciable"], ["—", "Aceptable", "Sin anomalía destacable; riesgo controlado"]]);
  scale(6.85, "Nivel de exposición (NE)", [["4", "Continuada", "Durante toda la jornada"], ["3", "Frecuente", "Varias veces, aunque por períodos cortos"], ["2", "Ocasional", "Alguna vez en la jornada"], ["1", "Esporádica", "Irregular o eventual"]]);
  footer(s);
  s.addNotes("ND — Muy deficiente (10): factores de riesgo significativos que determinan posible generación de fallos; la eficacia del conjunto de medidas preventivas es nula. Deficiente (6): factores con cierta importancia; eficacia reducida. Mejorable (2): factores de menor importancia; la eficacia no se ve reducida de forma apreciable. Aceptable (sin valor): no se ha detectado anomalía destacable; el riesgo está controlado.\nNE — Continuada (4): toda la jornada. Frecuente (3): varias veces en la jornada, aunque sea por períodos cortos. Ocasional (2): alguna vez en la jornada o en pocas ocasiones. Esporádica (1): irregularmente o de forma eventual.");

  // ============ 18. NP y NC ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.4 · Pasos 3 y 4"); title(s, "Probabilidad y consecuencia");
  s.addText("Nivel de probabilidad (NP = ND × NE)", { x: 0.6, y: 1.75, w: 5.9, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0 });
  const np = [["Muy alta", "24 – 40", "Deficiente con exposición continuada o frecuente", P.orange, P.navy], ["Alta", "10 – 20", "Deficiente con exposición frecuente u ocasional", P.navy, P.white], ["Media", "6 – 8", "Mejorable con exposición frecuente", P.sky, P.white], ["Baja", "2 – 4", "Mejorable con exposición ocasional o esporádica", P.bone, P.navy]];
  np.forEach(([t, r, d, f, c], i) => {
    const y = 2.35 + i * 1.0;
    card(s, 0.6, y, 5.9, 0.85, f, 0.08);
    s.addText([{ text: t + "  ", options: { bold: true } }, { text: r, options: { bold: true, color: f === P.orange || f === P.sky ? P.navy : P.orange } }], { x: 0.8, y, w: 2.3, h: 0.85, fontFace: HF, fontSize: 14, color: c, margin: 0, valign: "middle" });
    s.addText(d, { x: 3.1, y, w: 3.3, h: 0.85, fontFace: BF, fontSize: 11.5, color: c, margin: 0, valign: "middle" });
  });
  s.addText("Nivel de consecuencia (NC)", { x: 6.85, y: 1.75, w: 5.9, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0 });
  const nc = [["100", "Mortal o catastrófico", "1 o más muertos"], ["60", "Muy grave", "Lesiones graves con secuelas"], ["25", "Grave", "Incapacidad laboral transitoria"], ["10", "Leve", "Sin baja / primeros auxilios"]];
  nc.forEach(([v, t, d], i) => {
    const y = 2.35 + i * 1.0;
    s.addText(v, { x: 6.85, y, w: 1.1, h: 0.85, fontFace: HF, bold: true, fontSize: 26, color: i === 0 ? P.navy : P.navy, fill: { color: i === 0 ? P.orange : P.bone }, align: "center", valign: "middle", margin: 0 });
    s.addText([{ text: t, options: { bold: true, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal, fontSize: 11.5 } }], { x: 8.1, y, w: 4.65, h: 0.85, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("NP — Muy alta (24 a 40): situación deficiente con exposición continuada o frecuente. Alta (10 a 20): deficiente con exposición frecuente u ocasional. Media (6 a 8): mejorable con exposición frecuente. Baja (2 a 4): mejorable con exposición ocasional o esporádica.\nNC — daños personales / materiales: Mortal o catastrófico (100): 1 o más muertos / destrucción total. Muy grave (60): lesiones graves con secuelas / destrucción parcial, reparación costosa. Grave (25): incapacidad laboral transitoria / se requiere paro de proceso. Leve (10): pequeñas lesiones sin baja, primeros auxilios / sin paro de proceso.");

  // ============ 19. MATRIZ ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.4 · Paso 5: NR = NP × NC"); title(s, "La matriz que prioriza la intervención");
  const lvl = (v) => (v >= 600 ? 0 : v >= 150 ? 1 : v >= 40 ? 2 : 3);
  const LC = [[P.orange, P.navy], ["F4A27F", P.navy], [P.sky, P.white], [P.white, P.navy]];
  const npR = [["Muy alta", [300, 750, 1800, 3000]], ["Alta", [120, 300, 720, 1200]], ["Media", [60, 150, 360, 600]], ["Baja", [20, 50, 120, 200]]];
  const ncH = ["Leve (10)", "Grave (25)", "Muy grave (60)", "Mortal (100)"];
  const mx = 1.95, my = 2.25, cw = 1.35, chh = 0.85;
  s.addText("NP \\ NC", { x: 0.6, y: 1.75, w: 1.3, h: 0.45, fontFace: HF, bold: true, fontSize: 11, color: "6B7686", margin: 0, valign: "middle" });
  ncH.forEach((t, j) => s.addText(t, { x: mx + j * (cw + 0.06), y: 1.75, w: cw, h: 0.45, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", valign: "middle", margin: 0 }));
  npR.forEach(([t, vals], i) => {
    const y = my + i * (chh + 0.06);
    s.addText(t, { x: 0.6, y, w: 1.3, h: chh, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
    vals.forEach((v, j) => {
      const L = lvl(v);
      s.addText(String(v), { x: mx + j * (cw + 0.06), y, w: cw, h: chh, fontFace: HF, bold: true, fontSize: 18, color: LC[L][1], fill: { color: LC[L][0] }, align: "center", valign: "middle", margin: 0 });
    });
  });
  const lev = [["I", "Muy alto", "4000 – 600", "Situación crítica. Intervención inmediata"], ["II", "Alto", "500 – 150", "Corregir y adoptar medidas. Plazo inmediato"], ["III", "Medio", "120 – 40", "Mejorar si es posible; evaluar rentabilidad"], ["IV", "Aceptable", "20", "No intervenir, salvo análisis más preciso"]];
  lev.forEach(([r, t, rg, d], i) => {
    const y = 1.75 + i * 1.12;
    s.addText(r, { x: 7.75, y, w: 0.85, h: 0.95, fontFace: HF, bold: true, fontSize: 24, color: LC[i][1], fill: { color: LC[i][0] }, align: "center", valign: "middle", margin: 0, line: i === 3 ? { color: P.gray, width: 1 } : undefined });
    s.addText([{ text: t + "  ", options: { bold: true, color: P.navy } }, { text: rg, options: { bold: true, color: P.orange } }, { text: "\n" + d, options: { color: P.coal, fontSize: 11 } }], { x: 8.75, y, w: 4.0, h: 0.95, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  source(s, "Figura 3.1 y tabla de priorización del módulo. Los valores de cada celda usan un NP representativo de cada rango.");
  footer(s);
  s.addNotes("Niveles de riesgo (NR = NP × NC): I — Muy alto (4000 a 600): situación crítica; corrección urgente; intervención inmediata. II — Alto (500 a 150): corregir y adoptar medidas de control; plazo inmediato. III — Medio (120 a 40): mejorar de ser posible; evaluar la rentabilidad de las mejoras. IV — Aceptable (20): no intervenir, salvo que un análisis más preciso lo justifique.\nLa matriz (Figura 3.1 del PDF) usa un valor representativo de NP por fila: Baja = 2, Media = 6, Alta = 12, Muy alta = 30.\nReferencia OSHA: no prescribe una metodología única de matriz, pero acepta el Process Hazard Analysis y el Hazard and Risk Assessment basados en consecuencia × probabilidad para cumplir la General Duty Clause; la GTC-45 / INSST es compatible.\n\nEJEMPLO GUIADO (10 min, valores hipotéticos para practicar el cálculo): máquina sin guarda, operada varias veces al día. ND = 6 (deficiente) × NE = 3 (frecuente) → NP = 18 (Alta). Consecuencia posible: amputación de dedos, NC = 60 (muy grave). NR = 18 × 60 = 1080 → Nivel I. Pregunta: si se instala la guarda y el ND baja a 2, ¿cuánto queda? NP = 6 (Media); NR = 6 × 60 = 360 → Nivel II. Eso es el riesgo residual.\n\nPAUSA ACTIVA 2 (10 min) al terminar esta diapositiva. Al volver: métodos cuantitativos.");

  // ============ 20. CUÁNDO CUANTITATIVO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.5 · Evaluación cuantitativa"); title(s, "¿Cuándo no basta la matriz?");
  const cu = [["FaExclamationTriangle", "Nivel de riesgo I o II", "y se requiere precisar la magnitud"], ["FaFileSignature", "La normativa lo exige", "ruido, vibraciones, agentes químicos"], ["FaChartBar", "Justificar una inversión", "en controles con datos técnicos"], ["FaIndustry", "Procesos complejos", "con múltiples agentes simultáneos"]];
  cu.forEach(([k, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 6.15, y = 1.85 + row * 1.85;
    card(s, x, y, 5.95, 1.6, P.bone);
    circleIcon(s, k, x + 0.3, y + 0.35, 0.9, i === 0 ? P.orange : P.white);
    s.addText([{ text: t, options: { bold: true, color: P.navy, fontFace: HF, fontSize: 17, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: x + 1.45, y, w: 4.3, h: 1.6, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  });
  const mq = [["FINE", "Mecánico / general"], ["RAMP", "Manejo manual de cargas"], ["NIOSH", "Levantamiento manual"]];
  mq.forEach(([m, t], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 5.7, 3.85, 0.8, P.navy, 0.1);
    s.addText([{ text: m + "  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.white } }], { x: x + 0.25, y: 5.7, w: 3.5, h: 0.8, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("Cuando la evaluación cualitativa no es suficientemente precisa, por la complejidad del riesgo o por requerimientos legales, se usan métodos cuantitativos con datos medibles (mediciones ambientales, registros de esfuerzo, tiempos de exposición).\nTabla 3.5 del módulo — FINE: mecánico/general; EE.UU. (W. T. Fine, 1971); maquinaria, herramientas, trabajo en altura. RAMP: ergonómico (manejo manual de cargas); Suecia (KTH / Lund University); manejo, transporte, empuje y tracción. Ecuación NIOSH: ergonómico (levantamiento); EE.UU. (NIOSH, 1991/1993); levantamiento manual en puestos con carga definida.");

  // ============ 21. FINE ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.5.1 · Método FINE"); title(s, "Grado de peligrosidad = C × E × P");
  const fsc = [["Consecuencia (C)", "1 · 3 · 7 · 15 · 25", "de leve a catastrófico / muerte"], ["Exposición (E)", "0,5 · 1 · 2 · 3 · 6", "de raramente a continua"], ["Probabilidad (P)", "0,1 · 0,5 · 1 · 3 · 6 · 10", "de casi imposible a muy probable"]];
  fsc.forEach(([t, v, d], i) => {
    const y = 1.8 + i * 1.5;
    card(s, 0.6, y, 6.0, 1.3, P.white);
    s.addText(t, { x: 0.85, y: y + 0.12, w: 5.5, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0 });
    s.addText(v, { x: 0.85, y: y + 0.5, w: 5.5, h: 0.45, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0 });
    s.addText(d, { x: 0.85, y: y + 0.92, w: 5.5, h: 0.3, fontFace: BF, fontSize: 11, color: "6B7686", margin: 0 });
  });
  const gp = [["GP > 400", "Muy alto (I)", "Paralización inmediata", P.orange, P.navy], ["200 < GP ≤ 400", "Alto (II)", "Corrección urgente", "F4A27F", P.navy], ["70 < GP ≤ 200", "Notable (III)", "Corrección necesaria", P.sky, P.white], ["GP ≤ 70", "Aceptable (IV)", "Mantener bajo vigilancia", P.white, P.navy]];
  gp.forEach(([r, t, d, f, c], i) => {
    const y = 1.8 + i * 1.12;
    card(s, 7.0, y, 5.75, 0.98, f, 0.08);
    s.addText(r, { x: 7.2, y, w: 2.3, h: 0.98, fontFace: HF, bold: true, fontSize: 14, color: c, margin: 0, valign: "middle" });
    s.addText([{ text: t, options: { bold: true, breakLine: true } }, { text: d, options: { fontSize: 11.5 } }], { x: 9.55, y, w: 3.1, h: 0.98, fontFace: BF, fontSize: 13.5, color: c, margin: 0, valign: "middle" });
  });
  s.addText("Desarrollado por W. T. Fine (1971); muy usado en Ecuador para riesgos mecánicos.", { x: 7.0, y: 6.3, w: 5.75, h: 0.35, fontFace: BF, italic: true, fontSize: 11, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Método FINE: GP = Consecuencia × Exposición × Probabilidad (pregunta 9 de la evaluación). Escalas del módulo — C: 1 (leve), 3 (importante), 7 (grave), 15 (muy grave), 25 (catastrófico / muerte). E: 0,5 (raramente), 1 (irregular), 2 (ocasional), 3 (frecuente), 6 (continua). P: 0,1 (casi imposible), 0,5 (raro), 1 (poco usual), 3 (posible), 6 (probable), 10 (muy probable).\nNiveles: GP > 400 muy alto (I), paralización inmediata; 200 < GP ≤ 400 alto (II), corrección urgente; 70 < GP ≤ 200 notable (III), corrección necesaria; GP ≤ 70 aceptable (IV), mantener bajo vigilancia.");

  // ============ 22. RAMP ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.5.2 · Método RAMP"); title(s, "Manejo manual de cargas, de forma proactiva");
  card(s, 0.6, 1.8, 6.2, 4.6, P.bone);
  s.addText("Risk Assessment and Management tool for manual handling Proactively", { x: 0.9, y: 2.0, w: 5.6, h: 0.9, fontFace: QF, italic: true, fontSize: 16, color: P.navy, margin: 0, valign: "top" });
  s.addText("Dos módulos", { x: 0.9, y: 3.0, w: 5, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.orange, margin: 0 });
  ["Levantamiento", "Transporte / empuje / tracción"].forEach((t, i) => s.addText(t, { x: 0.9 + i * 2.75, y: 3.45, w: 2.6, h: 0.65, fontFace: HF, bold: true, fontSize: 12.5, color: P.white, fill: { color: P.navy }, align: "center", valign: "middle", margin: 0 }));
  s.addText("Considera peso, frecuencia, postura, distancia de transporte y esfuerzo de empuje o tracción.", { x: 0.9, y: 4.3, w: 5.6, h: 0.9, fontFace: BF, fontSize: 13.5, color: P.coal, margin: 0, valign: "top" });
  const rc = [[P.white, "Verde"], ["F2D16B", "Amarillo"], ["F4A27F", "Naranja"], [P.orange, "Rojo"]];
  rc.forEach(([c, t], i) => s.addText(t, { x: 0.9 + i * 1.38, y: 5.45, w: 1.28, h: 0.6, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, fill: { color: c === P.white ? "7FBF7F" : c }, align: "center", valign: "middle", margin: 0 }));
  card(s, 7.2, 1.8, 5.55, 4.6, P.navy);
  s.addText("En Ecuador", { x: 7.5, y: 2.05, w: 5, h: 0.45, fontFace: HF, bold: true, fontSize: 17, color: P.orange, margin: 0 });
  s.addText("Anexo 3 del AM 196, Art. 20: umbrales de evaluación, masas de referencia por sexo y edad, y transporte manual (empuje / tracción).", { x: 7.5, y: 2.6, w: 5.0, h: 1.7, fontFace: BF, fontSize: 14.5, color: P.white, margin: 0, valign: "top" });
  s.addText("RAMP es técnicamente válido para cumplirlo; la Ecuación NIOSH lo complementa.", { x: 7.5, y: 4.5, w: 5.0, h: 1.2, fontFace: QF, italic: true, fontSize: 16, color: P.gray, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("RAMP (Risk Assessment and Management tool for manual handling Proactively) es una herramienta sueca (KTH / Lund University) para evaluar el riesgo de lesiones musculoesqueléticas por manejo manual de cargas. Evalúa dos módulos: Levantamiento y Transporte/Empuje/Tracción. Considera peso de la carga, frecuencia, postura, distancia de transporte y esfuerzo de empuje/tracción, y clasifica el riesgo en cuatro niveles (verde, amarillo, naranja, rojo), según el módulo.\nAplicación en Ecuador: el Anexo 3 del AM 196, Art. 20 regula la manipulación de cargas (umbrales de evaluación, masas de referencia por sexo y edad y transporte manual). RAMP es técnicamente válido para cumplirlo; complementariamente puede aplicarse la Ecuación NIOSH. Se profundiza en el Módulo 5.");

  // ============ 23. NIOSH ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.5.3 · Ecuación de levantamiento NIOSH"); title(s, "¿Cuánto peso es razonable levantar?");
  s.addText([{ text: "LPR", options: { color: P.orange } }, { text: " = LC × HM × VM × DM × AM × FM × CM", options: { color: P.navy } }], { x: 0.6, y: 1.65, w: 12.1, h: 0.7, fontFace: HF, bold: true, fontSize: 26, margin: 0, valign: "middle" });
  const nf = [["LC", "23 kg", "Constante de carga (condiciones óptimas)"], ["HM", "25 / H", "Distancia horizontal al cuerpo"], ["VM", "1 − 0,003 × |V − 75|", "Altura del levantamiento"], ["DM", "0,82 + 4,5 / D", "Desplazamiento vertical"], ["AM", "1 − 0,0032 × A", "Giro del tronco"], ["FM", "Tablas NIOSH", "Levantamientos por minuto"], ["CM", "1 · 0,95 · 0,90", "Agarre bueno · regular · malo"]];
  nf.forEach(([f, v, d], i) => {
    const col = i % 4, row = Math.floor(i / 4), x = 0.6 + col * 3.08, y = 2.55 + row * 1.6;
    card(s, x, y, 2.9, 1.42, i === 0 ? P.navy : P.white, 0.1);
    s.addText(f, { x: x + 0.2, y: y + 0.1, w: 1.0, h: 0.5, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0 });
    s.addText(v, { x: x + 1.05, y: y + 0.1, w: 1.75, h: 0.5, fontFace: HF, bold: true, fontSize: 11.5, color: i === 0 ? P.white : P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.2, y: y + 0.68, w: 2.55, h: 0.65, fontFace: BF, fontSize: 11, color: i === 0 ? P.gray : P.coal, margin: 0, valign: "top" });
  });
  card(s, 9.84, 4.15, 2.9, 1.42, P.orange, 0.1);
  s.addText([{ text: "IL = Peso / LPR", options: { bold: true, fontSize: 16, breakLine: true } }, { text: "Índice de levantamiento", options: { fontSize: 11 } }], { x: 10.0, y: 4.15, w: 2.6, h: 1.42, fontFace: HF, color: P.navy, margin: 0, valign: "middle" });
  const il = [["IL < 1,0", "Riesgo limitado", P.sky], ["1,0 – 3,0", "Riesgo aumentado: controles", "F4A27F"], ["IL > 3,0", "Inaceptable: rediseño inmediato", P.orange]];
  il.forEach(([r, t, c], i) => s.addText([{ text: r + "   ", options: { bold: true } }, { text: t }], { x: 0.6 + i * 4.1, y: 5.85, w: 3.9, h: 0.6, fontFace: BF, fontSize: 12.5, color: c === P.sky ? P.white : P.navy, fill: { color: c }, align: "center", valign: "middle", margin: 0 }));
  footer(s);
  s.addNotes("Ecuación Revisada de Levantamiento de NIOSH (Waters et al., 1993): calcula el Límite de Peso Recomendado (LPR) y el Índice de Levantamiento (IL).\nLC: 23 kg en condiciones óptimas (carga a 25 cm del cuerpo, a 75 cm de altura, desplazamiento ≤ 25 cm, sin giro, buen agarre y frecuencia < 0,2 levantamientos/min). En Ecuador, compare también con las masas de referencia del Anexo 3, Art. 20 (ver Módulo 5). HM = 25/H. VM = 1 − (0,003 × |V − 75|). DM = 0,82 + (4,5/D). AM = 1 − (0,0032 × A). FM: según tablas NIOSH. CM: bueno = 1; regular = 0,95; malo = 0,90.\nIL = peso real / LPR. IL < 1,0: riesgo limitado. Entre 1,0 y 3,0: riesgo aumentado; se requieren controles. IL > 3,0: riesgo inaceptable; rediseño inmediato de la tarea (pregunta 7 de la evaluación).");

  // ============ 24. DIVISOR 04 ============
  s = divider("04", "Control y documentación", "Jerarquía de controles y registro en el SUT", "d4", "Imagen referencial generada con IA");
  s.addNotes("Evaluar sin controlar no sirve de nada. La jerarquía de controles establece un orden de preferencia: primero las medidas que eliminan el peligro en su origen, al final las que solo protegen al trabajador.");

  // ============ 25. JERARQUÍA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.6 · Jerarquía de controles"); title(s, "De lo más eficaz a lo menos eficaz");
  const jer = [["FaBan", "1. Eliminación", "El peligro deja de existir", "Eliminar una máquina obsoleta y peligrosa", P.orange, P.navy], ["FaExchangeAlt", "2. Sustitución", "Algo menos peligroso", "Solvente tóxico → uno de menor toxicidad", "F4A27F", P.navy], ["FaTools", "3. Ingeniería", "Rediseñar proceso o equipo", "Guardas, extracción localizada, barandillas", P.navy, P.white], ["FaClipboardList", "4. Administrativos", "Cómo o cuándo se trabaja", "Rotación, procedimientos, permisos, capacitación", P.sky, P.white], ["FaHardHat", "5. EPP", "El peligro sigue existiendo", "Casco, guantes, protección auditiva, arnés", P.gray, P.navy]];
  jer.forEach(([k, t, d, e, f, c], i) => {
    const w = 7.4 - i * 0.9, x = 0.6 + (7.4 - w) / 2, y = 1.7 + i * 0.97;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.85, fill: { color: f } });
    s.addText([{ text: t, options: { bold: true, breakLine: true } }, { text: d, options: { fontSize: 10.5 } }], { x, y, w, h: 0.85, fontFace: HF, fontSize: 14, color: c, align: "center", valign: "middle", margin: 0 });
    s.addText(e, { x: 8.3, y, w: 4.45, h: 0.85, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
  });
  s.addText("MÁS EFICAZ", { x: 8.3, y: 1.35, w: 4, h: 0.3, fontFace: HF, bold: true, fontSize: 9, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText("MENOS EFICAZ", { x: 8.3, y: 6.55, w: 4, h: 0.3, fontFace: HF, bold: true, fontSize: 9, color: "6B7686", charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Referencia dual: ISO 45001:2018 (cláusula 8.1.2) y OSHA (Recommended Practices for Safety and Health Programs) establecen que los controles se seleccionen siguiendo la jerarquía. En Ecuador, el D.E. 255 obliga a controlar los riesgos (Art. 15, num. 2) y el Anexo 3 exige aplicar la jerarquía para cada factor de riesgo (p. ej., Arts. 4 y 5).\nEjemplos del módulo — Eliminación: reubicar una actividad peligrosa fuera del área; descontinuar un proceso con agente tóxico; eliminar una máquina obsoleta. Sustitución: solvente menos tóxico; herramienta motorizada de menor esfuerzo; proceso en húmedo para reducir polvo. Ingeniería: guardas; extracción localizada; aislamiento acústico; barandillas. Administrativos: rotación; procedimientos de trabajo seguro; permisos de trabajo (altura, espacio confinado, energía peligrosa); capacitación. EPP: cascos, guantes, calzado, protección auditiva, respiradores, gafas, arnés.\nPregunta 6 de la evaluación: la eliminación es el nivel más efectivo.");

  // ============ 26. EPP ÚLTIMO RECURSO ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "3.6 · Principio fundamental");
  s.addImage({ data: ic.FaHardHatW, x: 0.6, y: 1.4, w: 1.1, h: 1.1 });
  s.addText("El EPP es siempre el último recurso, nunca la primera opción.", { x: 0.6, y: 2.75, w: 7.6, h: 1.8, fontFace: HF, bold: true, fontSize: 32, color: P.white, margin: 0, valign: "top" });
  s.addText("Quien solo pone EPP no gestiona el riesgo: lo traslada al trabajador.", { x: 0.6, y: 4.75, w: 7.4, h: 1.0, fontFace: QF, italic: true, fontSize: 20, color: P.gray, margin: 0, valign: "top" });
  card(s, 8.7, 1.5, 4.05, 4.6, P.bone);
  s.addText("Reto: sube un escalón", { x: 9.0, y: 1.75, w: 3.5, h: 0.5, fontFace: HF, bold: true, fontSize: 17, color: P.orange, margin: 0 });
  s.addText("Elige un riesgo de tu trabajo que hoy se controla solo con EPP.\n\n¿Qué control administrativo, de ingeniería o de sustitución podría sumarse?", { x: 9.0, y: 2.35, w: 3.5, h: 3.5, fontFace: BF, fontSize: 14.5, color: P.navy, margin: 0, valign: "top" });
  footer(s, true);
  s.addNotes("Principio del PDF: el EPP es siempre el último recurso, nunca la primera opción. Un técnico SST que solo pone EPP sin atacar la fuente del riesgo no está gestionando el riesgo: solo lo está trasladando al trabajador. La jerarquía de controles es la expresión práctica del principio de prevención en la fuente.\nTabla 3.6 (Ecuador vs OSHA vs ISO 45001, 8.1.2): Eliminación — Anexo 3: eliminar el riesgo en su origen / OSHA nivel 1 / Eliminación. Sustitución — alternativas menos peligrosas / nivel 2 / Sustitución. Ingeniería — medidas de protección colectiva / Engineering controls (nivel 3) / Controles de ingeniería. Administrativos — señalización, procedimientos, formación / Administrative controls (nivel 4) / Controles administrativos. EPP — última medida; el empleador provee el EPP / PPE (nivel 5, el menos efectivo) / Protección individual.\n\nRETO «Sube un escalón» (5 min): respuestas en el chat; comenta dos o tres.");

  // ============ 27. SUT ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.7 · Documentación en el SUT"); title(s, "La matriz no se sube sola: sustenta los registros");
  const reg = [["Reglamento de higiene y seguridad", "Más de 10 trabajadores", 24], ["Plan de Prevención de Riesgos Laborales", "1 a 10 trabajadores", 12], ["Programa de vigilancia de la salud", "Más de 10 trabajadores", 12], ["Programas psicosocial, drogas, capacitación, emergencias", "Más de 10 trabajadores", 12]];
  reg.forEach(([t, q, m], i) => {
    const y = 1.8 + i * 0.95;
    card(s, 0.6, y, 6.4, 0.8, P.white, 0.08);
    s.addText([{ text: t, options: { bold: true, color: P.navy, breakLine: true } }, { text: q, options: { color: "6B7686", fontSize: 10.5 } }], { x: 0.8, y, w: 4.6, h: 0.8, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
    s.addText(m + " meses", { x: 5.45, y: y + 0.17, w: 1.35, h: 0.46, fontFace: HF, bold: true, fontSize: 12, color: m === 24 ? P.white : P.navy, fill: { color: m === 24 ? P.navy : P.bone }, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("AM MDT-2024-196, Arts. 17–20", { x: 0.6, y: 5.65, w: 6, h: 0.3, fontFace: BF, italic: true, fontSize: 11, color: "6B7686", margin: 0 });
  card(s, 7.4, 1.8, 5.35, 4.6, P.navy);
  s.addText("Lo que pide el inspector", { x: 7.7, y: 2.0, w: 4.8, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, margin: 0 });
  const doc = ["Matriz de peligros y riesgos por puesto, con metodología reconocida y riesgo residual (Art. 47)", "Informes de medición de agentes físicos, químicos y biológicos (Art. 48)", "Plan de acción con controles, responsables y plazos", "Matriz de exámenes médicos por puesto"];
  doc.forEach((t, i) => {
    const y = 2.6 + i * 0.92;
    badge(s, String(i + 1), 7.7, y + 0.08, 0.42, P.orange, P.navy, 12);
    s.addText(t, { x: 8.3, y, w: 4.25, h: 0.85, fontFace: BF, fontSize: 12, color: P.white, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("El SUT es la plataforma del MDT donde los empleadores registran sus obligaciones de SST; qué se registra y con qué vigencia lo define el AM MDT-2024-196 (Arts. 17–20). La evaluación de riesgos no se sube como un trámite aparte: es la base técnica del reglamento o del plan de prevención, y el inspector la exige en la inspección especializada.\nBase legal: D.E. 255, Art. 15, num. 7 (registros, documentación y notificación) y Art. 47 (metodologías reconocidas). El AM MDT-2024-196 regula el registro (Arts. 17–20) y las sanciones (Arts. 27–30).\nDocumentos que el inspector verifica: matriz de identificación de peligros y evaluación de riesgos por puesto, con metodología reconocida y validada nacional o internacionalmente (Art. 47) y cálculo del riesgo residual; informes de medición de agentes físicos, químicos y biológicos (Art. 48); plan de acción con medidas, responsables y plazos; matriz de exámenes médicos por puesto, coherente con los riesgos.\nConsejo práctico: mantenga la matriz firmada por el responsable de SST y versionada (fecha y motivo de cada actualización). Es lo primero que se pide en una inspección especializada. Retoma el rompehielos: una matriz que nadie mira no controla nada.");

  // ============ 28. ACTUALIZAR ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.7 · Vigencia de la evaluación"); title(s, "No es un documento estático");
  s.addText("D.E. 255, Art. 47: evaluación inicial y periódica, y actualización inmediata cuando…", { x: 0.6, y: 1.55, w: 12.1, h: 0.45, fontFace: BF, fontSize: 15, color: P.coal, margin: 0 });
  const up = [["FaUserInjured", "Ocurren accidentes de trabajo o enfermedades profesionales"], ["FaRedo", "Hay cambios o nuevos procesos operativos"], ["FaIndustry", "Se modifican las estructuras de las instalaciones"]];
  up.forEach(([k, t], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.25, 3.85, 2.6, P.navy);
    circleIcon(s, k, x + 0.3, 2.5, 0.9, P.orange);
    s.addText(t, { x: x + 0.3, y: 3.55, w: 3.3, h: 1.2, fontFace: HF, bold: true, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.15, 12.15, 1.3, P.bone);
  s.addText([{ text: "También conviene actualizarla ", options: { bold: true, color: P.navy } }, { text: "al introducir equipos o sustancias, cuando cambian las condiciones de trabajo o lo indica la vigilancia de la salud. Buena práctica: revisarla al menos una vez al año.", options: { color: P.coal } }], { x: 0.9, y: 5.15, w: 11.6, h: 1.3, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Alerta del PDF: la evaluación debe actualizarse cuando (a) se introducen nuevos procesos, equipos o sustancias; (b) ocurre un accidente o incidente significativo; (c) cambian las condiciones de trabajo; (d) los resultados de la vigilancia de la salud lo indican; (e) la normativa lo exige periódicamente. El D.E. 255, Art. 47, exige una evaluación inicial y periódica, y su actualización inmediata cuando ocurren AT o EP, cambios o nuevos procesos operativos o modificaciones estructurales de las instalaciones (pregunta 10 de la evaluación). Como buena práctica, se revisa al menos una vez al año.\n\nPAUSA BREVE (5 min) antes de la actividad práctica.");

  // ============ 29. ACTIVIDAD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 60 min"); title(s, "Caso: la bodega de materiales", { w: 12 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 5.6, h: 3.9 });
  credit(s, "Imagen referencial generada con IA", 0.6, 5.25, 5.6);
  s.addText([{ text: "3 trabajadores", options: { bold: true, color: P.navy } }, { text: "  ·  cajas de hasta 25 kg  ·  manufactura", options: { color: P.coal } }], { x: 0.6, y: 5.65, w: 5.6, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText("Lo que encuentras", { x: 6.6, y: 1.6, w: 6.1, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.orange, margin: 0 });
  const bod = ["Estanterías de 3 m; escalera portátil para los niveles altos", "Poca luz donde se guardan productos químicos", "Montacargas manual en uso constante, pasillos angostos", "Ácidos y bases sin segregar y sin hojas de seguridad visibles", "Sin señalización de salidas; más de 35 °C en verano"];
  bod.forEach((t, i) => {
    const y = 2.05 + i * 0.66;
    s.addImage({ data: ic.FaExclamationTriangle, x: 6.6, y: y + 0.12, w: 0.34, h: 0.34 });
    s.addText(t, { x: 7.1, y, w: 5.65, h: 0.58, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 6.6, 5.45, 6.15, 1.05, P.navy, 0.1);
  s.addText([{ text: "Tu tarea: ", options: { bold: true, color: P.orange } }, { text: "6 peligros clasificados · NP y NR de los 3 más críticos · controles por jerarquía · registros del SUT y documentos para el inspector", options: { color: P.white } }], { x: 6.85, y: 5.45, w: 5.75, h: 1.05, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo: 40 min de trabajo + 20 min de puesta en común (60 min en total, según el PDF).\nCaso: usted es el técnico SST de una empresa mediana de manufactura en Ecuador. La gerencia le pide evaluar los riesgos de la bodega de materiales: 3 trabajadores (1 bodeguero jefe y 2 auxiliares); recepción, almacenamiento y despacho de materia prima (cajas de hasta 25 kg); estanterías metálicas de 3 m con acceso por escalera portátil; iluminación deficiente en el sector de químicos; montacargas manual (pallet jack) en uso constante en pasillos angostos; ácidos y bases sin segregación ni hojas de seguridad visibles; sin señalización de salidas de emergencia; más de 35 °C en verano.\nInstrucciones: 1) Identifique y clasifique mínimo 6 peligros con su tipo de factor de riesgo. 2) Evalúe con INSST: NP (ND × NE) y NR (NP × NC) para los 3 más críticos; nivel I a IV. 3) Para cada uno, al menos una medida por cada nivel aplicable de la jerarquía. 4) Indique qué registros del SUT se apoyan en esta evaluación (y su vigencia, AM MDT-2024-196, Art. 20) y qué documentos mostraría a un inspector.\nEntregable (Excel): tabla de identificación y evaluación (N°, peligro, tipo, ND, NE, NP, NC, NR, nivel, control); controles jerarquizados para los 3 críticos; registros del SUT y documentos para la inspección, con vigencias.\nDinámica sugerida: grupos de 3 en salas paralelas, con la tabla de trabajo compartida. En la puesta en común, compara los NR de los grupos para el mismo peligro: las diferencias muestran por qué hay que justificar cada ND y NE.");

  // ============ 30. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["El peligro existe; el riesgo se calcula", "Seis categorías de riesgo: D.E. 255, Art. 40", "Recorrido, lista de verificación y AST se complementan", "NP = ND × NE  ·  NR = NP × NC", "Eliminación primero; el EPP al final", "La matriz se actualiza ante accidentes y cambios (Art. 47)"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 15, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del PDF: conceptos base precisos; clasificación en seis categorías (Art. 40); metodologías de identificación (recorridos, listas de verificación incluido el Anexo 1, AST/JSA); evaluación cualitativa INSST / GTC-45 con NR = NP × NC y cuatro niveles; métodos cuantitativos (FINE, RAMP, NIOSH) para mayor precisión, sobre todo en niveles I y II; jerarquía de controles: eliminación → sustitución → ingeniería → administrativos → EPP; documentación: la matriz sustenta el reglamento (24 meses) o el Plan de Prevención (12 meses) y los programas del SUT, y se actualiza de inmediato ante AT, EP o cambios (Art. 47).\nMensaje final del módulo: identificar peligros y evaluar riesgos no es un trámite burocrático: es el acto técnico que fundamenta cada decisión de prevención. Un diagnóstico correcto salva vidas; uno incompleto deja puertas abiertas al accidente.\nEVALUACIÓN: 10 preguntas, mínimo 7/10, unos 20 min. Las respuestas están en el material del instructor; no las muestres en pantalla.");

  // ============ 31. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 3 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Identificación de peligros y evaluación de riesgos", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 4"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo: D.E. 255 (2024); Anexos 1–3, expedidos con el AM MDT-2024-196 en desarrollo del D.E. 255; Código del Trabajo; AM MDT-2024-196; IESS CD 513; INSST NTP 330 (1993); ICONTEC GTC-45 (2012); OSHA 3071 Job Hazard Analysis (2002); OSHA 29 CFR 1910; ISO 45001:2018; Fine (1971); Waters et al. (1993); Lind (2020), RAMP.");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_03_Peligros_y_riesgos.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
