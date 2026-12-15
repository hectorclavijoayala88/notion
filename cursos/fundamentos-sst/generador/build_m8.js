// Módulo 8 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 8 — Investigación de incidentes y accidentes";


  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/I1.png", 5.933, 7.5, "centre", 900),
    d1: await photo("canva/I2.png", 6.0, 7.5, "centre", 960),
    d2: await photo("canva/I3.png", 6.0, 7.5, "centre", 960),
    d3: await photo("canva/I4.png", 6.0, 7.5, "centre", 960),
    d4: await photo("canva/I5.png", 6.0, 7.5, "centre", 960),
    caseImg: await photo("canva/I6.png", 4.6, 3.45),
    evid: await photo("canva/I1.png", 4.7, 4.85, "centre", 900),
  };
  const ic = {};
  const need = {
    FaExclamationTriangle: P.orange, FaFileSignature: P.orange, FaSitemap: P.orange, FaLayerGroup: P.orange, FaQuestion: P.orange, FaProjectDiagram: P.orange, FaFileAlt: P.orange, FaTools: P.orange,
    FaQuoteLeft: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaLightbulb: P.orange, FaBan: P.orange, FaCamera: P.orange,
    FaCheck: P.navy, FaUserTie: P.navy, FaHardHat: P.navy, FaClipboardList: P.navy, FaBuilding: P.navy, FaUsers: P.navy, FaSearch: P.navy, FaGavel: P.navy,
    FaHospital: P.navy, FaBalanceScale: P.navy, FaUserCheck: P.navy, FaComments: P.navy, FaCogs: P.navy, FaShieldAlt: P.navy, FaChartLine: P.navy, FaHandshake: P.navy,
    FaUser: P.navy, FaIndustry: P.navy, FaClock: P.navy, FaEye: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaExclamationTriangleW = await icon("FaExclamationTriangle", P.white);
  ic.FaSearchW = await icon("FaSearch", P.white);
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
  // escala de niveles: filas con color, rango y acción
  const levels = (s, rows, x, y, w, rh = 0.62, fs = 12, rw = 1.3) => {
    rows.forEach(([r, lvl, act, c, tc], i) => {
      const yy = y + i * (rh + 0.08);
      card(s, x, yy, w, rh, c, 0.06);
      s.addText(r, { x: x + 0.2, y: yy, w: rw, h: rh, fontFace: HF, bold: true, fontSize: fs + 4, color: tc, margin: 0, valign: "middle" });
      s.addText([{ text: lvl, options: { bold: true, fontFace: HF, breakLine: true } }, { text: act }], { x: x + rw + 0.25, y: yy, w: w - rw - 0.4, h: rh, fontFace: BF, fontSize: fs, color: tc, margin: 0, valign: "middle" });
    });
  };

  // ---------- plantilla de concepto ----------
  const RX = 5.65, RW = 7.1;
  const concept = (k, ttl, sym, def, how, o = {}) => {
    const s = pres.addSlide(); bg(s, o.bg || P.white);
    kicker(s, k); title(s, ttl, { size: o.titleSize || 30 });
    card(s, 0.6, 1.7, 4.7, 4.85, P.navy);
    s.addText(sym, { x: 0.9, y: 1.85, w: 4.1, h: 0.85, fontFace: HF, bold: true, fontSize: o.symSize || 36, color: P.orange, margin: 0, valign: "middle" });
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
  // lista de filas con barra naranja (texto en navy/carbón)
  const rows = (s, items, x, y, w, rh, tw, fs = 12, gap = 0.1, fill = P.bone) => {
    items.forEach(([t, d], i) => {
      const yy = y + i * (rh + gap);
      card(s, x, yy, w, rh, fill, 0.06);
      s.addShape(pres.shapes.RECTANGLE, { x, y: yy, w: 0.08, h: rh, fill: { color: P.orange } });
      s.addText(t, { x: x + 0.25, y: yy, w: tw, h: rh, fontFace: HF, bold: true, fontSize: fs, color: P.navy, margin: 0, valign: "middle" });
      s.addText(d, { x: x + 0.35 + tw, y: yy, w: w - tw - 0.5, h: rh, fontFace: BF, fontSize: fs - 0.5, color: P.coal, margin: 0, valign: "middle" });
    });
  };

  const keyF = (s, t, y = 5.85, h = 0.7) => {
    card(s, 0.6, y, 12.15, h, P.orange, 0.08);
    s.addText([{ text: "Dato clave:  ", options: { bold: true } }, { text: t }], { x: 0.85, y, w: 11.7, h, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  };
  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, AI, 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 08", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Investigación de incidentes y accidentes", { x: 0.6, y: 2.95, w: 6.7, h: 1.4, fontFace: HF, bold: true, fontSize: 36, color: P.white, margin: 0, valign: "top" });
  s.addText("buscar causas, no culpables", { x: 0.6, y: 4.45, w: 6.7, h: 0.5, fontFace: QF, italic: true, fontSize: 21, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.05, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "4 horas", options: { bold: true, color: P.white } }, { text: "   ·   CD 513 · D.E. 255 · AM 196 · ICAM · ISO 45001 · OSHA", options: { color: P.gray } }],
    { x: 0.6, y: 5.3, w: 6.7, h: 0.4, fontFace: BF, fontSize: 11.5, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 8: Investigación de incidentes y accidentes. 4 horas, ocho temas, un caso práctico (caída en la zona de descarga de Industrias del Litoral S.A.) y una evaluación de 10 preguntas (aprobación 7/10) que se rinde en la plataforma.\nIdea fuerza: investigar bien es la prueba más clara de que la SST agrega valor real. Una investigación que termina en «el trabajador se distrajo» no previene nada; una que llega a la falla del sistema de gestión evita el siguiente accidente.\nMarco: Resolución CD 513 del IESS (Reglamento del Seguro General de Riesgos del Trabajo: definición de accidente de trabajo, aviso, calificación y su Tercer Anexo sobre investigación); D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo (obligación de investigar y jerarquía de controles); AM MDT-2024-196 (obligaciones del empleador y lista de verificación del Anexo 1). Referentes: metodología ICAM, modelo de Reason, modelo de causalidad de pérdidas de Bird, ISO 45001:2018 y OSHA 29 CFR 1904.\n\nREPASO DEL M7 (2 min): ¿en qué término se presenta al IESS el aviso de enfermedad profesional? (10 días desde el diagnóstico médico presuntivo inicial, CD 513, Art. 45). Hoy vemos el aviso de accidente, que tiene el mismo término pero cuenta desde la fecha del siniestro (Art. 44).");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Ocho temas para investigar y aprender del evento");
  const ruta = [["FaExclamationTriangle", "8.1", "Incidente, accidente, casi-accidente"], ["FaFileSignature", "8.2", "Notificación en Ecuador"], ["FaSitemap", "8.3", "Modelo causal"], ["FaLayerGroup", "8.4", "Metodología ICAM"], ["FaQuestion", "8.5", "Los 5 Por Qué"], ["FaProjectDiagram", "8.6", "Árbol de causas e Ishikawa"], ["FaFileAlt", "8.7", "Informe y entrevista"], ["FaTools", "8.8", "Acciones y controles"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.53;
    card(s, x, 2.0, 1.4, 3.2, P.white);
    s.addText(num, { x: x + 0.18, y: 2.2, w: 1.1, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.18, y: 2.9, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.18, y: 3.7, w: 1.15, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "investigación de una caída en Industrias del Litoral S.A.  ·  evaluación de 10 preguntas en la plataforma (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (4 h = 240 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M7, objetivos y rompehielos (10 min)\n0:10 Bloque 01 · Conceptos y marco legal: incidente, accidente y casi-accidente; pirámide; definición legal; aviso al IESS; qué hace el IESS; quién debe investigar; qué revisa el MDT; incapacidades; Ecuador frente a OSHA (50 min)\n1:00 Bloque 02 · Modelo causal: causalidad de pérdidas, equivalencias con el IESS, actos y condiciones, factores personales y del trabajo, fallas activas y latentes, error humano (35 min)\n1:35 PAUSA ACTIVA (10 min)\n1:45 Bloque 03 · Metodologías: queso suizo, ICAM y PEEPO, 5 Por Qué, árbol de causas, Ishikawa (50 min, incluye el ejercicio de los 5 Por Qué)\n2:35 Bloque 04 · Informe, entrevista, acciones correctivas y preventivas, jerarquía de controles y verificación de eficacia (35 min)\n3:10 Caso práctico: Industrias del Litoral S.A. (25 min de trabajo + 15 de puesta en común)\n3:50 Puntos clave y cierre (10 min)\nLa evaluación (10 preguntas) se rinde en la plataforma al terminar la sesión. La entrega escrita del caso queda como tarea.\nSi un bloque se alarga, recorta la comparativa con OSHA y la de 5 Por Qué frente a ICAM, no la equivalencia de términos con el IESS ni la jerarquía de controles, que se usan en el caso.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Distinguir", "incidente, accidente y casi-accidente, y su valor preventivo"], ["Cumplir", "el aviso de accidente al IESS (CD 513, Arts. 43 a 45)"], ["Recorrer", "la cadena causal hasta la falla del sistema de gestión"], ["Relacionar", "la terminología de Bird con la del IESS (Tercer Anexo)"], ["Aplicar", "ICAM con PEEPO, los 5 Por Qué y el árbol de causas"], ["Redactar", "un informe de investigación objetivo y orientado a la acción"], ["Priorizar", "acciones con la jerarquía de controles (D.E. 255, Art. 49)"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Investigar incidentes y accidentes con método, cumplir el marco legal de notificación y cerrar cada caso con controles que eviten la recurrencia.", { x: 9.1, y: 2.2, w: 3.7, h: 2.9, fontFace: QF, italic: true, fontSize: 19, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general (material): desarrollar en el participante la capacidad de investigar incidentes y accidentes de trabajo con metodologías reconocidas, cumplir el marco legal ecuatoriano de notificación y proponer acciones correctivas y preventivas eficaces.\nCompetencias — Saber: definiciones normativas de accidente e incidente; marco de notificación (CD 513 del IESS); modelos causales y metodologías ICAM, 5 Por Qué y árbol de causas. Saber hacer: recolectar evidencia con PEEPO, analizar causas, redactar el informe y proponer controles jerarquizados. Saber ser: enfoque en el sistema y no en la culpa; confidencialidad y respeto a las personas.\nCambio frente a la versión anterior del material: el objetivo «notificar ante el IESS y el SUT del MDT» se corrigió. El aviso de accidente se presenta al IESS (CD 513, Arts. 43 y 44); la plataforma del MDT no recibe el aviso de accidente (AM 196, Arts. 17 a 19), aunque el MDT sí verifica en la inspección el registro, el informe y la evidencia del aviso (AM 196, Anexo 1).\n\nROMPEHIELOS «El casi-accidente de la semana» (5 min): pide en el chat un casi-accidente que hayan visto (sin nombres ni empresas). Pregunta: ¿alguien lo reportó? ¿Se investigó? Casi siempre la respuesta es no. Ese es el punto de partida del módulo.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Conceptos y marco legal", "Hablar el mismo idioma que el IESS", "d1", AI);
  s.addNotes("Bloque 01 (glosario, 8.1 y 8.2 del material): incidente, accidente y casi-accidente; pirámide de accidentalidad; definición legal de accidente de trabajo (CD 513, Arts. 11 a 13); aviso al IESS y calificación; quién debe investigar; qué revisa el MDT; incapacidades; comparación con OSHA.\nLa foto muestra a la responsable de SST registrando el evento con el trabajador lesionado: la notificación empieza con un registro objetivo, no con un juicio.");

  // ============ 5. INCIDENTE / ACCIDENTE / CASI-ACCIDENTE ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.1 · Fundamentos"); title(s, "Incidente es el término amplio");
  const tri = [["INCIDENTE", "Evento no deseado relacionado con el trabajo que pudo causar lesión, enfermedad o daño. Es el paraguas.", "Un operario tropieza con un cable suelto, pero se sostiene y no cae.", P.navy, P.white],
    ["ACCIDENTE", "Incidente que sí produjo lesión, enfermedad o daño a la salud. El riesgo se materializó.", "El mismo operario cae y sufre un esguince que requiere atención médica.", P.orange, P.navy],
    ["CASI-ACCIDENTE", "Evento con potencial de daño que no lo produjo, por azar o porque una barrera actuó a tiempo.", "Una eslinga se rompe al bajar la carga, pero nadie estaba debajo.", P.bone, P.navy]];
  tri.forEach(([t, d, e, f, tc], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.85, 3.65, f);
    s.addText(t, { x: x + 0.3, y: 1.95, w: 3.3, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: i === 0 ? P.orange : P.navy, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 2.55, w: 3.3, h: 1.3, fontFace: BF, fontSize: 13.5, color: tc, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: 3.95, w: 0.7, h: 0.05, fill: { color: i === 1 ? P.navy : P.orange } });
    s.addText([{ text: "Ejemplo: ", options: { bold: true } }, { text: e }], { x: x + 0.3, y: 4.1, w: 3.3, h: 1.2, fontFace: BF, fontSize: 12.5, italic: true, color: tc, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.7, 12.15, 0.75, P.bone, 0.08);
  s.addText([{ text: "Precisión:  ", options: { bold: true, color: P.orange } }, { text: "en el habla diaria «incidente» suele significar «sin lesión». En la técnica de SST, el accidente es un tipo de incidente.", options: { color: P.navy } }], { x: 0.85, y: 5.7, w: 11.7, h: 0.75, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Glosario y 8.1 del material. Un mismo peligro puede producir los tres resultados según circunstancias mínimas: a veces es cuestión de segundos o de centímetros. Por eso el profesional de SST no espera al accidente: aprende del casi-accidente.\nOtros términos del glosario que usaremos en el bloque 02: acto inseguro (subestándar), condición insegura (subestándar), causa inmediata, causa básica, causa raíz, factor contributivo y factor organizacional (ICAM).\nPregunta 1 de la evaluación: el incidente es el término amplio y el accidente es el incidente que sí causó daño.");

  // ============ 6. PIRÁMIDE ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.1 · Pirámide de la accidentalidad"); title(s, "La base avisa antes que la cúspide", { w: 12 });
  const pyr = [["Accidente grave", P.navy, P.white], ["Accidentes leves", P.sky, P.white], ["Casi-accidentes", P.orange, P.navy], ["Actos y condiciones subestándar", P.white, P.navy]];
  pyr.forEach(([t, f, tc], i) => {
    const w = 2.0 + i * 1.5, x = 3.6 - w / 2, y = 1.85 + i * 1.08;
    card(s, x, y, w, 0.95, f, 0.06);
    s.addText(t, { x, y, w, h: 0.95, fontFace: HF, bold: true, fontSize: 13, color: tc, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("Heinrich y, después, Bird: por cada accidente grave hay decenas de leves y cientos de casi-accidentes. La proporción exacta varía según el estudio y el sector.", { x: 0.6, y: 6.2, w: 6.1, h: 0.6, fontFace: BF, fontSize: 10.5, italic: true, color: "6B7686", margin: 0 });
  rows(s, [["La base enseña más", "Los casi-accidentes ocurren mucho más y avisan sin costo humano."], ["Actuar abajo reduce arriba", "Corregir casi-accidentes y condiciones evita lesiones graves."], ["Subnotificar ciega", "Si la base no se reporta, se pierde la advertencia más barata."]], 7.0, 1.85, 5.75, 1.0, 2.0, 12.5, 0.15, P.white);
  card(s, 7.0, 5.45, 5.75, 1.1, P.navy, 0.08);
  s.addText([{ text: "¿Por qué investigar si nadie se lesionó?  ", options: { bold: true, color: P.orange } }, { text: "Porque el casi-accidente y el accidente grave suelen compartir las mismas causas. Solo cambió el resultado.", options: { color: P.white } }], { x: 7.25, y: 5.45, w: 5.3, h: 1.1, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.1 del material. La pirámide no es una ley física: es una regularidad estadística observada en estudios clásicos (Heinrich y, más tarde, Bird). El material no fija una proporción y aquí tampoco la damos como dato exacto: varía según el estudio y el sector.\nTres enseñanzas: la base es la mayor fuente de información preventiva; actuar sobre la base reduce la cúspide; subnotificar la base deja ciego al sistema.\nMatiz para el instructor: la pirámide se critica cuando se usa para suponer que reducir accidentes leves reduce automáticamente los mortales. Los eventos de alto potencial (energías peligrosas, alturas, espacios confinados) merecen investigación propia aunque no haya lesión.\nPregunta 2 de la evaluación: investigar un casi-accidente tiene alto valor porque comparte las causas de un accidente grave, pero sin costo humano.");

  // ============ 7. CASI-ACCIDENTE VS ACCIDENTE ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.1 · Comparación"); title(s, "Los dos se investigan con el mismo rigor");
  tbl(s, ["Criterio", "Casi-accidente", "Accidente"], [["¿Hubo lesión o daño?", "No, por azar o barrera efectiva", "Sí, el daño se materializó"], ["Valor preventivo", "Muy alto: avisa sin costo", "Alto, con costo humano ya pagado"], ["Frecuencia relativa", "Mucho mayor (base)", "Menor (cúspide)"], ["¿Se investiga?", "Sí, con igual rigor", "Sí, obligatoriamente"], ["¿Se avisa al IESS?", "No como accidente de trabajo", "Sí (CD 513, Art. 44)"]], { y: 1.7, colW: [3.4, 4.375, 4.375], rowH: 0.62, fs: 13 });
  card(s, 0.6, 5.65, 12.15, 0.95, P.navy, 0.08);
  s.addImage({ data: ic.FaExclamationTriangleW, x: 0.9, y: 5.85, w: 0.55, h: 0.55 });
  s.addText([{ text: "Enfoque en el sistema, no en la culpa.  ", options: { bold: true, color: P.orange } }, { text: "Una investigación que termina en «el trabajador se distrajo» no encontró la causa raíz: es una investigación fallida.", options: { color: P.white } }], { x: 1.7, y: 5.65, w: 10.85, h: 0.95, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tabla de comparación del 8.1, con una corrección: la última fila del material decía «se notifica al IESS si cumple relación de causalidad». Es correcto en el fondo, pero el aviso lo presenta el empleador por la presunción de accidente; la calificación de si es o no accidente de trabajo la hace el IESS (CD 513, Art. 46). El empleador no decide por su cuenta que «no es accidente» y omite el aviso.\nCallout del material: la gran mayoría de los eventos tiene su origen en fallas del sistema (procedimientos, diseño, gestión), no en la mala voluntad de las personas.\nPregunta al grupo: en tu empresa, ¿cuántos casi-accidentes se reportaron el último mes? Si la respuesta es cero, no significa que no ocurrieron.");

  // ============ 8. ACCIDENTE DE TRABAJO (CD 513) ============
  s = concept("8.2 · Definición legal", "Qué es un accidente de trabajo", "Art. 11",
    "«Todo suceso imprevisto y repentino que sobrevenga por causa, consecuencia o con ocasión del trabajo […], que ocasione en el afiliado lesión corporal o perturbación funcional, una incapacidad, o la muerte inmediata o posterior.»",
    "Resolución CD 513 del IESS, Art. 11 (texto literal, abreviado)", { defH: 2.05, defSize: 12.5 });
  sub(s, "Eventos calificados como accidente (Art. 12)", RX, 1.7, RW);
  rows(s, [["a) Lugar de trabajo", "Dentro o fuera de él, con ocasión o como consecuencia del trabajo"], ["b) Comisión de servicio", "A órdenes del empleador, fuera del lugar de trabajo"], ["c) Acción de terceros", "O del empleador o de otro trabajador, si se relaciona con el trabajo"], ["d) Pausas", "Si el trabajador estaba a disposición del empleador"], ["e) Actividad gremial", "De organizaciones legalmente reconocidas o en formación"], ["f) In itinere", "Trayecto casa-trabajo sin interrupciones por interés personal"]], RX, 2.1, RW, 0.47, 2.3, 11.5, 0.07);
  key(s, "el Art. 13 excluye, entre otros, los accidentes en estado de embriaguez o bajo efecto de drogas (con excepciones).", 5.85, 0.7);
  footer(s);
  s.addNotes("8.2 del material, con corrección. El material parafraseaba el Art. 11 como «con ocasión o como consecuencia del trabajo que ejecuta por cuenta ajena». La expresión «por cuenta ajena» no está en el texto vigente. El texto literal es: «accidente del trabajo es todo suceso imprevisto y repentino que sobrevenga por causa, consecuencia o con ocasión del trabajo originado por la actividad laboral relacionada con el puesto de trabajo, que ocasione en el afiliado lesión corporal o perturbación funcional, una incapacidad, o la muerte inmediata o posterior». El segundo inciso extiende el concepto a los afiliados sin relación de dependencia o autónomos.\nCriterio clave: la relación de causalidad entre el trabajo y la lesión. Por eso el IESS califica (Art. 46) y no basta con que el evento ocurra en la empresa.\nArt. 12: literales a) a f) en pantalla; el literal g) aclara que, en accidentes causados por terceros, la culpa civil o penal del empleador no impide calificar el hecho como accidente de trabajo, salvo que no guarde relación con las labores.\nArt. 13: enumera los accidentes que no se consideran de trabajo (por ejemplo, embriaguez o efecto de drogas, salvo los casos producidos maliciosamente por terceros). No lo detallamos en pantalla.\nPregunta 3 de la evaluación: la definición está en el Art. 11 del CD 513.");

  // ============ 9. CLASIFICACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.1 · Clasificación"); title(s, "Clasificar es convertir datos en prevención");
  tbl(s, ["Criterio", "Categorías frecuentes"], [["Gravedad de la lesión", "Leve (primeros auxilios), incapacidad temporal, incapacidad permanente (parcial, total o absoluta), mortal"], ["Forma o tipo de contacto", "Caída al mismo o a distinto nivel, golpe, atrapamiento, contacto eléctrico o térmico, sobreesfuerzo, exposición a sustancias"], ["Lugar de ocurrencia", "Centro de trabajo, comisión de servicios o in itinere"], ["Parte del cuerpo", "Cabeza, ojos, extremidades superiores e inferiores, tronco, órganos internos"]], { y: 1.7, colW: [3.2, 8.95], rowH: [0.5, 0.72, 0.72, 0.55, 0.55], fs: 12.5 });
  card(s, 0.6, 5.3, 5.9, 1.3, P.bone, 0.08);
  s.addText([{ text: "EJEMPLO  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: "Si el 40 % de los eventos de un área son caídas al mismo nivel, el problema está en las superficies de tránsito, el orden y la limpieza, no en las personas.", options: { color: P.navy } }], { x: 0.85, y: 5.3, w: 5.45, h: 1.3, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  card(s, 6.75, 5.3, 6.0, 1.3, P.navy, 0.08);
  s.addText([{ text: "Índices (visto en el M7):  ", options: { bold: true, color: P.orange } }, { text: "IF, IG y TR con base 200.000 horas (CD 513, Art. 57). Sin investigación, esas cifras no son confiables.", options: { color: P.white } }], { x: 7.0, y: 5.3, w: 5.55, h: 1.3, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.1 del material (clasificación de los accidentes de trabajo). El ejemplo del 40 % es ilustrativo, no un dato estadístico.\nÍndices, con corrección respecto del material: el material definía el índice de frecuencia como «accidentes con lesión por cada 200.000 horas» y el de gravedad como «jornadas perdidas por cada 200.000 horas». Según el CD 513, Art. 57 (visto en el M7): IF = número de lesiones × 200.000 / horas trabajadas, donde las lesiones son los accidentes y enfermedades profesionales que requirieron atención médica en el periodo; IG = (días perdidos + días de cargo) × 200.000 / horas trabajadas; TR = IG / IF. El «índice de incidencia» (accidentes por cada cierto número de trabajadores expuestos) es un indicador referencial: no figura en el CD 513.\nMensaje: investigar alimenta estas estadísticas con datos confiables; sin investigación, las estadísticas son solo números.");

  // ============ 10. AVISO AL IESS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.2 · Notificación"); title(s, "El aviso al IESS tiene término", { w: 12 });
  const tl = [["Día 0", "Siniestro", "Atención inmediata, control del peligro y registro interno."], ["Hasta 10 días", "Aviso de accidente", "El empleador lo envía por el portal web del IESS (Arts. 43 y 44)."], ["10 días laborables", "Documentos habilitantes", "Pueden adjuntarse después de presentar el aviso (Art. 43)."], ["10 días laborables", "Calificación", "La unidad provincial califica si el siniestro es de trabajo (Art. 46)."]];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: 2.45, w: 11.6, h: 0.06, fill: { color: P.navy } });
  tl.forEach(([d, t, x2], i) => {
    const x = 0.6 + i * 3.1;
    badge(s, String(i + 1), x + 0.05, 2.18, 0.6, i === 1 ? P.orange : P.navy, i === 1 ? P.navy : P.white, 16);
    s.addText(d, { x, y: 2.95, w: 2.9, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0 });
    s.addText(t, { x, y: 3.35, w: 2.9, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0 });
    s.addText(x2, { x, y: 3.8, w: 2.85, h: 1.0, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.0, 5.95, 1.55, P.white, 0.08);
  s.addText([{ text: "Enfermedad profesional (Art. 45):  ", options: { bold: true, color: P.navy } }, { text: "mismo término de 10 días, contado desde el diagnóstico médico presuntivo inicial.", options: { color: P.coal } }], { x: 0.85, y: 5.0, w: 5.5, h: 1.55, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  card(s, 6.8, 5.0, 5.95, 1.55, P.navy, 0.08);
  s.addText([{ text: "Si el empleador no avisa:  ", options: { bold: true, color: P.orange } }, { text: "puede hacerlo el trabajador, sus familiares o terceros, y eso no exime al empleador de la responsabilidad patronal (Art. 43).", options: { color: P.white } }], { x: 7.05, y: 5.0, w: 5.5, h: 1.55, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.2 del material, con corrección importante. CD 513, Art. 44 (texto literal): «El empleador está obligado a presentar al Seguro General de Riesgos el formulario de aviso del accidente de trabajo […] en el término de diez (10) días contados desde la fecha del siniestro». El material añadía «(hábiles)»; esa palabra no está en el artículo. Al ser un término, la práctica jurídica ecuatoriana descuenta los días no hábiles, pero en clase cita el texto tal como está y recomienda no apurar el último día.\nArt. 43: los formularios de aviso están en el portal web del IESS y se envían por el sistema informático; los documentos habilitantes pueden presentarse con el aviso o incorporarse dentro de los diez días laborables siguientes. Si el empleador no presenta el aviso, puede hacerlo el trabajador, sus familiares o terceras personas, y ese aviso tiene validez; la falta de documentos o el aviso por terceros no exime al empleador de la responsabilidad patronal.\nArt. 46: la unidad provincial califica dentro de los diez días laborables siguientes a la presentación del aviso.\nCorrección sobre el SUT: el material afirmaba que el empleador reporta los accidentes en el SUT del Ministerio del Trabajo. El AM MDT-2024-196, Arts. 17 a 19, enumera lo que se registra en la plataforma del MDT (responsables de SST, reglamento o plan de prevención, organismos paritarios, programas, plan de capacitación, vigilancia de la salud, entre otros) y el aviso de accidente no está en esa lista. El canal del aviso es el IESS.\nPregunta 4 de la evaluación: el empleador presenta el aviso al IESS en el término de 10 días desde el siniestro (CD 513, Art. 44).");

  // ============ 11. QUÉ HACE EL IESS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.2 · Después del aviso"); title(s, "Qué hace el IESS con tu aviso");
  sub(s, "Investiga el IESS (Tercer Anexo, CD 513)", 0.6, 1.7, 5.9);
  rows(s, [["Sí investiga", "Accidentes típicos mortales o que generen incapacidad permanente"], ["Sí investiga", "Accidentes con incapacidad temporal mayor a un año"], ["No investiga", "Incapacidad temporal de hasta un año sin prestación (salvo repetitivos)"], ["No investiga", "In itinere en vehículo no exclusivo de la empresa; inseguridad pública"]], 0.6, 2.1, 5.9, 0.78, 1.45, 12, 0.1);
  sub(s, "Para qué investiga", 6.85, 1.7, 5.9);
  rows(s, [["Prestaciones", "Fundamentar el derecho del afiliado"], ["Correctivos", "Definir las medidas para evitar la repetición"], ["Responsabilidad patronal", "Por inobservancia de la norma; resuelve la CVIRP"]], 6.85, 2.1, 5.9, 0.78, 2.1, 12, 0.1);
  card(s, 6.85, 4.75, 5.9, 0.85, P.bone, 0.08);
  s.addText([{ text: "Art. 46:  ", options: { bold: true, color: P.orange } }, { text: "antes de calificar puede entrevistar al empleador, al trabajador y a testigos.", options: { color: P.navy } }], { x: 7.1, y: 4.75, w: 5.45, h: 0.85, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  card(s, 0.6, 5.85, 12.15, 0.7, P.orange, 0.08);
  s.addText([{ text: "Dato clave:  ", options: { bold: true } }, { text: "que el IESS no investigue un caso no exime a la empresa: el empleador investiga todos sus accidentes (D.E. 255, Art. 15, num. 8)." }], { x: 0.85, y: 5.85, w: 11.7, h: 0.7, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Contenido nuevo, verificado en la Resolución CD 513. El material no mencionaba el Tercer Anexo («Procedimiento para investigación y análisis de accidentes de trabajo»), al que remite el Art. 46, literal d: «Una vez calificado el siniestro, se procederá a realizar la investigación respectiva según lo señalado en el Tercer Anexo».\nCriterios del Tercer Anexo. Se investigan: a) los accidentes calificados como típicos con consecuencias mortales o que generen incapacidades permanentes; b) los que generen incapacidad temporal mayor a un año. No se investigan: a) accidentes con incapacidad temporal de hasta un año que no generen prestación del Seguro General de Riesgos del Trabajo, excepto los que pueden ser repetitivos; b) accidentes in itinere o en tránsito, siempre que el vehículo no sea de uso exclusivo para el transporte de la empresa; c) accidentes debidos a la inseguridad pública.\nObjetivos de la investigación del IESS: fundamentar las prestaciones; establecer las consecuencias; definir correctivos; constatar ambientes saludables y seguros; verificar las medidas de seguridad en el lugar; fundamentar la responsabilidad patronal por inobservancia de la norma de prevención. Los casos con presunción de responsabilidad patronal los resuelve el CVIRP (Comité de Valuación de Incapacidades y de Responsabilidad Patronal).\nArt. 46: previo a la calificación, en un plazo de hasta diez días laborables desde el aviso, se puede entrevistar al empleador, al trabajador afectado, a los testigos y a los compañeros.\nMensaje: la investigación del IESS persigue prestaciones y responsabilidad; la de la empresa persigue prevención. Son distintas y no se sustituyen.");

  // ============ 12. QUIÉN DEBE INVESTIGAR ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.1 · Obligación legal"); title(s, "Investigar no es opcional");
  const who = [["FaBuilding", "Empleador", "D.E. 255, Art. 15, num. 8", "«Investigar los accidentes de trabajo y presunción de enfermedades profesionales»."],
    ["FaUserTie", "Técnico de SST", "D.E. 255, Art. 28, num. 3", "Investigar y comunicar por escrito las causas inmediatas, básicas o déficit de gestión, con medidas correctivas."],
    ["FaClipboardList", "Empleador", "AM 196, Art. 4, num. 7", "Investigar accidentes, incidentes y enfermedades profesionales y adoptar acciones correctivas y preventivas."],
    ["FaUsers", "Trabajador", "AM 196, Art. 6, num. 4", "Cooperar y participar en el proceso de investigación de los accidentes de trabajo."]];
  who.forEach(([k, r, src, d], i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 1.75, 2.88, 4.1, P.white);
    circleIcon(s, k, x + 0.25, 1.95, 0.75, P.bone);
    s.addText(r, { x: x + 0.25, y: 2.85, w: 2.45, h: 0.4, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0 });
    s.addText(src, { x: x + 0.25, y: 3.25, w: 2.45, h: 0.4, fontFace: HF, bold: true, fontSize: 11, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.75, w: 2.45, h: 1.95, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 6.05, 12.15, 0.6, P.navy, 0.08);
  s.addText([{ text: "Internacional:  ", options: { bold: true, color: P.orange } }, { text: "ISO 45001:2018 (10.2) exige investigar los incidentes, determinar sus causas y revisar la eficacia de las acciones.", options: { color: P.white } }], { x: 0.85, y: 6.05, w: 11.7, h: 0.6, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.1 del material («Investigar no es opcional»), con correcciones verificadas en los textos oficiales.\n1) D.E. 255, Art. 15 (deberes de los empleadores), num. 8: «Investigar los accidentes de trabajo y presunción de enfermedades profesionales». El material citaba solo «Art. 15» de forma general.\n2) D.E. 255, Art. 28 (funciones del técnico de seguridad e higiene del trabajo), num. 3: «Investigar, analizar y comunicar por escrito al empleador, las causas inmediatas, básicas o déficit de gestión en los accidentes de trabajo ocurridos, proponiendo las medidas correctivas y de mejoramiento de la gestión». Observa que la norma ecuatoriana ya usa el lenguaje del modelo causal.\n3) AM MDT-2024-196, Art. 4 (obligaciones del empleador), num. 7: «Investigar y analizar los accidentes de trabajo, o en actos de servicio, incidentes y enfermedades profesionales, con el propósito de identificar las causas que los originaron y adoptar las acciones correctivas y preventivas tendientes a evitar la ocurrencia de hechos similares». Incluye expresamente los incidentes.\n4) AM 196, Art. 6 (obligaciones de los trabajadores), num. 4: cooperar y participar en el proceso de investigación de los accidentes de trabajo.\nCorrección: el material decía que el D.E. 255 se apoya «en la Norma Técnica de su Anexo 3». Los Anexos 1, 2 y 3 (lista de verificación, clasificación de riesgo y norma técnica) pertenecen al AM MDT-2024-196 (Disposiciones Generales Sexta a Octava), no al D.E. 255.\nDecisión 584 de la CAN: el material afirmaba que «obliga al empleador a investigar los accidentes». La lista de verificación oficial del MDT (AM 196, Anexo 1) cita la Decisión 584, Art. 11, como fundamento de los ítems de accidentes, pero no verifiqué el texto de la Decisión en este curso. Si la mencionas, preséntala como instrumento andino de referencia, sin citar el contenido literal.");

  // ============ 13. QUÉ REVISA EL MDT ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.2 · Inspección del MDT"); title(s, "Lo que pide la lista de verificación del MDT");
  const chk = [["Procedimiento de investigación", "Documentado y aprobado por la máxima autoridad: objetivos, alcance, responsabilidades, notificación, acciones y registros."], ["Registro interno", "De incidentes y accidentes: fecha y hora, trabajador, puesto, lugar, descripción y consecuencias."], ["Informe de investigación", "Con testigos, causas y consecuencias, acciones inmediatas y firmas de responsabilidad."], ["Evidencia del aviso", "Constancia de que el accidente se reportó a la autoridad competente."], ["Medidas aplicadas", "Controles o correctivos para evitar nuevos casos."], ["Informe trimestral", "Indicadores de enfermedad común, enfermedad profesional y accidentes."]];
  chk.forEach(([t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 6.15, y = 1.7 + row * 1.5;
    card(s, x, y, 5.95, 1.35, i % 3 === 1 ? P.bone : P.white);
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.08, h: 1.35, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: x + 0.3, y: y + 0.2, w: 0.3, h: 0.3 });
    s.addText(t, { x: x + 0.75, y: y + 0.12, w: 5.0, h: 0.45, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.75, y: y + 0.55, w: 5.0, h: 0.75, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  source(s, "Fuente: AM MDT-2024-196, Anexo 1 (lista de verificación de cumplimiento), sección de accidentes de trabajo y enfermedades profesionales.");
  footer(s);
  s.addNotes("Contenido nuevo, verificado en el AM MDT-2024-196, Anexo 1 (Lista de verificación de cumplimiento de obligaciones de SST), que usan los inspectores del MDT. Ítems de la sección de accidentes de trabajo y enfermedades profesionales:\n- ¿Cuenta con un procedimiento documentado de investigación de accidentes de trabajo aprobado por la máxima autoridad? Contenido mínimo: objetivos, alcance, responsabilidades, procedimiento de investigación (notificación, reporte, investigación, entre otros), acciones correctivas y preventivas, documentación y registro.\n- ¿Cuenta con un registro interno de incidentes y accidentes? Mínimo: fecha y hora, nombres y apellidos del trabajador, puesto, lugar, breve descripción y consecuencias.\n- ¿Cuenta con un informe de investigación de accidentes de trabajo? Mínimo: fecha y hora, lugar, nombre del trabajador, puesto, descripción, testigos de ser el caso, causas y consecuencias, acciones inmediatas y firmas de responsabilidad.\n- ¿Se ha reportado el accidente de trabajo a la autoridad competente? Evidencia del reporte.\n- ¿Se han aplicado medidas de control o correctivas para evitar nuevos casos?\n- ¿Cuenta con un informe trimestral de indicadores de enfermedad común, enfermedad profesional y accidentes de trabajo?\nCada ítem cita su fundamento legal (CD 513, Decisión 584, Resolución 957, Código del Trabajo, D.E. 255).\nMensaje: el MDT no recibe el aviso de accidente en su plataforma, pero en la inspección sí revisa que exista, junto con el registro y el informe. Lo que no está documentado, para el inspector no existe.");

  // ============ 14. INCAPACIDADES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.2 · Consecuencias"); title(s, "Cuatro grados de incapacidad en el CD 513");
  levels(s, [["Art. 20", "Temporal", "Imposibilidad de trabajar por un tiempo, con recuperación esperada; recibe subsidio.", P.white, P.navy], ["Art. 28", "Permanente parcial", "Disminución definitiva pero parcial de la capacidad para el trabajo.", P.sky, P.white], ["Art. 33", "Permanente total", "Incapacidad definitiva para la profesión habitual.", P.orange, P.navy], ["Art. 36", "Permanente absoluta", "Incapacidad para todo trabajo.", P.navy, P.white]], 0.6, 1.75, 12.15, 0.9, 14, 1.6);
  keyF(s, "la gravedad define qué accidentes investiga el propio IESS (mortales, permanentes o temporales mayores a un año).", 5.75, 0.8);
  footer(s);
  s.addNotes("8.2 del material (tabla de incapacidades), verificado en el CD 513: Art. 20, incapacidad temporal; Art. 28, incapacidad permanente parcial; Art. 33, incapacidad permanente total; Art. 36, incapacidad permanente absoluta. En el M7 vimos el detalle de prestaciones (subsidio y pensiones) y los días de cargo que usa el índice de gravedad.\nEnlace con la diapositiva anterior: el Tercer Anexo usa la gravedad para decidir qué accidentes investiga el IESS. La empresa, en cambio, investiga todos con una profundidad proporcional a su potencial de gravedad (ver la selección de herramienta en el bloque 03).");

  // ============ 15. ECUADOR VS OSHA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.2 · Comparación internacional"); title(s, "Ecuador frente a OSHA");
  tbl(s, ["Aspecto", "Ecuador (IESS / MDT)", "EE. UU. (OSHA, 29 CFR 1904)"], [["Autoridad que recibe el aviso", "IESS, Seguro General de Riesgos del Trabajo", "OSHA"], ["Registro interno", "Registro de incidentes y accidentes (AM 196, Anexo 1)", "Formularios OSHA 300, 300A y 301"], ["Eventos graves", "Aviso de todo accidente en 10 días (CD 513, Art. 44)", "Muerte: 8 horas. Hospitalización, amputación o pérdida de un ojo: 24 horas"], ["Deber general", "D.E. 255, Art. 15; Código del Trabajo", "General Duty Clause: lugar libre de peligros reconocidos"]], { y: 1.7, colW: [3.0, 4.6, 4.55], rowH: 0.8, fs: 12.5 });
  card(s, 0.6, 5.75, 12.15, 0.8, P.navy, 0.08);
  s.addText([{ text: "Lógica común:  ", options: { bold: true, color: P.orange } }, { text: "registrar, atender y aprender del evento. Cambian los plazos, los umbrales y la autoridad.", options: { color: P.white } }], { x: 0.85, y: 5.75, w: 11.7, h: 0.8, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.2 del material (comparación de la notificación), con ajustes. OSHA, 29 CFR 1904.39: la muerte por accidente de trabajo se reporta en 8 horas; la hospitalización, la amputación o la pérdida de un ojo, en 24 horas. Los registros internos se llevan en los formularios OSHA 300 (registro), 300A (resumen anual) y 301 (informe de cada caso). La General Duty Clause es la Sección 5(a)(1) de la OSH Act.\nEcuador: el aviso de todo accidente al IESS tiene un único término de 10 días (CD 513, Art. 44), sin distinguir por gravedad. El registro interno lo exige la lista de verificación del MDT (AM 196, Anexo 1). Se corrigió la fila de autoridad del material, que incluía al «MDT vía SUT».\nSi el bloque va atrasado, esta es la diapositiva que puedes resumir en un minuto.");

  // ============ 16. DIVISOR 02 ============
  s = divider("02", "Modelo causal", "Del síntoma a la falla del sistema", "d2", AI);
  s.addNotes("Bloque 02 (8.3 del material): modelo de causalidad de pérdidas; equivalencia de términos con el IESS; actos y condiciones subestándar; factores personales y del trabajo; la trampa de la causa inmediata; fallas activas y latentes; tipos de error humano.\nLa foto muestra una máquina que gotea aceite: una condición subestándar visible. La pregunta del bloque es por qué gotea desde hace días y nadie lo corrigió.");

  // ============ 17. CAUSALIDAD DE PÉRDIDAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.3 · Modelo de causalidad de pérdidas"); title(s, "Tres niveles de causa, leídos hacia atrás");
  const lv = [["Causa inmediata", "Actos y condiciones subestándar justo antes del evento", "Retirar la guarda de una sierra (acto) con iluminación deficiente (condición).", P.bone, P.navy],
    ["Causa básica", "Factores personales y factores del trabajo que explican la causa inmediata", "Falta de entrenamiento (personal) y sin procedimiento de bloqueo (del trabajo).", P.sky, P.white],
    ["Causa raíz", "Falta de control: deficiencias del sistema de gestión de SST", "No hay gestión del cambio ni auditoría de guardas de máquinas.", P.navy, P.white]];
  lv.forEach(([t, d, e, f, tc], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.85, 3.85, f);
    badge(s, String(i + 1), x + 0.3, 1.95, 0.6, P.orange, P.navy, 16);
    s.addText(t, { x: x + 0.3, y: 2.7, w: 3.3, h: 0.45, fontFace: HF, bold: true, fontSize: 18, color: tc, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 3.2, w: 3.3, h: 1.0, fontFace: BF, fontSize: 12.5, color: tc, margin: 0, valign: "top" });
    s.addText([{ text: "Ejemplo: ", options: { bold: true } }, { text: e }], { x: x + 0.3, y: 4.3, w: 3.3, h: 1.2, fontFace: BF, fontSize: 11.5, italic: true, color: tc, margin: 0, valign: "top" });
    if (i < 2) s.addText("◀", { x: x + 3.82, y: 3.4, w: 0.3, h: 0.5, fontFace: BF, fontSize: 16, color: P.orange, align: "center", margin: 0 });
  });
  card(s, 0.6, 5.85, 12.15, 0.75, P.orange, 0.08);
  s.addText([{ text: "Cómo se usa:  ", options: { bold: true } }, { text: "se investiga desde la lesión hacia atrás, preguntando por qué existió cada causa, hasta llegar al sistema de gestión." }], { x: 0.85, y: 5.85, w: 11.7, h: 0.75, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.3 del material. El modelo de causalidad de pérdidas se asocia a Frank E. Bird y George Germain (Practical Loss Control Leadership). Describe una secuencia que va desde la falta de control en el sistema de gestión hasta la pérdida (lesión o daño). La investigación lo recorre en sentido inverso: desde la lesión hacia el origen.\nNingún accidente tiene una sola causa. Detrás del resbalón, el corte o el golpe hay una cadena de factores que se remontan hasta las decisiones de gestión.\nPregunta 5 de la evaluación: la deficiencia del sistema de gestión que permite que existan las causas básicas es la causa raíz o falta de control.\nAdvertencia que da paso a la siguiente diapositiva: el IESS usa otros nombres para estos mismos niveles.");

  // ============ 18. EQUIVALENCIAS BIRD / IESS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.3 · Terminología del IESS"); title(s, "Mismo modelo, otros nombres");
  tbl(s, ["Qué describe", "Modelo de Bird (este curso)", "IESS (CD 513, Tercer Anexo)"], [["Acciones y condiciones subestándar", "Causa inmediata", "Causa directa"], ["Factores del trabajo y del trabajador", "Causa básica", "Causa indirecta"], ["Origen en la gestión", "Causa raíz o falta de control", "Causa básica"]], { y: 1.7, colW: [4.15, 4.0, 4.0], rowH: 0.72, fs: 14, hs: 13 });
  card(s, 0.6, 4.75, 5.95, 1.8, P.orange, 0.08);
  s.addText([{ text: "Cuidado con «causa básica»:  ", options: { bold: true } }, { text: "en Bird es el nivel intermedio; en el IESS es el origen del accidente. Al leer un informe del IESS, traduce antes de comparar." }], { x: 0.85, y: 4.75, w: 5.5, h: 1.8, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  card(s, 6.8, 4.75, 5.95, 1.8, P.navy, 0.08);
  s.addText([{ text: "El IESS también exige:  ", options: { bold: true, color: P.orange } }, { text: "medidas correctivas para los tres niveles causales y, como método, sugiere el árbol de causas.", options: { color: P.white } }], { x: 7.05, y: 4.75, w: 5.5, h: 1.8, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Contenido nuevo, verificado en la Resolución CD 513, Tercer Anexo, numeral 4.1 («Causas de los accidentes de trabajo»):\na) Causas directas (acciones y condiciones subestándares): explican en primera instancia el porqué de la ocurrencia del siniestro.\nb) Causas indirectas (factores del trabajo y factores del trabajador): explican el porqué de las causas directas.\nc) Causas básicas: explican el porqué de las causas indirectas, es decir, la causa origen del accidente.\nEl mismo anexo establece: las causas deben ser hechos demostrados, nunca juicios de valor apoyados en suposiciones; «es recomendable aplicar algún método de análisis, se sugiere el método de Árbol de Causas»; y las medidas correctivas y preventivas deben emitirse para los tres niveles causales (numeral 5).\nPor qué importa: el material del curso usa la terminología de Bird (inmediata, básica, raíz). Un participante que lea un informe del IESS o del CVIRP encontrará «causa básica» con el significado de causa raíz. La tabla evita esa confusión.\nEl D.E. 255, Art. 28, num. 3, usa una tercera formulación: «causas inmediatas, básicas o déficit de gestión». Las tres describen el mismo modelo de tres niveles.\nPregunta 6 de la evaluación: según el Tercer Anexo, los factores del trabajo y del trabajador son causas indirectas.");

  // ============ 19. ACTOS Y CONDICIONES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.3 · Causas inmediatas"); title(s, "Actos y condiciones subestándar");
  const ac = [["FaUser", "Actos subestándar", "Desviaciones de conducta respecto al procedimiento seguro.", ["Operar sin el EPP requerido", "Anular dispositivos de seguridad", "Exceder la velocidad segura", "Usar una herramienta para otra función"]],
    ["FaIndustry", "Condiciones subestándar", "Deficiencias físicas del entorno, equipo o material.", ["Pisos resbalosos o con derrames", "Guardas ausentes", "Herramientas defectuosas", "Señalización inexistente o deficiente"]]];
  ac.forEach(([k, t, d, ex], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.75, 5.95, 4.0, i ? P.bone : P.white);
    s.addShape(pres.shapes.RECTANGLE, { x, y: 1.75, w: 5.95, h: 0.08, fill: { color: P.orange } });
    circleIcon(s, k, x + 0.3, 2.05, 0.8, i ? P.white : P.bone);
    s.addText(t, { x: x + 1.3, y: 2.05, w: 4.4, h: 0.8, fontFace: HF, bold: true, fontSize: 19, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.3, y: 3.0, w: 5.35, h: 0.6, fontFace: BF, fontSize: 13, italic: true, color: P.coal, margin: 0 });
    s.addText(ex.map((e, j) => ({ text: e, options: { bullet: { indent: 15 }, breakLine: j < ex.length - 1 } })), { x: x + 0.3, y: 3.7, w: 5.35, h: 1.9, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "top", paraSpaceAfter: 4 });
  });
  card(s, 0.6, 5.95, 12.15, 0.65, P.orange, 0.08);
  s.addText([{ text: "Dato clave:  ", options: { bold: true } }, { text: "el IESS las llama causas directas. Son el «qué pasó», no el «por qué pasó»." }], { x: 0.85, y: 5.95, w: 11.7, h: 0.65, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.3 del material (clasificación de las causas inmediatas). Se usa «subestándar» en lugar de «inseguro» porque describe una desviación respecto de un estándar verificable, no un juicio sobre la persona. Es también el término del Tercer Anexo del CD 513 («acciones y condiciones sub estándares»).\nEjercicio rápido (2 min): muestra de nuevo la foto del separador (máquina goteando aceite). Pide identificar una condición subestándar (derrame sin contener ni señalizar) y un acto posible (transitar por la zona sin reportar el derrame). Después pregunta: ¿y por qué gotea desde hace días? Esa pregunta ya pertenece a las causas básicas.");

  // ============ 20. FACTORES PERSONALES Y DEL TRABAJO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.3 · Causas básicas"); title(s, "Por qué existió la causa inmediata");
  sub(s, "Factores personales", 0.6, 1.7, 5.95);
  rows(s, [["Conocimiento", "Falta de conocimiento o de habilidad"], ["Motivación", "Motivación inadecuada"], ["Capacidad", "Limitaciones físicas o mentales"], ["Estado", "Fatiga"]], 0.6, 2.1, 5.95, 0.62, 1.7, 12.5, 0.1, P.white);
  sub(s, "Factores del trabajo", 6.8, 1.7, 5.95);
  rows(s, [["Liderazgo", "Supervisión insuficiente"], ["Procedimientos", "Inexistentes o deficientes"], ["Mantenimiento", "Inadecuado o sin programa"], ["Diseño", "Ergonomía pobre"], ["Compras", "Sin criterio de seguridad"]], 6.8, 2.1, 5.95, 0.62, 1.7, 12.5, 0.1, P.white);
  card(s, 0.6, 4.95, 5.95, 1.6, P.navy, 0.08);
  s.addText([{ text: "Ojo:  ", options: { bold: true, color: P.orange } }, { text: "un factor personal casi siempre esconde uno del trabajo. ¿Por qué nadie lo capacitó? ¿Por qué estaba fatigado?", options: { color: P.white } }], { x: 0.85, y: 4.95, w: 5.5, h: 1.6, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.3 del material (clasificación de las causas básicas). En el IESS se llaman causas indirectas (factores del trabajo y factores del trabajador).\nMensaje: el factor personal no es el final del análisis. «Falta de capacitación» lleva a preguntar por el plan anual de capacitación (que el AM 196, Art. 19, literal f, obliga a registrar en empresas de más de 10 trabajadores); «fatiga» lleva a preguntar por turnos, horas extra y coberturas de ausencias. Ahí aparecen los factores del trabajo y, detrás, la gestión.");

  // ============ 21. LA TRAMPA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "8.3 · La trampa más frecuente");
  s.addImage({ data: ic.FaQuoteLeft, x: 0.6, y: 1.2, w: 0.7, h: 0.7 });
  s.addText("«Se recordó al personal usar el EPP.»", { x: 0.6, y: 2.0, w: 12.1, h: 1.1, fontFace: QF, italic: true, fontSize: 36, color: P.white, margin: 0, valign: "middle" });
  s.addText("Ese cierre no toca la causa básica ni la raíz. El evento volverá a ocurrir.", { x: 0.6, y: 3.15, w: 12.1, h: 0.6, fontFace: BF, fontSize: 18, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.05, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const trap = [["Pregunta siempre", "¿por qué existió esa causa inmediata?"], ["Sigue hasta", "la decisión de gestión que la permitió"], ["El IESS exige", "correctivos para los tres niveles causales"]];
  trap.forEach(([a, b], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 4.45, 3.85, 1.9, P.coal);
    s.addText([{ text: a, options: { bold: true, color: P.orange, fontFace: HF, breakLine: true } }, { text: b, options: { color: P.white } }], { x: x + 0.3, y: 4.45, w: 3.3, h: 1.9, fontFace: BF, fontSize: 15, margin: 0, valign: "middle" });
  });
  footer(s, true);
  s.addNotes("Callout «La trampa de quedarse en la causa inmediata» del 8.3. Muchas investigaciones se detienen al identificar el acto o la condición y cierran con una acción superficial. La investigación de calidad siempre pregunta por qué existió esa causa inmediata, hasta llegar al sistema de gestión.\nRespaldo normativo: el Tercer Anexo del CD 513 (numeral 5) dispone que las medidas correctivas y preventivas deben emitirse para los tres niveles causales: directas, indirectas y básicas. Un informe que solo corrige la causa inmediata no cumple ese criterio.\nPregunta al grupo: ¿cuántas veces has leído «se capacitó al personal» como única acción de un informe?");

  // ============ 22. FALLAS ACTIVAS Y LATENTES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.3 · James Reason"); title(s, "Fallas activas y fallas latentes");
  const fl = [["FALLAS ACTIVAS", "Actos u omisiones de quienes están en contacto directo con el sistema. Su efecto es casi inmediato.", "Corresponden a las causas inmediatas. Son las más visibles.", P.bone, P.navy],
    ["FALLAS LATENTES", "Decisiones y condiciones creadas mucho antes, en el diseño, la gestión o los recursos. Permanecen «dormidas» hasta combinarse con una falla activa.", "Corresponden a las causas básicas y raíz.", P.navy, P.white]];
  fl.forEach(([t, d, c, f, tc], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.75, 5.95, 3.7, f);
    s.addText(t, { x: x + 0.35, y: 1.95, w: 5.3, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, charSpacing: 2, margin: 0 });
    s.addText(d, { x: x + 0.35, y: 2.55, w: 5.3, h: 1.85, fontFace: BF, fontSize: 14.5, color: tc, margin: 0, valign: "top" });
    s.addText(c, { x: x + 0.35, y: 4.45, w: 5.3, h: 0.8, fontFace: HF, bold: true, fontSize: 13, color: tc, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.7, 12.15, 0.85, P.orange, 0.08);
  s.addText([{ text: "Por qué importan:  ", options: { bold: true } }, { text: "corregir solo la falla activa deja intactas las latentes, que generarán nuevas fallas en otras personas. Una corrección latente protege a muchos." }], { x: 0.85, y: 5.7, w: 11.7, h: 0.85, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.3 del material. James Reason (Human Error, 1990) distingue fallas activas (actos u omisiones de las personas en contacto directo con el sistema, de efecto inmediato) y fallas latentes (decisiones y condiciones creadas antes, en el diseño, la gestión o la asignación de recursos, que permanecen ocultas hasta combinarse con una falla activa).\nEjemplo para la clase: el operador que omite el bloqueo (activa) trabaja en una planta donde el procedimiento de bloqueo nunca se actualizó tras cambiar la máquina y donde el supervisor tiene metas que premian no detener la línea (latentes).\nEste concepto es la base del modelo del queso suizo que veremos en ICAM.");

  // ============ 23. ERROR HUMANO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.3 · Tipos de error humano"); title(s, "No todo error es «falta de atención»");
  tbl(s, ["Tipo", "Qué es", "Control adecuado"], [["Desliz o lapsus", "Error al ejecutar una acción rutinaria: se olvida un paso o se aprieta el botón equivocado", "Rediseño ergonómico, listas de verificación, poka-yoke"], ["Error de conocimiento", "La persona no sabía cómo actuar o desconocía el riesgo", "Capacitación, procedimientos claros, supervisión"], ["Violación", "Desviación deliberada de una regla, a veces por presión de tiempo o normas poco realistas", "Analizar por qué se viola: ¿la regla es viable?, ¿hay presión de producción?"]], { y: 1.7, colW: [2.6, 5.1, 4.45], rowH: [0.5, 0.85, 0.75, 0.85], fs: 12.5 });
  card(s, 0.6, 5.15, 12.15, 1.4, P.navy, 0.08);
  s.addText([{ text: "La violación casi nunca es solo del trabajador.  ", options: { bold: true, color: P.orange } }, { text: "La pregunta no es «¿por qué es indisciplinado?», sino «¿por qué el sistema hace que violar la regla sea lo más fácil o rápido?». Detrás suele haber metas inalcanzables, procedimientos poco prácticos o herramientas inadecuadas.", options: { color: P.white } }], { x: 0.85, y: 5.15, w: 11.7, h: 1.4, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.3 del material (tipos de error humano). Tratar todos los errores como «falta de atención» es un análisis pobre: cada tipo pide un control distinto. Capacitar no corrige un desliz (la persona ya sabía); rediseñar sí.\nPoka-yoke: término japonés del sistema de producción de Toyota para dispositivos a prueba de errores (por ejemplo, un conector que solo entra en una posición).\nPausa activa después de esta diapositiva (10 min).");

  // ============ 24. DIVISOR 03 ============
  s = divider("03", "Metodologías de análisis", "ICAM, 5 Por Qué, árbol de causas", "d3", AI);
  s.addNotes("Bloque 03 (8.4 a 8.6 del material): modelo del queso suizo; ICAM con sus cuatro categorías, sus siete pasos y la recolección PEEPO; preservar la evidencia; los 5 Por Qué con su ejemplo y sus límites; el árbol de causas (el método que sugiere el IESS); el diagrama de Ishikawa; cómo elegir la herramienta.\nLa foto muestra a un equipo analizando causas en una pizarra: la investigación es un trabajo de equipo (supervisor, técnico de SST y trabajador del área), no un formulario que llena una sola persona.");

  // ============ 25. QUESO SUIZO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.4 · Base conceptual de ICAM"); title(s, "El modelo del queso suizo");
  const sl = ["Procedimientos", "Supervisión", "Diseño", "EPP"];
  sl.forEach((t, i) => {
    const x = 1.0 + i * 1.75;
    card(s, x, 1.9, 1.15, 3.3, i % 2 ? "F2C14E" : "F5D77A", 0.08);
    [[0.25, 0.4 + (i % 2) * 0.5, 0.35], [0.55, 1.35 + i * 0.12, 0.42], [0.2, 2.45 - (i % 2) * 0.35, 0.3]].forEach(([dx, dy, d]) => s.addShape(pres.shapes.OVAL, { x: x + dx, y: 1.9 + dy, w: d, h: d, fill: { color: P.white } }));
    s.addText(t, { x: x - 0.3, y: 5.3, w: 1.75, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", margin: 0 });
  });
  s.addShape(pres.shapes.LINE, { x: 0.6, y: 3.45, w: 6.9, h: 0, line: { color: P.orange, width: 3, endArrowType: "triangle" } });
  s.addText("Peligro", { x: 0.3, y: 3.0, w: 1.2, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.orange, margin: 0 });
  s.addText("Daño", { x: 7.5, y: 3.25, w: 0.7, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.orange, margin: 0 });
  rows(s, [["Cada loncha", "Es una barrera: procedimientos, supervisión, diseño, EPP"], ["Cada agujero", "Es una debilidad de esa barrera"], ["El accidente", "Ocurre cuando los agujeros se alinean"], ["ICAM busca", "Todos los agujeros, no solo la última barrera"]], 8.2, 1.9, 4.55, 0.85, 1.4, 12, 0.12);
  card(s, 0.6, 5.85, 12.15, 0.7, P.navy, 0.08);
  s.addText([{ text: "Aporte de ICAM:  ", options: { bold: true, color: P.orange } }, { text: "obliga a mirar más allá del error individual y a examinar los factores organizacionales latentes.", options: { color: P.white } }], { x: 0.85, y: 5.85, w: 11.7, h: 0.7, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.4 del material. ICAM (Incident Cause Analysis Method) es una metodología de análisis causal desarrollada en la industria y adoptada en sectores de alto riesgo (minería, energía, aviación). Se apoya en el modelo del queso suizo de James Reason: varias barreras en fila, cada una con agujeros (debilidades); el accidente ocurre cuando los agujeros de todas se alinean y el peligro atraviesa la trayectoria completa.\nEl diagrama es ilustrativo: las barreras de un caso real se identifican en la investigación.\nIdea para la clase: pregunta qué barreras debieron detener el caso del charco de aceite (mantenimiento, inspección, reporte, señalización, supervisión). Cada una tuvo un agujero.");

  // ============ 26. CATEGORÍAS ICAM ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.4 · Factores contributivos"); title(s, "Las cuatro categorías de ICAM");
  const cat = [["1", "Acciones individuales o del equipo", "Actos, errores o violaciones en el momento del evento. La punta visible.", "Un operador omite un paso por presión de tiempo."],
    ["2", "Condiciones de la tarea y del entorno", "Diseño, herramientas, carga de trabajo y ambiente que influyeron en la acción.", "Herramienta inadecuada; iluminación deficiente."],
    ["3", "Factores organizacionales", "Decisiones de gestión, políticas, cultura y recursos. El corazón de ICAM.", "Recorte del presupuesto de mantenimiento."],
    ["4", "Defensas ausentes o fallidas", "Barreras que debieron detener o mitigar el evento y no estaban o no funcionaron.", "Guarda retirada y sin enclavamiento."]];
  cat.forEach(([nn, t, d, e], i) => {
    const x = 0.6 + i * 3.08, hl = i === 2;
    card(s, x, 1.75, 2.88, 4.8, hl ? P.navy : P.white);
    badge(s, nn, x + 0.25, 1.95, 0.6, P.orange, P.navy, 16);
    s.addText(t, { x: x + 0.25, y: 2.7, w: 2.45, h: 0.95, fontFace: HF, bold: true, fontSize: 14, color: hl ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.25, y: 3.7, w: 2.45, h: 1.45, fontFace: BF, fontSize: 12, color: hl ? "D6DCE4" : P.coal, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.25, y: 5.2, w: 0.6, h: 0.05, fill: { color: P.orange } });
    s.addText(e, { x: x + 0.25, y: 5.3, w: 2.45, h: 1.1, fontFace: BF, fontSize: 11.5, italic: true, color: hl ? P.white : P.navy, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("8.4 del material (los cuatro tipos de factores en ICAM), ordenados desde lo más visible y cercano al evento hasta lo más latente. En la formulación original del método, el orden suele presentarse al revés (defensas ausentes o fallidas, acciones individuales o del equipo, condiciones de la tarea y del entorno, factores organizacionales); el contenido es el mismo.\nRelación con el modelo causal: las categorías 1 y 2 se acercan a las causas inmediatas y básicas; la 3 a la causa raíz; la 4 añade algo que el modelo de Bird no separa: las barreras.\nPregunta 7 de la evaluación: el «nivel de utilidad financiera de la empresa» no es una categoría de ICAM.");

  // ============ 27. PASOS ICAM ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.4 · Aplicación paso a paso"); title(s, "Siete pasos de una investigación ICAM");
  const steps = [["Respuesta inmediata", "Atender, controlar el peligro, preservar la escena"], ["Recolección PEEPO", "Personas, entorno, equipos, procedimientos, organización"], ["Organizar los hechos", "Línea de tiempo; hechos separados de suposiciones"], ["Análisis y clasificación", "Cada factor en una de las cuatro categorías"], ["Defensas fallidas", "Qué barreras debieron actuar y por qué no lo hicieron"], ["Recomendaciones", "Reforzar barreras con la jerarquía de controles"], ["Informe y seguimiento", "Documentar y verificar implementación y eficacia"]];
  steps.forEach(([t, d], i) => {
    const col = i < 4 ? 0 : 1, row = i < 4 ? i : i - 4, x = 0.6 + col * 6.15, y = 1.75 + row * 1.12;
    card(s, x, y, 5.95, 0.98, i % 2 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), x + 0.2, y + 0.19, 0.6, i === 1 ? P.orange : P.navy, i === 1 ? P.navy : P.white, 15);
    s.addText([{ text: t, options: { bold: true, color: P.navy, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: x + 1.0, y, w: 4.8, h: 0.98, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  card(s, 6.75, 5.11, 5.95, 0.98, P.navy, 0.08);
  s.addText("La disciplina del proceso garantiza la calidad del resultado.", { x: 7.0, y: 5.11, w: 5.5, h: 0.98, fontFace: QF, italic: true, fontSize: 15, color: P.white, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.4 del material (aplicación paso a paso):\n1) Respuesta inmediata y aseguramiento de la escena: atender a los lesionados, controlar el peligro y preservar la evidencia (no alterar la escena antes de documentarla).\n2) Recolección de evidencia con PEEPO.\n3) Organización de los hechos: línea de tiempo, separando hechos verificados de suposiciones.\n4) Análisis y clasificación: cada factor contributivo en una de las cuatro categorías, con especial atención a los organizacionales.\n5) Identificación de defensas fallidas.\n6) Recomendaciones y controles con la jerarquía de controles.\n7) Informe y seguimiento: documentar y verificar implementación y eficacia.\nEnlace con el CD 513: el Tercer Anexo también insiste en que solo se aceptan como causas los hechos demostrados, nunca los juicios de valor apoyados en suposiciones (paso 3).");

  // ============ 28. PEEPO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.4 · Recolección de evidencia"); title(s, "PEEPO: cinco fuentes que no se olvidan");
  const pe = [["P", "Personas", "Testimonios de involucrados y testigos, formación, experiencia, fatiga, carga de trabajo, instrucciones recibidas"], ["E", "Entorno", "Fotos y croquis de la escena, iluminación, ruido, temperatura, piso, orden y limpieza, clima"], ["E", "Equipos", "Estado y mantenimiento de máquinas y herramientas, dispositivos de seguridad, certificaciones, fallas previas"], ["P", "Procedimientos", "¿Existía?, ¿estaba actualizado?, ¿era conocido y aplicable?, ¿se seguía en la práctica?"], ["O", "Organización", "Políticas, recursos, cultura, presión de producción, gestión del cambio, supervisión"]];
  pe.forEach(([l, t, d], i) => {
    const y = 1.7 + i * 0.95;
    card(s, 0.6, y, 12.15, 0.82, P.white, 0.08);
    badge(s, l, 0.8, y + 0.1, 0.62, i % 2 ? P.navy : P.orange, i % 2 ? P.white : P.navy, 20);
    s.addText(t, { x: 1.65, y, w: 2.4, h: 0.82, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: 4.1, y, w: 8.45, h: 0.82, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
  });
  source(s, "PEEPO, del inglés People, Environment, Equipment, Procedures, Organisation. Marco de recolección usado en ICAM.");
  footer(s);
  s.addNotes("8.4 del material (PEEPO en detalle). La calidad del análisis ICAM depende de la calidad de la evidencia, y PEEPO evita que se olviden fuentes.\nBuena práctica: recolectar con PEEPO desde el primer momento, antes de que la escena se modifique y la memoria de los testigos se altere.\nEjercicio (3 min): pide que cada participante escriba en el chat una evidencia por letra para el caso del charco de aceite. Ejemplo: P, testimonio del operario y del supervisor que recibió el aviso verbal; E, foto del charco y de la iluminación; E, historial de mantenimiento de la máquina que gotea; P, ¿existe procedimiento de reporte de condiciones?; O, ¿hay programa de inspecciones y política de cobertura de ausencias?");

  // ============ 29. PRESERVAR LA EVIDENCIA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.4 · Evidencia perecedera"); title(s, "Lo que no se documenta pronto, se pierde");
  s.addImage({ data: ph.evid, x: 0.6, y: 1.7, w: 4.7, h: 4.85 });
  credit(s, AI, 0.6, 6.3, 4.7);
  rows(s, [["La escena", "Se limpia y se ordena para seguir produciendo"], ["Los equipos", "Se reparan y pierden las huellas de la falla"], ["Los testigos", "Mezclan lo que vieron con lo que oyeron después"]], RX, 1.7, RW, 0.8, 1.7, 12.5, 0.12);
  sub(s, "Prioridad tras atender y controlar el peligro", RX, 4.45, RW);
  s.addText([{ text: "Fotografías, mediciones y croquis de la escena", options: { bullet: { indent: 15 }, breakLine: true } }, { text: "Entrevistas pronto y por separado, sin contaminar los testimonios", options: { bullet: { indent: 15 } } }], { x: RX, y: 4.85, w: RW, h: 0.9, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "top", paraSpaceAfter: 4 });
  key(s, "las primeras horas valen más que cualquier reunión posterior.", 5.9, 0.65);
  footer(s);
  s.addNotes("Callout «Preservar la evidencia antes de que desaparezca» del 8.4. La evidencia física es perecedera: la escena se limpia, los equipos se reparan y la memoria de los testigos se distorsiona con el paso de las horas. Tras asegurar a las personas y controlar el peligro, la prioridad es documentar la escena con fotografías, mediciones y croquis, y entrevistar pronto, sin contaminar los testimonios con versiones de terceros.\nRecomendación práctica: tener un kit de investigación listo (cámara o celular con fecha y hora, cinta métrica, cinta de delimitación, formatos de registro y de entrevista).\nRecordatorio legal: el AM 196, Art. 4, num. 21, obliga a conservar los documentos correspondientes al accidente y presentarlos cuando las autoridades los requieran.");

  // ============ 30. 5 POR QUÉ ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.5 · Los 5 Por Qué"); title(s, "Preguntar hasta llegar al sistema");
  card(s, 0.6, 1.7, 12.15, 0.65, P.navy, 0.08);
  s.addText([{ text: "Problema:  ", options: { bold: true, color: P.orange } }, { text: "un trabajador resbaló y cayó en el pasillo de la bodega.", options: { color: P.white } }], { x: 0.85, y: 1.7, w: 11.7, h: 0.65, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  const why = ["El piso estaba mojado y sin señalización.", "Una tubería goteaba desde hacía días.", "No se reportó ni reparó la fuga a tiempo.", "No existe un canal ágil para reportar condiciones subestándar.", "El sistema de gestión no contempla inspecciones preventivas periódicas."];
  why.forEach((t, i) => {
    const y = 2.5 + i * 0.68, last = i === 4;
    card(s, 0.6 + i * 0.35, y, 12.15 - i * 0.35, 0.58, last ? P.orange : P.white, 0.06);
    s.addText([{ text: `${i + 1}. ¿Por qué?  `, options: { bold: true, color: last ? P.navy : P.orange, fontFace: HF } }, { text: t + (last ? "  → causa raíz" : ""), options: { color: P.navy, bold: last } }], { x: 0.85 + i * 0.35, y, w: 11.7 - i * 0.35, h: 0.58, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  });
  s.addText("Si paras en el 1, secas el piso (síntoma). Si llegas al 5, implementas inspecciones preventivas (raíz).", { x: 0.6, y: 5.95, w: 12.15, h: 0.55, fontFace: QF, italic: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.5 del material. Los 5 Por Qué se originaron en el sistema de producción de Toyota. Ante un problema se pregunta «¿por qué?» de forma repetida, hasta que la respuesta ya no señala un síntoma sino la causa raíz.\nCómo se aplica: 1) formular el problema con claridad y en términos objetivos; 2) responder cada «¿por qué?» con un hecho verificable, no con una opinión; 3) tomar la respuesta y volver a preguntar; 4) repetir hasta una causa sobre la que se pueda actuar en el sistema de gestión; 5) verificar la lógica leyendo la cadena de regreso con «por lo tanto».\nEJERCICIO (5 min): lean la cadena de abajo hacia arriba con «por lo tanto». Si alguna conexión no se sostiene, el análisis tiene un salto lógico.\nPregunta 8 de la evaluación: los 5 Por Qué son adecuados para eventos de baja complejidad o casi-accidentes con una línea causal única.");

  // ============ 31. 5 POR QUÉ VS ICAM ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.5 · Límites y comparación"); title(s, "Cuándo basta con los 5 Por Qué");
  tbl(s, ["Criterio", "5 Por Qué", "ICAM"], [["Complejidad del evento", "Baja", "Media y alta"], ["Número de causas", "Una sola línea causal", "Múltiples factores en 4 categorías"], ["Tiempo de aplicación", "Corto", "Mayor (PEEPO y análisis)"], ["Enfoque organizacional", "Limitado", "Central (causas latentes)"], ["Uso recomendado", "Casi-accidentes, eventos leves", "Accidentes graves, incidentes de alto potencial"]], { y: 1.7, colW: [3.6, 4.0, 4.55], rowH: 0.6, fs: 13 });
  card(s, 0.6, 5.5, 12.15, 1.05, P.orange, 0.08);
  s.addText([{ text: "Límites:  ", options: { bold: true } }, { text: "asume una sola línea causal, no captura bien los eventos multicausales y depende del conocimiento del equipo. «Cinco» es orientativo: a veces bastan tres; otras, hacen falta siete." }], { x: 0.85, y: 5.5, w: 11.7, h: 1.05, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.5 del material (limitaciones y tabla comparativa). Para accidentes graves o con múltiples factores, usa ICAM o el árbol de causas.\nSi el bloque va atrasado, esta diapositiva se puede resumir en una frase: los 5 Por Qué sirven para lo simple; para lo grave, ICAM o el árbol de causas.");

  // ============ 32. ÁRBOL DE CAUSAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.6 · Árbol de causas"); title(s, "El método que sugiere el IESS");
  s.addText("Reconstruye hacia atrás, desde la lesión, la red de hechos que confluyeron. Distingue los hechos permanentes (habituales) de los inusuales, donde se concentran las oportunidades de mejora.", { x: 0.6, y: 1.65, w: 12.15, h: 0.8, fontFace: BF, fontSize: 13.5, color: P.coal, margin: 0, valign: "top" });
  const box = (x, y, t, f = P.white, bw = 1.15) => { card(s, x, y, bw, 0.5, f, 0.06); s.addText(t, { x, y, w: bw, h: 0.5, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", valign: "middle", margin: 0 }); };
  const arr = (x1, y1, x2, y2) => s.addShape(pres.shapes.LINE, { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1), flipV: y2 < y1, line: { color: P.navy, width: 1.5, endArrowType: "triangle" } });
  const links = [["Encadenamiento", "Un único antecedente necesario, que a su vez tiene otro."], ["Conjunción", "Dos o más antecedentes independientes tuvieron que coincidir."], ["Disyunción", "Un mismo antecedente originó varios hechos distintos."]];
  links.forEach(([t, d], i) => {
    const x = 0.6 + i * 4.1, y = 2.6;
    card(s, x, y, 3.85, 3.0, P.white);
    s.addText(t, { x: x + 0.25, y: y + 0.15, w: 3.35, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0 });
    const gy = y + 0.75;
    if (i === 0) { box(x + 0.2, gy + 0.42, "A", P.bone, 0.75); box(x + 1.3, gy + 0.42, "B", P.bone, 0.75); box(x + 2.4, gy + 0.42, "Hecho", "F2C14E"); arr(x + 0.95, gy + 0.67, x + 1.3, gy + 0.67); arr(x + 2.05, gy + 0.67, x + 2.4, gy + 0.67); }
    if (i === 1) { box(x + 0.3, gy, "A", P.bone); box(x + 0.3, gy + 0.85, "B", P.bone); box(x + 2.4, gy + 0.42, "Hecho", "F2C14E"); arr(x + 1.45, gy + 0.25, x + 2.4, gy + 0.6); arr(x + 1.45, gy + 1.1, x + 2.4, gy + 0.75); }
    if (i === 2) { box(x + 0.3, gy + 0.42, "A", P.bone); box(x + 2.4, gy, "Hecho 1", "F2C14E"); box(x + 2.4, gy + 0.85, "Hecho 2", "F2C14E"); arr(x + 1.45, gy + 0.6, x + 2.4, gy + 0.25); arr(x + 1.45, gy + 0.75, x + 2.4, gy + 1.1); }
    s.addText(d, { x: x + 0.25, y: y + 2.15, w: 3.35, h: 0.75, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.8, 12.15, 0.8, P.navy, 0.08);
  s.addText([{ text: "Regla de oro:  ", options: { bold: true, color: P.orange } }, { text: "para cada hecho, ¿fue necesario para el siguiente?, ¿fue suficiente por sí solo o hicieron falta otros?", options: { color: P.white } }], { x: 0.85, y: 5.8, w: 11.7, h: 0.8, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.6 del material, con un dato nuevo verificado: el Tercer Anexo del CD 513 (numeral 4.1) dice «Para facilitar la investigación de accidentes y la identificación de las causas es recomendable aplicar algún método de análisis, se sugiere el método de Árbol de Causas». No lo impone, pero es la referencia del IESS.\nEl árbol se construye hacia atrás desde la lesión, preguntando para cada hecho qué fue necesario para que ocurriera y si fue suficiente por sí solo. Su gran fortaleza es que visualiza la multicausalidad: muestra cómo varios factores independientes tuvieron que coincidir, lo que ayuda a definir acciones en varios frentes y a explicar a la gerencia por qué una sola medida no basta.\nRelación con el CD 513: el Tercer Anexo expresa la misma idea como «Accidente = C1 × C2 × … × Cn» y añade que al modificar o eliminar cualquiera de las causas se modifica o elimina la consecuencia.\nLos diagramas de la diapositiva son esquemas didácticos de los tres tipos de vínculo (en el encadenamiento la flecha va de A a B y de B al hecho).");

  // ============ 33. ISHIKAWA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.6 · Diagrama de Ishikawa"); title(s, "La espina de pescado con las 6M");
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 3.85, w: 9.3, h: 0, line: { color: P.navy, width: 3, endArrowType: "triangle" } });
  card(s, 10.3, 3.4, 2.45, 0.9, P.orange, 0.08);
  s.addText("Problema o evento", { x: 10.3, y: 3.4, w: 2.45, h: 0.9, fontFace: HF, bold: true, fontSize: 14, color: P.navy, align: "center", valign: "middle", margin: 0 });
  const m6 = [["Mano de obra", "Falta de capacitación específica"], ["Método", "Procedimiento inexistente o mal diseñado"], ["Máquina", "Guarda ausente; equipo sin mantenimiento"], ["Material", "Material inadecuado o defectuoso"], ["Medio ambiente", "Iluminación o ventilación deficientes"], ["Medición", "Ausencia de inspecciones periódicas"]];
  m6.forEach(([t, e], i) => {
    const top = i < 3, k = i % 3, xe = 3.4 + k * 3.0, xs = xe - 1.3;
    const yl = top ? 2.25 : 5.45;
    s.addShape(pres.shapes.LINE, { x: xs, y: top ? yl : 3.85, w: 1.3, h: 1.6, flipV: !top, line: { color: P.sky, width: 2 } });
    const ty = top ? 1.6 : 5.5;
    s.addText([{ text: t, options: { bold: true, color: P.navy, fontFace: HF, breakLine: true } }, { text: e, options: { color: P.coal, italic: true } }], { x: xs - 1.0, y: ty, w: 2.7, h: 0.65, fontFace: BF, fontSize: 11.5, align: "center", margin: 0, valign: top ? "bottom" : "top" });
  });
  source(s, "Herramienta de lluvia de ideas estructurada: agrupa causas potenciales por categoría. Se apoya en el análisis, no lo reemplaza.");
  footer(s);
  s.addNotes("8.6 del material (diagrama de Ishikawa o de espina de pescado). Organiza las causas potenciales en categorías y facilita una lluvia de ideas estructurada. En seguridad se usan con frecuencia las 6M: mano de obra, método, máquina, material, medio ambiente y medición. Los ejemplos de causa son los del material.\nPrecaución: Ishikawa lista causas posibles; no demuestra cuáles ocurrieron. Cada causa candidata debe confirmarse con evidencia (PEEPO) antes de llevarla al informe, como exige el Tercer Anexo del CD 513 (solo hechos demostrados).");

  // ============ 34. ELEGIR LA HERRAMIENTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.6 · Criterio profesional"); title(s, "No hay herramienta mejor: hay una adecuada");
  const tools = [["Casi-accidente simple o evento leve", "5 Por Qué", "Una línea causal; respuesta rápida"], ["Accidente con varias causas que coinciden", "Árbol de causas", "Visualiza la multicausalidad; lo sugiere el IESS"], ["Accidente grave o incidente de alto potencial", "ICAM + árbol + Ishikawa", "Factores organizacionales y defensas fallidas"], ["Lluvia de ideas inicial con el equipo", "Ishikawa (6M)", "Ordena hipótesis antes de verificarlas"]];
  tools.forEach(([a, b, c], i) => {
    const y = 1.75 + i * 1.0;
    card(s, 0.6, y, 12.15, 0.88, P.white, 0.08);
    s.addText(a, { x: 0.85, y, w: 4.6, h: 0.88, fontFace: BF, fontSize: 13.5, color: P.coal, margin: 0, valign: "middle" });
    pill(s, b, 5.6, y + 0.23, 3.1, i === 2 ? P.navy : P.orange, i === 2 ? P.white : P.navy);
    s.addText(c, { x: 8.95, y, w: 3.65, h: 0.88, fontFace: BF, fontSize: 12, italic: true, color: P.navy, margin: 0, valign: "middle" });
  });
  keyF(s, "ajusta la profundidad del análisis al potencial de gravedad del evento, no solo a su resultado.", 5.85, 0.7);
  footer(s);
  s.addNotes("Callout «Elegir la herramienta según el evento» del 8.6 y el referente práctico del 8.4: en entornos industriales como el de Industrias del Litoral S.A. (empresa ficticia del curso), ICAM se aplica como metodología principal para eventos de complejidad media y alta, y los 5 Por Qué para los de baja complejidad.\nMatiz importante: decide la profundidad por el potencial de gravedad, no solo por la lesión real. Un objeto que cae desde altura sin golpear a nadie es un casi-accidente de alto potencial y merece ICAM, no cinco preguntas rápidas.");

  // ============ 35. DIVISOR 04 ============
  s = divider("04", "Informe y acciones", "Demostrar causas, comprometer controles", "d4", AI);
  s.addNotes("Bloque 04 (8.7 y 8.8 del material): estructura del informe; errores que lo invalidan; la entrevista de investigación; acción correctiva frente a preventiva; jerarquía de controles (D.E. 255, Art. 49); responsable, plazo y verificación de eficacia; indicadores reactivos y proactivos.\nLa foto muestra una entrevista tranquila y respetuosa: la forma de entrevistar determina la calidad de la información.");

  // ============ 36. ESTRUCTURA DEL INFORME ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.7 · El informe de investigación"); title(s, "Siete partes de un informe útil");
  const inf = [["Datos generales", "Fecha, hora, lugar, área, personas, tipo de evento, lesión"], ["Descripción de los hechos", "Relato objetivo y cronológico, sin juicios de valor"], ["Evidencia", "Testimonios, fotos, mediciones, documentos (PEEPO)"], ["Análisis causal", "Método elegido y causas en los tres niveles"], ["Conclusiones", "Causas determinantes y barreras que fallaron"], ["Acciones", "Con responsable, plazo y verificación de eficacia"], ["Anexos", "Fotos, entrevistas, croquis, respaldos"]];
  inf.forEach(([t, d], i) => {
    const y = 1.7 + i * 0.68;
    card(s, 0.6, y, 7.4, 0.58, i % 2 ? P.white : P.bone, 0.06);
    badge(s, String(i + 1), 0.72, y + 0.06, 0.46, P.orange, P.navy, 12);
    s.addText(t, { x: 1.35, y, w: 2.6, h: 0.58, fontFace: HF, bold: true, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: 3.95, y, w: 3.95, h: 0.58, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "middle" });
  });
  card(s, 8.3, 1.7, 4.45, 4.66, P.navy);
  s.addText("META", { x: 8.6, y: 1.95, w: 3.9, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText("No describir bonito lo que pasó, sino demostrar las causas y comprometer los controles.", { x: 8.6, y: 2.3, w: 3.9, h: 2.0, fontFace: QF, italic: true, fontSize: 18, color: P.white, margin: 0, valign: "top" });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 4.45, w: 0.8, h: 0.05, fill: { color: P.orange } });
  s.addText("El MDT pide como mínimo: testigos, causas y consecuencias, acciones inmediatas y firmas (AM 196, Anexo 1).", { x: 8.6, y: 4.6, w: 3.9, h: 1.6, fontFace: BF, fontSize: 12, color: "D6DCE4", margin: 0, valign: "top" });
  footer(s);
  s.addNotes("8.7 del material (estructura recomendada). El informe es el producto tangible de la investigación y muchas veces el único documento que leerán la gerencia y las autoridades. Debe ser claro, objetivo, verificable y orientado a la acción.\nContenido mínimo exigido por el MDT (AM 196, Anexo 1, ítem «informe de investigación de accidentes de trabajo»): fecha y hora, lugar, nombre del trabajador, puesto, descripción, nombre de testigos de ser el caso, causas y consecuencias, acciones inmediatas y firmas de responsabilidad. La estructura de siete partes del curso cubre ese mínimo y lo supera.\nEn el análisis causal, presenta las causas en los tres niveles y, si el informe puede llegar al IESS, indica la equivalencia de términos (directas, indirectas y básicas).");

  // ============ 37. ERRORES COMUNES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.7 · Lo que invalida un informe"); title(s, "Seis errores que se repiten");
  const errs = [["Buscar culpables", "«Negligencia del trabajador» no es una causa raíz."], ["Quedarse en lo inmediato", "Recomendar «usar EPP» sin tocar la causa básica ni la raíz."], ["Mezclar hechos y opiniones", "El informe distingue lo verificado de lo supuesto."], ["Acciones vagas", "«Mejorar la seguridad» no es una acción."], ["Copiar y pegar", "Causas y acciones de informes anteriores delatan falta de análisis."], ["No verificar la eficacia", "Un informe sin seguimiento no previene nada."]];
  errs.forEach(([t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.75 + row * 2.0;
    card(s, x, y, 3.85, 1.8, P.white);
    s.addImage({ data: ic.FaBan, x: x + 0.3, y: y + 0.25, w: 0.42, h: 0.42 });
    s.addText(t, { x: x + 0.9, y: y + 0.2, w: 2.8, h: 0.55, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.3, y: y + 0.85, w: 3.3, h: 0.85, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.85, 12.15, 0.75, P.navy, 0.08);
  s.addText([{ text: "Confidencialidad:  ", options: { bold: true, color: P.orange } }, { text: "nadie debe ser sancionado por colaborar con la verdad. Una cultura punitiva genera ocultamiento.", options: { color: P.white } }], { x: 0.85, y: 5.85, w: 11.7, h: 0.75, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("8.7 del material (errores comunes que invalidan un informe) y callout «La confidencialidad y el respeto a las personas»: la investigación maneja información sensible (testimonios, datos de salud, conductas). El investigador protege la confidencialidad, trata a los involucrados con respeto y garantiza que nadie sea sancionado por colaborar. Cuando la investigación es punitiva, la gente deja de reportar y el sistema se queda ciego.\nMatiz: la cultura justa no significa impunidad. Las violaciones deliberadas y temerarias tienen consecuencias, pero se separan del proceso de aprendizaje y se analizan con el mismo rigor (¿por qué el sistema lo permitió?).\nPregunta 10 de la evaluación: cerrar la investigación culpando al trabajador sin llegar a la causa raíz es un error que invalida el informe.");

  // ============ 38. ENTREVISTA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.7 · La entrevista de investigación"); title(s, "Cómo preguntar sin cerrar la información");
  rows(s, [["Pronto y por separado", "En un lugar tranquilo, para que las versiones no se influyan"], ["Explica el objetivo", "Aprender y prevenir, no sancionar"], ["Preguntas abiertas", "«Cuéntame qué pasó, paso a paso»"], ["Escucha sin juzgar", "Separa lo que vio de lo que supone o le contaron"], ["Registra y contrasta", "Verifica con fotos, documentos y otros testimonios"]], 0.6, 1.7, 6.6, 0.78, 2.3, 12.5, 0.1);
  card(s, 7.5, 1.7, 5.25, 1.85, P.bone, 0.08);
  s.addImage({ data: ic.FaBan, x: 7.75, y: 1.9, w: 0.4, h: 0.4 });
  s.addText("EVITA", { x: 8.3, y: 1.9, w: 3, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: P.orange, charSpacing: 3, margin: 0, valign: "middle" });
  s.addText("«¿Por qué no seguiste el procedimiento?»", { x: 7.75, y: 2.45, w: 4.8, h: 0.95, fontFace: QF, italic: true, fontSize: 17, color: P.navy, margin: 0, valign: "middle" });
  card(s, 7.5, 3.75, 5.25, 1.85, P.navy, 0.08);
  s.addShape(pres.shapes.OVAL, { x: 7.72, y: 3.92, w: 0.46, h: 0.46, fill: { color: P.white } });
  s.addImage({ data: ic.FaComments, x: 7.79, y: 3.99, w: 0.32, h: 0.32 });
  s.addText("MEJOR", { x: 8.3, y: 3.95, w: 3, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: P.orange, charSpacing: 3, margin: 0, valign: "middle" });
  s.addText("«¿Qué dificultó seguir el procedimiento ese día?»", { x: 7.75, y: 4.5, w: 4.8, h: 0.95, fontFace: QF, italic: true, fontSize: 17, color: P.white, margin: 0, valign: "middle" });
  s.addText("La segunda pregunta abre la puerta a los factores del trabajo y organizacionales.", { x: 7.5, y: 5.75, w: 5.25, h: 0.7, fontFace: BF, fontSize: 12, italic: true, color: "6B7686", margin: 0, valign: "top" });
  footer(s);
  s.addNotes("8.7 del material (la entrevista de investigación y el callout «Evita las preguntas que buscan culpables»). Buena parte de la evidencia proviene de las personas: una entrevista mal conducida contamina el análisis; una bien hecha revela factores que ningún documento registra.\nDEMOSTRACIÓN (3 min): pide a un voluntario que haga de operario del caso del charco. Entrevístalo primero con la pregunta cerrada (verás la reacción defensiva) y después con la abierta. Pregunta al grupo qué información apareció en la segunda que no apareció en la primera.\nRecordatorio: el AM 196, Art. 6, num. 4, obliga al trabajador a cooperar con la investigación; esa obligación se cumple mejor cuando la entrevista no amenaza.");

  // ============ 39. CORRECTIVA VS PREVENTIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.8 · Tipos de acción"); title(s, "Corregir lo que pasó, prevenir lo que puede pasar");
  const ap = [["ACCIÓN CORRECTIVA", "Después de un evento ocurrido", "Eliminar la causa para que no se repita", "Reparar la guarda que falló en el accidente.", P.white, P.navy], ["ACCIÓN PREVENTIVA", "Antes de que el evento ocurra", "Eliminar la causa de un riesgo potencial", "Inspeccionar todas las guardas de la planta.", P.navy, P.white]];
  ap.forEach(([t, w1, w2, e, f, tc], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.75, 5.95, 3.9, f);
    s.addText(t, { x: x + 0.35, y: 1.95, w: 5.3, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, charSpacing: 2, margin: 0 });
    s.addText([{ text: "Cuándo: ", options: { bold: true } }, { text: w1, options: { breakLine: true } }, { text: "Objetivo: ", options: { bold: true } }, { text: w2 }], { x: x + 0.35, y: 2.6, w: 5.3, h: 1.4, fontFace: BF, fontSize: 14, color: tc, margin: 0, valign: "top", paraSpaceAfter: 6 });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.35, y: 4.2, w: 0.8, h: 0.05, fill: { color: P.orange } });
    s.addText([{ text: "Ejemplo: ", options: { bold: true } }, { text: e }], { x: x + 0.35, y: 4.35, w: 5.3, h: 1.1, fontFace: BF, fontSize: 13.5, italic: true, color: tc, margin: 0, valign: "top" });
  });
  keyF(s, "una buena investigación genera ambas: corrige el caso y extiende la lección a toda la planta.", 5.85, 0.7);
  footer(s);
  s.addNotes("8.8 del material (acción correctiva frente a acción preventiva). Ejemplo de la tabla: correctiva, reparar la guarda que falló; preventiva, inspeccionar todas las guardas de la planta.\nNota de vocabulario: la ISO 45001:2018 ya no usa «acción preventiva» como requisito separado (la prevención está integrada en la planificación del sistema), pero el término sigue vigente en la normativa ecuatoriana: el AM 196, Art. 4, num. 7, habla de «acciones correctivas y preventivas».");

  // ============ 40. JERARQUÍA DE CONTROLES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "8.8 · Jerarquía de controles"); title(s, "Prioriza siempre el nivel más alto viable");
  levels(s, [["1", "Eliminación", "Suprimir el peligro. Ej.: retirar del proceso una sustancia peligrosa.", P.navy, P.white], ["2", "Sustitución", "Reemplazar por algo menos peligroso. Ej.: solvente tóxico por uno de base agua.", P.sky, P.white], ["3", "Control de ingeniería", "Aislar a las personas del peligro. Ej.: guardas, enclavamientos, ventilación.", "D6E4F0", P.navy], ["4", "Control administrativo", "Cambiar la forma de trabajar. Ej.: procedimientos, señalización, rotación, capacitación.", P.bone, P.navy], ["5", "Control sobre el trabajador", "Proteger a la persona como última barrera. Ej.: casco, guantes, respirador.", P.orange, P.navy]], 0.6, 1.7, 8.1, 0.78, 12.5, 0.7);
  card(s, 9.0, 1.7, 3.75, 4.86, P.bone);
  s.addText("BASE LEGAL", { x: 9.3, y: 1.95, w: 3.2, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "D.E. 255, Art. 49", options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: "Fija esta jerarquía en Ecuador.", options: { color: P.coal, breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 6 } }, { text: "AM 196, Art. 4, num. 2", options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: "La repite para la evaluación de riesgos.", options: { color: P.coal, breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 6 } }, { text: "ISO 45001 (8.1.2) y OSHA", options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: "Usan el mismo orden de prioridad.", options: { color: P.coal } }], { x: 9.3, y: 2.35, w: 3.2, h: 4.0, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("8.8 del material, con corrección de fuente. El material atribuía la jerarquía a «la Norma Técnica del Anexo 3 del D.E. 255». Verificado: el D.E. 255, Art. 49 («De la implementación de las medidas de prevención y protección»), dispone que la jerarquía será: 1. Eliminación; 2. Sustitución; 3. Control de ingeniería; 4. Control administrativo; y 5. Control sobre el trabajador. El AM MDT-2024-196, Art. 4, num. 2, la repite al regular la identificación de peligros y la evaluación de riesgos. La Norma Técnica es el Anexo 3 del AM 196, no del D.E. 255.\nObserva el nombre del quinto nivel en la norma ecuatoriana: «control sobre el trabajador», que incluye el EPP. El material lo llamaba simplemente «EPP».\nUn control de eliminación protege por diseño; el EPP depende del comportamiento humano y es la última línea de defensa.\nPregunta 9 de la evaluación: el control más eficaz es la eliminación del peligro.");

  // ============ 41. CERRAR EL CICLO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "8.8 · Verificación de eficacia"); title(s, "Implementada no es lo mismo que eficaz");
  const q4 = [["Qué", "se hará"], ["Quién", "lo hará"], ["Cuándo", "estará listo"], ["Cómo", "se comprobará"]];
  q4.forEach(([a, b], i) => {
    const x = 0.6 + i * 1.55;
    card(s, x, 1.75, 1.4, 1.4, i === 3 ? P.orange : P.navy);
    s.addText([{ text: a, options: { bold: true, fontSize: 17, fontFace: HF, color: i === 3 ? P.navy : P.orange, breakLine: true } }, { text: b, options: { fontSize: 11.5, color: i === 3 ? P.navy : P.white } }], { x, y: 1.75, w: 1.4, h: 1.4, fontFace: BF, align: "center", valign: "middle", margin: 0 });
  });
  rows(s, [["1. Implementación", "¿Se ejecutó en el plazo y por el responsable?"], ["2. Eficacia", "¿El riesgo bajó? Inspecciones, mediciones, sin recurrencia"], ["3. Replantear", "Si no funcionó: ¿se atacó la raíz?, ¿el control era de bajo nivel?"]], 0.6, 3.4, 6.05, 0.92, 1.9, 12, 0.1, P.white);
  card(s, 6.95, 1.75, 5.8, 4.8, P.white);
  s.addText("INDICADORES", { x: 7.25, y: 1.95, w: 5.2, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "Reactivos (miran atrás)", options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: "Número de accidentes, IF, IG, días perdidos.", options: { color: P.coal, breakLine: true } }, { text: " ", options: { breakLine: true, fontSize: 8 } }, { text: "Proactivos (miran adelante)", options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: "Investigaciones cerradas a tiempo, acciones verificadas como eficaces, casi-accidentes reportados.", options: { color: P.coal } }], { x: 7.25, y: 2.35, w: 5.2, h: 2.9, fontFace: BF, fontSize: 13.5, margin: 0, valign: "top" });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.25, y: 5.3, w: 0.8, h: 0.05, fill: { color: P.orange } });
  s.addText("Un sistema maduro fortalece los proactivos.", { x: 7.25, y: 5.45, w: 5.2, h: 0.9, fontFace: QF, italic: true, fontSize: 16, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("8.8 del material (callout «Toda acción necesita responsable, plazo y verificación», «Cerrar el ciclo: verificación de eficacia» y callout de indicadores reactivos y proactivos). Una acción sin responsable no se ejecuta; sin plazo, se posterga; sin verificación de eficacia, no se sabe si funcionó.\nLa ISO 45001:2018, cláusula 10.2, exige revisar la eficacia de las acciones correctivas. Es una de las mayores debilidades de las investigaciones en la práctica.\nEn Ecuador, el MDT pregunta en la inspección si se aplicaron medidas de control para evitar nuevos casos (AM 196, Anexo 1). Mostrar la verificación de eficacia es la mejor evidencia.\nIndicadores reactivos (lagging) y proactivos (leading): los reactivos miden resultados pasados; los proactivos miden la gestión que anticipa. El IF y el IG se vieron en el M7.");

  // ============ 42. CASO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 40 min"); title(s, "Caso: caída en la zona de descarga de Industrias del Litoral S.A.", { w: 12.15, size: 24 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 4.6, h: 3.45 });
  credit(s, AI, 0.6, 4.8, 4.6);
  const cx = [["20:40", "segundo turno; operario con 6 meses"], ["Fractura", "de muñeca al resbalar en aceite"], ["1 semana", "goteando la máquina; aviso solo verbal"], ["Doble puesto", "cubría a un ausente; solo inducción"]];
  cx.forEach(([v, t], i) => {
    const y = 5.2 + i * 0.34;
    s.addText([{ text: v + "  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 0.6, y, w: 4.6, h: 0.32, fontFace: BF, fontSize: 10.5, margin: 0, valign: "middle" });
  });
  const cq = ["Clasifica el evento y di qué aviso se activa, ante quién y en qué término.", "Identifica actos y condiciones subestándar, una causa básica personal, una del trabajo y la causa raíz (con su nombre en el IESS).", "Aplica los 5 Por Qué y clasifica los factores en las cuatro categorías de ICAM.", "Propón tres acciones ubicadas en la jerarquía de controles, cada una con responsable, plazo y verificación."];
  cq.forEach((q, i) => {
    const y = 1.6 + i * 1.13;
    card(s, 5.5, y, 7.25, 1.0, i % 2 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), 5.7, y + 0.23, 0.55, P.orange, P.navy, 15);
    s.addText(q, { x: 6.45, y, w: 6.15, h: 1.0, fontFace: BF, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 5.5, 6.15, 7.25, 0.5, P.navy, 0.08);
  s.addText([{ text: "Criterio de logro: ", options: { bold: true, color: P.orange } }, { text: "llegar al sistema, no quedarse en «secar el piso»", options: { color: P.white } }], { x: 5.7, y: 6.15, w: 6.9, h: 0.5, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo en esta sesión: 25 min de trabajo en grupos + 15 min de puesta en común. La entrega escrita queda como tarea.\nContexto (empresa ficticia: Industrias del Litoral S.A., planta de manufactura en Quevedo): a las 20:40 del segundo turno, un operario con seis meses de antigüedad resbaló al cruzar la zona de descarga y se fracturó la muñeca. Había un charco de aceite de una máquina que goteaba desde hacía una semana, sin señalización de piso resbaladizo. El operario cubría el puesto de un compañero ausente y trabajaba a mayor ritmo. La fuga se había comentado verbalmente a un supervisor, pero no existía un canal formal de reporte de condiciones subestándar ni un programa de inspecciones de la instalación. El operario había recibido inducción general, pero no capacitación específica sobre los riesgos de la zona de descarga.\n\nRESPUESTAS DE REFERENCIA (solo para el instructor):\n1) Es un accidente de trabajo (CD 513, Art. 11: suceso imprevisto y repentino con ocasión del trabajo, con lesión). El empleador presenta el aviso al IESS por el portal web en el término de 10 días desde el siniestro (Art. 44); los documentos habilitantes pueden adjuntarse dentro de los 10 días laborables siguientes (Art. 43). Además, se registra en el registro interno y se elabora el informe de investigación (AM 196, Anexo 1). No se reporta en la plataforma del MDT. Una fractura de muñeca suele generar incapacidad temporal (Art. 20); si no supera un año ni genera incapacidad permanente, el IESS normalmente no la investiga (Tercer Anexo), pero la empresa sí debe hacerlo (D.E. 255, Art. 15, num. 8).\n2) Condiciones subestándar: charco de aceite en zona de tránsito; ausencia de señalización; máquina con fuga. Acto subestándar posible: transitar por la zona a mayor ritmo sin advertir el derrame (con cuidado: no convertirlo en culpa). Causa básica personal: falta de capacitación específica de la zona; posible fatiga o apuro por cubrir dos puestos. Causas básicas del trabajo: mantenimiento inadecuado (fuga de una semana), supervisión que no actuó ante el aviso verbal, carga de trabajo por ausencia no cubierta. Causa raíz (falta de control): no hay programa de inspecciones ni de mantenimiento preventivo, ni canal formal de reporte, ni gestión de ausencias. En el IESS: directas = actos y condiciones; indirectas = factores del trabajo y del trabajador; básicas = las fallas de gestión.\n3) 5 Por Qué: resbaló → había aceite sin señalizar → la máquina goteaba hace una semana → la fuga no se reparó → el aviso fue verbal y no existe canal formal ni programa de inspecciones (raíz). ICAM: 1) acciones individuales o del equipo: tránsito apresurado; supervisor que no gestionó el aviso. 2) condiciones de la tarea y del entorno: derrame, falta de señalización, turno nocturno, doble puesto. 3) factores organizacionales: sin canal formal, sin inspecciones, sin mantenimiento preventivo, sin política de cobertura de ausencias, capacitación solo general. 4) defensas ausentes o fallidas: contención del derrame, señalización, reporte, supervisión.\n4) Acciones de ejemplo: ingeniería, reparar la fuga e instalar una bandeja de contención en la máquina (correctiva) y revisar las demás máquinas con riesgo de fuga (preventiva); administrativas, canal formal de reporte de condiciones con respuesta en plazo definido, programa de inspecciones periódicas, mantenimiento preventivo, capacitación específica de la zona de descarga y regla de cobertura de ausencias sin doble carga; sobre el trabajador, calzado antideslizante como complemento. Cada una con responsable, plazo y verificación (por ejemplo, inspecciones mensuales sin derrames y reportes atendidos dentro del plazo).\nCriterio de logro: las acciones no se quedan en «secar el piso» o «llamar la atención al operario»; llegan al sistema.");

  // ============ 43. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["Incidente es el término amplio; el casi-accidente avisa gratis", "Aviso al IESS en el término de 10 días (CD 513, Art. 44)", "Investigar todos los accidentes es obligación del empleador (D.E. 255, Art. 15, num. 8)", "«Causa básica» de Bird ≠ «causa básica» del IESS: traduce antes de comparar", "ICAM, 5 Por Qué y árbol de causas: la herramienta según el potencial", "Jerarquía de controles (D.E. 255, Art. 49) y verificación de eficacia"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 13.5, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del material, corregido: 1) Incidente es el término amplio; el accidente es el incidente que causó daño y el casi-accidente es la advertencia gratuita del sistema. 2) El accidente de trabajo se define en el CD 513, Art. 11, y el empleador presenta el aviso al IESS en el término de 10 días desde el siniestro (Art. 44); el MDT verifica en la inspección el registro, el informe y la evidencia del aviso (AM 196, Anexo 1). 3) Investigar es obligación del empleador (D.E. 255, Art. 15, num. 8; AM 196, Art. 4, num. 7) y función del técnico de SST (D.E. 255, Art. 28, num. 3). 4) El modelo causal tiene tres niveles; el IESS los llama directas, indirectas y básicas (Tercer Anexo). 5) ICAM se apoya en el queso suizo y en PEEPO; los 5 Por Qué sirven para lo simple; el árbol de causas, sugerido por el IESS, visualiza la multicausalidad. 6) El informe demuestra causas y compromete controles; el cierre aplica la jerarquía del D.E. 255, Art. 49, y verifica la eficacia.\nCierre emocional: investigar bien es la prueba más clara de que la SST agrega valor real. No documenta: previene.");

  // ============ 44. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 8 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Investigación de incidentes y accidentes", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 9"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo. Normativa ecuatoriana: IESS, Resolución CD 513, Reglamento del Seguro General de Riesgos del Trabajo (Arts. 11, 12, 13, 20, 28, 33, 36, 43, 44, 45, 46, 47 y 57; Tercer Anexo, Procedimiento para investigación y análisis de accidentes de trabajo); D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo (Art. 15, num. 8; Art. 28, num. 3; Art. 49); AM MDT-2024-196 (Art. 4, nums. 2, 7 y 21; Art. 6, num. 4; Arts. 17 a 19; Anexo 1, lista de verificación). Comunidad Andina, Decisión 584 (citada como referencia; su texto no se verificó para este módulo). Internacional: ISO 45001:2018 (8.1.2 y 10.2); OSHA, 29 CFR 1904 (1904.39 para el reporte de eventos graves). Bibliografía: Reason, J. (1990), Human Error, Cambridge University Press; Bird, F. E. y Germain, G. L., Practical Loss Control Leadership.\nEvaluación: 10 preguntas en la plataforma; se aprueba con 7 respuestas correctas. Próximo módulo: Módulo 9 — Gestión de emergencias.\nCertificado: lo emite el instructor del curso; no está avalado por el Ministerio del Trabajo.");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_08_Investigacion_de_incidentes_y_accidentes.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
