// Módulo 7 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 7 — Medicina del trabajo";



  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/M1.png", 5.933, 7.5, "centre", 900),
    d1: await photo("canva/M2.png", 6.0, 7.5, "centre", 960),
    d2: await photo("canva/M3.png", 6.0, 7.5, "centre", 960),
    d3: await photo("canva/M4.png", 6.0, 7.5, "centre", 960),
    d4: await photo("canva/M5.png", 6.0, 7.5, "centre", 960),
    caseImg: await photo("canva/M6.png", 4.6, 3.45),
  };
  const ic = {};
  const need = {
    FaUserMd: P.orange, FaNotesMedical: P.orange, FaFileMedical: P.orange, FaBalanceScale: P.orange, FaUserCheck: P.orange, FaFirstAid: P.orange, FaBrain: P.orange, FaChartBar: P.orange,
    FaQuoteLeft: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaLightbulb: P.orange, FaHeartbeat: P.orange, FaShieldAlt: P.orange, FaBan: P.orange,
    FaCheck: P.navy, FaStethoscope: P.navy, FaAssistiveListeningSystems: P.navy, FaLungs: P.navy, FaBone: P.navy, FaEye: P.navy, FaFlask: P.navy, FaHardHat: P.navy,
    FaVirus: P.navy, FaRadiation: P.navy, FaSearch: P.navy, FaClipboardList: P.navy, FaUsers: P.navy, FaPhoneAlt: P.navy, FaHandHoldingHeart: P.navy, FaChartLine: P.navy,
    FaBriefcaseMedical: P.navy, FaSignInAlt: P.navy, FaSyncAlt: P.navy, FaRedo: P.navy, FaSignOutAlt: P.navy, FaMicroscope: P.navy, FaUserLock: P.navy, FaHospital: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaHeartbeatW = await icon("FaHeartbeat", P.white);
  ic.FaUserLockW = await icon("FaUserLock", P.white);
  ic.FaBrainW = await icon("FaBrain", P.white);
  ic.FaShieldAltN = await icon("FaShieldAlt", P.navy);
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


  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, AI, 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 07", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Medicina del trabajo", { x: 0.6, y: 2.95, w: 6.7, h: 1.4, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0, valign: "top" });
  s.addText("vigilar la salud antes de que duela", { x: 0.6, y: 4.35, w: 6.7, h: 0.5, fontFace: QF, italic: true, fontSize: 21, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.0, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "4 horas", options: { bold: true, color: P.white } }, { text: "   ·   D.E. 255 · AM 196 · FEMO (MSP) · CD 513 · ISO 45001 · OSHA", options: { color: P.gray } }],
    { x: 0.6, y: 5.25, w: 6.7, h: 0.4, fontFace: BF, fontSize: 11.5, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 7: Medicina del trabajo. 4 horas, ocho temas, un caso práctico (programa de vigilancia de la salud en Industrias del Litoral S.A.) y una evaluación de 10 preguntas (aprobación 7/10) que se rinde en la plataforma.\nIdea fuerza (Introducción del material): durante mucho tiempo persistió la idea de que el profesional de SST solo llena formularios y archiva observaciones. La medicina del trabajo demuestra lo contrario: aquí se toman decisiones que cambian trayectorias de vida (una aptitud, una pérdida auditiva detectada a tiempo, una enfermedad profesional bien calificada).\nMarco: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo; AM MDT-2024-196 (obligaciones del empleador y registro en el SUT); Acuerdo Ministerial 00025-2025 del Ministerio de Salud Pública (FEMO); Resolución CD 513 del IESS (enfermedad profesional, incapacidades, indicadores). Referentes internacionales: OSHA 29 CFR, ISO 45001:2018 e ISO 45003:2021, y las guías de RCP de la AHA.\nPrecisión para el grupo: no somos médicos. El rol del profesional de SST es gestionar el programa de vigilancia de la salud junto al médico ocupacional, no diagnosticar.\n\nREPASO DEL M6 (2 min): ¿qué índice reporta al IESS cuántas jornadas se pierden por accidente? Hoy lo calculamos (IG).");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Ocho temas para gestionar la salud del trabajador");
  const ruta = [["FaUserMd", "7.1", "Concepto y objetivo"], ["FaNotesMedical", "7.2", "Exámenes y FEMO"], ["FaFileMedical", "7.3", "Historia clínica y vigilancia"], ["FaBalanceScale", "7.4", "Enfermedad profesional (IESS)"], ["FaUserCheck", "7.5", "Aptitud médica"], ["FaFirstAid", "7.6", "Primeros auxilios y BLS"], ["FaBrain", "7.7", "Salud mental"], ["FaChartBar", "7.8", "Indicadores"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.53;
    card(s, x, 2.0, 1.4, 3.2, P.white);
    s.addText(num, { x: x + 0.18, y: 2.2, w: 1.1, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.18, y: 2.9, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.18, y: 3.7, w: 1.15, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "programa de vigilancia de la salud para Industrias del Litoral S.A.  ·  evaluación de 10 preguntas en la plataforma (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (4 h = 240 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M6, objetivos y rompehielos (10 min)\n0:10 Bloque 01 · Vigilancia de la salud: concepto, niveles de prevención, base normativa, tipos de evaluación, FEMO, pruebas dirigidas, historia clínica y vigilancia epidemiológica (55 min)\n1:05 Bloque 02 · Enfermedad profesional, calificación ante el IESS, incapacidades y aptitud médica (40 min)\n1:45 PAUSA ACTIVA (10 min)\n1:55 Bloque 03 · Primeros auxilios, cadena de supervivencia, BLS, botiquín, estrés y burnout (45 min, incluye la demostración de RCP)\n2:40 Bloque 04 · Indicadores: IF, IG, TR, ausentismo, reactivos y proactivos (35 min, incluye el ejercicio de cálculo)\n3:15 Caso práctico: Industrias del Litoral S.A. (25 min de trabajo + 15 de puesta en común)\n3:55 Puntos clave y cierre (5 min)\nLa evaluación (10 preguntas) se rinde en la plataforma al terminar la sesión. La entrega escrita del caso queda como tarea.\nSi un bloque se alarga, recorta la comparativa con OSHA y los modelos de estrés, no el FEMO, la aptitud con limitaciones ni el cálculo de IF e IG, que se usan en el caso.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Explicar", "el objeto preventivo y poblacional de la medicina del trabajo"], ["Organizar", "las evaluaciones médicas ocupacionales en el FEMO, según el riesgo"], ["Diferenciar", "enfermedad profesional de enfermedad común y las clases de incapacidad"], ["Describir", "el proceso de calificación de una enfermedad profesional ante el IESS"], ["Interpretar", "un certificado de aptitud y hacer cumplir sus limitaciones"], ["Ejecutar", "la secuencia básica de primeros auxilios y RCP"], ["Calcular", "IF, IG y TR con base 200.000 (CD 513, Art. 57)"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Comprender la medicina del trabajo y aplicarla en la vigilancia de la salud, las enfermedades profesionales, las emergencias, la salud mental y los indicadores.", { x: 9.1, y: 2.2, w: 3.7, h: 2.9, fontFace: QF, italic: true, fontSize: 19, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general (material): comprender los fundamentos de la medicina del trabajo y su aplicación práctica en la vigilancia de la salud, la gestión de exámenes médicos ocupacionales, la calificación de enfermedades profesionales, la respuesta ante emergencias médicas, la salud mental ocupacional y el uso de indicadores de salud.\nCompetencias — Saber: reconocer la estructura de la historia clínica ocupacional y el propósito de la vigilancia epidemiológica; diferenciar enfermedad profesional de enfermedad común y las clases de incapacidad; comprender los índices de accidentabilidad y ausentismo. Saber hacer: organizar un programa de exámenes según el riesgo; iniciar y documentar la calificación de una enfermedad profesional; ejecutar primeros auxilios básicos y BLS; calcular IF e IG. Saber ser: confidencialidad; responsabilidad frente a una emergencia; cultura de prevención basada en datos.\n\nROMPEHIELOS «¿Cuándo fue tu último examen?» (5 min): pide que respondan en el chat, sin datos personales de salud: ¿cuándo fue tu último examen ocupacional y qué te hicieron? Casi siempre aparece el «chequeo general» igual para todos. Ese es el punto de partida: el examen debe corresponder al riesgo del puesto.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Vigilancia de la salud", "Proteger antes de que duela", "d1", AI);
  s.addNotes("Bloque 01 (7.1 a 7.3 del material): qué es la medicina del trabajo; los cuatro niveles de prevención; la base normativa ecuatoriana; los tipos de evaluación médica ocupacional y el FEMO; las pruebas dirigidas según el riesgo; la historia clínica ocupacional y la vigilancia epidemiológica.\nLa foto muestra una audiometría: el ejemplo más claro de prevención secundaria (detectar a tiempo una pérdida auditiva para corregir los controles del ruido).");

  // ============ 5. CONCEPTO ============
  s = concept("7.1 · Concepto y objetivo", "Qué es la medicina del trabajo", "MT",
    "Especialidad que promueve y mantiene el más alto grado de bienestar físico, mental y social de los trabajadores en todas las ocupaciones. Estudia la relación entre el trabajo y la salud.",
    "Material del módulo (concepto clásico de la salud ocupacional, OIT y OMS)", { defH: 2.0, defSize: 13.5 });
  sub(s, "Sus seis funciones", RX, 1.7, RW);
  rows(s, [["Vigilancia de la salud", "Exámenes ocupacionales y seguimiento de los expuestos"], ["Detección precoz", "Encontrar alteraciones cuando aún son reversibles"], ["Aptitud", "Relacionar a la persona con las exigencias del puesto"], ["Calificación de daños", "Reconocer y documentar enfermedades profesionales"], ["Promoción de la salud", "Educación sanitaria, inmunizaciones, estilos de vida"], ["Asesoría técnica", "Criterio médico en la evaluación de riesgos"]], RX, 2.1, RW, 0.5, 2.3, 12, 0.08);
  key(s, "es preventiva (actúa antes del daño) y poblacional (mira grupos de expuestos, no solo al paciente).", 5.6, 0.85);
  footer(s);
  s.addNotes("7.1 del material. Definición: la medicina del trabajo es la especialidad médica dedicada a la promoción y el mantenimiento del más alto grado de bienestar físico, mental y social de los trabajadores en todas las ocupaciones. Estudia cómo las condiciones laborales pueden dañar la salud y, a la inversa, cómo el estado de salud condiciona la capacidad de trabajar de forma segura. La formulación sigue el concepto clásico de salud ocupacional del Comité Mixto OIT/OMS (no se citó aquí un documento concreto; si un participante lo pide, preséntalo como concepto de referencia, no como cita textual).\nDos enfoques propios frente a la medicina asistencial: es preventiva y es poblacional.\nRelación con el sistema de gestión: los resultados de la vigilancia retroalimentan la evaluación de riesgos (Módulo 3), la higiene industrial (Módulo 4) y la ergonomía (Módulo 5). Ejemplo: si las audiometrías muestran un patrón de pérdida auditiva, los controles del ruido no son suficientes.");

  // ============ 6. NIVELES DE PREVENCIÓN ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.1 · Niveles de prevención"); title(s, "Cuatro niveles: del origen a la medicalización");
  const niv = [["Primaria", "Evitar que el daño ocurra", "Sustituir un agente peligroso, vacunar", P.navy, P.white], ["Secundaria", "Detectar el daño a tiempo", "Exámenes periódicos dirigidos al riesgo", P.orange, P.navy], ["Terciaria", "Limitar las secuelas", "Rehabilitación y reinserción laboral", P.white, P.navy], ["Cuaternaria", "Evitar el exceso de intervención", "No pedir pruebas irrelevantes ni medicalizar", P.white, P.navy]];
  niv.forEach(([t, d, e, f, c], i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.75, 2.9, 3.6, f);
    s.addText(String(i + 1), { x: x + 0.25, y: 1.9, w: 1.0, h: 0.9, fontFace: HF, bold: true, fontSize: 44, color: i === 1 ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.25, y: 2.85, w: 2.45, h: 0.45, fontFace: HF, bold: true, fontSize: 19, color: c, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.35, w: 2.45, h: 0.75, fontFace: QF, italic: true, fontSize: 14, color: c, margin: 0, valign: "top" });
    s.addText(e, { x: x + 0.25, y: 4.2, w: 2.45, h: 1.0, fontFace: BF, fontSize: 12, color: i === 0 ? "D6DCE4" : P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.65, 12.15, 0.8, P.navy, 0.1);
  s.addText([{ text: "El examen periódico es prevención secundaria:  ", options: { bold: true, color: P.orange } }, { text: "llega cuando ya hubo exposición. La primaria está en los controles del Módulo 3.", options: { color: P.white } }], { x: 0.9, y: 5.65, w: 11.6, h: 0.8, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Concepto clave del 7.1. Prevención primaria: evitar que el daño ocurra (sustitución de agentes peligrosos, vacunación). Secundaria: detección precoz mediante exámenes periódicos. Terciaria: rehabilitación y reinserción del trabajador ya afectado. Cuaternaria: evitar el sobrediagnóstico y la medicalización innecesaria.\nNota de contexto: la prevención cuaternaria es un concepto de la medicina familiar (propuesto por Marc Jamoulle y adoptado por la WONCA). En salud ocupacional se traduce en el principio de pertinencia: pedir solo las pruebas que corresponden al riesgo del puesto.\nConexión con la norma: el D.E. 255, Art. 15, num. 9, obliga al empleador a garantizar la rehabilitación, recuperación y reinserción laboral de quien sufrió un accidente o una enfermedad profesional (eso es prevención terciaria).\nPregunta al grupo: ¿la audiometría anual evita la hipoacusia? (No: la detecta. Lo que la evita es controlar el ruido.)");

  // ============ 7. MT VS ASISTENCIAL ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.1 · Dos medicinas, dos preguntas"); title(s, "Medicina del trabajo frente a medicina asistencial");
  tbl(s, ["Criterio", "Medicina del trabajo", "Medicina asistencial"], [
    ["Objeto", "La relación entre trabajo y salud", "La enfermedad del paciente"],
    ["Enfoque", "Preventivo y poblacional", "Curativo e individual"],
    ["Momento", "Antes del daño", "Cuando el síntoma ya apareció"],
    ["Pregunta guía", "¿Este trabajo puede dañar a esta persona?", "¿Qué tiene y cómo se trata?"],
    ["Resultado", "Aptitud, limitaciones, controles, calificación de EP", "Diagnóstico, tratamiento, alta"]],
    { y: 1.75, colW: [2.4, 5.0, 4.75], rowH: [0.5, 0.62, 0.62, 0.62, 0.62, 0.7], fs: 13 });
  s.addText("Aquí se toman decisiones que cambian trayectorias de vida.", { x: 0.6, y: 5.85, w: 12.15, h: 0.6, fontFace: QF, italic: true, fontSize: 20, color: P.navy, margin: 0, align: "center", valign: "middle" });
  footer(s);
  s.addNotes("Tabla del 7.1 del material.\nMensaje para desmontar el mito (callout «Desmitificando el rol»): determinar una aptitud, detectar una pérdida auditiva en fase inicial y frenar su progresión, o calificar correctamente una enfermedad profesional para que el trabajador acceda a sus prestaciones son actos de alto impacto. El valor del especialista no está en el papel que archiva, sino en el daño que evita y en el derecho que garantiza.\nPregunta al grupo: en tu empresa, ¿el médico ocupacional atiende sobre todo consultas de morbilidad común (gripe, dolor de cabeza) o gestiona la vigilancia de los expuestos? Si es lo primero, hace medicina asistencial dentro de la empresa, pero no medicina del trabajo.");

  // ============ 8. BASE NORMATIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.1 · Base normativa"); title(s, "Tres normas que obligan a vigilar la salud");
  const bn = [["D.E. 255", "Art. 15", "Deberes del empleador: num. 4, garantizar la gestión integral de la salud; num. 5, monitorear las condiciones de trabajo y salud; num. 7, mantener registros."], ["AM MDT-2024-196", "Art. 4, num. 12", "Vigilancia de la salud de todos los trabajadores: exámenes de preempleo, periódicos, de reintegro y de retiro, sin costo para el trabajador."], ["AM MDT-2024-196", "Arts. 19 y 20", "Registro de la vigilancia de la salud en la plataforma del Ministerio del Trabajo, con vigencia de 12 meses."]];
  bn.forEach(([t, a, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.95, 3.85, i === 1 ? P.navy : P.white);
    s.addText(t, { x: x + 0.3, y: 1.95, w: 3.4, h: 0.45, fontFace: HF, bold: true, fontSize: 17, color: i === 1 ? P.white : P.navy, margin: 0 });
    s.addText(a, { x: x + 0.3, y: 2.4, w: 3.4, h: 0.4, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 2.95, w: 3.4, h: 2.5, fontFace: BF, fontSize: 13, color: i === 1 ? P.white : P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.85, 12.15, 0.6, P.white, 0.08);
  s.addText([{ text: "Seguridad social: ", options: { bold: true, color: P.orange } }, { text: "la Resolución CD 513 del IESS regula la calificación de los siniestros laborales y sus prestaciones.", options: { color: P.navy } }], { x: 0.85, y: 5.85, w: 11.7, h: 0.6, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("TEXTOS VERIFICADOS:\nD.E. 255, Art. 15 (De los empleadores): «4. Garantizar la gestión integral de la salud de los trabajadores; 5. Monitoreo y análisis de las condiciones de trabajo y salud; […] 7. Mantener registros, documentación y notificación de la información sobre seguridad y salud en el trabajo; 8. Investigar los accidentes de trabajo y presunción de enfermedades profesionales; 9. Garantizar el cumplimiento del proceso de rehabilitación, recuperación y reinserción laboral […]».\nAM MDT-2024-196, Art. 4, num. 12: «Garantizar la vigilancia de la salud de todos los trabajadores conforme lo establece la normativa vigente efectuando evaluaciones y exámenes médicos de preempleo (inicio de labores), periódicos, de reintegro y de retiro. Estas evaluaciones y exámenes médicos no implicarán costos para el trabajador».\nAM MDT-2024-196, Art. 19: el empleador con más de 10 trabajadores registra en la plataforma informática, entre otras obligaciones, «i) Vigilancia de la salud en el trabajo» (y «e) Programa de prevención de riesgos psicosociales», que veremos en salud mental). Art. 20: vigencia de 12 meses para la vigilancia de la salud (también para empleadores de 1 a 10 trabajadores).\nCD 513: definición de enfermedad profesional (Art. 6), incapacidades (Arts. 19 a 34) e índices reactivos (Art. 57).");

  // ============ 9. TIPOS DE EVALUACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.2 · Evaluaciones médicas ocupacionales"); title(s, "Cuatro momentos de la evaluación");
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 2.35, w: 11.6, h: 0, line: { color: P.orange, width: 3, endArrowType: "triangle" } });
  const ev = [["FaSignInAlt", "De inicio", "Antes de empezar a trabajar", "Fija la línea base y la aptitud para el puesto"], ["FaSyncAlt", "Periódica", "Al menos una vez al año", "O con mayor frecuencia según la exposición. Detecta daño precoz"], ["FaRedo", "De reintegro", "Tras una ausencia prolongada", "Incluye el cambio de ocupación y la reubicación"], ["FaSignOutAlt", "De retiro", "Al terminar la relación laboral", "Compara con la línea base; protege a ambas partes"]];
  ev.forEach(([k, t, w, d], i) => {
    const x = 0.6 + i * 3.07;
    circleIcon(s, k, x + 1.05, 1.95, 0.8, i === 1 ? P.orange : P.bone);
    card(s, x, 3.0, 2.9, 2.6, i === 1 ? P.navy : P.bone);
    s.addText(t, { x: x + 0.25, y: 3.15, w: 2.45, h: 0.45, fontFace: HF, bold: true, fontSize: 18, color: i === 1 ? P.white : P.navy, margin: 0 });
    s.addText(w, { x: x + 0.25, y: 3.6, w: 2.45, h: 0.55, fontFace: HF, bold: true, fontSize: 12, color: P.orange, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.25, y: 4.2, w: 2.45, h: 1.3, fontFace: BF, fontSize: 12, color: i === 1 ? "D6DCE4" : P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.85, 12.15, 0.6, P.orange, 0.08);
  s.addText("La audiometría o la espirometría no son un «tipo» aparte: forman parte de la evaluación periódica dirigida.", { x: 0.85, y: 5.85, w: 11.7, h: 0.6, fontFace: BF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.2 del material. Los cuatro momentos que nombra el AM MDT-2024-196, Art. 4, num. 12 (preempleo, periódicos, reintegro y retiro) coinciden con las evaluaciones del FEMO (inicio, periódica, reintegro y retiro).\nSegún el Instructivo FEMO (tal como lo recoge el material): la periódica se hace al menos una vez al año o con la frecuencia que exija la exposición; el cambio de ocupación (tareas con riesgos nuevos o mayores) y la reubicación (cuando un accidente o una enfermedad impide seguir en el puesto) son modalidades de la evaluación de reintegro.\nLa frecuencia anual es un piso: a mayor riesgo, mayor frecuencia, y la fija el criterio médico a partir de la evaluación de riesgos.\nPregunta 1 de la evaluación: el examen que fija la línea base antes de iniciar labores es el de ingreso (inicio).\nNota de verificación: los detalles del Instructivo FEMO provienen del material del módulo; en esta revisión se cotejaron el D.E. 255, el AM 196 y la CD 513, no el texto del AM 00025-2025.");

  // ============ 10. FEMO ============
  s = concept("7.2 · Instrumento obligatorio", "El FEMO: un solo formulario para todos", "FEMO",
    "Formulario de Evaluación Médica Ocupacional: única herramienta técnica obligatoria para las evaluaciones médicas ocupacionales en todos los centros de trabajo, públicos y privados.",
    "Acuerdo Ministerial 00025-2025 del MSP (4 de septiembre de 2025), Arts. 1 y 2", { defH: 2.0, defSize: 13.5, titleSize: 28 });
  sub(s, "Tres anexos, en este orden", RX, 1.7, RW);
  [["1", "Acuerdo de confidencialidad"], ["2", "Autorización para el tratamiento de datos personales"], ["3", "Certificado de evaluación médica ocupacional"]].forEach(([b, t], i) => {
    const y = 2.1 + i * 0.72;
    card(s, RX, y, RW, 0.62, P.bone, 0.06);
    badge(s, b, RX + 0.15, y + 0.08, 0.46, P.orange, P.navy, 13);
    s.addText(t, { x: RX + 0.8, y, w: RW - 1.0, h: 0.62, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  });
  example(s, "Lo realiza un médico ocupacional registrado. El acuerdo derogó el AM 0341-2019 (Historia Clínica Ocupacional) y dio 3 meses para armonizar formularios propios.", 4.35, 1.05);
  key(s, "la empresa ya no diseña su propio formato: usa el FEMO.", 5.6, 0.85);
  footer(s);
  s.addNotes("Callout del 7.2 del material: desde 2025, el FEMO, aprobado por el Acuerdo Ministerial No. 00025-2025 del Ministerio de Salud Pública (4 de septiembre de 2025), es la única herramienta técnica de aplicación obligatoria en las evaluaciones médicas ocupacionales de todos los centros de trabajo, públicos y privados (Arts. 1 y 2). Toda evaluación (inicio, periódica, reintegro o retiro) se documenta en este formato, con tres anexos que se aplican en este orden: acuerdo de confidencialidad, autorización para el tratamiento de datos personales y certificado de evaluación médica ocupacional (Disposición General Primera). Las empresas con formularios propios tenían 3 meses desde su publicación en el Registro Oficial para armonizarlos; el acuerdo deroga el AM 0341-2019.\nEl bloque L del FEMO («Aptitud médica para el trabajo») fija las cuatro categorías de aptitud que veremos en el Bloque 02.\nPregunta 2 de la evaluación: el instrumento técnico oficial y único desde 2025 es el FEMO.\nNota de verificación: estos datos vienen del material del módulo; no se volvió a cotejar el texto del AM 00025-2025 en esta revisión.");

  // ============ 11. PRINCIPIOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.2 · Principios"); title(s, "Cinco reglas de todo examen ocupacional");
  const pr = [["Gratuidad", "Lo paga el empleador; nunca el trabajador (AM 196, Art. 4, num. 12)"], ["Obligatoriedad universal", "Toda empresa, sin importar tamaño, sector o nivel de riesgo"], ["Confidencialidad", "Al empleador se le comunica la aptitud y las limitaciones, no el diagnóstico"], ["Pertinencia", "Las pruebas corresponden a los riesgos reales del puesto"], ["Oportunidad", "En el momento correcto: ingreso, periodicidad, reintegro y retiro"]];
  rows(s, pr, 0.6, 1.75, 12.15, 0.78, 3.3, 14, 0.12, P.white);
  footer(s);
  s.addNotes("Principios del 7.2 del material. La gratuidad tiene base expresa: AM MDT-2024-196, Art. 4, num. 12 («no implicarán costos para el trabajador»). La obligatoriedad universal se apoya en el mismo numeral («todos los trabajadores») y en el D.E. 255, Art. 15, num. 4.\nConfidencialidad: la información clínica es reservada; al empleador solo se comunican la aptitud y las limitaciones. Lo refuerzan los dos primeros anexos del FEMO (confidencialidad y autorización para el tratamiento de datos personales).\nPertinencia: conecta con la prevención cuaternaria; pedir exámenes irrelevantes gasta recursos y no protege a nadie.\nPregunta al grupo: ¿quién ha visto que se descuente del sueldo el costo del examen de ingreso? Es una práctica ilegal.");

  // ============ 12. PRUEBAS DIRIGIDAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.2 · La batería corresponde al riesgo"); title(s, "Qué prueba pedir según el riesgo del puesto");
  tbl(s, ["Riesgo del puesto", "Prueba dirigida", "Qué detecta"], [
    ["Ruido", "Audiometría", "Desplazamiento del umbral e hipoacusia inicial"],
    ["Polvo, sílice, humos", "Espirometría (± radiografía de tórax)", "Alteración de la función pulmonar"],
    ["Cargas y posturas", "Evaluación osteomuscular", "Lumbalgia, túnel carpiano"],
    ["Altura y conducción", "Cardiovascular, visual, equilibrio", "Condiciones que elevan el riesgo de caída"],
    ["Plomo, solventes", "Monitoreo biológico (sangre u orina)", "Dosis interna frente a valores límite biológicos"],
    ["Pantallas", "Visiometría", "Fatiga visual y defectos de refracción"]],
    { y: 1.7, colW: [2.8, 4.25, 5.1], rowH: [0.48, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6], fs: 12.5 });
  source(s, "Ejemplos orientativos del material. La batería final la define el médico ocupacional a partir de la evaluación de riesgos.");
  footer(s);
  s.addNotes("Tabla del 7.2 del material («La batería debe corresponder al riesgo»). El error más común es aplicar un chequeo general idéntico para todos.\nRuido: la hipoacusia inducida por ruido es irreversible; la audiometría no la cura, la detecta para frenar su progresión y corregir los controles (M4).\nMonitoreo biológico: se compara con valores límite biológicos (VLB; en la ACGIH, BEI). Ejemplo del glosario: ácido hipúrico en orina para la exposición a tolueno.\nAlerta del material: el Instructivo FEMO fija la periódica al menos una vez al año; con exposición intensa a un agente crítico pueden ser necesarios controles más frecuentes. La frecuencia la fija el criterio médico, no una regla rígida.\nDINÁMICA (5 min): da tres puestos de Industrias del Litoral S.A. (operador de prensa, bodeguero, conductor de montacargas) y pide en el chat la prueba dirigida principal para cada uno.");

  // ============ 13. ECUADOR VS OSHA/ISO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.2 · Comparativa"); title(s, "Ecuador frente a OSHA e ISO 45001");
  tbl(s, ["Aspecto", "Ecuador (D.E. 255 · AM 196 · FEMO)", "OSHA · ISO 45001"], [
    ["Enfoque", "Exámenes obligatorios para toda empresa", "OSHA: vigilancia por norma de exposición · ISO: gestión de riesgos"],
    ["Tipos", "Inicio, periódica, reintegro y retiro", "OSHA: examen basal y periódico según el agente"],
    ["Costo", "A cargo del empleador", "OSHA: a cargo del empleador"],
    ["Instrumento", "FEMO, formato nacional único", "Registros por estándar · ISO: información documentada"],
    ["Confidencialidad", "Se informa aptitud, no diagnóstico", "Acceso regulado a registros médicos (1910.1020)"]],
    { y: 1.75, colW: [2.2, 4.6, 5.35], rowH: [0.5, 0.75, 0.62, 0.55, 0.62, 0.62], fs: 12 });
  card(s, 0.6, 5.75, 12.15, 0.7, P.navy, 0.08);
  s.addText([{ text: "Ecuador es más exigente en cobertura: ", options: { bold: true, color: P.orange } }, { text: "todos los trabajadores, con un formato nacional único.", options: { color: P.white } }], { x: 0.85, y: 5.75, w: 11.7, h: 0.7, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tabla comparativa del 7.2 del material.\nOSHA (29 CFR) no exige un examen genérico universal: la vigilancia médica está dirigida por norma de exposición. Cuando un trabajador supera el nivel de acción de un agente regulado (ruido, plomo, sílice, benceno, asbesto…), el estándar específico obliga a exámenes concretos. Ejemplo: el programa de conservación auditiva de 29 CFR 1910.95 exige audiograma basal y anual cuando la exposición alcanza el nivel de acción (85 dBA TWA de 8 h).\n29 CFR 1910.1020: acceso de los trabajadores a sus registros médicos y de exposición.\nISO 45001:2018 no prescribe exámenes puntuales: exige identificar peligros para la salud y aplicar controles; la vigilancia médica es una herramienta para verificar que funcionan.\nMensaje: Ecuador es más exigente en cobertura (todos los trabajadores) y en formato (FEMO único).");

  // ============ 14. HISTORIA CLÍNICA ============
  s = concept("7.3 · Historia clínica ocupacional", "La memoria de la vigilancia de la salud", "HCO",
    "Documento médico-legal, estructurado y confidencial, que recoge la salud del trabajador en relación con su actividad: línea base, controles periódicos, eventos y retiro.",
    "Material del módulo · se documenta en el FEMO", { defH: 2.0, titleSize: 28 });
  sub(s, "Componentes esenciales", RX, 1.7, RW);
  rows(s, [["Filiación y puesto", "Cargo, área y riesgos asociados"], ["Anamnesis ocupacional", "Empleos y exposiciones anteriores"], ["Antecedentes", "Personales, familiares y hábitos"], ["Exploración y exámenes", "Dirigidos a los riesgos del puesto"], ["Conclusión de aptitud", "Con sus recomendaciones (bloque L del FEMO)"], ["Seguimiento", "Registro cronológico de controles"]], RX, 2.1, RW, 0.48, 2.5, 12, 0.07);
  key(s, "una enfermedad de hoy puede venir de una exposición de hace 20 años (asbesto). Sin anamnesis no hay causa-efecto.", 5.55, 0.9);
  footer(s);
  s.addNotes("7.3 del material. La historia clínica ocupacional articula la línea base de ingreso, los controles periódicos, los eventos (accidentes, enfermedades) y la evaluación de retiro.\nConcepto clave: la anamnesis ocupacional. Preguntar «¿a qué se dedicó antes?» no es un formalismo: la historia laboral detallada es la herramienta que permite establecer la relación causa-efecto entre el trabajo y la enfermedad, requisito para calificar una enfermedad profesional (CD 513, Art. 6: «se deberá comprobar la relación causa-efecto entre el trabajo desempeñado y la enfermedad crónica resultante»).\nCustodia: la historia clínica es confidencial y la custodia el servicio médico, no Recursos Humanos ni el área de SST.");

  // ============ 15. VIGILANCIA EPIDEMIOLÓGICA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.3 · Vigilancia epidemiológica"); title(s, "De la persona al grupo: cinco fases");
  const fases = [["Identificar", "El riesgo o daño a vigilar y la población expuesta"], ["Recolectar", "Exámenes, mediciones, ausentismo, morbilidad"], ["Analizar", "Prevalencia, incidencia, comparación entre áreas"], ["Intervenir", "Controles derivados de los hallazgos"], ["Evaluar", "¿Bajó el daño? Retroalimentar el ciclo"]];
  fases.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.45;
    card(s, x, 1.8, 2.25, 2.9, i === 3 ? P.orange : P.bone);
    badge(s, String(i + 1), x + 0.25, 1.98, 0.55, i === 3 ? P.navy : P.orange, i === 3 ? P.white : P.navy, 15);
    s.addText(t, { x: x + 0.25, y: 2.7, w: 1.9, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0 });
    s.addText(d, { x: x + 0.25, y: 3.2, w: 1.85, h: 1.4, fontFace: BF, fontSize: 12, color: i === 3 ? P.navy : P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.0, 12.15, 1.45, P.navy, 0.1);
  s.addImage({ data: ic.FaUserLockW, x: 0.95, y: 5.38, w: 0.65, h: 0.65 });
  s.addText([{ text: "Dato sensible.  ", options: { bold: true, color: P.orange } }, { text: "La historia clínica es confidencial y la custodia el servicio médico. Al empleador se le informa la aptitud y las limitaciones, nunca el diagnóstico.", options: { color: P.white } }], { x: 1.9, y: 5.0, w: 10.6, h: 1.45, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.3 del material. Mientras la historia clínica mira al individuo, la vigilancia epidemiológica mira a la población: recolección continua y análisis sistemático de los datos de salud del colectivo para detectar patrones, identificar grupos de riesgo y evaluar la eficacia de las medidas.\nUn programa de vigilancia epidemiológica se organiza en torno a un riesgo o daño concreto (ruido, osteomuscular, psicosocial, químicos). Fases: identificación del problema, recolección de datos, análisis, intervención y evaluación.\nEjemplo para el caso: programa de conservación auditiva en el área de corte y prensas: audiometría de ingreso y anual, comparación entre áreas y en el tiempo; si sube la prevalencia de desplazamientos del umbral, se revisan los controles del ruido.\nAlerta (confidencialidad): vulnerar la reserva expone a responsabilidad legal y destruye la confianza del trabajador en el sistema de vigilancia: deja de contar lo que siente.");


  // ============ 16. DIVISOR 02 ============
  s = divider("02", "Enfermedad profesional y aptitud", "Probar el vínculo con el trabajo", "d2", AI);
  s.addNotes("Bloque 02 (7.4 y 7.5 del material): definición legal de enfermedad profesional; diferencia con la enfermedad común; el listado legal en Ecuador (OIT + CVIRP); los grandes grupos; el proceso de calificación ante el IESS; las incapacidades y sus prestaciones; y la aptitud médica con sus cuatro categorías del FEMO.\nLa foto muestra una evaluación osteomuscular de la zona lumbar: es el tipo de examen que permite documentar un trastorno musculoesquelético y su posible relación con el manejo de cargas.");

  // ============ 17. DEFINICIÓN EP ============
  s = concept("7.4 · Definición legal", "Enfermedad profesional u ocupacional", "EP",
    "«Afecciones crónicas, causadas de una manera directa por el ejercicio de la profesión u ocupación que realiza el trabajador y como resultado de la exposición a factores de riesgo, que producen o no incapacidad laboral».",
    "Resolución CD 513 del IESS, Art. 6 (texto literal)", { defH: 2.05, defSize: 13 });
  sub(s, "Cuatro elementos de la definición", RX, 1.7, RW);
  rows(s, [["Crónica", "Se desarrolla de forma lenta y progresiva, no de golpe"], ["Causa directa", "El ejercicio de la profesión u ocupación"], ["Exposición", "A factores de riesgo del trabajo"], ["Con o sin incapacidad", "No hace falta incapacidad para que exista"]], RX, 2.1, RW, 0.62, 2.4, 12.5);
  key(s, "a diferencia del accidente —súbito y puntual—, la enfermedad profesional aparece por exposición repetida.", 5.0, 0.9);
  footer(s);
  s.addNotes("CD 513, Art. 6 (verificado): «Enfermedades Profesionales u Ocupacionales. Son afecciones crónicas, causadas de una manera directa por el ejercicio de la profesión u ocupación que realiza el trabajador y como resultado de la exposición a factores de riesgo, que producen o no incapacidad laboral».\nCORRECCIÓN respecto a la versión anterior del material: decía «afección aguda o crónica». La CD 513 dice «afecciones crónicas». Un cuadro agudo (por ejemplo, una intoxicación súbita) se analiza como accidente de trabajo.\nD.E. 255, Art. 3, num. 25 (visto en el M6): «la patología médica contraída o daño sufrido, como resultado de la exposición a factores de riesgo inherentes a la actividad laboral».\nAviso al IESS: el empleador presenta el aviso de enfermedad profesional en el término de diez (10) días desde el diagnóstico médico presuntivo inicial (CD 513, Art. 45, verificado en el M6).");

  // ============ 18. EP VS EC ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.4 · Profesional o común"); title(s, "La diferencia es la causa, no la gravedad");
  tbl(s, ["Criterio", "Enfermedad profesional", "Enfermedad común"], [
    ["Causa", "Exposición a factores de riesgo del trabajo", "Sin relación causal con el trabajo"],
    ["Cobertura", "Seguro General de Riesgos del Trabajo (IESS)", "Seguro General de Salud Individual y Familiar"],
    ["Calificación", "La CVIRP comprueba la relación causa-efecto", "No requiere calificación de origen laboral"],
    ["Prestaciones", "Subsidio, indemnización o pensión", "Atención médica y subsidio por enfermedad"],
    ["Ejemplos", "Hipoacusia por ruido, silicosis, dermatitis por químicos", "Diabetes, gripe, apendicitis"]],
    { y: 1.75, colW: [2.2, 5.1, 4.85], rowH: [0.5, 0.65, 0.65, 0.65, 0.65, 0.7], fs: 12.5 });
  card(s, 0.6, 5.75, 12.15, 0.7, P.navy, 0.08);
  s.addText([{ text: "La clave: ", options: { bold: true, color: P.orange } }, { text: "la relación causa-efecto con el trabajo, comprobada con el análisis del puesto.", options: { color: P.white } }], { x: 0.85, y: 5.75, w: 11.7, h: 0.7, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tabla del 7.4 del material. Pregunta 10 de la evaluación: la diferencia esencial entre enfermedad profesional y común es la existencia de una relación causa-efecto con el trabajo (no la gravedad, el costo ni la edad).\nCaso límite para el debate: una lumbalgia en un bodeguero puede ser profesional (manejo manual de cargas) o común (hernia por otra causa). Lo decide el análisis del puesto y la historia laboral, no el diagnóstico por sí solo.\nPor qué importa al trabajador: si se califica como profesional, accede a las prestaciones del Seguro de Riesgos del Trabajo y a la garantía de estabilidad laboral (CD 513, Art. 21).");

  // ============ 19. LISTADO LEGAL ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.4 · El listado legal en Ecuador"); title(s, "Lista de referencia + calificación caso a caso");
  const lst = [["Lista de la OIT", "CD 513, Art. 6", "Se consideran profesionales las publicadas en la lista de enfermedades profesionales de la OIT."], ["Calificación de la CVIRP", "CD 513, Art. 6", "También las que determine la CVIRP, comprobando la relación causa-efecto con el informe técnico del Seguro de Riesgos del Trabajo."], ["Código del Trabajo y seguridad social", "D.E. 255, Art. 70", "El Reglamento suma las del Código del Trabajo y las que determinen las entidades del Sistema Nacional de Seguridad Social."]];
  lst.forEach(([t, a, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.95, 3.7, i === 1 ? P.navy : P.bone);
    s.addText(t, { x: x + 0.3, y: 1.95, w: 3.4, h: 0.75, fontFace: HF, bold: true, fontSize: 17, color: i === 1 ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(a, { x: x + 0.3, y: 2.75, w: 3.4, h: 0.35, fontFace: HF, bold: true, fontSize: 12, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 3.2, w: 3.4, h: 2.1, fontFace: BF, fontSize: 13, color: i === 1 ? P.white : P.coal, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.7, 12.15, 0.75, P.orange, 0.08);
  s.addText("Ecuador no tiene un listado nacional propio y cerrado: usa la lista de la OIT y la calificación caso a caso.", { x: 0.85, y: 5.7, w: 11.7, h: 0.75, fontFace: BF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("TEXTOS VERIFICADOS:\nCD 513, Art. 6, segundo inciso: «Se considerarán enfermedades profesionales u ocupacionales las publicadas en la lista de la Organización Internacional del Trabajo OIT, así como las que determinare la CVIRP para lo cual se deberá comprobar la relación causa-efecto entre el trabajo desempeñado y la enfermedad crónica resultante en el asegurado, a base del informe técnico del SGRT».\nD.E. 255, Art. 70: «se considerará enfermedades profesionales a aquellas que se encuentren determinadas en la lista de la Organización Internacional del Trabajo (OIT), el Código del Trabajo y aquellas determinadas por las entidades del Sistema Nacional de Seguridad Social».\nCVIRP = Comité de Valuación de Incapacidades y de Responsabilidad Patronal del IESS.\nLa lista de la OIT vigente como referencia es la revisada en 2010 (Recomendación 194, anexo actualizado).\nPregunta 3 de la evaluación: la lista de referencia es la de la OIT, más las que determine la CVIRP.");

  // ============ 20. GRANDES GRUPOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.4 · Grandes grupos"); title(s, "Seis grupos de enfermedades profesionales");
  const grp = [["FaAssistiveListeningSystems", "Agentes físicos", "Hipoacusia por ruido, vibraciones, temperaturas extremas, radiaciones"], ["FaFlask", "Agentes químicos", "Plomo, mercurio, solventes, plaguicidas; dermatitis de contacto"], ["FaVirus", "Agentes biológicos", "Infecciones en personal de salud y agrícola"], ["FaBone", "Musculoesqueléticas", "Lumbalgia, túnel carpiano, tendinitis"], ["FaLungs", "Respiratorias", "Silicosis, asbestosis, asma ocupacional"], ["FaBrain", "Trastornos mentales", "Asociados a factores psicosociales"]];
  grp.forEach(([k, t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.75 + row * 2.3;
    card(s, x, y, 3.95, 2.1, P.white);
    s.addImage({ data: ic[k], x: x + 0.3, y: y + 0.3, w: 0.6, h: 0.6 });
    s.addText(t, { x: x + 1.1, y: y + 0.25, w: 2.7, h: 0.7, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.3, y: y + 1.05, w: 3.4, h: 0.95, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  });
  source(s, "Agrupación según el esquema de la lista de la OIT, por agente o sistema afectado (material del módulo).");
  footer(s);
  s.addNotes("7.4 del material: siguiendo el esquema de la OIT, las enfermedades profesionales se agrupan según el agente o el sistema afectado.\nCORRECCIÓN: la versión anterior del material afirmaba que los trastornos musculoesqueléticos «concentran la mayor parte de las enfermedades profesionales calificadas en Ecuador» y que son «el grupo más prevalente». No se encontró una fuente estadística verificable para esa cifra, por eso se retiró. Puedes decir que son un grupo de alta prevalencia en la práctica y que eso explica el énfasis en la ergonomía (M5) y en la vigilancia del riesgo osteomuscular, sin dar porcentajes.\nTrastornos mentales: la lista de la OIT (2010) incluye el trastorno de estrés postraumático y abre la puerta a otros trastornos cuando se demuestra el vínculo con la exposición laboral.\nPregunta al grupo: ¿qué grupo esperarías encontrar en Industrias del Litoral S.A.? (físicos por el ruido de las prensas, respiratorios por el polvo y musculoesqueléticos en la bodega).");

  // ============ 21. PROCESO DE CALIFICACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.4 · Calificación ante el IESS"); title(s, "De la sospecha al dictamen: cinco pasos");
  const pc = [["Detección y aviso", "El médico ocupacional identifica el caso; aviso al IESS en 10 días desde el diagnóstico presuntivo"], ["Evaluación médica", "Médico de Riesgos del Trabajo valora el caso y la exposición"], ["Análisis del puesto", "Se estudia el puesto para probar la relación causa-efecto"], ["Dictamen de la CVIRP", "Califica el origen y el grado de incapacidad"], ["Prestaciones", "Subsidio, indemnización o pensión; eventual responsabilidad patronal"]];
  s.addShape(pres.shapes.LINE, { x: 0.9, y: 2.3, w: 11.6, h: 0, line: { color: P.orange, width: 3, endArrowType: "triangle" } });
  pc.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.45;
    badge(s, String(i + 1), x + 0.8, 1.95, 0.7, i === 3 ? P.orange : P.navy, i === 3 ? P.navy : P.white, 18);
    card(s, x, 2.95, 2.25, 2.9, i === 3 ? P.navy : P.bone);
    s.addText(t, { x: x + 0.2, y: 3.1, w: 1.9, h: 0.75, fontFace: HF, bold: true, fontSize: 14.5, color: i === 3 ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.2, y: 3.9, w: 1.9, h: 1.85, fontFace: BF, fontSize: 11.5, color: i === 3 ? "D6DCE4" : P.coal, margin: 0, valign: "top" });
  });
  source(s, "CD 513 (IESS): Art. 6 (causa-efecto), Art. 45 (aviso), Art. 56 (análisis de puesto) y Arts. 24 y 30 (CVIRP).");
  footer(s);
  s.addNotes("7.4 del material, con las bases verificadas en la CD 513:\n1) Aviso: Art. 45, término de diez (10) días desde el diagnóstico médico presuntivo inicial (verificado en el M6). Recuerda también el Art. 22: el aviso presentado después de tres años del siniestro no genera derecho a las prestaciones.\n2) Evaluación: el médico ocupacional de las unidades provinciales de Riesgos del Trabajo (el Art. 23 lo menciona como quien determina el diagnóstico inicial).\n3) Art. 56: las unidades de Riesgos del Trabajo pueden realizar el análisis de puesto de trabajo de las enfermedades profesionales.\n4) CVIRP: dictamina la incapacidad permanente parcial, total, absoluta o la recuperación (Arts. 24 y 30) y califica la enfermedad profesional (Art. 25, «calificación de la enfermedad profesional […] dictaminada por […] CVIRP»).\n5) Prestaciones según el dictamen.\nPregunta 4 de la evaluación: el órgano que califica las incapacidades y la responsabilidad patronal es la CVIRP.\nTu rol como profesional de SST: aportar al expediente la evaluación de riesgos y las mediciones del puesto (M3 y M4). Sin esa información, el análisis causa-efecto se debilita.");

  // ============ 22. INCAPACIDADES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.4 · Incapacidades y prestaciones"); title(s, "Qué recibe el trabajador según el dictamen");
  levels(s, [
    ["Temporal", "Incapacidad temporal (Art. 20)", "Subsidio desde el día siguiente y hasta 1 año (Art. 22); luego, pensión provisional de hasta 12 meses (Art. 24)", P.white, P.navy],
    ["Parcial", "Permanente parcial", "Indemnización global única, con tope de 100 salarios básicos unificados (Art. 32)", P.sky, P.white],
    ["Total", "Permanente total", "Pensión mensual del 80 % del promedio de aportación (Art. 34)", P.orange, P.navy],
    ["Absoluta", "Permanente absoluta", "Pensión: impide todo trabajo", P.navy, P.white]], 0.6, 1.75, 12.15, 0.82, 12.5, 2.0);
  card(s, 0.6, 5.35, 12.15, 1.1, P.white, 0.1);
  s.addImage({ data: ic.FaShieldAlt, x: 0.9, y: 5.6, w: 0.6, h: 0.6 });
  s.addText([{ text: "Estabilidad laboral (Art. 21):  ", options: { bold: true, color: P.orange } }, { text: "el empleador mantiene la relación laboral mientras el trabajador recibe el subsidio por incapacidad temporal y durante el año de pensión provisional.", options: { color: P.navy } }], { x: 1.75, y: 5.35, w: 10.8, h: 1.1, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("CD 513 (verificado):\nArt. 19: efectos de los siniestros: incapacidad temporal, permanente parcial, permanente total, permanente absoluta y muerte.\nArt. 20: incapacidad temporal: el trabajador está imposibilitado temporalmente de laborar y recibe atención médica, quirúrgica, hospitalaria o de rehabilitación; genera derecho a subsidio y a pensión provisional.\nArt. 21: garantía de estabilidad laboral durante el subsidio y el año de pensión provisional.\nArt. 22: subsidio desde el día siguiente, por el período que señale el médico tratante, hasta un (1) año.\nArt. 23: para el subsidio por enfermedad profesional se exigen al menos 6 aportaciones mensuales consecutivas previas al diagnóstico inicial (no se exige en accidente de trabajo).\nArt. 24: pensión provisional de hasta doce (12) meses; luego, nueva valoración y dictamen de la CVIRP.\nArt. 32: indemnización global única por incapacidad permanente parcial = porcentaje de incapacidad × promedio mensual de la remuneración de aportación del año anterior × 60, con límite de 100 salarios básicos unificados.\nArt. 34: incapacidad permanente total: pensión mensual del 80 % del promedio de la remuneración de aportación del último año (o de los 5 de mayor aportación, si es superior).\nPermanente absoluta: también da derecho a pensión; los porcentajes de esa pensión no se revisaron en esta edición, así que no los menciones.");

  // ============ 23. APTITUD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.5 · Aptitud médica para el trabajo"); title(s, "Cuatro categorías del FEMO (bloque L)");
  levels(s, [
    ["Apto", "Sin restricciones", "Desempeña su tarea habitual sin ninguna restricción física ni laboral", P.sky, P.white],
    ["En observación", "Bajo vigilancia médica", "Trabaja con controles programados hasta definir su aptitud", P.bone, P.navy],
    ["Con limitaciones", "Personales o laborales", "Laborales adaptativas (se adapta el entorno) o restrictivas (se prohíben tareas)", P.orange, P.navy],
    ["No apto", "Para ese puesto", "La tarea daña su salud o su salud le impide realizarla: se valora reubicar", P.navy, P.white]], 0.6, 1.7, 8.0, 0.98, 12, 2.25);
  card(s, 8.9, 1.7, 3.85, 4.15, P.navy);
  s.addText("APTITUD NO ES «ESTAR SANO»", { x: 9.15, y: 1.9, w: 3.4, h: 0.6, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 2, margin: 0, valign: "top" });
  s.addText("Es siempre relativa a un puesto concreto. Una persona con una condición crónica controlada puede ser apta; una sana puede no serlo para un puesto que exige lo que no tiene.", { x: 9.15, y: 2.55, w: 3.4, h: 3.2, fontFace: QF, italic: true, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  card(s, 0.6, 6.0, 12.15, 0.5, P.bone, 0.08);
  s.addText("El certificado comunica la categoría y las limitaciones, no el diagnóstico.", { x: 0.85, y: 6.0, w: 11.7, h: 0.5, fontFace: BF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.5 del material. En Ecuador, el FEMO (bloque L, «Aptitud médica para el trabajo») fija cuatro categorías oficiales:\n• Apto: puede desempeñar su tarea habitual sin ninguna restricción física ni laboral.\n• Apto en observación: puede desempeñar sus funciones habituales bajo vigilancia médica, hasta determinar su aptitud definitiva.\n• Apto con limitaciones: puede desempeñar su tarea con condicionantes. Las limitaciones pueden ser personales (cumplir indicaciones médicas) o laborales; estas últimas, adaptativas (adaptar el entorno) o restrictivas (prohibir tareas concretas).\n• No apto: el desempeño de la tarea implica problemas serios para su salud, o su salud le impide realizarla. Se valora la reubicación.\n(Las categorías vienen del material; el texto del FEMO no se volvió a cotejar en esta revisión.)\nRelación con la norma: el AM MDT-2024-196, Art. 6, num. 11 (obligaciones de los trabajadores) obliga a acatar las disposiciones del profesional médico sobre el cambio temporal o definitivo del puesto, tareas o actividades.\nPregunta 5 de la evaluación: «apto con limitaciones» obliga al empleador a implementar las limitaciones.");

  // ============ 24. RESTRICCIONES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.5 · Limitaciones y adaptaciones"); title(s, "La limitación que no se aplica no protege a nadie");
  card(s, 0.6, 1.75, 5.9, 4.7, P.white);
  sub(s, "Una limitación bien escrita es…", 0.9, 1.95, 5.3);
  ["Clara: dice qué no se hace", "Escrita en el certificado", "Verificable por el supervisor", "Implementada por el empleador"].forEach((t, i) => {
    const y = 2.5 + i * 0.6;
    s.addShape(pres.shapes.OVAL, { x: 0.9, y: y + 0.12, w: 0.22, h: 0.22, fill: { color: P.orange } });
    s.addText(t, { x: 1.3, y, w: 5.0, h: 0.46, fontFace: BF, fontSize: 14, color: P.coal, margin: 0, valign: "middle" });
  });
  s.addText("Ej.: no trabajo en altura · no levantar más de X kg · evitar un agente · no conducir", { x: 0.9, y: 5.05, w: 5.3, h: 1.2, fontFace: QF, italic: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
  card(s, 6.75, 1.75, 6.0, 2.85, P.navy);
  s.addImage({ data: ic.FaBan, x: 7.05, y: 2.0, w: 0.6, h: 0.6 });
  s.addText("«No trabajo en altura»… y sigue en el andamio", { x: 7.85, y: 1.95, w: 4.7, h: 0.75, fontFace: HF, bold: true, fontSize: 15, color: P.white, margin: 0, valign: "middle" });
  s.addText("Emitir la limitación y no aplicarla es una de las fallas más graves y frecuentes. Ante un siniestro, agrava la responsabilidad del empleador.", { x: 7.05, y: 2.85, w: 5.45, h: 1.6, fontFace: BF, fontSize: 13, color: "D6DCE4", margin: 0, valign: "top" });
  card(s, 6.75, 4.8, 6.0, 1.65, P.white);
  s.addText([{ text: "Referente internacional:  ", options: { bold: true, color: P.orange } }, { text: "«fitness for duty» equivale a aptitud. En EE. UU., la ADA exige ajustes razonables para que una persona con discapacidad pueda desempeñar el puesto.", options: { color: P.navy } }], { x: 7.0, y: 4.8, w: 5.55, h: 1.65, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.5 del material. Una restricción es una limitación específica que el trabajador debe respetar para desempeñarse con seguridad; debe ser clara, escrita y verificable, y el empleador tiene la obligación de implementarla.\nAlerta del material: si el médico determina «no trabajo en altura» y el trabajador sigue en el andamio, el certificado pierde todo sentido y la responsabilidad del empleador se agrava ante un eventual siniestro.\nBase relacionada: D.E. 255, Art. 15, num. 10: garantizar de manera específica la protección de grupos de atención prioritaria y/o en condición de vulnerabilidad. El trabajador, por su parte, debe acatar el cambio de puesto o de tareas que disponga el profesional médico (AM MDT-2024-196, Art. 6, num. 11).\nReferente internacional: la ADA (Americans with Disabilities Act) introduce el deber de ajustes razonables; ISO 45001 apunta en la misma dirección al exigir considerar las capacidades de los trabajadores en el diseño del trabajo.\nPregunta práctica: ¿quién en tu empresa recibe el certificado de aptitud y quién se asegura de que el supervisor conozca las limitaciones? Si nadie, ahí está la brecha.");


  // ============ 25. DIVISOR 03 ============
  s = divider("03", "Primeros auxilios y salud mental", "Los primeros minutos y la mente también cuentan", "d3", AI);
  s.addNotes("Bloque 03 (7.6 y 7.7 del material): principios de actuación (PAS), cadena de supervivencia, secuencia de soporte vital básico (BLS), emergencias frecuentes, botiquín y recursos mínimos; luego, salud mental ocupacional: estrés laboral, burnout y su abordaje.\nAVISO PARA EL GRUPO: este bloque es informativo. No reemplaza un curso práctico de primeros auxilios y RCP con instructor certificado y maniquí. Recomienda a los participantes certificarse y reentrenarse periódicamente.\nSi tienes un maniquí o un cojín firme, haz una demostración de compresiones de 2 minutos con un metrónomo a 110 por minuto.");

  // ============ 26. PAS ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "7.6 · Principios de actuación"); title(s, "PAS: el orden que salva dos vidas", { color: P.white });
  const pas = [["P", "Proteger", "Asegurar la escena: eliminar el peligro (energía, tráfico, químicos) para no ser la segunda víctima."], ["A", "Avisar", "Activar el sistema de emergencia (número local, brigada, servicio médico) con información clara."], ["S", "Socorrer", "Aplicar los primeros auxilios por prioridades: primero lo que amenaza la vida."]];
  pas.forEach(([l, t, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.75, 3.95, 3.9, i === 0 ? P.orange : P.coal);
    s.addText(l, { x: x + 0.3, y: 1.85, w: 1.5, h: 1.3, fontFace: HF, bold: true, fontSize: 72, color: i === 0 ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: 3.2, w: 3.4, h: 0.5, fontFace: HF, bold: true, fontSize: 20, color: i === 0 ? P.navy : P.white, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 3.75, w: 3.4, h: 1.8, fontFace: BF, fontSize: 13.5, color: i === 0 ? P.navy : P.gray, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.9, 12.15, 0.6, P.bone, 0.08);
  s.addText("Primeros auxilios: asistencia inmediata y provisional hasta que llegue el personal sanitario.", { x: 0.85, y: 5.9, w: 11.7, h: 0.6, fontFace: BF, bold: true, fontSize: 13.5, color: P.navy, margin: 0, valign: "middle" });
  footer(s, true);
  s.addNotes("7.6 del material. Los primeros auxilios son la asistencia inmediata y provisional que se presta a una persona accidentada o con una emergencia médica, antes de la llegada de personal sanitario profesional.\nPAS: Proteger, Avisar, Socorrer. El error más frecuente en la industria es saltarse la P: el compañero que entra a auxiliar a alguien electrocutado sin cortar la energía, o al que se desmayó dentro de un espacio confinado (M6: más del 60 % de las víctimas en espacios confinados fueron rescatistas potenciales, NIOSH 1986).\nPregunta al grupo: ¿cuál es el número de emergencia que se marca en tu planta y quién lo sabe? Si hay que buscarlo, ya se perdió tiempo.");

  // ============ 27. CADENA DE SUPERVIVENCIA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.6 · Cadena de supervivencia (AHA 2025)"); title(s, "Seis eslabones, rápido y en orden");
  const cad = [["Reconocer y pedir ayuda", "Activar emergencias"], ["RCP", "Compresiones y ventilaciones"], ["Desfibrilador", "Usar el DEA si está disponible"], ["Atención avanzada", "Equipo de rescate"], ["Cuidados posparo", "En el hospital"], ["Recuperación", "Apoyo al sobreviviente"]];
  cad.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.04;
    card(s, x, 1.9, 1.88, 2.9, i < 3 ? P.orange : P.bone);
    s.addText(String(i + 1), { x: x + 0.2, y: 2.0, w: 1.0, h: 0.8, fontFace: HF, bold: true, fontSize: 36, color: i < 3 ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.2, y: 2.85, w: 1.55, h: 0.95, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.2, y: 3.85, w: 1.55, h: 0.85, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  pill(s, "LOS TRES PRIMEROS ESLABONES DEPENDEN DE LA BRIGADA", 0.6, 5.0, 5.96);
  card(s, 0.6, 5.65, 12.15, 0.8, P.navy, 0.1);
  s.addText([{ text: "Cada minuto sin RCP ni desfibrilación ", options: { color: P.white } }, { text: "reduce la probabilidad de sobrevivir.", options: { bold: true, color: P.orange } }], { x: 0.9, y: 5.65, w: 11.6, h: 0.8, fontFace: BF, fontSize: 15, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("ACTUALIZACIÓN: la versión anterior del material usaba una cadena de cinco eslabones. Las guías de RCP y atención cardiovascular de emergencia de la American Heart Association publicadas en octubre de 2025 (Circulation) usan una sola cadena de supervivencia para adultos y niños, dentro o fuera del hospital, con seis eslabones: reconocer la emergencia y pedir ayuda; iniciar la RCP (compresiones y ventilaciones); usar un desfibrilador si está disponible; atención avanzada de rescate; cuidados posparo cardíaco; apoyo a la recuperación.\nFuente: AHA, «Guideline Highlights» 2025 y Parte 7 (Soporte vital básico del adulto), Circulation 2025;152(suppl 2).\nLos tres primeros eslabones son los que puede garantizar la empresa: personal capacitado, DEA accesible y protocolo de llamada. Por eso la brigada y el DEA son decisiones de gestión, no de medicina.\nPregunta 6 de la evaluación: tras reconocer el paro y activar emergencias, el siguiente eslabón crítico es la RCP temprana de calidad y la desfibrilación con DEA.");

  // ============ 28. BLS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.6 · Soporte vital básico (BLS)"); title(s, "La secuencia esencial ante un paro");
  const bls = [["Escena segura y respuesta", "Hablarle, estimularla"], ["No responde y no respira normal", "Activar emergencias y pedir un DEA"], ["Compresiones", "Centro del pecho; permitir la reexpansión completa"], ["30:2 si estás capacitado", "Si no, solo compresiones continuas"], ["DEA en cuanto llegue", "Encenderlo y seguir sus indicaciones de voz"], ["Continuar", "Hasta que responda o llegue ayuda avanzada"]];
  bls.forEach(([t, d], i) => {
    const y = 1.7 + i * 0.78;
    card(s, 0.6, y, 7.4, 0.68, P.white, 0.06);
    badge(s, String(i + 1), 0.75, y + 0.1, 0.48, P.orange, P.navy, 13);
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal, fontSize: 11 } }], { x: 1.4, y, w: 6.45, h: 0.68, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  const nums = [["100–120", "compresiones por minuto"], ["5–6 cm", "de profundidad en el adulto"], ["30:2", "compresiones : ventilaciones"]];
  nums.forEach(([v, t], i) => {
    const y = 1.7 + i * 1.57;
    card(s, 8.3, y, 4.45, 1.42, i === 0 ? P.navy : P.white);
    s.addText(v, { x: 8.55, y: y + 0.1, w: 4.0, h: 0.75, fontFace: HF, bold: true, fontSize: 34, color: P.orange, margin: 0, valign: "middle" });
    s.addText(t, { x: 8.55, y: y + 0.85, w: 4.0, h: 0.45, fontFace: BF, fontSize: 13, color: i === 0 ? P.white : P.navy, margin: 0 });
  });
  footer(s);
  s.addNotes("Secuencia del 7.6 del material: 1) verificar la seguridad de la escena y la respuesta de la víctima; 2) si no responde y no respira con normalidad, activar emergencias y pedir un DEA; 3) compresiones torácicas en el centro del pecho, 100 a 120 por minuto, 5 a 6 cm de profundidad, permitiendo la reexpansión completa; 4) 30:2 si se está capacitado; si no, RCP solo con las manos; 5) usar el DEA en cuanto esté disponible; 6) continuar hasta que la víctima responda, llegue ayuda avanzada o sea imposible continuar.\nVERIFICACIÓN: los valores 100–120/min, 5–6 cm y 30:2 son los de las guías AHA 2020 para el adulto. Las guías AHA 2025 se publicaron en octubre de 2025; en esta revisión se confirmó su nueva cadena de supervivencia, pero no se cotejó el texto de 2025 sobre frecuencia y profundidad. Si un participante pregunta, remítelo a la Parte 7 de las guías AHA 2025.\nDEMOSTRACIÓN (si tienes maniquí): 2 minutos de compresiones con metrónomo a 110/min. Que noten el cansancio: por eso se releva al compresor cada 2 minutos.\nReferente: OSHA 29 CFR 1910.151(b) exige personal adecuadamente entrenado en primeros auxilios cuando no hay un centro médico próximo.");

  // ============ 29. SÍ / NO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.6 · Emergencias frecuentes"); title(s, "Qué SÍ hacer y qué NO hacer");
  tbl(s, ["Situación", "SÍ", "NO"], [
    ["Paro cardiorrespiratorio", "Activar emergencias, RCP y DEA de inmediato", "Perder tiempo buscando pulso; interrumpir compresiones"],
    ["Hemorragia externa grave", "Presión directa firme; si se empapa, más gasas encima; torniquete si es masiva en extremidad", "Retirar el material empapado"],
    ["Atragantamiento total", "Compresiones abdominales mientras no tosa ni hable", "Introducir los dedos si no se ve el objeto"],
    ["Quemadura", "Enfriar con agua limpia a temperatura ambiente; cubrir con material limpio", "Pasta dental, hielo, reventar ampollas"],
    ["Sospecha de lesión de columna", "Inmovilizar y esperar ayuda avanzada", "Mover o sentar a la víctima salvo peligro inminente"],
    ["Convulsión", "Proteger la cabeza, retirar objetos, de lado al ceder", "Sujetar con fuerza o poner objetos en la boca"]],
    { y: 1.65, colW: [2.75, 5.0, 4.4], rowH: [0.45, 0.62, 0.82, 0.62, 0.7, 0.62, 0.62], fs: 11.5 });
  footer(s);
  s.addNotes("Tabla del 7.6 del material, corregida.\nCORRECCIÓN: en la fila de hemorragia, la versión anterior ponía «aplicar más encima» en la columna de lo que NO se hace. Lo correcto: NO retirar el material empapado (se arranca el coágulo) y SÍ colocar más gasas encima manteniendo la presión.\nOtros detalles del material: hemorragia: presión directa con material limpio, elevar el miembro; torniquete solo en hemorragias masivas de extremidades que no ceden. Atragantamiento: compresiones abdominales (maniobra de Heimlich) si la persona no puede toser ni hablar. Lesión de columna: no movilizar salvo peligro inminente.\nSIN VERIFICAR: el material indica enfriar las quemaduras «10–20 min». Las guías internacionales de primeros auxilios coinciden en enfriar con agua lo antes posible, pero no se cotejó la duración exacta en esta revisión; por eso la diapositiva no da minutos. Si preguntan, di «varios minutos, con agua corriente a temperatura ambiente, y buscar atención médica».");

  // ============ 30. BOTIQUÍN Y RECURSOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.6 · Recursos mínimos"); title(s, "El botiquín es un sistema, no una caja");
  rows(s, [["Botiquín", "Dimensionado por número de trabajadores y riesgos; revisión de caducidades; ubicación señalizada"], ["Personal capacitado", "Brigada de primeros auxilios con formación vigente y reentrenamiento"], ["DEA accesible", "Donde hay concurrencia significativa o riesgo cardiovascular"], ["Protocolos visibles", "Números de emergencia, rutas de evacuación y punto de encuentro"], ["Registro", "De cada atención: alimenta la investigación del evento (Módulo 8)"]], 0.6, 1.75, 12.15, 0.68, 2.8, 13.5, 0.12, P.white);
  card(s, 0.6, 5.85, 12.15, 0.6, P.navy, 0.08);
  s.addText([{ text: "Riesgo químico: ", options: { bold: true, color: P.orange } }, { text: "fichas de datos de seguridad y, cuando aplica, duchas y lavaojos.", options: { color: P.white } }], { x: 0.85, y: 5.85, w: 11.7, h: 0.6, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.6 del material: recursos mínimos en el lugar de trabajo (botiquín dotado y revisado; personal capacitado con formación vigente; DEA accesible; protocolos y números de emergencia visibles, rutas de evacuación y punto de encuentro; registro de la atención).\nConcepto clave del material: un botiquín útil se dimensiona según el número de trabajadores y los riesgos de la empresa, se revisa periódicamente (caducidades, reposición) y su ubicación es conocida y señalizada. Incluye material de curación (gasas, vendas, apósitos, esparadrapo), antisépticos, guantes y tijeras, y, según el riesgo, elementos específicos. Sin personal capacitado ni protocolo es solo una caja.\nReferente internacional (material): OSHA 29 CFR 1910.151 exige, en ausencia de un centro médico cercano, personal adecuadamente entrenado en primeros auxilios y suministros disponibles; 1910.151(c) exige instalaciones para lavado rápido de ojos y cuerpo donde haya exposición a materiales corrosivos.\nNo se citó un listado oficial ecuatoriano de contenido del botiquín: no se verificó en esta revisión.");

  // ============ 31. ESTRÉS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.7 · Estrés laboral"); title(s, "Cuando las exigencias superan los recursos");
  const mod = [["Demanda–control–apoyo", "Karasek y Theorell", "Lo más dañino combina altas demandas, bajo control sobre el propio trabajo y escaso apoyo social."], ["Esfuerzo–recompensa", "Siegrist", "El desequilibrio entre lo que la persona invierte y lo que recibe (salario, reconocimiento, estabilidad) genera estrés."]];
  mod.forEach(([t, a, d], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.75, 6.0, 2.75, i ? P.bone : P.navy);
    s.addText(t, { x: x + 0.35, y: 1.95, w: 5.3, h: 0.5, fontFace: HF, bold: true, fontSize: 19, color: i ? P.navy : P.white, margin: 0 });
    s.addText(a, { x: x + 0.35, y: 2.45, w: 5.3, h: 0.4, fontFace: QF, italic: true, fontSize: 15, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.35, y: 3.0, w: 5.3, h: 1.4, fontFace: BF, fontSize: 14, color: i ? P.coal : "D6DCE4", margin: 0, valign: "top" });
  });
  sub(s, "El estrés sostenido no es solo anímico: se asocia a…", 0.6, 4.75, 12.15);
  ["Hipertensión y trastornos cardiovasculares", "Alteraciones del sueño", "Ansiedad y depresión", "Más accidentes por pérdida de concentración"].forEach((t, i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 5.2, 2.9, 1.25, P.bone, 0.08);
    s.addText(t, { x: x + 0.2, y: 5.2, w: 2.5, h: 1.25, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("7.7 del material. Los factores psicosociales (carga de trabajo, control sobre las tareas, apoyo social, claridad de rol, seguridad en el empleo) influyen en el bienestar mental y, a través de él, en la salud física, la accidentalidad y la productividad.\nEl estrés laboral aparece cuando las exigencias del trabajo superan la capacidad o los recursos de la persona para afrontarlas.\nModelo demanda–control–apoyo: Robert Karasek (1979) propuso demanda–control; con Töres Theorell lo desarrolló en «Healthy Work» (1990); el apoyo social se añadió con Johnson y Hall (1988). Modelo esfuerzo–recompensa: Johannes Siegrist (1996).\nConexión con el M5 (factores psicosociales): aquí lo miramos desde la vigilancia de la salud, no desde la evaluación del riesgo.\nPregunta al grupo (sin pedir datos personales): ¿qué combinación de demanda y control ves en los puestos de bodega de tu empresa?");

  // ============ 32. BURNOUT ============
  s = concept("7.7 · Burnout", "Síndrome de desgaste profesional", "Burnout",
    "Respuesta a un estrés laboral crónico que no se ha gestionado con éxito. La OMS lo reconoce como un fenómeno ocupacional, no como una enfermedad médica.",
    "OMS, CIE-11, código QD85 · Maslach (modelo tridimensional)", { defH: 1.9, symSize: 32 });
  sub(s, "Las tres dimensiones de Maslach", RX, 1.7, RW);
  rows(s, [["Agotamiento emocional", "Sentirse exhausto, sin energía"], ["Despersonalización o cinismo", "Distancia y actitud negativa hacia el trabajo y las personas"], ["Baja realización personal", "Sensación de ineficacia"]], RX, 2.1, RW, 0.78, 2.9, 13);
  key(s, "el burnout se refiere al contexto laboral; no se usa para describir experiencias de otros ámbitos de la vida.", 4.85, 0.9);
  footer(s);
  s.addNotes("7.7 del material. Christina Maslach describe el burnout en tres dimensiones: agotamiento emocional, despersonalización o cinismo y baja realización personal (Maslach Burnout Inventory).\nCIE-11 (OMS), código QD85, en el capítulo «Factores que influyen en el estado de salud o el contacto con los servicios de salud»: «síndrome resultante del estrés crónico en el trabajo que no se ha manejado con éxito». La OMS aclara que se refiere específicamente al contexto laboral y que no está clasificado como una condición médica.\nPregunta 7 de la evaluación: las tres dimensiones son agotamiento emocional, despersonalización/cinismo y baja realización personal.\nAlerta del material (tema sensible): la salud mental está sujeta a estigma. Extremar la confidencialidad, evitar juicios y derivar a profesionales. La detección de un posible trastorno debe conducir a apoyo, nunca a sanción o discriminación.");

  // ============ 33. ABORDAJE Y NORMA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.7 · Abordaje"); title(s, "Primero la organización, después la persona");
  card(s, 0.6, 1.75, 5.95, 2.95, P.navy);
  s.addText("ORGANIZACIONALES · PRIORITARIAS", { x: 0.9, y: 1.95, w: 5.4, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText("Ajustar cargas · más control y autonomía · roles claros · mejor comunicación y liderazgo · pausas y descanso · desconexión", { x: 0.9, y: 2.35, w: 5.4, h: 2.2, fontFace: BF, fontSize: 14, color: P.white, margin: 0, valign: "top" });
  card(s, 6.8, 1.75, 5.95, 2.95, P.white);
  s.addText("INDIVIDUALES · COMPLEMENTARIAS", { x: 7.1, y: 1.95, w: 5.4, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText("Capacitación en gestión del estrés · apoyo psicológico · programas de bienestar · canales confidenciales de ayuda", { x: 7.1, y: 2.35, w: 5.4, h: 2.2, fontFace: BF, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
  card(s, 0.6, 4.9, 12.15, 1.55, P.white, 0.1);
  s.addImage({ data: ic.FaBalanceScale, x: 0.9, y: 5.35, w: 0.6, h: 0.6 });
  s.addText([{ text: "Ecuador: ", options: { bold: true, color: P.orange } }, { text: "el programa de prevención de riesgos psicosociales se registra en la plataforma del Ministerio del Trabajo, con vigencia de 12 meses (AM 196, Arts. 19 y 20).  ", options: { color: P.navy } }, { text: "Internacional: ", options: { bold: true, color: P.orange } }, { text: "ISO 45003:2021, guía para gestionar la salud y seguridad psicológica.", options: { color: P.navy } }], { x: 1.75, y: 4.9, w: 10.8, h: 1.55, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.7 del material: el abordaje eficaz de los riesgos psicosociales prioriza la intervención sobre la organización del trabajo (medidas colectivas, en el origen) por encima de las medidas centradas solo en el individuo. Además: evaluar el riesgo psicosocial con instrumentos validados y vigilar indicadores de salud mental y ausentismo.\nCORRECCIÓN de la base normativa: la versión anterior decía «el Ministerio del Trabajo ha establecido la obligación de implementar programas de prevención de riesgos psicosociales, con evaluación periódica del riesgo» sin citar norma. Base verificada: AM MDT-2024-196, Art. 19, lit. e: el empleador con más de 10 trabajadores registra en la plataforma el «Programa de prevención de riesgos psicosociales»; Art. 20: vigencia de 12 meses. La frase «con evaluación periódica del riesgo» se retiró porque no se verificó con esa redacción.\nISO 45003:2021: primera norma internacional con directrices para gestionar los riesgos psicosociales dentro de un sistema de gestión de SST; complementa a ISO 45001.\nConexión con el M5 (Ergonomía y factores psicosociales).");


  // ============ 34. DIVISOR 04 ============
  s = divider("04", "Indicadores de salud ocupacional", "Lo que no se mide no se mejora", "d4", AI);
  s.addNotes("Bloque 04 (7.8 del material): indicadores reactivos y proactivos; índice de frecuencia, índice de gravedad y tasa de riesgo según la CD 513, Art. 57; índice de incidencia (referencial); ausentismo; TRIR y DART de OSHA. Termina con un ejercicio de cálculo que prepara el caso práctico.\nTen a mano una calculadora o pide a los participantes que abran la del celular.");

  // ============ 35. REACTIVOS VS PROACTIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.8 · Dos tipos de indicadores"); title(s, "Mirar el retrovisor o mirar la carretera");
  const rp = [["Reactivos", "Miden el daño que ya ocurrió", "IF, IG, tasa de riesgo, ausentismo, enfermedades profesionales calificadas", "Cuantifican el impacto real", "Llegan tarde: el daño ya se produjo"], ["Proactivos", "Miden el esfuerzo preventivo", "% de inspecciones, % de capacitación cumplida, reportes de condiciones inseguras, cierre de acciones", "Permiten actuar antes del daño", "No garantizan por sí solos cero accidentes"]];
  rp.forEach(([t, st, e, v, l], i) => {
    const x = 0.6 + i * 6.15, dark = i === 0;
    card(s, x, 1.7, 6.0, 4.75, dark ? P.navy : P.bone);
    s.addImage({ data: dark ? ic.FaHeartbeatW : ic.FaChartLine, x: x + 0.35, y: 1.95, w: 0.6, h: 0.6 });
    s.addText(t, { x: x + 1.15, y: 1.9, w: 4.6, h: 0.7, fontFace: HF, bold: true, fontSize: 24, color: dark ? P.white : P.navy, margin: 0, valign: "middle" });
    s.addText(st, { x: x + 0.35, y: 2.75, w: 5.3, h: 0.45, fontFace: QF, italic: true, fontSize: 16, color: P.orange, margin: 0 });
    s.addText([{ text: "Ejemplos: ", options: { bold: true } }, { text: e, options: { breakLine: true } }, { text: " ", options: { breakLine: true } }, { text: "Ventaja: ", options: { bold: true } }, { text: v, options: { breakLine: true } }, { text: " ", options: { breakLine: true } }, { text: "Límite: ", options: { bold: true } }, { text: l }],
      { x: x + 0.35, y: 3.35, w: 5.3, h: 2.95, fontFace: BF, fontSize: 13.5, color: dark ? P.white : P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("7.8 del material. Indicadores reactivos: miden lo que ya ocurrió (accidentes, días perdidos). Proactivos: miden lo que se hace para prevenir (inspecciones, capacitaciones, reportes de condiciones inseguras, cierre de acciones correctivas).\nMetáfora del material: confiar solo en los reactivos es como conducir mirando el espejo retrovisor. Un tablero equilibrado combina ambos: los reactivos dicen dónde dolió y los proactivos qué se está haciendo para que no vuelva a doler. La meta de largo plazo: que los proactivos crezcan mientras los reactivos disminuyen.\nNorma: la CD 513, Art. 57, exige remitir al IESS los índices reactivos (IF, IG y TR) cada año. Los proactivos los define la propia empresa en su sistema de gestión.");

  // ============ 36. IF ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.8 · Índice de frecuencia"); title(s, "IF: cuántas veces ocurre");
  formula(s, "CD 513 (IESS), ART. 57", "IF = N.º de lesiones × 200.000 / horas hombre-mujer trabajadas", 0.6, 1.7, 12.15, 1.35, true, 24);
  rows(s, [["N.º de lesiones", "Accidentes y enfermedades profesionales que requieren atención médica de más de una jornada, en el período"], ["Horas trabajadas", "Total de horas hombre/mujer trabajadas en la organización en el año"], ["200.000", "Equivale a 100 trabajadores durante un año; es la misma base que usa OSHA"]], 0.6, 3.3, 12.15, 0.72, 2.6, 13.5, 0.12, P.white);
  card(s, 0.6, 5.85, 12.15, 0.6, P.orange, 0.08);
  s.addText("La OIT usa 1.000.000 de horas: indica siempre la base. En el reporte al IESS se usa 200.000.", { x: 0.85, y: 5.85, w: 11.7, h: 0.6, fontFace: BF, bold: true, fontSize: 13.5, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("CD 513, Art. 57, lit. a (verificado): «IF = # Lesiones x 200.000 / # H H/M trabajadas. Donde: # Lesiones = Número de accidentes y enfermedades profesionales u ocupacionales que requieran atención médica (que demande más de una jornada diaria de trabajo), en el período. # H H/M trabajadas = Total de horas hombre/mujer trabajadas en la organización en determinado período anual».\nCORRECCIÓN respecto a la versión anterior del material: decía «número de accidentes con lesión». La CD 513 cuenta accidentes Y enfermedades profesionales, siempre que demanden más de una jornada de atención.\nBase: la CD 513 fija 200.000 (aprox. 100 trabajadores × 40 h × 50 semanas). La convención de la OIT para las estadísticas de lesiones profesionales es por 1.000.000 de horas trabajadas. Cuando compares con otra empresa o país, verifica la base.\nPregunta 8 de la evaluación: el IF relaciona el número de lesiones con las horas hombre trabajadas (por una constante K).");

  // ============ 37. IG ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.8 · Índice de gravedad"); title(s, "IG: qué tan graves son");
  formula(s, "CD 513 (IESS), ART. 57", "IG = N.º de días perdidos × 200.000 / horas trabajadas", 0.6, 1.7, 6.6, 1.55, true, 20);
  card(s, 0.6, 3.45, 6.6, 3.0, P.bone);
  s.addText("DÍAS PERDIDOS =", { x: 0.9, y: 3.65, w: 6.0, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText([{ text: "Días de cargo ", options: { bold: true, color: P.navy } }, { text: "según la tabla del Art. 57 (incapacidades permanentes y muerte)", options: { color: P.coal, breakLine: true } }, { text: "+", options: { bold: true, color: P.orange, fontSize: 20, breakLine: true } }, { text: "Días reales de ausencia ", options: { bold: true, color: P.navy } }, { text: "en los casos de incapacidad temporal", options: { color: P.coal } }], { x: 0.9, y: 4.05, w: 6.0, h: 2.3, fontFace: BF, fontSize: 14, margin: 0, valign: "top" });
  tbl(s, ["Naturaleza de la lesión", "Días de cargo"], [
    ["Muerte", "6.000"], ["Incapacidad permanente absoluta", "6.000"], ["Incapacidad permanente total", "4.500"], ["Pérdida del brazo por encima del codo", "4.500"], ["Pérdida de la mano", "3.000"], ["Pérdida del pulgar", "600"], ["Pérdida de un dedo cualquiera", "300"]],
    { x: 7.45, y: 1.7, w: 5.3, colW: [3.75, 1.55], rowH: 0.52, fs: 12, hs: 12 });
  source(s, "Extracto de la tabla de días de cargo de la CD 513, Art. 57 (la tabla completa incluye dedos, piernas, pies, ojos y oídos).");
  footer(s);
  s.addNotes("CD 513, Art. 57, lit. b (verificado): «IG = # días perdidos x 200.000 / # H H/M trabajadas. Donde: # Días perdidos = Tiempo perdido por las lesiones (días de cargo según la tabla, más los días actuales de ausentismo en los casos de incapacidad temporal)».\nCORRECCIÓN respecto a la versión anterior del material: decía que los cargos por incapacidades permanentes se suman «en algunos esquemas». En Ecuador es obligatorio: la CD 513 los incluye en el cálculo.\nTabla de días de cargo (extracto verificado): muerte 6.000; incapacidad permanente absoluta 6.000; incapacidad permanente total 4.500; pérdida del brazo por encima del codo 4.500; por el codo o debajo 3.600; pérdida de la mano 3.000; pulgar 600; un dedo cualquiera 300; dos dedos 750; pierna por encima de la rodilla 4.500; por la rodilla o debajo 3.000. Es la misma lógica de la norma estadounidense ANSI Z16.1.\nConsecuencia práctica: un solo accidente mortal suma 6.000 días y dispara el IG de una empresa mediana durante años de comparación.");

  // ============ 38. TR + EJEMPLO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.8 · Tasa de riesgo y ejemplo resuelto"); title(s, "TR: cuánto cuesta cada lesión");
  formula(s, "CD 513, ART. 57, LIT. C", "TR = días perdidos / N.º de lesiones  =  IG / IF", 0.6, 1.7, 12.15, 1.2, true, 22);
  s.addText("Ejemplo: 4 lesiones, 60 días perdidos, 400.000 horas trabajadas en el año", { x: 0.6, y: 3.1, w: 12.15, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0 });
  const ej = [["IF", "(4 × 200.000) / 400.000", "2,0", "2 lesiones por cada 200.000 horas"], ["IG", "(60 × 200.000) / 400.000", "30", "30 días perdidos por cada 200.000 horas"], ["TR", "60 / 4", "15", "Cada lesión costó en promedio 15 días"]];
  ej.forEach(([k, c, r, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 3.65, 3.95, 2.8, i === 2 ? P.orange : P.white);
    s.addText(k, { x: x + 0.3, y: 3.8, w: 1.5, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: i === 2 ? P.navy : P.orange, margin: 0 });
    s.addText(r, { x: x + 1.7, y: 3.75, w: 2.0, h: 0.85, fontFace: HF, bold: true, fontSize: 40, color: P.navy, margin: 0, align: "right", valign: "middle" });
    s.addText(c, { x: x + 0.3, y: 4.75, w: 3.4, h: 0.4, fontFace: BF, fontSize: 13, color: P.coal, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 5.25, w: 3.4, h: 1.05, fontFace: QF, italic: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("CD 513, Art. 57, lit. c (verificado): «TR = # días perdidos / # lesiones», o bien «TR = IG/IF». El reporte de los tres índices se remite al Seguro General de Riesgos del Trabajo durante el mes de enero de cada año.\nEjemplo resuelto del material (cálculos comprobados): IF = (4 × 200.000) / 400.000 = 2,0; IG = (60 × 200.000) / 400.000 = 30; TR = 60 / 4 = 15 (o 30 / 2,0 = 15).\nInterpretación: el IF dice cuántas veces; el IG, cuánto daño; la TR, cuán grave es en promedio cada lesión. Una empresa puede tener IF bajo y TR alta: pocos accidentes, pero graves.\nEJERCICIO RÁPIDO (pregunta 9 de la evaluación): 5 lesiones en 500.000 horas → IF = (5 × 200.000) / 500.000 = 2,0. Pídelo en el chat antes de mostrar la respuesta.");

  // ============ 39. AUSENTISMO E II ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.8 · Ausentismo e incidencia"); title(s, "Dos indicadores complementarios");
  formula(s, "TASA DE AUSENTISMO", "% = horas o jornadas perdidas / programadas × 100", 0.6, 1.7, 6.0, 1.6, true, 18);
  s.addText("Puede desagregarse por causa: enfermedad común, enfermedad profesional, accidente, permisos. El ausentismo por causa médica es un termómetro de la salud del colectivo.", { x: 0.6, y: 3.5, w: 6.0, h: 1.6, fontFace: BF, fontSize: 13.5, color: P.coal, margin: 0, valign: "top" });
  formula(s, "ÍNDICE DE INCIDENCIA (II)", "II = N.º de accidentes × 100 / promedio de trabajadores", 6.75, 1.7, 6.0, 1.6, false, 18);
  s.addText("Accidentes por cada 100 trabajadores. Útil cuando no se dispone de las horas trabajadas (obras, cuadrillas).", { x: 6.75, y: 3.5, w: 6.0, h: 1.6, fontFace: BF, fontSize: 13.5, color: P.coal, margin: 0, valign: "top" });
  card(s, 0.6, 5.35, 12.15, 1.1, P.bone, 0.1);
  s.addText([{ text: "Ojo: ", options: { bold: true, color: P.orange } }, { text: "ni el ausentismo ni el II forman parte del reporte de la CD 513. Son indicadores de gestión interna; al IESS se reportan IF, IG y TR.", options: { color: P.navy } }], { x: 0.85, y: 5.35, w: 11.7, h: 1.1, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.8 del material. Ausentismo: proporción del tiempo de trabajo programado que se pierde por ausencias (por cualquier causa). Ejemplo del glosario: si de 10.000 horas programadas se pierden 300, la tasa es 3 %.\nÍndice de incidencia: accidentes por cada 100 trabajadores expuestos; útil cuando no se dispone de las horas trabajadas.\nCAMBIO DE SIGLA: la versión anterior del material lo llamaba «IA». Se cambió a «II» para no confundirlo con inteligencia artificial, y porque no es un índice normativo en Ecuador (la CD 513 no lo define). Preséntalo como referencia de gestión.\nAusentismo e II son indicadores reactivos, igual que IF, IG y TR.");

  // ============ 40. OSHA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "7.8 · Referente internacional"); title(s, "Los indicadores de OSHA y el uso correcto", { color: P.white });
  const os = [["TRIR", "Total Recordable Incident Rate", "Casos registrables × 200.000 / horas trabajadas. Análogo al IF."], ["DART", "Days Away, Restricted or Transferred", "Solo los casos con días fuera del trabajo, tareas restringidas o transferencia."]];
  os.forEach(([t, st, d], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.7, 6.0, 2.6, P.coal);
    s.addText(t, { x: x + 0.35, y: 1.85, w: 5.3, h: 0.7, fontFace: HF, bold: true, fontSize: 32, color: P.orange, margin: 0, valign: "middle" });
    s.addText(st, { x: x + 0.35, y: 2.55, w: 5.3, h: 0.4, fontFace: QF, italic: true, fontSize: 14, color: P.gray, margin: 0 });
    s.addText(d, { x: x + 0.35, y: 3.05, w: 5.3, h: 1.15, fontFace: BF, fontSize: 13.5, color: P.white, margin: 0, valign: "top" });
  });
  card(s, 0.6, 4.6, 12.15, 1.85, P.orange);
  s.addText("Medir para decidir, no para castigar", { x: 0.9, y: 4.75, w: 11.6, h: 0.55, fontFace: HF, bold: true, fontSize: 20, color: P.navy, margin: 0 });
  s.addText("Si reportar un accidente se castiga, los accidentes dejan de reportarse y el indicador mejora mientras la realidad empeora.", { x: 0.9, y: 5.35, w: 11.6, h: 0.95, fontFace: BF, fontSize: 14.5, color: P.navy, margin: 0, valign: "top" });
  footer(s, true);
  s.addNotes("Referente internacional del 7.8 del material. OSHA: TRIR = (casos registrables × 200.000) / horas trabajadas; DART rate = casos con días fuera del trabajo, restricción o transferencia × 200.000 / horas trabajadas. La base de 200.000 horas permite comparar empresas de distinto tamaño. Los criterios de «caso registrable» están en 29 CFR 1904.\nImportante del material: los indicadores son una herramienta de gestión, no de sanción. Un uso punitivo lleva al subregistro: si reportar se castiga, los accidentes dejan de reportarse y se pierde la información. La cultura correcta premia el reporte y usa los datos para prevenir.\nPregunta al grupo: ¿en tu empresa se paga un bono por «cero accidentes»? ¿Qué efecto puede tener en el reporte de casi-accidentes?");

  // ============ 41. COMPARATIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Comparativa normativa"); title(s, "Ecuador frente a los referentes internacionales");
  tbl(s, ["Tema", "Ecuador", "Referentes internacionales"], [
    ["Vigilancia médica", "Exámenes de inicio, periódicos, reintegro y retiro, sin costo (AM 196, Art. 4); FEMO (AM MSP 00025-2025)", "OSHA: vigilancia por norma de exposición · ISO 45001"],
    ["Enfermedad profesional", "Lista OIT + calificación de la CVIRP (CD 513, Art. 6; D.E. 255, Art. 70)", "Lista de enfermedades profesionales de la OIT (2010)"],
    ["Aptitud", "Cuatro categorías del FEMO (bloque L)", "«Fitness for duty»; ADA: ajustes razonables"],
    ["Primeros auxilios", "Brigadas y planes de emergencia (AM 196, Art. 4)", "OSHA 1910.151 · guías AHA 2025"],
    ["Psicosocial", "Programa registrado, vigencia 12 meses (AM 196, Arts. 19–20)", "ISO 45003:2021 · CIE-11 (burnout, QD85)"],
    ["Indicadores", "IF, IG y TR con base 200.000, reporte anual en enero (CD 513, Art. 57)", "OSHA: TRIR y DART (base 200.000) · OIT: 1.000.000"]],
    { y: 1.65, colW: [2.3, 5.6, 4.25], rowH: [0.45, 0.78, 0.7, 0.55, 0.62, 0.62, 0.7], fs: 11.5 });
  footer(s);
  s.addNotes("Síntesis del módulo, con las bases verificadas en esta revisión: D.E. 255 (Arts. 15 y 70); AM MDT-2024-196 (Art. 4, nums. 8 y 12; Art. 6, num. 11; Arts. 19 y 20); CD 513 (Arts. 6, 19 a 25, 30, 32, 34, 45, 56 y 57).\nDatos tomados del material sin recotejar en esta edición: Acuerdo Ministerial 00025-2025 del MSP (FEMO) y sus categorías de aptitud.\nAM 196, Art. 4, num. 8: planes de emergencia y contingencia con simulacros al menos una vez al año (verificado en el M6).\nCódigo del Trabajo: el material lo citaba en general (Título IV, Riesgos del Trabajo); no se verificaron artículos concretos para este módulo, por eso no se citan.");

  // ============ 42. CASO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 40 min"); title(s, "Caso: vigilancia de la salud en Industrias del Litoral S.A.", { w: 12.15, size: 25 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 4.6, h: 3.45 });
  credit(s, AI, 0.6, 4.8, 4.6);
  const ctx = [["45", "trabajadores; nunca se hicieron exámenes ocupacionales"], ["6", "lesiones y 90 días perdidos en el último año"], ["90.000", "horas trabajadas en el año"], ["3", "con dificultad para oír; quejas lumbares en bodega"]];
  ctx.forEach(([v, t], i) => {
    const y = 5.2 + i * 0.34;
    s.addText([{ text: v + "  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 0.6, y, w: 4.6, h: 0.32, fontFace: BF, fontSize: 10.5, margin: 0, valign: "middle" });
  });
  const qs = ["Programa de exámenes: tipos de evaluación y pruebas dirigidas para el área de corte y prensas (ruido y polvo) y para la bodega (cargas).", "Marco legal: ¿en qué instrumento se documentan los exámenes y qué norma los hace obligatorios?", "Sospecha de enfermedad profesional (hipoacusia y lumbalgia): ¿qué haces y quién califica ante el IESS?", "Calcula IF, IG y TR con base 200.000 e interpreta. Propón una medida organizacional y una individual de salud mental."];
  qs.forEach((q, i) => {
    const y = 1.6 + i * 1.13;
    card(s, 5.5, y, 7.25, 1.0, i % 2 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), 5.7, y + 0.23, 0.55, P.orange, P.navy, 15);
    s.addText(q, { x: 6.45, y, w: 6.15, h: 1.0, fontFace: BF, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 5.5, 6.15, 7.25, 0.5, P.navy, 0.08);
  s.addText([{ text: "Rol: ", options: { bold: true, color: P.orange } }, { text: "usted acaba de ser contratado como responsable de SST", options: { color: P.white } }], { x: 5.7, y: 6.15, w: 6.9, h: 0.5, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo en esta sesión: 25 min de trabajo en grupos + 15 min de puesta en común. La entrega escrita queda como tarea.\nContexto (empresa ficticia: Industrias del Litoral S.A., manufactura ligera): 45 trabajadores. En el área de corte y prensas hay exposición a ruido y a polvo; en la bodega, manipulación manual de cargas. La empresa nunca ha realizado exámenes ocupacionales. En el último año se registraron 6 lesiones que requirieron atención médica de más de una jornada y 90 días perdidos (todas incapacidades temporales, sin días de cargo), con 90.000 horas trabajadas. Tres trabajadores de corte y prensas refieren dificultad para oír, y en la bodega hay quejas reiteradas de dolor lumbar. Usted acaba de ser contratado como responsable de SST.\nPAUTA DE SOLUCIÓN (no la proyectes; guía la discusión):\n1) Evaluación de inicio (línea base) para quien ingrese y, para el personal actual, una primera evaluación periódica completa; luego periódica al menos anual. Corte y prensas: audiometría y espirometría. Bodega: evaluación osteomuscular dirigida. Reintegro y retiro cuando corresponda.\n2) Todo se documenta en el FEMO (AM 00025-2025 del MSP). Obligatoriedad: AM MDT-2024-196, Art. 4, num. 12 (sin costo para el trabajador) y D.E. 255, Art. 15, num. 4; registro de la vigilancia de la salud en la plataforma (AM 196, Arts. 19 y 20, 12 meses).\n3) Evaluación por el médico ocupacional; aviso al IESS en 10 días desde el diagnóstico presuntivo (CD 513, Art. 45); evaluación del médico de Riesgos del Trabajo; análisis del puesto (mediciones de ruido y evaluación ergonómica de los Módulos 4 y 5) para probar la relación causa-efecto; calificación por la CVIRP (lista OIT + CD 513, Art. 6). En paralelo: controlar el ruido y el manejo de cargas (no esperar el dictamen).\n4) IF = (6 × 200.000) / 90.000 ≈ 13,3; IG = (90 × 200.000) / 90.000 = 200; TR = 90 / 6 = 15. Interpretación: accidentes frecuentes para el tamaño de la empresa y de gravedad media (15 días por lesión). Se reportan al IESS en enero.\n5) Organizacional: rotación de tareas y pausas en bodega, ayudas mecánicas para reducir la carga. Individual: capacitación en manejo de cargas y en gestión del estrés.");

  // ============ 43. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["La medicina del trabajo es preventiva y poblacional", "Exámenes de inicio, periódicos, reintegro y retiro: sin costo y en el FEMO", "Enfermedad profesional: crónica y con relación causa-efecto; la califica la CVIRP", "«Apto con limitaciones» obliga a aplicar las limitaciones", "RCP y DEA en los primeros minutos: la brigada es una decisión de gestión", "IF, IG y TR con base 200.000: medir para decidir, no para castigar"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 13.5, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del material, corregido: 1) La medicina del trabajo es preventiva y poblacional. 2) Las evaluaciones médicas ocupacionales (inicio, periódica al menos anual, reintegro —incluido el cambio de ocupación— y retiro) son obligatorias, gratuitas, confidenciales y dirigidas a los riesgos del puesto; se documentan en el FEMO (AM 00025-2025 del MSP); la obligatoriedad se ancla en el D.E. 255, Art. 15 y el AM MDT-2024-196, Art. 4, num. 12. 3) La historia clínica ocupacional es confidencial; la vigilancia epidemiológica analiza a la población. 4) La enfermedad profesional es una afección crónica con relación causal con el trabajo; Ecuador usa la lista de la OIT y la calificación de la CVIRP (CD 513, Art. 6). 5) La aptitud es relativa al puesto; «apto con limitaciones» obliga a implementar las limitaciones. 6) Primeros auxilios y BLS: cadena de supervivencia AHA 2025, RCP y DEA. 7) Salud mental: priorizar medidas organizacionales; ISO 45003:2021 y CIE-11. 8) Indicadores: IF, IG y TR (CD 513, Art. 57), para gestionar, nunca para sancionar.\nCierre del bloque: pide a cada participante una acción concreta que aplicará esta semana (por ejemplo, revisar si la batería de exámenes de su empresa corresponde a los riesgos).");

  // ============ 44. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 7 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Medicina del trabajo", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 8"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo. Normativa ecuatoriana: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo (Arts. 3, 15 y 70); AM MDT-2024-196 (Art. 4, nums. 8 y 12; Art. 6, num. 11; Arts. 19 y 20); Ministerio de Salud Pública, Acuerdo Ministerial 00025-2025 (FEMO, instructivo y anexos); IESS, Resolución CD 513 (Arts. 6, 19 a 25, 30, 32, 34, 45, 56 y 57); Comunidad Andina, Decisión 584 y Resolución 957. Internacional: OIT, lista de enfermedades profesionales (revisión 2010); OMS, CIE-11 (QD85); ISO 45001:2018 e ISO 45003:2021; OSHA 29 CFR 1904, 1910.95, 1910.151 y 1910.1020; AHA, Guías de RCP y atención cardiovascular de emergencia 2025. Bibliografía: Karasek y Theorell (1990); Siegrist (1996); Maslach (Maslach Burnout Inventory).\nRecuerda a los participantes: la evaluación se rinde en la plataforma (10 preguntas, mínimo 7/10). El certificado del curso es propio y no está avalado por el Ministerio del Trabajo.");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_07_Medicina_del_trabajo.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
