// Módulo 5 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 5 — Ergonomía y factores psicosociales";


  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/E1.png", 5.933, 7.5, "centre", 900),
    d1: await photo("canva/E2.png", 6.0, 7.5, "centre", 960),
    d2: await photo("canva/E3.png", 6.0, 7.5, "centre", 960),
    d3: await photo("canva/E4.png", 6.0, 7.5, "centre", 960),
    d4: await photo("canva/E5.png", 6.0, 7.5, "centre", 960),
    caseImg: await photo("canva/E6.png", 4.6, 3.45),
  };
  const ic = {};
  const need = {
    FaRulerCombined: P.orange, FaChair: P.orange, FaBoxOpen: P.orange, FaSyncAlt: P.orange, FaBrain: P.orange, FaUsers: P.orange, FaClipboardCheck: P.orange,
    FaTools: P.orange, FaQuoteLeft: P.orange, FaArrowRight: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaCalculator: P.orange, FaLightbulb: P.orange,
    FaBalanceScale: P.orange, FaExclamationTriangle: P.orange, FaBan: P.orange, FaHeartbeat: P.orange, FaLock: P.orange,
    FaCheck: P.navy, FaChild: P.navy, FaWalking: P.navy, FaDesktop: P.navy, FaBed: P.navy, FaClock: P.navy, FaVolumeUp: P.navy, FaThermometerHalf: P.navy,
    FaWaveSquare: P.navy, FaShieldAlt: P.navy, FaUserShield: P.navy, FaSearch: P.navy, FaChartBar: P.navy, FaUserMd: P.navy, FaHome: P.navy, FaIndustry: P.navy,
    FaComments: P.navy, FaDumbbell: P.navy, FaStopwatch: P.navy, FaWeightHanging: P.navy, FaEye: P.navy, FaCogs: P.navy, FaSitemap: P.navy, FaUserTie: P.navy,
    FaTasks: P.navy, FaHandHoldingHeart: P.navy, FaBookOpen: P.navy, FaPeopleCarry: P.navy, FaUserClock: P.navy, FaMoon: P.navy, FaHandsHelping: P.navy,
    FaUserFriends: P.navy, FaLayerGroup: P.navy, FaGavel: P.navy, FaSlidersH: P.navy, FaLightbulbN: null,
  };
  delete need.FaLightbulbN;
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaBrainW = await icon("FaBrain", P.white);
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
  // escala de niveles: filas con color, rango y acción
  const levels = (s, rows, x, y, w, rh = 0.62, fs = 12) => {
    rows.forEach(([r, lvl, act, c, tc], i) => {
      const yy = y + i * (rh + 0.08);
      card(s, x, yy, w, rh, c, 0.06);
      s.addText(r, { x: x + 0.2, y: yy, w: 1.3, h: rh, fontFace: HF, bold: true, fontSize: fs + 4, color: tc, margin: 0, valign: "middle" });
      s.addText([{ text: lvl, options: { bold: true, fontFace: HF, breakLine: true } }, { text: act }], { x: x + 1.55, y: yy, w: w - 1.7, h: rh, fontFace: BF, fontSize: fs, color: tc, margin: 0, valign: "middle" });
    });
  };

  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, AI, 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 05", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Ergonomía y factores psicosociales", { x: 0.6, y: 2.95, w: 6.7, h: 1.4, fontFace: HF, bold: true, fontSize: 36, color: P.white, margin: 0, valign: "top" });
  s.addText("bienestar, carga de trabajo y salud mental", { x: 0.6, y: 4.35, w: 6.7, h: 0.5, fontFace: QF, italic: true, fontSize: 21, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.0, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "4 horas", options: { bold: true, color: P.white } }, { text: "   ·   D.E. 255 · AM 196 · CD 513 · ISO 45001 · NIOSH · CoPsoQ", options: { color: P.gray } }],
    { x: 0.6, y: 5.25, w: 6.7, h: 0.4, fontFace: BF, fontSize: 11.5, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 5: Ergonomía y factores psicosociales. 4 horas, 8 subtemas (del 0 al 7), un caso práctico (línea de ensamblaje manual) y una evaluación de 10 preguntas (aprobación 7/10) que se rinde en la plataforma.\nIdea fuerza (Introducción del material): la ergonomía y los factores psicosociales son dos de los campos más dinámicos de la SST. A diferencia de los riesgos físicos tradicionales —ruido, temperatura, sustancias químicas—, los riesgos ergonómicos y psicosociales suelen ser invisibles, acumulativos y subestimados, tanto por los empleadores como por los propios trabajadores.\nMarco: el D.E. 255 (2024) obliga al empleador a identificar, evaluar y controlar los riesgos laborales (Art. 15, num. 2) y define expresamente los riesgos ergonómicos (Art. 45) y psicosociales (Art. 46). El Anexo 3 (AM MDT-2024-196), que lo desarrolla, regula la ergonomía (Arts. 19 a 27) y los riesgos psicosociales (Art. 28). Referentes internacionales: ISO 45001:2018, NIOSH y OSHA.\nEste módulo desmitifica la idea de que el profesional de SST solo observa y registra: aprenderás a aplicar métodos validados —RULA, REBA, ecuación NIOSH, CoPsoQ-istas21— para identificar exposiciones reales, cuantificar el riesgo y proponer intervenciones concretas.\n\nREPASO DEL M4 (2 min): ¿qué unidad expresa la carga térmica? (WBGT). Hoy veremos que el calor, el ruido y la iluminación también cambian la carga física y mental del trabajo.");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Del cuerpo a la organización del trabajo");
  const ruta = [["FaRulerCombined", "0", "Conceptos y escalas"], ["FaLightbulb", "1", "Ergonomía ocupacional"], ["FaBoxOpen", "2", "Ergonomía física"], ["FaCalculator", "3", "RULA, REBA y NIOSH"], ["FaBrain", "4", "Ergonomía cognitiva y ambiental"], ["FaUsers", "5", "Factores psicosociales"], ["FaClipboardCheck", "6", "Evaluación psicosocial"], ["FaTools", "7", "Medidas de intervención"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.53;
    card(s, x, 2.0, 1.4, 3.2, P.white);
    s.addText(num, { x: x + 0.18, y: 2.2, w: 1.1, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.18, y: 2.9, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.18, y: 3.7, w: 1.15, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "evaluación ergonómica y psicosocial de una línea de ensamblaje  ·  evaluación de 10 preguntas en la plataforma (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (4 h = 240 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M4, objetivos y rompehielos (10 min)\n0:10 Bloque 01 · Conceptos y escalas (una diapositiva por concepto: qué es y cómo se mide) + referencia rápida (40 min)\n0:50 Bloque 02 · Ergonomía: concepto, marco en Ecuador, posturas, manipulación de cargas, movimientos repetitivos, RULA, REBA, ecuación NIOSH, ergonomía cognitiva y ambiental + dinámica «Calcula el LI» (65 min)\n1:55 PAUSA ACTIVA (10 min) — aprovecha para hacer con el grupo una pausa activa de cuello, hombros y muñecas: es parte del contenido.\n2:05 Bloque 03 · Factores psicosociales: definición, clasificación, efectos, CoPsoQ-istas21, proceso de evaluación y Art. 28 del Anexo 3 (40 min)\n2:45 Bloque 04 · Intervención: jerarquía de controles, diseño del puesto, intervención psicosocial y comparativa (25 min)\n3:10 Caso práctico: línea de ensamblaje (25 min de trabajo + 15 de puesta en común)\n3:50 Puntos clave y cierre (10 min)\nLa evaluación (10 preguntas) se rinde en la plataforma al terminar la sesión. La entrega escrita del caso (máximo 2 páginas) queda como tarea.\nSi un bloque se alarga, recorta la ergonomía ambiental (ya vista en el M4) y la comparativa final, no la ecuación NIOSH, REBA ni el CoPsoQ, que se usan en el caso.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Definir", "la ergonomía ocupacional y sus tres ramas: física, cognitiva y organizacional"], ["Identificar", "los factores psicosociales de riesgo y sus efectos en la salud"], ["Aplicar", "la ecuación NIOSH al levantamiento manual de cargas"], ["Calcular", "puntuaciones RULA y REBA e interpretar el nivel de acción"], ["Interpretar", "los resultados de un cuestionario CoPsoQ-istas21"], ["Diseñar", "un plan básico de intervención ergonómica y psicosocial"], ["Comunicar", "hallazgos con sensibilidad, sin estigmatizar y orientado a soluciones"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Identificar, evaluar e intervenir los riesgos ergonómicos y los factores psicosociales del entorno laboral con métodos validados.", { x: 9.1, y: 2.2, w: 3.7, h: 2.9, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general: identificar, evaluar e intervenir los riesgos ergonómicos y factores psicosociales presentes en el entorno laboral, aplicando métodos validados y el marco normativo ecuatoriano e internacional vigente.\nCompetencias — Saber: definir la ergonomía ocupacional y sus ramas (física, cognitiva y organizacional) y su relación con las condiciones ambientales; identificar los factores psicosociales de riesgo y sus efectos en la salud; conocer RULA, REBA, la ecuación NIOSH y el CoPsoQ-istas21; comprender las escalas MET, Borg y las puntuaciones ergonómicas. Saber hacer: aplicar la ecuación NIOSH; calcular RULA/REBA e interpretar el nivel de acción; administrar cuestionarios CoPsoQ e interpretar sus resultados; diseñar un plan básico de intervención. Saber ser: valorar el bienestar integral del trabajador como eje de la gestión SST; adoptar un enfoque proactivo ante los riesgos psicosociales, sin estigmatizar; comunicar hallazgos con sensibilidad y orientación a la solución.\n\nROMPEHIELOS «¿Dónde te duele el trabajo?» (5 min): pide a cada participante que escriba en el chat qué zona del cuerpo le molesta al final de la jornada (cuello, espalda baja, muñecas, piernas, ninguna). Agrupa las respuestas en voz alta: casi siempre aparecen cuello y espalda baja. Cierra con la pregunta: «¿y qué parte del trabajo te deja más cansado mentalmente?». Así quedan presentados los dos grandes temas del módulo.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Conceptos y escalas", "Los números de la ergonomía", "d1", AI);
  s.addNotes("Antes de aplicar cualquier método de evaluación ergonómica o psicosocial, es imprescindible comprender los términos, escalas y puntuaciones que se usan en este módulo. Cada concepto se presenta igual: qué es y cómo se mide o se obtiene. Al final del bloque hay una diapositiva de referencia rápida para consultar durante el caso.");

  // ---------- plantilla de concepto ----------
  const RX = 5.65, RW = 7.1;
  const concept = (k, ttl, sym, def, how, o = {}) => {
    const s = pres.addSlide(); bg(s, o.bg || P.white);
    kicker(s, k); title(s, ttl);
    card(s, 0.6, 1.7, 4.7, 4.85, P.navy);
    s.addText(sym, { x: 0.9, y: 1.85, w: 4.1, h: 0.85, fontFace: HF, bold: true, fontSize: o.symSize || 36, color: P.orange, margin: 0, valign: "middle" });
    s.addText("¿QUÉ ES?", { x: 0.9, y: 2.8, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
    s.addText(def, { x: 0.9, y: 3.12, w: 4.1, h: o.defH || 2.0, fontFace: BF, fontSize: o.defSize || 14, color: P.white, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: 5.2, w: 0.8, h: 0.05, fill: { color: P.orange } });
    s.addText(o.howLabel || "¿CÓMO SE MIDE?", { x: 0.9, y: 5.32, w: 4.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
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

  // ============ 5. MET ============
  s = concept("0.1 · Gasto energético", "MET: cuánta energía exige una tarea", "MET",
    "Equivalente Metabólico de Tarea: expresa el costo energético de una actividad física en relación con el metabolismo en reposo.\n1 MET = 3,5 mL de O₂ por kg de peso por minuto.",
    "Con tablas de referencia por actividad, o a partir del consumo de oxígeno medido.", { defH: 1.9 });
  sub(s, "Ejemplos de referencia", RX, 1.7, RW);
  const mets = [[1.5, "Estar sentado (trabajo ligero de oficina)", P.sky], [3, "Soldadura u operación de máquinas, esfuerzo ligero a moderado", "F4A27F"], [8, "Cargar cargas pesadas", P.orange]];
  mets.forEach(([v, t, c], i) => {
    const y = 2.2 + i * 0.95, bw = (v / 8) * 4.6;
    s.addText(String(v).replace(".", ",") + " MET", { x: RX, y, w: 1.3, h: 0.5, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addShape(pres.shapes.RECTANGLE, { x: RX + 1.4, y: y + 0.12, w: bw, h: 0.26, fill: { color: c } });
    s.addText(t, { x: RX + 1.4, y: y + 0.45, w: RW - 1.4, h: 0.35, fontFace: BF, fontSize: 11, color: P.coal, margin: 0 });
  });
  s.addText("Valores aproximados del Compendio de Actividades Físicas para adultos (2024).", { x: RX, y: 5.05, w: RW, h: 0.3, fontFace: BF, italic: true, fontSize: 10, color: "6B7686", margin: 0 });
  key(s, "una tarea de 6 MET exige 4 veces la energía de una de 1,5 MET: más fatiga física y más carga cardiovascular.", 5.5, 0.85);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): el MET (Equivalente Metabólico de Tarea) es la unidad que expresa el costo energético de una actividad física en relación con el metabolismo en reposo. 1 MET = 3,5 mL O₂/kg/min.\nEjemplos: estar sentado ≈ 1,5 MET. CORRECCIÓN respecto al material: el material daba «soldar de pie = 3,5–4 MET» y «cargar sacos de 25 kg = 6–8 MET». El Compendio de Actividades Físicas para adultos (2024) asigna ≈ 3,0 MET a la operación de máquinas y la soldadura con esfuerzo ligero a moderado (código 11430) y ≈ 8,0 MET a cargar cargas pesadas (código 11050). Se usan esos valores.\nAplicación: la pregunta 6 de la evaluación compara una tarea de 1,5 MET con otra de 6 MET durante la misma jornada: 6 / 1,5 = 4 veces más demanda energética, con mayor riesgo de fatiga física y cardiovascular.\nPregunta al grupo: ¿qué puesto de tu empresa crees que supera los 6 MET? Sirve para conectar con la manipulación de cargas del bloque 02.");

  // ============ 6. BORG ============
  s = concept("0.2 · Esfuerzo percibido", "Escala de Borg: cuánto le cuesta al trabajador", "Borg · RPE",
    "Rating of Perceived Exertion: escala de 6 a 20 puntos (o modificada de 0 a 10) que cuantifica la percepción subjetiva del esfuerzo durante una tarea física.",
    "El trabajador elige el valor que describe su esfuerzo durante o justo después de la tarea.", { symSize: 30, defH: 1.9 });
  sub(s, "Escala 6–20 (puntos de anclaje)", RX, 1.7, RW);
  const borg = [["6", "Sin esfuerzo", P.bone, P.navy], ["9", "Muy ligero", P.bone, P.navy], ["11", "Ligero", "DCE6F0", P.navy], ["13", "Algo duro", "F4A27F", P.navy], ["15", "Duro", P.orange, P.navy], ["17", "Muy duro", P.orange, P.navy], ["19", "Extremadamente duro", P.navy, P.white], ["20", "Esfuerzo máximo", P.navy, P.white]];
  borg.forEach(([v, t, f, c], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = RX + col * 3.6, y = 2.1 + row * 0.62;
    card(s, x, y, 3.45, 0.54, f, 0.06);
    s.addText([{ text: v + "   ", options: { bold: true, fontFace: HF, fontSize: 15 } }, { text: t }], { x: x + 0.2, y, w: 3.1, h: 0.54, fontFace: BF, fontSize: 12, color: c, margin: 0, valign: "middle" });
  });
  example(s, "Borg 13 («algo duro») en una trabajadora de limpieza que friega pisos: demanda moderada, evaluable para rotación de tareas.", 4.7, 0.95);
  key(s, "es útil cuando no es posible medir el MET directamente.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): la escala de Borg (RPE — Rating of Perceived Exertion) es una escala de 6 a 20 puntos (o 0–10 modificada) que cuantifica la percepción subjetiva del esfuerzo durante una tarea física. Es útil cuando no es posible medir el MET directamente.\nEjemplo del material: Borg 13 («algo duro») en una trabajadora de limpieza que friega pisos: demanda moderada, evaluable para rotación de tareas.\nLos anclajes que se muestran son los descriptores habituales de la escala 6–20. Como es una percepción, se aplica de forma individual y se interpreta junto con la observación del puesto.\nMini dinámica (1 min): pide al grupo que se pongan de pie y sostengan los brazos extendidos al frente durante 30 segundos. Luego, que califiquen su esfuerzo con la escala. Verán que una postura estática breve ya genera valores de 11 a 13.");

  // ============ 7. RULA ============
  s = concept("0.3 · Método observacional", "RULA: la carga del miembro superior", "RULA",
    "Rapid Upper Limb Assessment: método observacional que analiza la postura del cuello, el tronco, los brazos y las muñecas para estimar el riesgo de trastornos musculoesqueléticos (TME).",
    "Se observa la postura y se puntúa de 1 a 7. Un 7 indica cambio inmediato.", { defH: 1.95 });
  sub(s, "Niveles de acción", RX, 1.7, RW);
  levels(s, [["1 – 2", "Aceptable", "No se requiere acción inmediata", P.bone, P.navy], ["3 – 4", "Investigar", "Puede requerirse cambio; investigar más", "DCE6F0", P.navy], ["5 – 6", "Cambiar pronto", "Introducir cambios en breve", "F4A27F", P.navy], ["7", "Cambiar inmediatamente", "Rediseño urgente del puesto", P.orange, P.navy]], RX, 2.1, RW, 0.62, 12);
  key(s, "RULA = 6 en un costurero con los brazos elevados: hay que cambiar el puesto pronto.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos y sección 3.1 del material): RULA (Rapid Upper Limb Assessment) es un método observacional, desarrollado por McAtamney y Corlett (1993), que analiza la postura del cuello, tronco, brazos y muñecas para estimar el riesgo de TME. Puntuación de 1 a 7; 7 indica cambio inmediato.\nNiveles (tabla 3.1): 1–2 aceptable, no se requiere acción inmediata; 3–4 investigar, puede requerirse cambio; 5–6 cambiar pronto, introducir cambios en breve; 7 cambiar inmediatamente, rediseño urgente del puesto.\nEjemplo del material: RULA = 6 en un costurero con los brazos elevados. Nota: el material lo calificaba de «rediseño urgente», pero según la propia tabla del método, 5–6 corresponde a «cambiar pronto»; el rediseño urgente corresponde a 7. Se usa la redacción coherente con la tabla.\nConexión con la evaluación (pregunta 7): RULA 7 requiere rediseño inmediato del puesto.");

  // ============ 8. REBA ============
  s = concept("0.4 · Método observacional", "REBA: la carga de todo el cuerpo", "REBA",
    "Rapid Entire Body Assessment: variante de RULA que evalúa todo el cuerpo —incluidas las piernas y el tronco— y considera las cargas externas que se manipulan.",
    "Se observa la postura y se puntúa de 1 a 15.", { defH: 1.95 });
  sub(s, "Niveles de riesgo y acción", RX, 1.7, RW);
  levels(s, [["1", "Insignificante", "Sin acción necesaria", P.bone, P.navy], ["2 – 3", "Bajo", "Puede requerirse acción", "DCE6F0", P.navy], ["4 – 7", "Medio", "Acción necesaria", "F4A27F", P.navy], ["8 – 10", "Alto", "Acción necesaria pronto", P.orange, P.navy], ["11 – 15", "Muy alto", "Acción inmediata", P.navy, P.white]], RX, 2.1, RW, 0.6, 12);
  key(s, "REBA = 9 en un operador de bodega que carga paletas a mano: nivel alto, intervención necesaria.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos y sección 3.2 del material): REBA (Rapid Entire Body Assessment), desarrollado por Hignett y McAtamney (2000) como extensión de RULA, evalúa todo el cuerpo —incluyendo piernas y tronco— y considera cargas externas. Escala de 1 a 15: insignificante (1), bajo (2–3), medio (4–7), alto (8–10), muy alto (11–15). Es especialmente útil en el cuidado de personas, la industria de alimentos y la logística.\nEjemplo del material: REBA = 9 en un operador de bodega que carga paletas manualmente: nivel alto, intervención necesaria.\nConexión con la evaluación (pregunta 1): la acción INMEDIATA corresponde a puntuaciones de 11 a 15.");

  // ============ 9. RWL ============
  s = concept("0.5 · Ecuación NIOSH", "RWL: el peso límite recomendado", "RWL",
    "Peso Límite Recomendado: el peso máximo que la mayoría de los trabajadores sanos puede levantar en condiciones específicas sin riesgo de lesión lumbar.",
    "Se calcula: la constante de 23 kg se multiplica por seis factores de corrección (cada uno vale 1,0 en condiciones ideales).", { defH: 1.95, howSize: 11.5 });
  formula(s, "FÓRMULA NIOSH (REVISADA, 1991)", "RWL = 23 kg × HM × VM × DM × AM × FM × CM", RX, 1.7, RW, 1.3, true, 19);
  const fct = [["HM", "Horizontal"], ["VM", "Vertical"], ["DM", "Distancia"], ["AM", "Asimetría"], ["FM", "Frecuencia"], ["CM", "Agarre"]];
  fct.forEach(([k, t], i) => {
    const x = RX + i * 1.2;
    card(s, x, 3.2, 1.1, 1.1, P.bone, 0.08);
    s.addText([{ text: k, options: { bold: true, fontFace: HF, fontSize: 17, color: P.orange, breakLine: true } }, { text: t, options: { color: P.navy, fontSize: 10.5 } }], { x, y: 3.2, w: 1.1, h: 1.1, fontFace: BF, align: "center", valign: "middle", margin: 0 });
  });
  s.addText("Si todos los factores valen 1,0, el RWL es 23 kg. Cualquier condición menos favorable lo reduce.", { x: RX, y: 4.5, w: RW, h: 0.9, fontFace: QF, italic: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  key(s, "el RWL depende de la tarea: no es un peso máximo fijo como la masa de referencia del Anexo 3.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos y sección 3.3 del material): el RWL (Peso Límite Recomendado) es el peso máximo que la mayoría de trabajadores saludables puede levantar en condiciones específicas sin riesgo de lesión lumbar. Se calcula multiplicando 23 kg (constante de carga, LC) por seis factores de corrección: HM (distancia horizontal manos-tobillos), VM (altura de las manos al inicio), DM (desplazamiento vertical), AM (ángulo de giro del tronco), FM (frecuencia y duración) y CM (calidad del agarre). Si todos los factores son 1,0, RWL = 23 kg.\nHistoria: la ecuación se publicó en 1981 y se revisó en 1991 (Waters et al., 1993; manual de aplicación de 1994).\nLa frase del «Dato clave» es una aclaración didáctica: la ecuación NIOSH calcula un límite para una tarea concreta; el Anexo 3 (AM MDT-2024-196) (Art. 20) fija, además, masas máximas de referencia por sexo y edad. Ambas cosas se revisan en el bloque 02.");

  // ============ 10. LI ============
  s = concept("0.6 · Ecuación NIOSH", "LI: el índice de levantamiento", "LI",
    "Índice de Levantamiento: el cociente entre el peso que realmente se levanta y el peso límite recomendado (RWL).",
    "Se calcula: LI = peso real levantado ÷ RWL.", { defH: 1.6 });
  levels(s, [["≤ 1,0", "Aceptable", "Riesgo aceptable para la mayoría de los trabajadores", P.bone, P.navy], ["> 1,0", "Inaceptable", "Exposición a riesgo de lesión: requiere intervención", "F4A27F", P.navy], ["> 3,0", "Riesgo elevado", "Rediseño inmediato de la tarea", P.orange, P.navy]], RX, 1.7, RW, 0.72, 12.5);
  formula(s, "EJEMPLO", "20 kg ÷ 12 kg = 1,67  →  riesgo inaceptable", RX, 4.15, RW, 1.3, false, 19);
  key(s, "todo LI mayor que 1 significa que el peso real supera el límite recomendado para esa tarea.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): el LI (Índice de Levantamiento, NIOSH) es el cociente entre el peso real levantado y el peso máximo recomendado (RWL). LI ≤ 1,0 = aceptable; LI > 1,0 = inaceptable; LI > 3,0 = riesgo elevado.\nEjemplo del material: levanta 20 kg con un RWL de 12 kg → LI = 1,67 → riesgo inaceptable.\nMini ejercicio (2 min, pregunta 2 de la evaluación como práctica): un trabajador levanta 20 kg y el RWL calculado es 10 kg. ¿LI? 20 / 10 = 2,0 → riesgo inaceptable; requiere intervención.");

  // ============ 11. TME ============
  s = concept("0.7 · El daño que se busca prevenir", "TME: trastornos musculoesqueléticos", "TME",
    "Lesiones de músculos, nervios, tendones, articulaciones, cartílagos o discos intervertebrales relacionadas con las condiciones del trabajo: posturas, fuerzas, repetición y vibración.",
    "Con la vigilancia de la salud y la evaluación ergonómica del puesto.", { defH: 2.0, howLabel: "¿CÓMO SE DETECTA?" });
  sub(s, "Reconocidos como enfermedad profesional (CD 513, Primer Anexo, 2.3)", RX, 1.7, RW);
  const tme = [["Síndrome del túnel carpiano", "Trabajo intenso y repetitivo, vibraciones, posturas extremas de la muñeca"], ["Tenosinovitis de mano y muñeca", "Movimientos repetitivos, esfuerzos intensos, posturas extremas"], ["Epicondilitis", "Trabajo intenso y repetitivo"], ["Bursitis de codo o rodilla", "Presión prolongada; estar mucho tiempo de rodillas"], ["Lesiones de menisco", "Trabajo prolongado de rodillas o en cuclillas"]];
  tme.forEach(([t, d], i) => {
    const y = 2.1 + i * 0.7;
    if (i % 2 === 0) s.addShape(pres.shapes.RECTANGLE, { x: RX, y, w: RW, h: 0.7, fill: { color: P.bone } });
    s.addText(t, { x: RX + 0.15, y, w: 2.6, h: 0.7, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: RX + 2.8, y, w: RW - 2.9, h: 0.7, fontFace: BF, fontSize: 11, color: P.coal, margin: 0, valign: "middle" });
  });
  key(s, "túnel carpiano en digitadores que trabajan más de 8 h diarias sin pausas activas.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): los TME son lesiones que afectan músculos, nervios, tendones, articulaciones, cartílagos o discos intervertebrales, relacionadas con condiciones del trabajo (posturas, fuerzas, repetición, vibración). Ejemplo del material: síndrome del túnel carpiano en digitadores que trabajan más de 8 h diarias sin pausas activas.\nPRECISIÓN NORMATIVA (verificada en la CD 513 del IESS, Primer Anexo, punto 2.3 «Enfermedades del sistema osteomuscular»): la lista incluye tenosinovitis de la estiloides radial y tenosinovitis crónica de mano y muñeca, bursitis del olécranon y prerrotuliana, epicondilitis, lesiones de menisco, síndrome del túnel carpiano y «otros trastornos del sistema osteomuscular» cuando se haya establecido un vínculo directo con la exposición laboral. El Art. 9 de la CD 513 incluye el factor ergonómico entre los factores de riesgo de enfermedad profesional.\nA diferencia de los accidentes, los TME se desarrollan de forma silenciosa y acumulativa: detectarlos tarde implica indemnizaciones, juicios laborales y pérdida de capacidad productiva.");

  // ============ 12. CoPsoQ ============
  s = concept("0.8 · Evaluación psicosocial", "CoPsoQ: el cuestionario psicosocial", "CoPsoQ",
    "Copenhagen Psychosocial Questionnaire: instrumento validado internacionalmente para medir la exposición a factores de riesgo psicosocial. Su adaptación española es el CoPsoQ-istas21 (versión 2: 20 dimensiones en 6 grupos).",
    "Cuestionario anónimo; cada dimensión se compara con la población de referencia y se clasifica en terciles.", { defH: 2.05, defSize: 13, howSize: 11.5 });
  sub(s, "Cómo se leen los resultados", RX, 1.7, RW);
  levels(s, [["Verde", "Tercil más favorable", "Baja exposición al riesgo: mantener condiciones", "8FB98B", P.navy], ["Amarillo", "Tercil intermedio", "Exposición moderada: vigilar y prevenir", "F2C14E", P.navy], ["Rojo", "Tercil más desfavorable", "Alta exposición al riesgo: intervención prioritaria", P.orange, P.navy]], RX, 2.1, RW, 0.72, 12);
  example(s, "«Exigencias cuantitativas» en el tercil desfavorable en el 80 % del área de atención al cliente: sobrecarga laboral sistémica.", 4.5, 1.1);
  key(s, "el resultado describe las condiciones del trabajo, no a las personas.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): el CoPsoQ (Copenhagen Psychosocial Questionnaire) es un instrumento validado internacionalmente para medir la exposición a factores de riesgo psicosocial. Su versión ISTAS21 es la adaptación española.\nCORRECCIÓN respecto al material: el material decía «20 dimensiones agrupadas en 5 grandes áreas». La versión 2 del CoPsoQ-istas21 agrupa sus 20 dimensiones en 6 grandes grupos (se detallan en el bloque 03).\nLectura de resultados: terciles de exposición (más favorable, intermedio, más desfavorable) según los valores de referencia de la población trabajadora; el tercio más desfavorable de la distribución de referencia marca el umbral de alarma.\nEjemplo del material: «exigencias cuantitativas» en tercil desfavorable en el 80 % del departamento de atención al cliente: sobrecarga laboral sistémica.\nEl «Dato clave» resume el enfoque preventivo del método: identifica condiciones de trabajo a intervenir, no diagnostica personas.");

  // ============ 13. BURNOUT ============
  s = concept("0.9 · Fenómeno ocupacional", "Burnout: el síndrome de agotamiento laboral", "Burnout",
    "Agotamiento emocional, despersonalización y baja realización personal por la exposición prolongada a factores psicosociales adversos.",
    "La OMS lo incluye en la CIE-11 con el código QD85, vigente desde enero de 2022.", { defH: 1.8, howLabel: "¿DÓNDE SE CLASIFICA?" });
  const bo = [["FaBed", "Agotamiento", "emocional"], ["FaUserFriends", "Despersonalización", "cinismo y distancia"], ["FaChartBar", "Baja realización", "personal"]];
  bo.forEach(([k, t, d], i) => {
    const x = RX + i * 2.4;
    card(s, x, 1.7, 2.25, 2.2, P.bone);
    s.addImage({ data: ic[k], x: x + 0.25, y: 1.9, w: 0.55, h: 0.55 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: x + 0.25, y: 2.6, w: 1.9, h: 1.2, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  });
  example(s, "Docente universitario con agotamiento extremo, cinismo hacia los estudiantes e incapacidad de concentrarse tras dos semestres sin vacaciones.", 4.1, 1.1);
  key(s, "es un fenómeno ocupacional, no una enfermedad médica, según la OMS.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): el burnout (síndrome de agotamiento laboral) es el agotamiento emocional, la despersonalización y la baja realización personal por exposición prolongada a factores psicosociales adversos. Reconocido por la OMS como fenómeno ocupacional (CIE-11, QD85). Desde enero de 2022, con la entrada en vigor de la CIE-11, figura como «fenómeno ocupacional», no como una enfermedad médica.\nEjemplo del material: docente universitario con agotamiento extremo, cinismo hacia los estudiantes e incapacidad de concentración tras dos semestres sin vacaciones.\nSe amplía en el bloque 03 (efectos en la salud), con la precisión sobre la CD 513.");

  // ============ 14. NTP ============
  s = concept("0.10 · Referente técnico", "NTP: las notas técnicas del INSST", "NTP",
    "Notas Técnicas de Prevención del INSST de España (antes INSHT), muy usadas en Ecuador como referente metodológico.",
    "No se miden: se consultan. Son guías de buenas prácticas; solo obligan si una norma vigente las incorpora.", { defH: 1.6, howLabel: "¿CÓMO SE USAN?" });
  const ntp = [["NTP 703", "El método CoPsoQ (ISTAS21, PSQCAT21) de evaluación de riesgos psicosociales", "Base conceptual, estructura, forma de uso y presentación de resultados del método."], ["NTP 926", "Factores psicosociales: metodología de evaluación (2012)", "Describe el método F-PSICO del INSST: 44 preguntas, 89 ítems y 9 factores. Actualiza la NTP 443."]];
  ntp.forEach(([t, st, d], i) => {
    const y = 1.7 + i * 1.95;
    card(s, RX, y, RW, 1.8, i === 0 ? P.bone : P.white);
    s.addShape(pres.shapes.RECTANGLE, { x: RX, y, w: 0.1, h: 1.8, fill: { color: P.orange } });
    s.addText(t, { x: RX + 0.3, y: y + 0.15, w: 3, h: 0.45, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0 });
    s.addText([{ text: st, options: { bold: true, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: RX + 0.3, y: y + 0.65, w: RW - 0.5, h: 1.1, fontFace: BF, fontSize: 12, margin: 0, valign: "top" });
  });
  key(s, "el CoPsoQ-istas21 está en la NTP 703, no en la NTP 926.", 5.85, 0.65);
  footer(s);
  s.addNotes("DEFINICIÓN (tabla de conceptos del material): las NTP (Notas Técnicas de Prevención) son documentos técnicos del INSST (antes INSHT) de España, ampliamente adoptados en Ecuador como referente metodológico.\nCORRECCIÓN respecto al material: el material presentaba la NTP 926 como la metodología de evaluación e implementación del CoPsoQ-ISTAS21. Según el catálogo del INSST: la NTP 703 es «El método COPSOQ (ISTAS21, PSQCAT21) de evaluación de riesgos psicosociales»; la NTP 926 (2012) es «Factores psicosociales: metodología de evaluación» y describe el método F-PSICO del propio INSST (44 preguntas, 89 ítems, 9 factores), y actualiza la NTP 443. La herramienta informática vigente del INSST es FPSICO 4.1 (2022).\nCarácter: el INSST aclara que las NTP son guías de buenas prácticas y que sus indicaciones no son obligatorias salvo que estén recogidas en una disposición normativa vigente. En Ecuador, el Anexo 3 (AM MDT-2024-196) (Art. 28, num. 2) exige que los cuestionarios tengan validez y fiabilidad reconocidas, sin nombrar uno en particular.");

  // ============ 15. REFERENCIA RÁPIDA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Referencia rápida"); title(s, "Cada concepto en una línea", { color: P.white });
  const qr = [["MET", "Gasto energético de la tarea (1 MET = reposo)"], ["Borg", "Esfuerzo percibido: escala de 6 a 20"], ["RULA", "Miembro superior · 1 a 7"], ["REBA", "Cuerpo completo · 1 a 15"], ["RWL", "Peso límite recomendado (23 kg × factores)"], ["LI", "Peso real ÷ RWL · > 1 inaceptable"], ["TME", "Lesión musculoesquelética de origen laboral"], ["CoPsoQ", "Cuestionario psicosocial · terciles"], ["Burnout", "Fenómeno ocupacional · CIE-11 QD85"], ["NTP", "Guías del INSST · 703 CoPsoQ · 926 F-PSICO"]];
  qr.forEach(([t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 6.15, y = 1.75 + row * 0.95;
    card(s, x, y, 5.95, 0.82, P.coal, 0.08);
    s.addText(t, { x: x + 0.25, y, w: 1.4, h: 0.82, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 1.7, y, w: 4.1, h: 0.82, fontFace: BF, fontSize: 12.5, color: P.white, margin: 0, valign: "middle" });
  });
  footer(s, true);
  s.addNotes("Diapositiva de consulta: déjala visible durante el caso práctico si el grupo la necesita.\nRepaso rápido (3 min): lanza tres preguntas al chat. 1) ¿Qué método usarías para un operador que levanta cajas desde el suelo? (ecuación NIOSH; REBA si además interesa la postura de todo el cuerpo). 2) ¿Qué significa un LI de 0,8? (aceptable para la mayoría). 3) ¿El burnout es una enfermedad según la OMS? (no: es un fenómeno ocupacional, QD85).");

  // ============ 16. DIVISOR 02 ============
  s = divider("02", "Ergonomía", "Adaptar el trabajo a la persona", "d2", AI);
  s.addNotes("Bloque 02: concepto de ergonomía, marco normativo en Ecuador, ergonomía física (posturas, manipulación de cargas, movimientos repetitivos), los métodos RULA, REBA y NIOSH, y la ergonomía cognitiva y ambiental. Es el bloque más largo (65 min) porque sus herramientas se usan en el caso práctico.");

  // ============ 17. QUÉ ES LA ERGONOMÍA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "1.1 · Concepto"); title(s, "Ergonomía: adaptar el trabajo al ser humano");
  card(s, 0.6, 1.7, 12.15, 1.45, P.navy, 0.1);
  s.addText([{ text: "Definición IEA (2000)   ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: "Disciplina científica que estudia las interacciones entre los seres humanos y los otros elementos de un sistema, y profesión que aplica teoría, principios, datos y métodos para optimizar el bienestar humano y el rendimiento global del sistema.", options: { color: P.white } }],
    { x: 0.9, y: 1.7, w: 11.6, h: 1.45, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  const ramas = [["FaChild", "Física", "Características anatómicas, antropométricas, fisiológicas y biomecánicas: posturas, manipulación de materiales, movimientos repetitivos y TME."], ["FaBrain", "Cognitiva", "Procesos mentales —percepción, memoria, razonamiento, respuesta motora—: carga mental, toma de decisiones, estrés y diseño de interfaces."], ["FaSitemap", "Organizacional", "Sistemas sociotécnicos: estructuras, políticas y procesos. Comunicación, trabajo en equipo, turnos y teletrabajo."]];
  ramas.forEach(([k, t, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 3.4, 3.95, 3.05, P.bone);
    circleIcon(s, k === "FaBrain" ? "FaBrainW" : k, x + 0.3, 3.6, 0.8, k === "FaBrain" ? P.navy : P.white);
    s.addText(t, { x: x + 1.25, y: 3.6, w: 2.5, h: 0.8, fontFace: HF, bold: true, fontSize: 20, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.3, y: 4.55, w: 3.4, h: 1.8, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("1.1 del material: la ergonomía (del griego ergon = trabajo; nomos = ley) es la disciplina científica que estudia la interacción entre los seres humanos y los elementos del sistema de trabajo, con el objetivo de adaptar el trabajo al ser humano —y no al contrario. La Asociación Internacional de Ergonomía (IEA) define tres dominios: física, cognitiva y organizacional.\n1.3 Objetivos de la ergonomía ocupacional: adaptar herramientas, máquinas y entornos a las capacidades y limitaciones humanas; prevenir TME y fatiga laboral; reducir el ausentismo y los costos por incapacidades; mejorar la eficiencia, la calidad y la satisfacción en el trabajo; cumplir las obligaciones legales del empleador (D.E. 255, Art. 15).\nPregunta al grupo: ¿cuál de las tres ramas se trabaja menos en tu empresa? Suele ser la organizacional.");

  // ============ 18. MARCO ECUADOR ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "1.2 · Marco normativo en Ecuador"); title(s, "Dónde lo exige la norma");
  const mk = [["D.E. 255, Art. 15 num. 2", "El empleador debe identificar peligros, evaluar y controlar los riesgos laborales."], ["D.E. 255, Art. 45", "Define el riesgo ergonómico: esfuerzo físico excesivo, movimientos repetitivos o posturas poco naturales por un diseño inadecuado del puesto."], ["Anexo 3, Arts. 19 – 22", "Antropometría y diseño de puestos (19), manipulación de cargas (20), movimientos repetitivos (21) y postura forzada (22)."], ["Anexo 3, Art. 27", "La evaluación ergonómica se hace con metodologías reconocidas y validadas, y se repite si cambian las condiciones o la salud de los expuestos."], ["CD 513, Primer Anexo, 2.3", "Reconoce como enfermedades profesionales varios TME: túnel carpiano, tenosinovitis, epicondilitis, bursitis, lesiones de menisco."]];
  mk.forEach(([t, d], i) => {
    const y = 1.7 + i * 0.95;
    card(s, 0.6, y, 7.6, 0.85, P.white, 0.08);
    s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y, w: 0.1, h: 0.85, fill: { color: P.orange } });
    s.addText(t, { x: 0.85, y, w: 2.3, h: 0.85, fontFace: HF, bold: true, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: 3.2, y, w: 4.9, h: 0.85, fontFace: BF, fontSize: 11, color: P.coal, margin: 0, valign: "middle" });
  });
  card(s, 8.5, 1.7, 4.25, 4.6, P.navy);
  s.addImage({ data: ic.FaBalanceScale, x: 8.8, y: 1.95, w: 0.6, h: 0.6 });
  s.addText("Enfermedad profesional ≠ accidente", { x: 8.8, y: 2.7, w: 3.7, h: 0.8, fontFace: HF, bold: true, fontSize: 16, color: P.orange, margin: 0, valign: "top" });
  s.addText("Los TME se desarrollan de forma silenciosa y acumulativa. Detectarlos tarde implica indemnizaciones, juicios laborales y pérdida de capacidad productiva. La evaluación ergonómica temprana es la herramienta de prevención más eficaz.", { x: 8.8, y: 3.5, w: 3.7, h: 2.7, fontFace: BF, fontSize: 12.5, color: P.white, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("1.2 del material, con las citas verificadas en el texto del D.E. 255 y el Anexo 3 (AM MDT-2024-196):\nD.E. 255, Art. 15 (deberes de los empleadores), num. 2: «Identificar peligros, evaluar y controlar los riesgos laborales».\nD.E. 255, Art. 45: los riesgos ergonómicos «son los causados por un esfuerzo físico excesivo, movimientos repetitivos o posturas poco naturales durante el desempeño de un trabajo que pueden provocar cansancio, errores, accidentes, enfermedades profesionales o trastornos músculo-esqueléticos como consecuencia de un diseño inadecuado de las instalaciones, las máquinas, los equipos, las herramientas o los puestos de trabajo».\nAnexo 3 (Norma Técnica en Seguridad e Higiene del Trabajo): Art. 19 antropometría y diseño de puestos; Art. 20 manipulación de cargas; Art. 21 movimientos repetitivos; Art. 22 postura forzada; Art. 23 trabajadoras en periodo gestacional; Art. 24 personal sanitario; Arts. 25 y 26 confort térmico y acústico; Art. 27 metodología de evaluación (métodos reconocidos y validados a nivel nacional o, en su ausencia, internacional; revaloración cuando se modifiquen las condiciones o se detecten alteraciones en la salud de los expuestos).\nCD 513 (IESS): el Art. 9 incluye el factor ergonómico entre los factores de riesgo de enfermedad profesional; el Primer Anexo (2.3) lista los TME reconocidos.\nAporte del Anexo 3, Art. 23 (para mencionar): se prohíbe que las trabajadoras gestantes, y durante los 90 días posteriores al parto, manipulen cargas de más de 10 kg, adopten posturas forzadas o realicen movimientos repetitivos por periodos prolongados.");

  // ============ 19. POSTURAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.1 · Carga postural"); title(s, "Cinco posturas que terminan en lesión");
  tbl(s, ["Postura", "Factor de riesgo", "Ejemplos de puesto", "TME asociado"], [
    ["Cuello flexionado > 20°", "Sobrecarga cervical", "Operador de PC, costurero, cajero", "Cervicalgia, hernia cervical"],
    ["Tronco flexionado > 60° sin apoyo", "Compresión lumbar", "Albañil, mecánico bajo vehículo", "Hernia discal L4-L5, lumbago"],
    ["Brazo elevado > 60° sin soporte", "Fatiga del hombro (deltoides)", "Soldador en techo, pintor", "Tendinitis del manguito rotador"],
    ["Muñeca desviada", "Tensión en tendones flexores", "Digitador, ensamblaje electrónico", "Síndrome del túnel carpiano"],
    ["De pie > 50 % de la jornada", "Carga estática en piernas", "Cajero de supermercado, guardia", "Várices, fatiga plantar"]],
    { y: 1.7, colW: [3.0, 2.85, 3.3, 3.0], rowH: [0.5, 0.68, 0.68, 0.68, 0.68, 0.68], fs: 12 });
  card(s, 0.6, 5.85, 12.15, 0.7, P.bone, 0.08);
  s.addText([{ text: "Anexo 3, Art. 22:  ", options: { bold: true, color: P.orange } }, { text: "se evalúan las posturas estáticas de más de 4 segundos en ángulos de sobrecarga; evitar extensiones del tronco de más de 20° y rodillas en sedestación por debajo de 90° o por encima de 130°.", options: { color: P.navy } }],
    { x: 0.85, y: 5.85, w: 11.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("2.1 del material: la postura de trabajo es la posición del cuerpo o de sus segmentos durante la ejecución de una tarea. Una postura inadecuada mantenida durante largos períodos genera tensión muscular, compresión articular y, eventualmente, lesiones.\nCORRECCIONES respecto al material (verificadas en el Anexo 3 (AM MDT-2024-196), Art. 22): 1) Brazos: el material decía «brazos elevados > 90°»; el Anexo 3 (num. 5) indica evitar la elevación del brazo de más de 60° (abducción) sin soporte completo del miembro y, sin apoyo, no superar los 20°. 2) Tronco: el Anexo 3 (num. 3) habla de flexiones del tronco mayores a 60° sin el apoyo correspondiente y extensiones mayores a 20°. 3) Se agrega el criterio del num. 1: se evalúan las posturas estáticas de más de 4 segundos en posiciones y ángulos de sobrecarga. 4) Sedestación (num. 6): el ángulo de la rodilla no debe ser menor a 90° ni mayor a 130°.\nEl umbral de cuello > 20° proviene del material (coincide con el tramo de mayor puntuación de cuello en RULA). El Anexo 3 (num. 7) pide, además, evaluaciones específicas para puestos con pantallas de visualización de datos (PVD).");

  // ============ 20. MASAS DE REFERENCIA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.2 · Manipulación manual de cargas"); title(s, "¿Cuánto puede levantar un trabajador sano?");
  tbl(s, ["Trabajadores", "Masa de referencia"], [["Hombres de 20 a 45 años", "23 kg"], ["Hombres < 20 o > 45 años", "20 kg"], ["Mujeres de 20 a 45 años", "20 kg"], ["Mujeres < 20 o > 45 años", "15 kg"]],
    { y: 1.75, w: 6.0, colW: [3.9, 2.1], rowH: [0.5, 0.62, 0.62, 0.62, 0.62], fs: 14 });
  s.addText("Condiciones ideales de manipulación · Anexo 3, Art. 20 num. 2", { x: 0.6, y: 4.85, w: 6.0, h: 0.3, fontFace: BF, italic: true, fontSize: 10, color: "6B7686", margin: 0 });
  card(s, 6.9, 1.75, 5.85, 2.1, P.white);
  s.addText("CON TME DIAGNOSTICADO (num. 8)", { x: 7.15, y: 1.9, w: 5.4, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "15 kg", options: { bold: true, fontFace: HF, fontSize: 22, color: P.navy } }, { text: "  hombres con patología previa de severidad media", options: { color: P.coal, breakLine: true } }, { text: "10 kg", options: { bold: true, fontFace: HF, fontSize: 22, color: P.navy } }, { text: "  mujeres con patología previa de severidad media", options: { color: P.coal } }], { x: 7.15, y: 2.25, w: 5.4, h: 1.5, fontFace: BF, fontSize: 12, margin: 0, valign: "top" });
  card(s, 6.9, 4.05, 5.85, 1.1, P.white);
  s.addText([{ text: "Mayores de 45 años (num. 4): ", options: { bold: true, color: P.navy } }, { text: "la masa de referencia puede disminuir según la vigilancia de la salud y la capacidad funcional.", options: { color: P.coal } }], { x: 7.15, y: 4.05, w: 5.4, h: 1.1, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  card(s, 0.6, 5.4, 12.15, 1.1, P.navy, 0.1);
  s.addImage({ data: ic.FaBan, x: 0.9, y: 5.65, w: 0.6, h: 0.6 });
  s.addText([{ text: "Num. 5:  ", options: { bold: true, color: P.orange } }, { text: "el soporte o la faja lumbar quedan excluidos como medida de protección ante el riesgo ergonómico.", options: { color: P.white } }], { x: 1.75, y: 5.4, w: 10.8, h: 1.1, fontFace: BF, fontSize: 15, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("2.2 del material, verificado en el Anexo 3 (AM MDT-2024-196), Art. 20 («Riesgos ergonómicos biomecánicos — manipulación de cargas»): la manipulación manual de cargas incluye levantar, bajar, empujar, jalar, arrastrar o transportar objetos; es una de las principales causas de TME lumbar en la industria.\nNum. 2: pesos máximos que un trabajador sano podrá cargar en condiciones ideales de manipulación: mujeres de 20 a 45 años 20 kg; mujeres menores de 20 o mayores de 45 años 15 kg; hombres de 20 a 45 años 23 kg; hombres menores de 20 o mayores de 45 años 20 kg. En adultos mayores se debe hacer un mayor seguimiento de la capacidad funcional.\nNum. 3: si las actividades exceden esos límites, se consideran planes de acción, vigilancia y mitigación por medio de la jerarquía de controles.\nNum. 4: el personal mayor de 45 años podrá disminuir la masa de referencia en función de la vigilancia de la salud y la capacidad funcional.\nNum. 5: el soporte o faja lumbar quedan excluidos como medida de protección ante factores de riesgo ergonómico.\nNum. 6 y 7: la evaluación considera edad, sexo, lesiones o preexistencias médicas, la frecuencia de levantamiento y la asimetría del tronco.\nNum. 8: trabajadores con TME diagnosticado, con aptitud física y supervisión médica: hombres con patologías previas de severidad media 15 kg; mujeres con patologías previas de severidad media 10 kg.\nPregunta al grupo: ¿en tu empresa todavía se entregan fajas lumbares? Es una práctica que la norma excluye expresamente.");

  // ============ 21. CUÁNDO EVALUAR Y AGRAVANTES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.2 · Manipulación manual de cargas"); title(s, "Cuándo hay que evaluar y qué agrava el riesgo");
  sub(s, "Levantamiento que exige evaluación (Anexo 3, Art. 20)", 0.6, 1.7, 6.0);
  tbl(s, ["Masa de la carga", "Frecuencia"], [["3 – 5 kg", "Más de 5 levantamientos por minuto"], ["Más de 5 hasta 10 kg", "Más de 1 levantamiento por minuto"], ["Más de 10 kg", "Cualquier frecuencia"]],
    { y: 2.1, w: 6.0, colW: [2.4, 3.6], rowH: [0.5, 0.62, 0.62, 0.62], fs: 13 });
  card(s, 0.6, 4.6, 6.0, 1.9, P.bone);
  s.addText([{ text: "Empuje y tracción: ", options: { bold: true, color: P.navy } }, { text: "se evalúa el desplazamiento de cargas de 3 kg o más a 1 m o más, según la masa acumulada y la duración de la tarea (tabla del num. 1).", options: { color: P.coal } }], { x: 0.85, y: 4.6, w: 5.5, h: 1.9, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  sub(s, "Factores que agravan el riesgo", 7.0, 1.7, 5.75);
  const agr = [["FaWeightHanging", "Peso por encima de las masas de referencia"], ["FaArrowRight", "Carga lejos del cuerpo (distancia horizontal)"], ["FaSlidersH", "Levantar desde el suelo o sobre los hombros"], ["FaStopwatch", "Frecuencia alta en turnos prolongados"], ["FaHandsHelping", "Agarre deficiente: sin asas, resbaladizo, voluminoso"], ["FaThermometerHalf", "Calor, espacio reducido, suelos irregulares"]];
  agr.forEach(([k, t], i) => {
    const y = 2.15 + i * 0.73;
    circleIcon(s, k, 7.0, y, 0.55, P.bone);
    s.addText(t, { x: 7.75, y, w: 5.0, h: 0.55, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("Anexo 3 (AM MDT-2024-196), Art. 20 (verificado): la tabla de masa de referencia y frecuencia indica qué levantamientos requieren evaluación específica del riesgo: de 3 a 5 kg con más de 5 levantamientos/minuto; de más de 5 a 10 kg con más de 1 levantamiento/minuto; más de 10 kg con cualquier frecuencia. Las situaciones fuera de la tabla no requieren una evaluación específica.\nNum. 1 (transporte manual: empuje y/o tracción): se considera el desplazamiento de una carga de 3 kg o más a una distancia igual o superior a 1 m; la tabla fija masas acumuladas según la duración (por ejemplo, de 6 a 8 h: más de 4 800 kg para distancias de 1 a 5 m y más de 3 600 kg para distancias de más de 5 a 10 m).\nCORRECCIÓN respecto al material: el material hablaba de «frecuencia alta (más de 4 levantamientos/minuto)» sin fuente; se reemplaza por los umbrales del Anexo 3.\nFactores agravantes (2.2 del material): peso excesivo; distancia horizontal elevada (carga lejos del cuerpo); distancia vertical desfavorable (levantar desde el suelo o sobre los hombros); frecuencia alta en turnos prolongados; agarre deficiente (objetos sin asas, resbaladizos, voluminosos); condiciones ambientales adversas (calor, espacio reducido, suelos irregulares). Cada uno corresponde a un factor de la ecuación NIOSH.");

  // ============ 22. MOVIMIENTOS REPETITIVOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.3 · Movimientos repetitivos"); title(s, "Repetir también lesiona");
  const rep = [["Anexo 3, Art. 21 num. 2", "Se evalúan los ciclos o secuencias de movimientos que se repiten", "más de 2 veces por minuto durante más del 50 % de la tarea"], ["Silverstein, Fine y Armstrong", "Alta repetitividad cuando", "el ciclo dura menos de 30 s, o más del 50 % del ciclo es el mismo movimiento fundamental"]];
  rep.forEach(([t, a, b], i) => {
    const x = 0.6 + i * 4.2;
    card(s, x, 1.7, 4.0, 3.0, i === 0 ? P.navy : P.white);
    s.addText(t, { x: x + 0.3, y: 1.9, w: 3.4, h: 0.6, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0, valign: "top" });
    s.addText([{ text: a, options: { color: i === 0 ? "D6DCE4" : P.coal, breakLine: true } }, { text: b, options: { bold: true, fontFace: HF, fontSize: 17, color: i === 0 ? P.white : P.navy } }], { x: x + 0.3, y: 2.55, w: 3.4, h: 2.05, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  });
  card(s, 9.0, 1.7, 3.75, 3.0, P.orange);
  s.addText("× 15", { x: 9.25, y: 1.85, w: 3.3, h: 1.0, fontFace: HF, bold: true, fontSize: 48, color: P.navy, margin: 0 });
  s.addText("Túnel carpiano con fuerza alta y repetición alta, frente a fuerza y repetición bajas (Silverstein y col., 1987)", { x: 9.25, y: 2.9, w: 3.3, h: 1.7, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  card(s, 0.6, 4.95, 12.15, 1.5, P.white, 0.1);
  s.addText([{ text: "Medidas del Anexo 3, Art. 21:  ", options: { bold: true, color: P.orange } }, { text: "identificar, medir y controlar las acciones técnicas reiterativas (num. 1) · adaptar el puesto (num. 3) · pausas enfocadas en los grupos musculares afectados, según la producción y las características de cada trabajador (num. 4).", options: { color: P.navy } }],
    { x: 0.9, y: 4.95, w: 11.6, h: 1.5, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("2.3 del material, verificado en el Anexo 3 (AM MDT-2024-196), Art. 21: num. 2, «las actividades con movimientos repetitivos que determinen riesgos a ser evaluados involucran ciclos de trabajo o una secuencia de movimientos que se repiten más de dos veces por minuto y durante más de 50 % de la duración de la tarea». Num. 1: identificar, medir y controlar las acciones técnicas reiterativas. Num. 3: adaptar el puesto considerando el entorno y el EPP necesario. Num. 4: establecer pausas laborales enfocadas en los grupos musculares afectados, según los niveles de producción y las características individuales.\nCriterio clásico de Silverstein, Fine y Armstrong (1986): alta repetitividad cuando el ciclo de trabajo dura menos de 30 segundos o cuando más del 50 % del ciclo se dedica al mismo tipo de movimiento fundamental (pregunta 8 de la evaluación).\nCORRECCIÓN respecto al material: el material afirmaba que la combinación de repetición, fuerza y posturas inadecuadas multiplica por 15 el riesgo de TME en general. El dato proviene de un estudio concreto: Silverstein, Fine y Armstrong (1987), «Occupational factors and carpal tunnel syndrome» (American Journal of Industrial Medicine, 11: 343–358), con 652 trabajadores de 39 puestos: el grupo de fuerza alta y repetición alta tuvo una razón de probabilidades mayor de 15 para síndrome del túnel carpiano frente al grupo de fuerza baja y repetición baja. El mensaje se mantiene —los factores combinados se potencian—, pero la cifra se cita con su alcance real.\nConexión con el caso: un ciclo de 15 segundos cumple los dos criterios.");

  // ============ 23. RULA vs REBA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.1 – 3.2 · Métodos observacionales"); title(s, "RULA o REBA: cuál usar");
  const mt = [["RULA", "McAtamney y Corlett (1993)", "Tareas con trabajo de brazos o postura estática de cuello y tronco.", [["Grupo A", "Brazo, antebrazo y muñeca"], ["Grupo B", "Cuello, tronco y piernas"], ["Tabla C", "Combina A y B → puntuación final de 1 a 7"]]], ["REBA", "Hignett y McAtamney (2000)", "Posturas de todo el cuerpo y manipulación de cargas: cuidado de personas, alimentos, logística.", [["Cuerpo completo", "Incluye piernas y tronco"], ["Cargas externas", "Suma la fuerza o carga manipulada"], ["Escala", "De 1 a 15, en cinco niveles de acción"]]]];
  mt.forEach(([t, a, u, rows], i) => {
    const x = 0.6 + i * 6.15;
    card(s, x, 1.7, 5.95, 4.8, i === 0 ? P.bone : P.navy);
    s.addText(t, { x: x + 0.3, y: 1.85, w: 2.5, h: 0.7, fontFace: HF, bold: true, fontSize: 30, color: P.orange, margin: 0 });
    s.addText(a, { x: x + 2.8, y: 1.85, w: 2.9, h: 0.7, fontFace: QF, italic: true, fontSize: 13, color: i === 0 ? P.navy : P.gray, margin: 0, valign: "middle", align: "right" });
    s.addText([{ text: "Cuándo: ", options: { bold: true } }, { text: u }], { x: x + 0.3, y: 2.65, w: 5.35, h: 0.95, fontFace: BF, fontSize: 13, color: i === 0 ? P.navy : P.white, margin: 0, valign: "top" });
    rows.forEach(([k, d], j) => {
      const y = 3.75 + j * 0.88;
      card(s, x + 0.3, y, 5.35, 0.76, i === 0 ? P.white : P.coal, 0.06);
      s.addText(k, { x: x + 0.5, y, w: 1.9, h: 0.76, fontFace: HF, bold: true, fontSize: 12.5, color: P.orange, margin: 0, valign: "middle" });
      s.addText(d, { x: x + 2.45, y, w: 3.1, h: 0.76, fontFace: BF, fontSize: 12, color: i === 0 ? P.coal : P.white, margin: 0, valign: "middle" });
    });
  });
  footer(s);
  s.addNotes("3.1 RULA (McAtamney y Corlett, 1993): evalúa la carga postural del miembro superior. Se aplica cuando la tarea implica trabajo con los brazos o postura estática del cuello y tronco. Grupo A: puntuación de brazo, antebrazo y muñeca. Grupo B: cuello, tronco y piernas. Tabla C: combinación de A y B → puntuación final 1–7.\n3.2 REBA (Hignett y McAtamney, 2000): extensión de RULA para evaluar posturas del cuerpo completo, especialmente útil en tareas de cuidado de personas, industria de alimentos y logística. Escala 1–15 con cinco niveles de acción (ver diapositiva del concepto REBA).\nRecuerda: el Anexo 3 (Art. 27) no impone un método concreto; exige metodologías reconocidas y validadas. RULA y REBA cumplen ese requisito como métodos de uso internacional.\nDINÁMICA (5 min): muestra la imagen del caso práctico (diapositiva del caso) y pregunta: ¿RULA o REBA para las operarias de la línea? Ambos son defendibles; REBA si interesa la postura de pie durante 8 h, RULA si el foco está en muñecas y brazos.");

  // ============ 24. ECUACIÓN NIOSH ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "3.3 · Ecuación NIOSH"); title(s, "Siete factores para calcular el peso límite");
  tbl(s, ["Factor", "Símbolo", "Qué mide", "Valor óptimo"], [
    ["Constante de carga", "LC", "Peso máximo teórico en condiciones ideales", "23 kg"],
    ["Horizontal", "HM", "Distancia horizontal entre las manos y el tobillo", "25 cm → 1,0"],
    ["Vertical", "VM", "Altura de las manos al inicio del levantamiento", "75 cm → 1,0"],
    ["Distancia", "DM", "Recorrido vertical durante el levantamiento", "25 cm → 1,0"],
    ["Asimetría", "AM", "Ángulo de giro del tronco respecto al plano sagital", "0° → 1,0"],
    ["Frecuencia", "FM", "Levantamientos por minuto y duración", "< 0,2/min → 1,0"],
    ["Agarre", "CM", "Calidad del agarre (bueno, regular, malo)", "Bueno → 1,0"]],
    { y: 1.65, w: 8.4, colW: [2.0, 1.0, 3.6, 1.8], rowH: [0.45, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55, 0.55], fs: 11.5 });
  formula(s, "RWL", "LC × HM × VM × DM × AM × FM × CM", 9.3, 1.65, 3.45, 1.7, true, 15);
  formula(s, "ÍNDICE LI", "LI = peso real ÷ RWL", 9.3, 3.5, 3.45, 1.3, false, 16);
  card(s, 9.3, 4.95, 3.45, 1.55, P.orange, 0.1);
  s.addText("LI ≤ 1 aceptable  ·  LI > 1 intervenir  ·  LI > 3 rediseñar ya", { x: 9.5, y: 4.95, w: 3.05, h: 1.55, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("3.3 del material: la ecuación NIOSH, publicada en 1981 y revisada en 1991 (Waters et al., 1993; manual de aplicación de 1994), calcula el RWL para tareas de levantamiento manual considerando seis factores multiplicadores sobre la constante de carga (LC = 23 kg). Valores óptimos: HM = 1,0 a 25 cm; VM = 1,0 a 75 cm; DM = 1,0 con 25 cm de recorrido; AM = 1,0 sin giro (0°); FM = 1,0 con menos de 0,2 levantamientos/min; CM = 1,0 con buen agarre.\nFórmula: RWL = LC × HM × VM × DM × AM × FM × CM. Índice de Levantamiento (LI) = peso real levantado ÷ RWL. Si LI ≤ 1,0 → riesgo aceptable para la mayoría de trabajadores. Si LI > 1,0 → exposición a riesgo de lesión; requiere intervención. Si LI > 3,0 → riesgo elevado; rediseño inmediato de la tarea.\nDINÁMICA «Calcula el LI» (5 min): una tarea tiene HM = 0,63, VM = 0,93, DM = 0,91 y los demás factores = 1,0. ¿RWL? 23 × 0,63 × 0,93 × 0,91 ≈ 12,3 kg. Si la carga es de 20 kg, ¿LI? ≈ 1,63 → inaceptable. (Los valores de los factores son ilustrativos para practicar la multiplicación.)\nConexión con el caso (pregunta 2): si las operarias cargan una pieza de 3 kg con frecuencia alta, el factor más afectado es FM.");

  // ============ 25. COMPARATIVA ECUADOR vs OSHA/NIOSH ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "3.4 · Comparativa"); title(s, "Ecuador frente a OSHA y NIOSH");
  tbl(s, ["Aspecto", "Ecuador (Anexo 3 del AM 196 · CD 513)", "OSHA / NIOSH (EE. UU.)"], [
    ["Método obligatorio", "No fija un método concreto: exige metodologías reconocidas y validadas (Anexo 3, Art. 27)", "Sin norma específica de ergonomía: la 29 CFR 1910.900 (nov. 2000) fue revocada por el Congreso en 2001"],
    ["Peso máximo", "23 kg hombres y 20 kg mujeres de 20 a 45 años; 20 y 15 kg fuera de ese rango (Art. 20)", "NIOSH: RWL = 23 kg en condiciones ideales; no hay límite absoluto, depende de los factores"],
    ["TME como enfermedad", "CD 513, Primer Anexo 2.3: lista de TME reconocidos", "OSHA 29 CFR 1904: registro de TME relacionados con el trabajo"],
    ["Evaluación psicosocial", "Anexo 3, Art. 28: matriz, métodos validados, confidencialidad e intervención", "NIOSH: modelo de estrés laboral · OSHA: guías de prevención de la violencia laboral"]],
    { y: 1.7, colW: [2.4, 4.9, 4.85], rowH: [0.5, 1.05, 1.05, 0.9, 0.95], fs: 12 });
  footer(s);
  s.addNotes("3.4 del material (comparativa Ecuador vs. OSHA/NIOSH), con precisiones verificadas: Ecuador no especifica un método concreto, pero el Anexo 3 (Art. 27) exige metodologías enfocadas al riesgo, reconocidas y validadas a nivel nacional o, en su ausencia, internacional. OSHA no tiene norma específica de ergonomía: la norma 29 CFR 1910.900, publicada en noviembre de 2000, fue revocada por el Congreso en 2001; recomienda las guías de NIOSH y ANSI.\nPeso máximo: Anexo 3, Art. 20: 23 kg hombres y 20 kg mujeres de 20 a 45 años; 20 kg y 15 kg fuera de ese rango. NIOSH: RWL = 23 kg en condiciones ideales; no hay límite absoluto, depende de los factores.\nTME como enfermedad profesional: CD 513 (Primer Anexo, 2.3). OSHA 29 CFR 1904: registro de TME relacionados con el trabajo (tasa DART).\nEvaluación psicosocial: Anexo 3, Art. 28 (matriz de aspectos psicosociales, métodos validados, confidencialidad e intervención prioritaria si el nivel es intolerable). EE. UU.: modelo de estrés laboral de NIOSH y guías de OSHA para la prevención de la violencia en el trabajo.");

  // ============ 26. ERGONOMÍA COGNITIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "4.1 · Ergonomía cognitiva"); title(s, "Cuando la carga es mental");
  const cog = [["FaBrain", "Carga mental de trabajo", "Demanda cognitiva que impone una tarea. Se evalúa con la escala NASA-TLX, en seis dimensiones: demanda mental, física y temporal, esfuerzo, rendimiento y frustración.", "Controladores aéreos y operadores de planta"], ["FaDesktop", "Diseño de interfaces", "Señales, pantallas y mandos según principios ergonómicos: compatibilidad estímulo-respuesta, redundancia de señales y jerarquía visual.", "Un mal diseño de la HMI es causa frecuente de accidentes"], ["FaMoon", "Fatiga mental", "Reducción progresiva de la capacidad de procesar información: respuestas lentas, más errores, irritabilidad.", "Trabajo nocturno, turnos extendidos y tareas monótonas"]];
  cog.forEach(([k, t, d, e], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.7, 3.95, 4.8, P.white);
    circleIcon(s, k === "FaBrain" ? "FaBrainW" : k, x + 0.3, 1.95, 0.8, k === "FaBrain" ? P.navy : P.bone);
    s.addText(t, { x: x + 0.3, y: 2.9, w: 3.4, h: 0.6, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.3, y: 3.5, w: 3.4, h: 2.0, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
    s.addShape(pres.shapes.RECTANGLE, { x: x + 0.3, y: 5.55, w: 0.6, h: 0.05, fill: { color: P.orange } });
    s.addText(e, { x: x + 0.3, y: 5.65, w: 3.4, h: 0.75, fontFace: QF, italic: true, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("4.1 del material: la ergonomía cognitiva estudia cómo los procesos mentales —atención, percepción, memoria, toma de decisiones— interactúan con el sistema de trabajo. Una carga cognitiva mal gestionada aumenta el riesgo de error humano, accidentes y fatiga mental.\nCarga mental de trabajo: demanda cognitiva que impone una tarea; se evalúa con la escala NASA-TLX (Task Load Index), que mide seis dimensiones: demanda mental, física, temporal, esfuerzo, rendimiento y frustración. Alta carga cognitiva en controladores aéreos y operadores de planta.\nDiseño de interfaces: señales, pantallas, mandos y controles deben diseñarse según principios ergonómicos (compatibilidad estímulo-respuesta, redundancia de señales, jerarquía visual). Un mal diseño de HMI (Human-Machine Interface) es causa frecuente de accidente.\nFatiga mental: reducción progresiva de la capacidad de procesamiento; se manifiesta como lentitud de respuesta, aumento de errores e irritabilidad. El trabajo nocturno, los turnos extendidos y el trabajo monótono son los principales factores.\nConexión con la evaluación (pregunta 4): diseñar un panel de control con señales redundantes para reducir errores es un ejemplo típico de ergonomía COGNITIVA.");

  // ============ 27. ERGONOMÍA AMBIENTAL ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "4.2 · Ergonomía ambiental"); title(s, "El entorno también cansa");
  tbl(s, ["Factor ambiental", "Efecto ergonómico", "Criterio de referencia"], [
    ["Iluminación inadecuada", "Fatiga visual; postura de compensación (acercarse al plano de trabajo)", "300 lux tareas generales y oficina · 750 lux detalle (Anexo 3, Art. 10)"],
    ["Ruido > 80 dB(A)", "Interfiere en la comunicación: más carga cognitiva y errores de operación", "85 dB(A) para 8 h (Anexo 3) · OSHA: PEL de 90 dB(A)"],
    ["Calor (WBGT)", "Fatiga física acelerada, errores de juicio, taquicardia", "El límite WBGT baja al aumentar la carga metabólica y el tiempo de trabajo (tabla ACGIH, ver M4)"],
    ["Vibraciones mano-brazo", "Síndrome de vibración mano-brazo (dedo blanco), neuropatía", "ISO 5349: exposición diaria A(8)"]],
    { y: 1.7, colW: [2.6, 4.6, 4.95], rowH: [0.5, 0.95, 0.95, 0.95, 0.85], fs: 12 });
  card(s, 0.6, 5.95, 12.15, 0.6, P.bone, 0.08);
  s.addText([{ text: "Anexo 3, Arts. 25 y 26:  ", options: { bold: true, color: P.orange } }, { text: "el confort térmico y el confort acústico también se evalúan como riesgos ergonómicos ambientales.", options: { color: P.navy } }], { x: 0.85, y: 5.95, w: 11.7, h: 0.6, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("4.2 del material: la ergonomía ambiental estudia la interacción del trabajador con las condiciones físicas del entorno: iluminación, ruido, temperatura y vibración. Se analizan en profundidad en el Módulo 4; aquí interesan sus efectos sobre el desempeño y la carga de trabajo.\nIluminación (verificado en el Anexo 3, Art. 10): áreas de circulación y pasillos 100–200 lux; tareas generales y de oficina 300 lux; trabajos que requieren mayor atención al detalle (laboratorios, líneas de producción) 750 lux; precisión extrema 1 500–2 000 lux.\nRuido: el Anexo 3 fija 85 dB(A) como límite para 8 h; OSHA, PEL de 90 dB(A).\nCORRECCIÓN respecto al material (calor): el material daba «WBGT ligera 32 °C / pesada 26 °C», cifras que no corresponden a la tabla de la ACGIH. Los valores de la tabla TLV de estrés térmico dependen de la carga metabólica, la proporción de trabajo y descanso y la aclimatación, y la tabla está protegida por derechos de autor de la ACGIH. Se remite a lo visto en el Módulo 4 y a la publicación vigente de la ACGIH.\nVibraciones mano-brazo: ISO 5349, valor de exposición diaria A(8).\nAnexo 3, Arts. 25 y 26 (verificado): confort térmico (ambiente termohigrométrico y condiciones de confort desfavorables expresadas por los trabajadores) y confort acústico (tiempo de reverberación, atenuación del habla, nivel de ruido ambiente).");

  // ============ 28. DIVISOR 03 ============
  s = divider("03", "Factores psicosociales", "Lo que no se ve también enferma", "d3", AI);
  s.addNotes("Bloque 03: definición de los factores psicosociales, su clasificación, sus efectos en la salud, el CoPsoQ-istas21, el proceso de evaluación y las obligaciones del Anexo 3 (Art. 28). Recomendación de facilitación: estos temas pueden tocar experiencias personales. Habla siempre de condiciones de trabajo, no de personas, y evita pedir testimonios individuales en público.");

  // ============ 29. FACTOR vs RIESGO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "5.1 · Definición"); title(s, "Factor psicosocial ≠ riesgo psicosocial");
  card(s, 0.6, 1.7, 12.15, 1.4, P.bone, 0.1);
  s.addText([{ text: "OIT / OMS   ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: "Interacciones entre el contenido, la organización y la gestión del trabajo y las condiciones ambientales, por un lado, y las competencias y necesidades de los trabajadores, por otro.", options: { color: P.navy } }],
    { x: 0.9, y: 1.7, w: 11.6, h: 1.4, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  const fr = [["Factor psicosocial", "Aspecto del trabajo que puede ser positivo o negativo.", "La autonomía", P.white, P.navy], ["Riesgo psicosocial", "Factor con alta probabilidad de dañar la salud del trabajador.", "Poca autonomía combinada con alta exigencia", P.navy, P.white]];
  fr.forEach(([t, d, e, f, c], i) => {
    const x = 0.6 + i * 4.35;
    card(s, x, 3.35, 4.15, 3.1, f);
    if (f === P.white) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: 3.35, w: 4.15, h: 3.1, fill: { color: P.white }, line: { color: "DDDDDD", width: 1 }, rectRadius: 0.12 });
    s.addText(t, { x: x + 0.3, y: 3.55, w: 3.6, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 4.1, w: 3.6, h: 1.1, fontFace: BF, fontSize: 13.5, color: c, margin: 0, valign: "top" });
    s.addText([{ text: "Ejemplo: ", options: { bold: true } }, { text: e }], { x: x + 0.3, y: 5.25, w: 3.6, h: 1.05, fontFace: QF, italic: true, fontSize: 13.5, color: c, margin: 0, valign: "top" });
  });
  card(s, 9.3, 3.35, 3.45, 3.1, P.orange);
  s.addText("D.E. 255, Art. 46", { x: 9.55, y: 3.55, w: 3.0, h: 0.4, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0 });
  s.addText("Riesgos que se derivan de deficiencias en el diseño, la organización y la gestión del trabajo, y de un escaso contexto social del trabajo.", { x: 9.55, y: 4.0, w: 3.0, h: 2.3, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("5.1 del material: la OIT y la OMS definen los factores psicosociales como las interacciones entre el contenido del trabajo, la organización y gestión del trabajo, y las condiciones ambientales y organizativas, por un lado, y las competencias y necesidades de los trabajadores, por otro. Cuando estas interacciones son adversas, constituyen factores de riesgo psicosocial (referencia: OIT, 1986, informe del Comité Mixto OIT/OMS).\nFactor ≠ riesgo: los factores psicosociales son aspectos del trabajo que pueden ser positivos o negativos. Un factor se convierte en riesgo psicosocial cuando tiene una alta probabilidad de afectar negativamente la salud del trabajador. Ejemplo: la autonomía es un factor psicosocial; la falta de autonomía combinada con alta exigencia es un riesgo psicosocial.\nD.E. 255, Art. 46 (verificado): «Los riesgos psicosociales son aquellos que se derivan de las deficiencias en el diseño, la organización y la gestión del trabajo, así como de un escaso contexto social del trabajo pudiendo producir resultados psicológicos, físicos y sociales negativos para el trabajador y la relación con su entorno».");

  // ============ 30. CLASIFICACIÓN ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "5.2 · Clasificación"); title(s, "Cuatro familias de factores psicosociales");
  const fam = [["FaTasks", "Exigencias del trabajo", ["Cuantitativas: trabajo vs. tiempo disponible", "Cognitivas: atención, memoria, decisiones", "Emocionales: pacientes, clientes, público", "Esconder emociones (trabajo emocional)"]], ["FaCogs", "Organización y contenido", ["Variedad y sentido del trabajo", "Influencia y control sobre las tareas", "Posibilidades de desarrollo y aprendizaje", "Integración en la empresa"]], ["FaUserTie", "Relaciones sociales y liderazgo", ["Calidad del liderazgo y estilo de gestión", "Apoyo de superiores y compañeros", "Violencia y acoso laboral", "Conflicto y ambigüedad de rol"]], ["FaUserClock", "Condiciones de empleo", ["Inseguridad sobre el empleo y sus condiciones", "Doble presencia: trabajo remunerado y doméstico", "Turnos, trabajo nocturno o en festivos"]]];
  fam.forEach(([k, t, items], i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 1.7, 2.93, 4.8, P.white);
    circleIcon(s, k, x + 0.25, 1.9, 0.7, P.bone);
    s.addText(t, { x: x + 0.25, y: 2.7, w: 2.5, h: 0.75, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
    s.addText(items.map((it, j) => ({ text: it, options: { bullet: { indent: 12 }, breakLine: j < items.length - 1 } })), { x: x + 0.2, y: 3.5, w: 2.6, h: 2.9, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top", paraSpaceAfter: 5 });
  });
  footer(s);
  s.addNotes("5.2 del material. Exigencias del trabajo: cuantitativas (cantidad de trabajo vs. tiempo disponible); cognitivas (demanda de atención, memoria y toma de decisiones); emocionales (relación con pacientes, clientes o público); exigencias de ocultamiento de emociones (trabajo emocional). Organización y contenido: variedad y sentido del trabajo (monotonía vs. enriquecimiento); influencia y control sobre las propias tareas; posibilidades de desarrollo y aprendizaje; integración en la empresa. Relaciones sociales y liderazgo: calidad del liderazgo y estilos de gestión; apoyo social de superiores y compañeros; violencia y acoso laboral (mobbing, bullying); conflicto y ambigüedad de rol. Condiciones de empleo: inseguridad sobre el empleo y los cambios de condiciones; doble presencia (trabajo remunerado y doméstico simultáneos); trabajo a turnos, nocturno o en festivos.\nDINÁMICA (4 min): encuesta en el chat — ¿cuál de las cuatro familias pesa más en tu área? Comenta el resultado sin pedir casos personales.");

  // ============ 31. EFECTOS EN LA SALUD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "5.3 · Efectos en la salud"); title(s, "Daños en la persona y en la empresa", { w: 8.2 });
  tbl(s, ["Nivel", "Efecto en la salud", "Ejemplos"], [
    ["Psicológico", "Ansiedad, depresión, burnout, estrés crónico", "Insomnio, irritabilidad, bajo estado de ánimo"],
    ["Físico", "Hipertensión, enfermedad cardiovascular, TME agravado", "Cefalea tensional, gastritis, fatiga crónica"],
    ["Conductual", "Absentismo, presentismo, conductas adictivas", "Consumo de alcohol, rotación de personal"],
    ["Organizacional", "Baja productividad, conflictos, alta rotación", "Accidentes por fatiga, errores de proceso"]],
    { w: 8.2, colW: [1.9, 3.3, 3.0], rowH: [0.5, 0.9, 0.9, 0.9, 0.9], fs: 12 });
  card(s, 9.1, 1.75, 3.65, 4.75, P.navy);
  s.addImage({ data: ic.FaHeartbeat, x: 9.4, y: 2.0, w: 0.6, h: 0.6 });
  s.addText("Burnout y la CD 513", { x: 9.4, y: 2.75, w: 3.1, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: P.orange, margin: 0 });
  s.addText("No aparece por nombre en la lista del IESS. El Primer Anexo (2.4) sí reconoce el trastorno de estrés postraumático y otros trastornos mentales cuando se demuestra un vínculo directo con el trabajo.", { x: 9.4, y: 3.3, w: 3.1, h: 3.1, fontFace: BF, fontSize: 12, color: P.white, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("5.3 del material (tabla de efectos en la salud): psicológico — ansiedad, depresión, burnout, estrés crónico (insomnio, irritabilidad, bajo estado de ánimo); físico — hipertensión, enfermedades cardiovasculares, TME agravado (cefalea tensional, gastritis, fatiga crónica); conductual — absentismo, presentismo, conductas adictivas (consumo de alcohol, rotación de personal); organizacional — baja productividad, conflictos, alta rotación (accidentes por fatiga, errores de proceso).\nBurnout: desde enero de 2022, con la CIE-11, figura como «fenómeno ocupacional» (QD85), no como enfermedad médica.\nPRECISIÓN respecto al material (verificada en la CD 513, Primer Anexo, punto 2.4 «Trastornos mentales y del comportamiento»): la lista incluye el trastorno de estrés postraumático (2.4.1) y «otros trastornos mentales o del comportamiento no mencionados en el punto anterior cuando se haya establecido, científicamente o por métodos adecuados a las condiciones y la práctica nacionales, un vínculo directo entre la exposición a factores de riesgo que resulte de las actividades laborales y lo(s) trastorno(s) mentales o del comportamiento contraído(s) por el trabajador» (2.4.2). Además, el Art. 9 de la CD 513 incluye el factor psicosocial entre los factores de riesgo de enfermedad profesional. El burnout no figura por nombre, pero la vía de calificación de trastornos mentales de origen laboral existe. Lo que sí sostiene el material: los profesionales de SST deben actuar preventivamente desde ahora.");

  // ============ 32. CoPsoQ-istas21 ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.1 · CoPsoQ-istas21"); title(s, "El cuestionario psicosocial más usado en español");
  const grp = ["Exigencias psicológicas", "Conflicto trabajo-familia (doble presencia)", "Control sobre el trabajo", "Apoyo social y calidad de liderazgo", "Compensaciones del trabajo", "Capital social"];
  sub(s, "Versión 2: 20 dimensiones agrupadas en 6 grandes grupos", 0.6, 1.7, 7.5);
  grp.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 3.8, y = 2.15 + row * 1.05;
    card(s, x, y, 3.65, 0.9, P.white, 0.08);
    badge(s, String(i + 1), x + 0.2, y + 0.2, 0.5, P.orange, P.navy, 13);
    s.addText(t, { x: x + 0.85, y, w: 2.7, h: 0.9, fontFace: HF, bold: true, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  });
  s.addText("Adaptación española del CoPsoQ danés, elaborada por el ISTAS · versión media para 25 o más trabajadores y versión corta para empresas más pequeñas.", { x: 0.6, y: 5.4, w: 7.45, h: 0.9, fontFace: BF, italic: true, fontSize: 11.5, color: "6B7686", margin: 0, valign: "top" });
  card(s, 8.4, 1.7, 4.35, 4.8, P.navy);
  s.addText("TERCILES DE EXPOSICIÓN", { x: 8.7, y: 1.9, w: 3.8, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  const ter = [["Más favorable", "Mantener condiciones", "8FB98B"], ["Intermedio", "Vigilar y prevenir", "F2C14E"], ["Más desfavorable", "Intervención prioritaria", P.orange]];
  ter.forEach(([t, a, c], i) => {
    const y = 2.35 + i * 1.0;
    s.addShape(pres.shapes.OVAL, { x: 8.7, y: y + 0.12, w: 0.5, h: 0.5, fill: { color: c } });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.white, breakLine: true } }, { text: a, options: { color: "D6DCE4" } }], { x: 9.35, y, w: 3.2, h: 0.8, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  s.addText("El tercio más desfavorable de la población de referencia marca el umbral de alarma.", { x: 8.7, y: 5.4, w: 3.8, h: 0.95, fontFace: QF, italic: true, fontSize: 13, color: P.white, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("6.1 del material: el CoPsoQ es el instrumento más validado a nivel internacional para evaluar riesgos psicosociales. La versión ISTAS21 es la adaptación española realizada por el Instituto Sindical de Trabajo, Ambiente y Salud (ISTAS). El método tiene una versión media (para empresas de 25 o más trabajadores) y una versión corta (para empresas más pequeñas).\nCORRECCIÓN respecto al material: el material presentaba la estructura en 5 áreas (exigencias psicológicas; trabajo activo y posibilidades de desarrollo; apoyo social e inseguridad; compensaciones; doble presencia). La versión 2 del CoPsoQ-istas21 agrupa sus 20 dimensiones en 6 grandes grupos. Nota de verificación: los grupos «exigencias psicológicas» y «conflicto trabajo-familia (doble presencia)» están confirmados; los nombres de los otros cuatro grupos deben contrastarse con el manual oficial del método (ISTAS, 2014) antes de la clase.\nEjemplos de dimensiones mencionadas en el material: exigencias cuantitativas, cognitivas, emocionales y de esconder emociones; influencia, posibilidades de desarrollo, sentido del trabajo; previsibilidad, claridad y conflicto de rol, apoyo social, calidad de liderazgo; estima, inseguridad sobre las condiciones de trabajo; doble presencia.\nResultados: terciles de exposición (más favorable, intermedio, más desfavorable) basados en los valores de referencia de la población trabajadora. El 33 % más desfavorable de la distribución de referencia marca el umbral de alarma.\nConexión con la evaluación (pregunta 3): si el 75 % del área de atención al cliente está en tercil desfavorable en «exigencias emocionales», la acción prioritaria es identificar las causas organizacionales y diseñar un plan de intervención colectivo.");

  // ============ 33. PROCESO DE EVALUACIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.2 · Proceso de evaluación"); title(s, "Seis etapas, de la decisión al seguimiento");
  const et = [["Inicio", "Decisión de la empresa y grupo de trabajo con la empresa, los trabajadores y el técnico SST"], ["Identificación preliminar", "Revisión documental e indicadores indirectos: bajas, rotación, quejas"], ["Evaluación", "Aplicación de un cuestionario validado (p. ej., CoPsoQ-istas21)"], ["Análisis", "Tratamiento estadístico y unidades de análisis prioritarias"], ["Plan de acción", "Elaboración y puesta en marcha de medidas preventivas"], ["Seguimiento", "Evaluación de la eficacia de las medidas adoptadas"]];
  et.forEach(([t, d], i) => {
    const x = 0.6 + i * 2.05;
    card(s, x, 1.7, 1.9, 3.55, i === 2 ? P.navy : P.bone);
    badge(s, String(i + 1), x + 0.2, 1.9, 0.55, P.orange, P.navy, 15);
    s.addText(t, { x: x + 0.2, y: 2.55, w: 1.6, h: 0.75, fontFace: HF, bold: true, fontSize: 13, color: i === 2 ? P.white : P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.2, y: 3.3, w: 1.6, h: 1.9, fontFace: BF, fontSize: 10.5, color: i === 2 ? "D6DCE4" : P.coal, margin: 0, valign: "top" });
    if (i < 5) s.addImage({ data: ic.FaArrowRight, x: x + 1.92, y: 3.35, w: 0.12, h: 0.12 });
  });
  card(s, 0.6, 5.5, 12.15, 1.0, P.navy, 0.1);
  s.addText([{ text: "Otra opción validada:  ", options: { bold: true, color: P.orange } }, { text: "el método F-PSICO del INSST (NTP 926): 44 preguntas, 89 ítems y 9 factores. El Anexo 3 no impone un cuestionario; exige validez y fiabilidad reconocidas.", options: { color: P.white } }],
    { x: 0.9, y: 5.5, w: 11.6, h: 1.0, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.2 del material: etapas de la evaluación e intervención psicosocial: 1) inicio: decisión de la empresa y nombramiento de un grupo de trabajo (empresa + trabajadores + técnico SST); 2) identificación preliminar: revisión documental, indicadores indirectos (bajas, rotación, quejas); 3) evaluación: aplicación del cuestionario CoPsoQ-istas21; 4) análisis e interpretación: tratamiento estadístico e identificación de unidades de análisis prioritarias; 5) elaboración y puesta en marcha del plan de acción preventivo; 6) seguimiento y control: evaluación de la eficacia de las medidas.\nCORRECCIÓN respecto al material: el material atribuía estas etapas a la NTP 926. La NTP 926 describe el método F-PSICO del INSST, no el CoPsoQ. Las etapas se presentan como un proceso general de evaluación psicosocial. En Ecuador, el respaldo normativo para la participación de los trabajadores está en el Anexo 3, Art. 28, num. 6: los planes de acción los elaboran y socializan los responsables de SST en colaboración con los organismos paritarios, y puede formarse un equipo multidisciplinario con profesionales de psicología y trabajo social.\nF-PSICO (NTP 926, 2012): 44 preguntas, 89 ítems, información sobre 9 factores. Herramienta vigente: FPSICO 4.1 (2022).");

  // ============ 34. ANEXO 3 ART. 28 ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.3 · Marco normativo en Ecuador"); title(s, "Lo que exige el Anexo 3, Art. 28");
  const a28 = [["1", "Matriz", "Matriz de identificación de aspectos psicosociales, elaborada por los responsables de SST (con psicología, si la hay)"], ["2", "Medición", "Métodos cuantitativos con validez y fiabilidad reconocidas y/o cualitativos: observación, entrevistas, grupos de discusión"], ["3", "Nivel intolerable", "Evaluación más específica e intervención con carácter prioritario; herramientas específicas ante acoso, discriminación o violencia"], ["4", "Confidencialidad", "Sigilo de la información, de manejo exclusivo de los responsables de SST"], ["5", "Intervención", "Definición, planificación, implementación y seguimiento de medidas, con responsables y recursos"], ["6", "Planes de acción", "Elaborados y socializados con los organismos paritarios de SST"]];
  a28.forEach(([nm, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 6.15, y = 1.7 + row * 1.32;
    card(s, x, y, 5.95, 1.18, P.white, 0.08);
    s.addText("num. " + nm, { x: x + 0.2, y: y + 0.12, w: 1.0, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.2, y: y + 0.42, w: 1.95, h: 0.6, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 2.2, y, w: 3.6, h: 1.18, fontFace: BF, fontSize: 11, color: P.coal, margin: 0, valign: "middle" });
  });
  card(s, 0.6, 5.7, 12.15, 0.8, P.orange, 0.08);
  s.addText([{ text: "Importante:  ", options: { bold: true } }, { text: "omitir la evaluación psicosocial puede considerarse incumplimiento del deber de identificar, evaluar y controlar los riesgos (D.E. 255, Art. 15 num. 2)." }], { x: 0.85, y: 5.7, w: 11.7, h: 0.8, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.3 del material, verificado en el texto del Anexo 3 (AM MDT-2024-196), Art. 28 («De los riesgos psicosociales»): num. 1, los responsables de SST, en colaboración con el profesional de psicología (si la organización lo tiene), elaboran el formato base de la matriz de identificación de aspectos psicosociales laborales, con investigación cualitativa, que estructura: a) factores psicosociales intra y extra laborales; b) factores psicosociales de riesgo o distrés; c) riesgo psicosocial que pueda estar afectando al trabajador. Num. 2: para identificar y medir se emplean métodos cuantitativos (estadísticas, cuestionarios con validez y fiabilidad nacional o internacional reconocida) y/o cualitativos (observación, entrevistas, grupos de discusión); la selección depende de la complejidad, tamaño y contexto del centro de trabajo. Num. 3: si el resultado es intolerable o su equivalente, se realiza una evaluación más específica y una intervención con carácter prioritario; ante acoso laboral, discriminación o violencia se aplican herramientas específicas de medición, intervención y control. Num. 4: se garantiza el sigilo y la confidencialidad de la información, de manejo exclusivo de los responsables de SST. Num. 5: los riesgos se controlan con una intervención psicosocial (definición, planificación, implementación y seguimiento de medidas, con responsables y recursos), primaria, secundaria o terciaria (se ve en el bloque 04). Num. 6: los planes de acción se elaboran y socializan en colaboración con los organismos paritarios; puede formarse un equipo multidisciplinario. Num. 7: seguimiento y evaluación de la intervención.\nD.E. 255, Art. 15, num. 2: identificar peligros, evaluar y controlar los riesgos laborales. El material advierte que la omisión de la evaluación psicosocial puede ser calificada como incumplimiento, con las consecuentes sanciones administrativas y responsabilidad ante el IESS.");

  // ============ 35. DIVISOR 04 ============
  s = divider("04", "Intervención", "Actuar sobre la causa, no sobre el síntoma", "d4", AI);
  s.addNotes("Bloque 04: jerarquía de controles aplicada a riesgos ergonómicos y psicosociales, diseño ergonómico del puesto, intervención psicosocial por niveles y comparativa Ecuador frente a OSHA e ISO 45001. Mensaje central: las medidas organizacionales son las más eficaces y duraderas.");

  // ============ 36. JERARQUÍA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.1 · Jerarquía de controles"); title(s, "Cinco niveles, de mayor a menor eficacia");
  const jer = [["Eliminación", "Rediseñar la tarea para que el riesgo desaparezca", "Automatizar el levantamiento de cargas pesadas con cinta transportadora"], ["Sustitución", "Reemplazar el proceso o el material por uno menos peligroso", "Cambiar contenedores de 25 kg por bolsas de 10 kg con asa ergonómica"], ["Control de ingeniería", "Modificar el entorno o el equipo para reducir la exposición", "Sillas ajustables, mesas de altura regulable, soporte de muñeca"], ["Control administrativo", "Cambios en la organización del trabajo", "Pausas enfocadas en los grupos musculares exigidos, rotación de tareas repetitivas, menos horas extra"], ["Control sobre el trabajador", "Equipos de protección personal, como último recurso", "Guantes antivibración, rodilleras, plantillas amortiguadoras · nunca fajas lumbares"]];
  jer.forEach(([t, d, e], i) => {
    const y = 1.65 + i * 0.97, w = 12.15 - i * 0.5;
    card(s, 0.6, y, w, 0.85, i === 0 ? P.navy : i < 3 ? P.bone : P.white, 0.08);
    if (i >= 3) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.6, y, w, h: 0.85, fill: { color: P.white }, line: { color: "DDDDDD", width: 1 }, rectRadius: 0.08 });
    badge(s, String(i + 1), 0.8, y + 0.17, 0.5, P.orange, P.navy, 14);
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 13.5, color: i === 0 ? P.white : P.navy, breakLine: true } }, { text: d, options: { fontSize: 10.5, color: i === 0 ? "D6DCE4" : P.coal } }], { x: 1.5, y, w: 4.2, h: 0.85, fontFace: BF, margin: 0, valign: "middle" });
    s.addText(e, { x: 5.8, y, w: w - 5.4, h: 0.85, fontFace: QF, italic: true, fontSize: 12, color: i === 0 ? P.white : P.navy, margin: 0, valign: "middle" });
  });
  s.addText("D.E. 255, Art. 49: eliminación · sustitución · control de ingeniería · control administrativo · control sobre el trabajador", { x: 0.6, y: 6.55, w: 12.15, h: 0.3, fontFace: BF, italic: true, fontSize: 9.5, color: "6B7686", margin: 0 });
  footer(s);
  s.addNotes("7.1 del material (jerarquía de controles aplicada a riesgos ergonómicos y psicosociales): 1) eliminación: rediseñar la tarea para que el riesgo desaparezca (automatizar el levantamiento de cargas pesadas con cinta transportadora); 2) sustitución: reemplazar el proceso o material por uno menos peligroso (cambiar contenedores de 25 kg por bolsas de 10 kg con asa ergonómica); 3) control de ingeniería: modificar el entorno o el equipo (sillas ajustables, mesas a altura regulable, soporte de muñeca); 4) control administrativo: cambios en la organización del trabajo (pausas, rotación de tareas repetitivas, reducción de horas extras); 5) EPP como último recurso (guantes antivibración, rodilleras para trabajo de rodillas, plantillas amortiguadoras).\nPRECISIONES (verificadas): a) El D.E. 255, Art. 49, nombra el quinto nivel «control sobre el trabajador»; se usa ese término. b) El material proponía «pausas activas cada 90 minutos» sin fuente; el Anexo 3 (Art. 21, num. 4) pide pausas enfocadas en los grupos musculares afectados, según los niveles de producción y las características individuales. La frecuencia concreta debe definirla la evaluación del puesto. c) El Anexo 3 (Art. 20, num. 5) excluye expresamente el soporte o faja lumbar como medida de protección ante el riesgo ergonómico.");

  // ============ 37. DISEÑO DEL PUESTO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.2 · Diseño ergonómico del puesto"); title(s, "Diseñar para el trabajador real, no para el promedio");
  const dp = [["FaSlidersH", "Altura de trabajo", "Codos ligeramente flexionados (≈ 90°) para trabajo de precisión; más baja para trabajos con fuerza."], ["FaHandsHelping", "Zona de alcance", "Objetos frecuentes dentro del arco de alcance óptimo: 30 a 45 cm del cuerpo."], ["FaDesktop", "Zona de visión", "Pantalla a la altura de los ojos o ligeramente por debajo, a 50–70 cm."], ["FaChild", "Asiento", "Soporte lumbar, altura ajustable, bordes redondeados y pies apoyados en el suelo o en un reposapiés."], ["FaEye", "Iluminación localizada", "Para tareas de detalle, sin reflejos en la pantalla."], ["FaTools", "Acceso a herramientas", "Sin inclinaciones forzadas ni alcances fuera del área óptima."]];
  dp.forEach(([k, t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.7 + row * 2.4;
    card(s, x, y, 3.95, 2.25, P.white);
    circleIcon(s, k, x + 0.25, y + 0.25, 0.7, P.bone);
    s.addText(t, { x: x + 1.1, y: y + 0.25, w: 2.7, h: 0.7, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.25, y: y + 1.05, w: 3.5, h: 1.1, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("7.2 del material: el diseño del puesto debe considerar las dimensiones antropométricas del trabajador real (no del «trabajador promedio»): altura de trabajo (codos ligeramente flexionados, ~90°, para trabajo de precisión; más baja para trabajos con fuerza); zona de alcance (objetos frecuentes dentro del arco óptimo, 30–45 cm del cuerpo); zona de visión (pantallas a la altura de los ojos o ligeramente por debajo, a 50–70 cm); asiento (soporte lumbar, altura ajustable, bordes redondeados, pies apoyados en el suelo o reposapiés); iluminación localizada para tareas de detalle, sin reflejos en la pantalla; acceso a herramientas sin inclinación forzada ni alcances fuera del área óptima.\nRespaldo normativo: Anexo 3, Art. 19 (verificado): los puestos se diseñan de acuerdo con la antropometría del personal y la evaluación del riesgo de carga, con énfasis en los grupos de atención prioritaria, evitando pisos irregulares o resbaladizos, cargas alejadas del cuerpo y posturas inadecuadas.\nPregunta al grupo: mira tu propio puesto ahora mismo. ¿Cuál de estos seis puntos no cumples? Suele ser la altura de la pantalla.");

  // ============ 38. INTERVENCIÓN PSICOSOCIAL ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "7.3 · Intervención psicosocial"); title(s, "Tres niveles: el organizacional pesa más");
  tbl(s, ["Nivel", "Medidas recomendadas", "Eficacia"], [
    ["Organizacional (estructural)", "Rediseño de cargas, horarios flexibles, roles claros, liderazgo positivo, política de desconexión digital", "Alta: ataca la raíz"],
    ["Grupal (equipos)", "Reuniones de seguimiento, trabajo colaborativo, resolución de conflictos, reconocimiento de logros", "Media-alta"],
    ["Individual (persona)", "Talleres de gestión del estrés, técnicas de relajación, programas de asistencia al empleado (EAP)", "Media: no sustituye lo organizacional"]],
    { y: 1.7, w: 7.9, colW: [2.2, 3.9, 1.8], rowH: [0.5, 1.05, 1.05, 1.05], fs: 11.5 });
  card(s, 8.8, 1.7, 3.95, 3.65, P.bone);
  s.addText("ANEXO 3, ART. 28 NUM. 5", { x: 9.05, y: 1.85, w: 3.5, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText([{ text: "Primaria: ", options: { bold: true, color: P.navy } }, { text: "reduce los factores de riesgo antes de que aparezcan síntomas.", options: { color: P.coal, breakLine: true } }, { text: "Secundaria: ", options: { bold: true, color: P.navy } }, { text: "informa y capacita para afrontar los factores de riesgo.", options: { color: P.coal, breakLine: true } }, { text: "Terciaria: ", options: { bold: true, color: P.navy } }, { text: "rehabilita y trata a quienes ya presentan síntomas.", options: { color: P.coal } }],
    { x: 9.05, y: 2.2, w: 3.5, h: 3.05, fontFace: BF, fontSize: 12, margin: 0, valign: "top", paraSpaceAfter: 6 });
  card(s, 0.6, 5.55, 12.15, 0.95, P.navy, 0.1);
  s.addImage({ data: ic.FaExclamationTriangle, x: 0.9, y: 5.75, w: 0.55, h: 0.55 });
  s.addText([{ text: "Error frecuente:  ", options: { bold: true, color: P.orange } }, { text: "aplicar solo talleres individuales de manejo del estrés sin tocar las causas organizacionales. Es tratar el síntoma, no la enfermedad.", options: { color: P.white } }], { x: 1.7, y: 5.55, w: 10.85, h: 0.95, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("7.3 del material: la intervención en factores psicosociales opera en tres niveles: organizacional (estructural), grupal (equipos) e individual (trabajador). Las medidas organizacionales son las más eficaces y duraderas. Organizacional: rediseño de cargas de trabajo, horarios flexibles, comunicación clara de roles, liderazgo positivo, política de desconexión digital (eficacia alta: ataca la raíz). Grupal: reuniones de seguimiento, trabajo colaborativo, resolución de conflictos, reconocimiento de logros (media-alta). Individual: talleres de gestión del estrés, mindfulness, técnicas de relajación, programas EAP (Employee Assistance Program) (media: no sustituye la intervención organizacional).\nAnexo 3, Art. 28, num. 5 (verificado): la intervención psicosocial se dirige a eliminar, disminuir y/o controlar los factores de riesgo, centrándose prioritariamente en las condiciones laborales psicosociales, en los trabajadores y en su interacción. Según su especificidad será: a) primaria, orientada a reducir los factores de riesgo o alterar su naturaleza antes de que el trabajador experimente síntomas; b) secundaria, centrada en informar y capacitar a los trabajadores con herramientas cognitivo-conductuales; c) terciaria, acciones reactivas para rehabilitar o tratar a quienes ya presentan signos y síntomas.\nError frecuente del profesional SST novato (material): implementar únicamente programas individuales de «manejo del estrés» (yoga, meditación) sin abordar las causas organizacionales. Esto equivale a tratar síntomas, no la enfermedad. ISO 45001:2018 exige que las intervenciones estén integradas en el sistema de gestión SST y que se evalúe su eficacia.\nConexión con la evaluación (pregunta 9): la intervención más eficaz es el rediseño de la organización del trabajo para reducir exigencias cuantitativas excesivas.");

  // ============ 39. COMPARATIVA INTERVENCIÓN ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "7.4 · Comparativa"); title(s, "Ecuador frente a OSHA, NIOSH e ISO 45001");
  tbl(s, ["Elemento", "Ecuador (Anexo 3 del AM 196 · CD 513)", "OSHA · NIOSH · ISO 45001:2018"], [
    ["Obligación de intervenir", "D.E. 255, Art. 15 num. 2: controlar todos los riesgos · Anexo 3, Art. 28: intervención psicosocial con responsables y recursos", "ISO 45001: cláusulas 6.1 (planificación) y 8.1 (control operacional) · 8.1.2: jerarquía de controles"],
    ["Factores psicosociales", "D.E. 255, Art. 46 los define · Anexo 3, Art. 28 fija cómo evaluarlos", "ISO 45001, 6.1.2.1: incluye carga de trabajo, horas, acoso, liderazgo y cultura al identificar peligros"],
    ["Bienestar y salud", "D.E. 255, Art. 15 num. 4: gestión integral de la salud de los trabajadores", "NIOSH: enfoque Total Worker Health · ISO 45001, 9.1: seguimiento y medición del desempeño SST"]],
    { y: 1.7, colW: [2.4, 5.0, 4.75], rowH: [0.5, 1.3, 1.15, 1.15], fs: 12 });
  footer(s);
  s.addNotes("7.4 del material, con correcciones verificadas:\nObligación de intervención: D.E. 255, Art. 15, num. 2 (identificar, evaluar y controlar los riesgos laborales) y Anexo 3, Art. 28 (intervención psicosocial). ISO 45001: cláusulas 6.1 (acciones para abordar riesgos y oportunidades) y 8.1 (planificación y control operacional); la 8.1.2 establece la jerarquía de controles.\nCORRECCIONES respecto al material: 1) El material decía que «OSHA recomienda programas de Total Worker Health»; Total Worker Health es un enfoque de NIOSH. 2) El material afirmaba que la cláusula 9.1 de ISO 45001 «incluye seguimiento de salud mental»; la 9.1 trata del seguimiento, medición, análisis y evaluación del desempeño SST, sin mencionar la salud mental de forma explícita. Donde la norma sí incorpora lo psicosocial es en la identificación de peligros (6.1.2.1), que incluye factores sociales como la carga de trabajo, las horas de trabajo, la victimización, el acoso y la intimidación, además del liderazgo y la cultura de la organización. 3) Las líneas genéricas «Acuerdos MDT promueven programas de bienestar; IESS integra salud mental en prestaciones» no tenían una norma concreta citada; se reemplazan por artículos verificados del D.E. 255 (Art. 15, num. 4: garantizar la gestión integral de la salud de los trabajadores; Art. 46) y del Anexo 3 (Art. 28).");

  // ============ 40. CASO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 40 min"); title(s, "Caso: la línea de ensamblaje de Industrias del Litoral S.A.", { w: 12.15, size: 26 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 4.6, h: 3.45 });
  credit(s, AI, 0.6, 4.8, 4.6);
  const ctx = [["45", "trabajadores en ensamblaje manual"], ["8 h", "de pie, el mismo movimiento cada 15 s"], ["3", "operarias pidieron cambio de puesto este mes"], ["72 %", "en tercil desfavorable: exigencias cuantitativas, monotonía"]];
  ctx.forEach(([v, t], i) => {
    const y = 5.2 + i * 0.34;
    s.addText([{ text: v + "  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 0.6, y, w: 4.6, h: 0.32, fontFace: BF, fontSize: 10.5, margin: 0, valign: "middle" });
  });
  const qs = ["Estima de forma observacional la puntuación REBA y el nivel de acción. Justifica con los segmentos del cuerpo implicados.", "¿Cumple el criterio de movimiento repetitivo (Silverstein y Anexo 3, Art. 21)? Si además cargan una pieza de 3 kg con frecuencia alta, ¿qué factor NIOSH se afecta más?", "Con el CoPsoQ y los síntomas, propone 3 medidas: una organizacional, una de ingeniería y una administrativa, con su nivel en la jerarquía.", "¿Qué obligaciones tiene el empleador según el Art. 15 del D.E. 255? ¿Qué artículo del Código del Trabajo respalda condiciones de trabajo adecuadas?"];
  qs.forEach((q, i) => {
    const y = 1.6 + i * 1.13;
    card(s, 5.5, y, 7.25, 1.0, i % 2 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), 5.7, y + 0.23, 0.55, P.orange, P.navy, 15);
    s.addText(q, { x: 6.45, y, w: 6.15, h: 1.0, fontFace: BF, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 5.5, 6.15, 7.25, 0.5, P.navy, 0.08);
  s.addText([{ text: "Entrega: ", options: { bold: true, color: P.orange } }, { text: "máximo 2 páginas, con fundamento en el D.E. 255, la CD 513 e ISO 45001", options: { color: P.white } }], { x: 5.7, y: 6.15, w: 6.9, h: 0.5, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo en esta sesión: 25 min de trabajo + 15 min de puesta en común. La entrega escrita (máximo 2 páginas) queda como tarea.\nContexto (actividad práctica del material; la empresa es ficticia: Industrias del Litoral S.A.): empresa de manufactura ligera con 45 trabajadores en línea de ensamblaje manual. Las operarias trabajan 8 horas de pie, realizando el mismo movimiento (insertar pieza) cada 15 segundos. Han reportado dolor lumbar y tendinitis de muñeca, y tres operarias han pedido cambio de puesto en el último mes. Los resultados del CoPsoQ-istas21 aplicado hace 3 semanas muestran que el 72 % del departamento está en tercil desfavorable en «exigencias cuantitativas» y «trabajo monótono».\nPreguntas: 1) Aplica REBA de forma observacional a la postura descrita: ¿qué puntuación aproximada estimarías y qué nivel de acción requerirías? Justifica con los factores del cuerpo involucrados. 2) ¿Cumple el puesto los criterios de «movimiento repetitivo» según Silverstein? ¿Qué factor de la ecuación NIOSH se vería más afectado si también cargan una pieza de 3 kg con frecuencia alta? (Se agrega el criterio del Anexo 3, Art. 21, para que el análisis incluya la norma ecuatoriana.) 3) Con base en los resultados del CoPsoQ y el contexto clínico (dolor, solicitudes de cambio), elabora un plan de intervención con al menos 3 medidas: una organizacional, una de ingeniería y una administrativa; indica el nivel de la jerarquía de controles de cada una. 4) ¿Qué obligaciones concretas tiene el empleador según el Art. 15 del D.E. 255 ante este escenario? ¿Qué artículo del Código del Trabajo respalda el derecho del trabajador a condiciones de trabajo adecuadas?\nEntrega: documento de máximo 2 páginas con las respuestas estructuradas, con fundamento normativo (D.E. 255, CD 513, ISO 45001) y referencias al método aplicado.\nPistas para la puesta en común (no mostrar en pantalla): ciclo de 15 s → cumple los dos criterios de repetitividad; con 3 kg y alta frecuencia, el factor más afectado es FM; además, una carga de 3–5 kg con más de 5 levantamientos por minuto obliga a evaluar según el Anexo 3, Art. 20. El tercil desfavorable en exigencias cuantitativas apunta a una intervención organizacional (ritmo, dotación, rotación), no solo a talleres individuales.\nDinámica sugerida: grupos de 3 en salas paralelas; cada grupo presenta una sola medida en la puesta en común para que no se repitan.");

  // ============ 41. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["La ergonomía adapta el trabajo a la persona, no al revés", "RULA brazos · REBA cuerpo completo · NIOSH levantamiento", "LI > 1: el peso supera el límite recomendado", "Los factores psicosociales son riesgos reales, no problemas personales", "Tercil desfavorable: intervención organizacional", "El D.E. 255 obliga a gestionar TODOS los riesgos"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 14.5, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del material: 1) La ergonomía adapta el trabajo al ser humano, no al contrario; su objetivo es prevenir TME, fatiga y error humano; las tres ramas (física, cognitiva, organizacional) se abordan de forma integrada. 2) RULA (miembro superior), REBA (cuerpo completo) y NIOSH (levantamiento) son los métodos más usados. 3) LI > 1,0 indica exposición inaceptable. 4) Los factores psicosociales son riesgos laborales reales, no «problemas personales»: generan daño verificable (burnout CIE-11 QD85, TME agravado, hipertensión, depresión); el D.E. 255 obliga a evaluarlos y controlarlos. 5) El CoPsoQ-istas21 es el instrumento estándar; el tercil desfavorable requiere acción organizacional, no solo formación individual; la intervención organizacional es más eficaz que la individual. 6) El D.E. 255 obliga a gestionar todos los riesgos (Art. 15, num. 2), y el Anexo 3 (AM MDT-2024-196), que lo desarrolla, contempla expresamente los ergonómicos (Arts. 19 a 27) y los psicosociales (Art. 28).\nConexión con el resto del curso: los riesgos ergonómicos y psicosociales se potencian con los riesgos físicos del Módulo 4 (ruido, calor, iluminación). En el Módulo 7 (Medicina del Trabajo) veremos cómo los exámenes periódicos detectan TME y patologías psicosomáticas. En el Módulo 10 (Sistema de Gestión SST) los integraremos en el ciclo PHVA de la ISO 45001.\nEVALUACIÓN: 10 preguntas, mínimo 7/10, en la plataforma. Las respuestas están en el material del instructor; no las muestres en pantalla. Nota para el instructor: en la pregunta 10, la opción correcta (c) dice que el burnout «aún no está en la lista formal del CD 513»; es correcto que no figura por nombre, pero recuerda que el punto 2.4.2 del Primer Anexo permite calificar otros trastornos mentales de origen laboral.");

  // ============ 42. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 5 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Ergonomía y factores psicosociales", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 6"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo. Marco normativo: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo (Arts. 15, 45, 46, 47 y 49) y el Anexo 3 del AM MDT-2024-196, que lo desarrolla: Norma Técnica en Seguridad e Higiene del Trabajo (Arts. 10, 19 a 28); IESS, Resolución CD 513 (2016), Art. 9 y Primer Anexo. Bibliografía técnica: McAtamney y Corlett (1993), RULA, Applied Ergonomics 24(2): 91–99; Hignett y McAtamney (2000), REBA, Applied Ergonomics 31(2): 201–205; Waters, Putz-Anderson, Garg y Fine (1993), ecuación NIOSH revisada, Ergonomics 36(7): 749–776; Silverstein, Fine y Armstrong (1986), British Journal of Industrial Medicine 43(11): 779–784; Silverstein, Fine y Armstrong (1987), Occupational factors and carpal tunnel syndrome, American Journal of Industrial Medicine 11: 343–358; Moncada, Llorens y Kristensen (2002), Manual del método CoPsoQ-istas21, ISTAS; INSST, NTP 703 (método COPSOQ) y NTP 926 (F-PSICO, 2012); IEA (2000), definición y dominios de la ergonomía; OIT (1986), Factores psicosociales en el trabajo; OMS (2019), burnout como fenómeno ocupacional (CIE-11 QD85); ISO 45001:2018; OSHA (2000), 29 CFR 1910.900, revocada en 2001; NIOSH (1997), Musculoskeletal Disorders and Workplace Factors, publicación 97-141; Compendio de Actividades Físicas para adultos (2024).");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_05_Ergonomia_y_factores_psicosociales.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
