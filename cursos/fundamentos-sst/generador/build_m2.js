// Módulo 2 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 2 — Marco normativo";


  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/N1.png", 5.933, 7.5, "centre", 642),
    d1: await photo("canva/N2.png", 6.0, 7.5, "west", 900),
    d2: await photo("canva/N3_div.png", 6.0, 7.5, "centre", 760),
    d3: await photo("canva/N4.png", 6.0, 7.5, "centre", 900),
    d4: await photo("canva/C5.png", 6.0, 7.5, "west", 900),
    crane: await photo("canva/C4.png", 5.6, 3.9),
  };
  const ic = {};
  const need = {
    FaLandmark: P.orange, FaBook: P.orange, FaFileContract: P.orange, FaHospital: P.orange, FaLaptop: P.orange, FaFlagUsa: P.orange, FaCertificate: P.orange,
    FaQuoteLeft: P.orange, FaArrowRight: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaBalanceScale: P.white,
    FaHandHoldingHeart: P.navy, FaShieldAlt: P.navy, FaBaby: P.navy, FaUsers: P.navy, FaGavel: P.navy, FaBriefcase: P.navy,
    FaClipboardCheck: P.navy, FaLayerGroup: P.navy, FaTools: P.navy, FaUserInjured: P.navy, FaUserMd: P.navy, FaBell: P.navy,
    FaCalendarAlt: P.navy, FaMoneyBillWave: P.navy, FaRedo: P.navy, FaSearch: P.navy, FaLock: P.navy, FaDoorOpen: P.navy,
    FaHardHat: P.navy, FaFlask: P.navy, FaIndustry: P.navy, FaShip: P.navy, FaAnchor: P.navy, FaFileAlt: P.navy, FaBuilding: P.navy,
    FaSyncAlt: P.orange, FaCheck: P.navy, FaExclamationTriangle: P.navy, FaGlobeAmericas: P.navy, FaStamp: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaBalanceScaleNavy = await icon("FaBalanceScale", P.navy);
  ic.FaExclW = await icon("FaExclamationTriangle", P.white);
  ic.FaLaptopW = await icon("FaLaptop", P.white);
  ic.FaFileContractW = await icon("FaFileContract", P.white);
  ic.FaIndustryW = await icon("FaIndustry", P.white);
  ic.FaHardHatW = await icon("FaHardHat", P.white);
  ic.FaCalW = await icon("FaCalendarAlt", P.white);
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

  // ---------- plantilla de concepto (igual que M3, M4 y M5) ----------
  const RX = 5.65, RW = 7.1;
  const concept = (k, ttl, sym, def, how, o = {}) => {
    const s = pres.addSlide(); bg(s, o.bg || P.white);
    kicker(s, k); title(s, ttl, { size: o.titleSize || 30 });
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
  const cells = (s, items, cols, y, ch, fill = P.bone, fs = 12.5) => {
    const gap = 0.15, cw = (RW - gap * (cols - 1)) / cols;
    items.forEach(([k, t], i) => {
      const x = RX + (i % cols) * (cw + gap), yy = y + Math.floor(i / cols) * (ch + gap);
      card(s, x, yy, cw, ch, fill, 0.08);
      circleIcon(s, k, x + 0.15, yy + (ch - 0.5) / 2, 0.5, P.white);
      s.addText(t, { x: x + 0.8, y: yy, w: cw - 0.9, h: ch, fontFace: HF, bold: true, fontSize: fs, color: P.navy, margin: 0, valign: "middle" });
    });
  };
  const tcard = (s, x, y, w, h, t, d, fill = P.bone, tc = P.navy, fs = 12) => {
    card(s, x, y, w, h, fill, 0.08);
    s.addText(t, { x: x + 0.2, y: y + 0.12, w: w - 0.4, h: 0.35, fontFace: HF, bold: true, fontSize: 13, color: fill === P.navy ? P.orange : tc, margin: 0 });
    s.addText(d, { x: x + 0.2, y: y + 0.5, w: w - 0.4, h: h - 0.6, fontFace: BF, fontSize: fs, color: fill === P.navy ? P.white : P.coal, margin: 0, valign: "top" });
  };
  // cifra grande (porcentajes, plazos)
  const bigfig = (s, num, label, y = 1.7, h = 1.45) => {
    card(s, RX, y, RW, h, P.navy, 0.1);
    s.addText(num, { x: RX + 0.3, y, w: 2.6, h, fontFace: HF, bold: true, fontSize: 54, color: P.orange, margin: 0, valign: "middle" });
    s.addText(label, { x: RX + 2.9, y, w: RW - 3.2, h, fontFace: BF, fontSize: 13, color: P.white, margin: 0, valign: "middle" });
  };

  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, "Imagen referencial generada con IA", 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 02", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Marco normativo", { x: 0.6, y: 2.95, w: 6.7, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0 });
  s.addText("Ecuador y referentes internacionales", { x: 0.6, y: 3.85, w: 6.7, h: 0.6, fontFace: QF, italic: true, fontSize: 24, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 4.75, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "5 horas", options: { bold: true, color: P.white } }, { text: "   ·   D.E. 255 · CD 513 · SUT · OSHA · ISO 45001", options: { color: P.gray } }],
    { x: 0.6, y: 5.05, w: 6.7, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 2. Este es el módulo más normativo del curso: 5 horas, 7 subtemas, una actividad práctica (diagnóstico normativo de Industrias del Litoral S.A.) y una evaluación de 10 preguntas (aprobación 7/10).\nNormativa que se estudia: D.E. 255 (2024), Código del Trabajo, IESS / CD 513, Acuerdos MDT, SUT, OSHA 29 CFR e ISO 45001:2018.\nIdea fuerza (Introducción del PDF): conocer las leyes, reglamentos y estándares aplicables no es una opción; es una responsabilidad legal y ética de todo profesional vinculado al ámbito laboral.\n\nREPASO DEL M1 (3 min): ¿qué diferencia hay entre peligro y riesgo? ¿cuál es el primer eslabón de la cadena ILCI? (falta de control). Conecta: la normativa es parte del «control» que exige la gestión.");

  // ============ 2. RUTA DEL MÓDULO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Siete paradas, de la Constitución a ISO 45001");
  const ruta = [["FaLandmark", "2.1", "Sistema jurídico ecuatoriano"], ["FaBook", "2.2", "Decreto Ejecutivo 255"], ["FaFileContract", "2.3", "Acuerdos del MDT"], ["FaHospital", "2.4", "IESS · CD 513"], ["FaLaptop", "2.5", "SUT"], ["FaFlagUsa", "2.6", "OSHA · 29 CFR"], ["FaCertificate", "2.7", "ISO 45001:2018"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.75;
    card(s, x, 2.0, 1.6, 3.2, P.white);
    s.addText(num, { x: x + 0.2, y: 2.2, w: 1.3, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.2, y: 2.9, w: 0.6, h: 0.6 });
    s.addText(t, { x: x + 0.2, y: 3.7, w: 1.3, h: 1.3, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "diagnóstico normativo de una empresa  ·  evaluación de 10 preguntas (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (5 h = 300 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M1 y rompehielos (15 min)\n0:15 2.1 Sistema jurídico laboral ecuatoriano + dinámica «¿Quién manda?» (35 min)\n0:50 2.2 Decreto Ejecutivo 255 + autochequeo del Art. 15 (40 min)\n1:30 PAUSA ACTIVA 1 (10 min)\n1:40 2.3 Acuerdos Ministeriales del MDT (20 min)\n2:00 2.4 Resolución CD 513 — IESS (30 min)\n2:30 PAUSA ACTIVA 2 (10 min)\n2:40 2.5 SUT: obligaciones y sanciones + «Mi calendario SUT» (30 min)\n3:10 2.6 OSHA (20 min)\n3:30 2.7 ISO 45001:2018 + reto de comparación (25 min)\n3:55 PAUSA BREVE (5 min)\n4:00 Actividad práctica: Industrias del Litoral S.A. (30 min de trabajo + 15 de puesta en común)\n4:45 Puntos clave y evaluación (15 min)\nSi un tema se alarga, recorta OSHA (es referente, no norma obligatoria en Ecuador), no la actividad práctica ni la evaluación.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Identificar", "la jerarquía del sistema jurídico laboral ecuatoriano", "Conocimiento"], ["Analizar", "el contenido, alcance y los tres Anexos del D.E. 255", "Comprensión"], ["Explicar", "las obligaciones del empleador en el SUT", "Aplicación"], ["Comparar", "la CD 513 con OSHA e ISO 45001:2018", "Análisis"], ["Aplicar", "criterios normativos para evaluar el cumplimiento legal", "Evaluación"]];
  objs.forEach(([v, t, lvl], i) => {
    const y = 1.85 + i * 0.92;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.55, h: 0.55, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.74, y: y + 0.14, w: 0.27, h: 0.27 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.35, y: y - 0.05, w: 5.4, h: 0.65, fontFace: BF, fontSize: 15, valign: "middle", margin: 0 });
    s.addText(lvl, { x: 6.85, y: y + 0.08, w: 1.45, h: 0.38, fontFace: HF, bold: true, fontSize: 9, color: P.sky, align: "center", valign: "middle", margin: 0, line: { color: P.sky, width: 1 } });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Identificar, interpretar y aplicar la normativa SST ecuatoriana, y compararla con OSHA e ISO 45001:2018.", { x: 9.1, y: 2.2, w: 3.7, h: 2.8, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general (completo): identificar, interpretar y aplicar la normativa SST ecuatoriana (Constitución, Código del Trabajo, D.E. 255, CD 513, Acuerdos MDT, SUT) y compararla con los referentes internacionales OSHA e ISO 45001:2018.\nCompetencias — Saber (cognitiva): reconocer y citar los principales cuerpos normativos ecuatorianos e internacionales aplicables a la SST. Saber hacer (procedimental): verificar el nivel de cumplimiento normativo de una organización con checklists basados en el D.E. 255. Saber ser (actitudinal): asumir una postura proactiva frente al cumplimiento legal, comprendiendo que la normativa protege vidas humanas.\n\nROMPEHIELOS «La norma que me pidieron» (8 min): cada participante escribe en el chat una obligación de SST que le hayan pedido cumplir en su trabajo (por ejemplo: subir algo al SUT, tener comité, hacer exámenes médicos). Agrupa las respuestas en voz alta por norma: así verán que casi todo lo que hacen a diario tiene una base legal que hoy van a ubicar. Guarda la lista para los puntos clave.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Sistema jurídico laboral", "Qué norma manda sobre cuál", "d1", "Imagen referencial generada con IA");
  s.addNotes("Toda norma jurídica debe alinearse a la jerarquía que establece la Constitución (2008). En SST esa jerarquía va desde la Constitución hasta el Reglamento Interno de cada empresa.");

  // ============ 5. PIRÁMIDE ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.1 · Jerarquía normativa"); title(s, "De la Constitución al reglamento de tu empresa");
  const lv = [["1°", "Constitucional", "Constitución (2008)", "Arts. 326, 332, 369"], ["2°", "Internacional", "Convenios OIT · Decisión 584 CAN", "Prevalecen sobre la ley interna (Art. 425)"], ["3°", "Legal", "Código del Trabajo · Ley de Seguridad Social", "Obligaciones, prestaciones IESS"], ["4°", "Reglamentario", "D.E. 255 (2024) · CD 513", "Reglamento técnico operativo de SST"], ["5°", "Administrativo", "Acuerdos MDT · Normas INEN", "Requisitos por actividad, formularios, SUT"], ["6°", "Empresarial", "Reglamento Interno de SST", "Adaptación a la realidad de cada empresa"]];
  const lc = [[P.orange, P.navy], [P.navy, P.white], [P.navy, P.white], [P.sky, P.white], [P.sky, P.white], [P.gray, P.navy]];
  lv.forEach(([o, nm, inst, ap], i) => {
    const w = 1.9 + i * 0.85, x = 3.5 - w / 2 + 0.6, y = 1.7 + i * 0.78;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.68, fill: { color: lc[i][0] } });
    s.addText([{ text: o + "  ", options: { bold: true } }, { text: nm, options: { bold: true } }], { x, y, w, h: 0.68, fontFace: HF, fontSize: 12, color: lc[i][1], align: "center", valign: "middle", margin: 0 });
    s.addText([{ text: inst, options: { bold: true, color: P.navy, breakLine: true } }, { text: ap, options: { color: "6B7686" } }], { x: 7.3, y, w: 5.45, h: 0.68, fontFace: BF, fontSize: 11.5, valign: "middle", margin: 0 });
    const lw = 7.15 - (x + w + 0.1);
    if (lw > 0.15) s.addShape(pres.shapes.LINE, { x: x + w + 0.1, y: y + 0.34, w: lw, h: 0, line: { color: P.gray, width: 1, dashType: "dash" } });
  });
  footer(s);
  s.addNotes("Jerarquía en materia de SST (tabla 2.1.1 del PDF):\n1° Constitucional — Constitución de la República del Ecuador (2008). Arts. 326, 332, 369: derecho al trabajo seguro, protección especial y seguridad social.\n2° Internacional — Tratados y convenios ratificados por Ecuador (Convenios OIT; Decisión 584 de la CAN — Instrumento Andino de SST — y su Reglamento, Resolución 957). Prevalecen sobre la ley interna (Constitución, Art. 425).\n3° Legal — Código del Trabajo y Ley de Seguridad Social: obligaciones empleador-trabajador, prestaciones IESS, riesgos laborales.\n4° Reglamentario — D.E. 255 (2024) y resoluciones del IESS (CD 513): reglamento técnico operativo de SST; Seguro de Riesgos del Trabajo.\n5° Administrativo — Acuerdos Ministeriales del MDT y normas INEN: requisitos específicos por actividad, formularios, plazos SUT.\n6° Empresarial — Reglamento Interno de SST y políticas: adaptación de la normativa a la realidad de cada empresa.\n\nDINÁMICA «¿Quién manda?» (8 min): lee en desorden cinco normas (Reglamento Interno, D.E. 255, Constitución, AM MDT-2024-196, Código del Trabajo) y pide que las ordenen en el chat de mayor a menor jerarquía. Luego plantea: «el reglamento interno dice que el EPP lo paga el trabajador; ¿vale?». Respuesta: no; ninguna norma inferior puede reducir derechos de una superior.");

  // ============ 6. SUPREMACÍA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "2.1 · Principio de supremacía constitucional");
  s.addImage({ data: ic.FaBalanceScale, x: 0.6, y: 1.4, w: 1.2, h: 1.2 });
  s.addText("Ningún instrumento normativo puede contradecir a la Constitución.", { x: 0.6, y: 2.9, w: 7.2, h: 1.8, fontFace: HF, bold: true, fontSize: 32, color: P.white, margin: 0, valign: "top" });
  s.addText("Las empresas no pueden invocar normativas internas para reducir derechos constitucionales.", { x: 0.6, y: 4.9, w: 7.0, h: 1.0, fontFace: QF, italic: true, fontSize: 19, color: P.gray, margin: 0, valign: "top" });
  card(s, 8.4, 1.4, 4.35, 4.6, P.bone);
  s.addText("Art. 326.5", { x: 8.75, y: 1.7, w: 3.7, h: 0.6, fontFace: HF, bold: true, fontSize: 26, color: P.orange, margin: 0 });
  s.addText("Derecho a un ambiente de trabajo adecuado y propicio que garantice salud, integridad, seguridad, higiene y bienestar.", { x: 8.75, y: 2.4, w: 3.7, h: 2.0, fontFace: BF, fontSize: 15, color: P.navy, margin: 0, valign: "top" });
  s.addText("Prevalece sobre cualquier disposición de menor jerarquía.", { x: 8.75, y: 4.6, w: 3.7, h: 1.0, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "top" });
  source(s, "Constitución de la República del Ecuador (2008), Arts. 424 y 326, num. 5.", true);
  footer(s, true);
  s.addNotes("La Constitución (2008) establece en su Art. 424 el principio de supremacía constitucional. En SST, esto significa que el derecho de los trabajadores a un ambiente de trabajo saludable y seguro (Art. 326.5) prevalece sobre cualquier disposición de menor jerarquía. Las empresas no pueden invocar normativas internas para reducir derechos constitucionales.");

  // ============ 7. CONSTITUCIÓN ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.1 · La Constitución y el trabajo seguro"); title(s, "Cinco artículos que todo profesional SST cita");
  const arts = [["FaBriefcase", "Art. 33", "El trabajo es un derecho y un deber social, en condiciones justas, dignas y equitativas."], ["FaShieldAlt", "Art. 326.5", "Ambiente adecuado que garantice salud, integridad, seguridad, higiene y bienestar."], ["FaBaby", "Art. 332", "Derechos reproductivos; protección de trabajadoras embarazadas."], ["FaHandHoldingHeart", "Art. 369", "El seguro universal obligatorio cubre, entre otras contingencias, los riesgos de trabajo."], ["FaBalanceScaleNavy", "Art. 424", "La Constitución es la norma suprema y prevalece sobre cualquier otra."]];
  arts.forEach(([k, a, t], i) => {
    const x = 0.6 + i * 2.48, hl = i === 1;
    card(s, x, 1.9, 2.25, 4.2, hl ? P.navy : P.bone);
    circleIcon(s, k, x + 0.3, 2.2, 0.9, hl ? P.orange : P.white);
    s.addText(a, { x: x + 0.3, y: 3.3, w: 1.9, h: 0.5, fontFace: HF, bold: true, fontSize: 18, color: hl ? P.orange : P.navy, margin: 0 });
    s.addText(t, { x: x + 0.3, y: 3.9, w: 1.8, h: 2.0, fontFace: BF, fontSize: 12, color: hl ? P.white : P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Tabla 2.1.2 del PDF:\nArt. 33: el trabajo es un derecho y un deber social. El Estado garantizará condiciones justas, dignas y equitativas de trabajo.\nArt. 326, num. 5: toda persona tendrá derecho a desarrollar sus labores en un ambiente adecuado y propicio que garantice su salud, integridad, seguridad, higiene y bienestar.\nArt. 332: el Estado garantizará el respeto a los derechos reproductivos de las personas trabajadoras, con énfasis en la protección de trabajadoras embarazadas.\nArt. 369: el seguro universal obligatorio cubrirá, entre otras contingencias, los riesgos de trabajo.\nArt. 424: la Constitución es la norma suprema y prevalece sobre cualquier otra del ordenamiento jurídico.\nDestaca el 326.5: es la pregunta 4 de la evaluación.");

  // ============ 8. CÓDIGO DEL TRABAJO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.1 · Código del Trabajo"); title(s, "Obligaciones de las dos partes");
  const ct = [["Empleador · Art. 42", ["Lugares de trabajo conforme a la ley", "Indemnizar accidentes y enfermedades profesionales", "Comedor si laboran 50 o más", "Implementos de protección para trabajos peligrosos", "Personas con discapacidad: al menos 4 % de la nómina"], P.navy, P.white], ["Trabajador · Art. 45", ["Trabajar con intensidad, cuidado y esmero", "Buenas costumbres durante el trabajo", "Comunicar los peligros que amenacen la vida", "Guardar los secretos técnicos y comerciales"], P.white, P.navy]];
  ct.forEach(([h, items, fill, tc], i) => {
    const x = 0.6 + i * 4.15;
    card(s, x, 1.75, 3.95, 4.75, fill);
    s.addText(h, { x: x + 0.3, y: 1.95, w: 3.4, h: 0.5, fontFace: HF, bold: true, fontSize: 16, color: i === 0 ? P.orange : P.navy, margin: 0 });
    s.addText(items.map((t, j) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: j < items.length - 1 } })), { x: x + 0.3, y: 2.55, w: 3.45, h: 3.75, fontFace: BF, fontSize: 12.5, color: tc, margin: 0, valign: "top", paraSpaceAfter: 7 });
  });
  card(s, 9.0, 1.75, 3.75, 4.75, P.orange);
  s.addText("Art. 410", { x: 9.3, y: 1.95, w: 3.2, h: 0.6, fontFace: HF, bold: true, fontSize: 26, color: P.navy, margin: 0 });
  s.addText("El empleador asegura condiciones que no presenten peligro; el trabajador acata las medidas de prevención.", { x: 9.3, y: 2.65, w: 3.2, h: 2.2, fontFace: BF, fontSize: 14, color: P.navy, margin: 0, valign: "top" });
  s.addText("Su omisión es justa causa para terminar el contrato.", { x: 9.3, y: 5.0, w: 3.2, h: 1.0, fontFace: HF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Art. 42 (obligaciones del empleador), según el PDF: instalar las fábricas, talleres y demás lugares de trabajo con sujeción a las disposiciones legales; indemnizar a los trabajadores por los accidentes que sufrieren en el trabajo y por las enfermedades profesionales; establecer comedores cuando laboren en número de 50 o más; suministrar los implementos de defensa personal necesarios para trabajos peligrosos; contratar a personas con discapacidad en al menos el 4 % del total de su nómina.\nArt. 45 (obligaciones del trabajador): ejecutar el trabajo en los términos del contrato, con la intensidad, cuidado y esmero apropiados; observar buenas costumbres; comunicar al empleador los peligros de daños materiales que amenacen la vida; guardar escrupulosamente los secretos técnicos, comerciales o de fabricación.\nArt. 410: los empleadores están obligados a asegurar a sus trabajadores condiciones de trabajo que no presenten peligro para su salud o su vida. Los trabajadores están obligados a acatar las medidas de prevención, seguridad e higiene determinadas en los reglamentos y facilitadas por el empleador. Su omisión constituye justa causa para la terminación del contrato de trabajo.\nEl IESS (2.1.4) administra el Seguro General de Riesgos del Trabajo; sus prestaciones se ven en la sección 03.");

  // ============ 9. DIVISOR 02 ============
  s = divider("02", "D.E. 255 y Acuerdos del MDT", "El reglamento vigente y sus normas complementarias", "d2", "Imagen referencial generada con IA");
  s.addNotes("El D.E. 255 es la actualización más importante del Reglamento de Seguridad y Salud de los Trabajadores en las últimas décadas. Todo profesional de SST debe conocerlo íntegramente.");

  // ============ 10. 2393 → 255 ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "2.2 · Normativa vigente fundamental");
  s.addText("2393", { x: 0.6, y: 1.3, w: 4.6, h: 2.0, fontFace: HF, bold: true, fontSize: 110, color: P.gray, margin: 0, valign: "middle", strike: "sngStrike" });
  s.addText("vigente desde 1986", { x: 0.6, y: 3.3, w: 4.6, h: 0.4, fontFace: BF, fontSize: 14, color: P.gray, margin: 0 });
  s.addImage({ data: ic.FaArrowRight, x: 5.3, y: 1.95, w: 0.8, h: 0.8 });
  s.addText("255", { x: 6.4, y: 1.3, w: 4.0, h: 2.0, fontFace: HF, bold: true, fontSize: 130, color: P.orange, margin: 0, valign: "middle" });
  s.addText("expedido el 2 de mayo de 2024", { x: 6.4, y: 3.3, w: 6, h: 0.4, fontFace: BF, bold: true, fontSize: 14, color: P.white, margin: 0 });
  s.addText("Reglamento de Seguridad y Salud en el Trabajo actualmente en vigor en Ecuador.", { x: 0.6, y: 4.3, w: 12.1, h: 0.9, fontFace: HF, bold: true, fontSize: 24, color: P.white, margin: 0, valign: "top" });
  s.addText("Derogó toda norma de igual o menor jerarquía que se le oponga o sea anterior, salvo dos transitorias.", { x: 0.6, y: 5.3, w: 12.1, h: 0.6, fontFace: QF, italic: true, fontSize: 19, color: P.gray, margin: 0 });
  footer(s, true);
  s.addNotes("El Decreto Ejecutivo N° 255, expedido el 2 de mayo de 2024 y vigente desde su publicación en el Registro Oficial, reemplazó al histórico Decreto Ejecutivo 2393 (vigente desde 1986) y, por su Disposición Derogatoria Única, derogó «toda norma de igual o menor jerarquía que se oponga o sea anterior», salvo lo dispuesto en las Disposiciones Transitorias Décima Segunda y Décima Tercera. La Décima Segunda mantuvo vigentes los Arts. 21 a 184 del D.E. 2393 (excepto los Arts. 64, 65 y 67) hasta que el MDT emitiera la normativa técnica, que hoy es el Anexo 3. Por eso el 2393 no desapareció de golpe. Constituye el Reglamento de Seguridad y Salud en el Trabajo actualmente en vigor en Ecuador.\nPregunta 1 de la evaluación.");

  // ============ 11. NUEVE TÍTULOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.2 · Estructura del D.E. 255"); title(s, "Nueve Títulos y 72 artículos");
  const tit = [["I", "Generalidades", "1–3"], ["II", "Gestión nacional de SST", "4–8"], ["III", "Actores en materia de SST", "9–14"], ["IV", "Empleadores y trabajadores", "15–17"], ["V", "Responsables y sus funciones", "18–29"], ["VI", "Organismos paritarios", "30–39"], ["VII", "Seguridad y prevención de riesgos", "40–62"], ["VIII", "Salud en el trabajo", "63–68"], ["IX", "Accidentes y enfermedades profesionales", "69–72"]];
  tit.forEach(([r, t, a], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.75 + row * 1.5;
    const hl = r === "IV" || r === "VII";
    card(s, x, y, 3.85, 1.3, hl ? P.navy : P.white, 0.1);
    s.addText(r, { x: x + 0.2, y, w: 1.0, h: 1.3, fontFace: HF, bold: true, fontSize: 28, color: P.orange, margin: 0, valign: "middle" });
    s.addText([{ text: t, options: { bold: true, breakLine: true, color: hl ? P.white : P.navy } }, { text: "Arts. " + a, options: { color: hl ? P.gray : P.sky, fontSize: 11 } }], { x: x + 1.2, y, w: 2.5, h: 1.3, fontFace: HF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("El régimen de sanciones no está en el D.E. 255: su Disposición General Cuarta remite a la normativa de las autoridades competentes.", { x: 0.6, y: 6.3, w: 12.1, h: 0.5, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("Estructura (tabla 2.2.1):\nI — Generalidades (Arts. 1–3): objeto, ámbito de aplicación y definiciones.\nII — Gestión nacional de SST (Arts. 4–8): Política Nacional, Estructura Nacional y Programa Nacional de SST.\nIII — Actores en materia de SST (Arts. 9–14): ente rector del trabajo, autoridad sanitaria, Sistema Nacional de Seguridad Social, partes interesadas, Consejo Consultivo.\nIV — Empleadores y trabajadores (Arts. 15–17): deberes del empleador (Art. 15), derechos y obligaciones de los trabajadores.\nV — Responsables y sus funciones (Arts. 18–29): monitor y técnico de seguridad e higiene, profesional médico, servicios externos, registro y funciones.\nVI — Organismos paritarios (Arts. 30–39): Comité de SST (50 o más trabajadores), delegado (10–49) y participación de los trabajadores (1–9).\nVII — Seguridad en el trabajo y prevención de riesgos laborales (Arts. 40–62): clasificación de riesgos, identificación y evaluación, medidas de prevención, EPP, señalización, trabajos especiales.\nVIII — Salud en el trabajo (Arts. 63–68): gestión de salud, plan de salud, atención médica, privacidad de la información.\nIX — Accidentes de trabajo y enfermedades profesionales (Arts. 69–72): consecuencias, enfermedades profesionales, nivel de riesgo del centro de trabajo.\nAdemás: disposiciones generales, transitorias, una derogatoria y una final.");

  // ============ 12. TRES ANEXOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.2 · Los 3 Anexos"); title(s, "Tres Anexos que desarrollan el D.E. 255");
  const anx = [["FaClipboardCheck", "Anexo 1", "Lista de verificación", "Lista oficial de la inspección especializada del MDT: cada ítem se califica cumple / no cumple / no aplica.", "CONTROLA"], ["FaLayerGroup", "Anexo 2", "Nivel de riesgo por actividad", "Clasifica las actividades (bajo, medio, alto) por código CIIU. Con el número de trabajadores, define los responsables de SST (Art. 18).", "CLASIFICA"], ["FaTools", "Anexo 3", "Norma técnica de seguridad e higiene", "Higiene industrial, riesgos ergonómicos y psicosociales, y seguridad en el trabajo. Reemplaza a los Arts. 21–184 del D.E. 2393.", "EXIGE"]];
  anx.forEach(([k, a, t, d, verb], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.95, 3.85, 4.1, P.bone);
    circleIcon(s, k, x + 0.3, 2.25, 0.95, P.white);
    s.addText(verb, { x: x + 1.5, y: 2.3, w: 2.1, h: 0.35, fontFace: HF, bold: true, fontSize: 10, color: P.navy, fill: { color: P.orange }, align: "center", valign: "middle", margin: 0, charSpacing: 3 });
    s.addText(a, { x: x + 1.5, y: 2.75, w: 2.2, h: 0.45, fontFace: HF, bold: true, fontSize: 20, color: P.navy, margin: 0 });
    s.addText(t, { x: x + 0.3, y: 3.4, w: 3.3, h: 0.7, fontFace: HF, bold: true, fontSize: 14, color: P.sky, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.3, y: 4.15, w: 3.3, h: 1.8, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  s.addText("Expedidos como Anexos 1, 2 y 3 del AM MDT-2024-196 (Disp. Generales Sexta a Octava), en cumplimiento de las Transitorias Décima Segunda y Décima Tercera del D.E. 255.", { x: 0.6, y: 6.2, w: 12.1, h: 0.55, fontFace: BF, italic: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Visión de conjunto; las tres diapositivas siguientes desarrollan cada Anexo.\nAnexo 1 — Lista de Verificación de Cumplimiento de Obligaciones de SST: la lista oficial que usa la inspección especializada del MDT; el empleador puede usarla como autoevaluación.\nAnexo 2 — Tabla de Clasificación del Nivel de Riesgo de las Actividades Económicas: bajo, medio o alto por código de actividad. Junto con el número de trabajadores, determina los responsables de SST obligatorios (D.E. 255, Art. 18).\nAnexo 3 — Norma Técnica en Seguridad e Higiene del Trabajo: tres Títulos (higiene industrial; riesgos ergonómicos y psicosociales; seguridad en el trabajo). Es la normativa técnica que ordenó la Transitoria Décima Segunda del D.E. 255 y que reemplaza a los Arts. 21–184 del D.E. 2393.\nAtribución precisa: el texto del D.E. 255 no contiene anexos; termina con la Disposición Final y la firma (Olón, 2 de mayo de 2024). Sus Transitorias Décima Segunda y Décima Tercera ordenaron al MDT emitir la norma técnica y actualizar la clasificación por nivel de riesgo. El AM MDT-2024-196 lo hizo: sus Disposiciones Generales Sexta, Séptima y Octava remiten a los Anexos 1, 2 y 3, y la lista oficial cita la norma técnica como «Acuerdo Ministerial 196 (2024) Anexo 3». En la práctica se les llama «Anexos del D.E. 255» porque lo desarrollan; en un informe o en una respuesta a una inspección, cita el acuerdo.\nPregunta 2 de la evaluación.");

  // ============ 12a. ANEXO 1 ============
  s = concept("2.2 · Anexo 1 de 3", "Anexo 1: la lista que usa el inspector", "Lista de verificación",
    "Lista de verificación de cumplimiento de obligaciones de SST para empresas e instituciones públicas y privadas, talleres artesanales y organizaciones de la economía popular y solidaria.",
    "AM MDT-2024-196, Disposición General Sexta y Anexo 1.", { symSize: 26 });
  sub(s, "Cómo está organizada", RX, 1.7, RW);
  cells(s, [["FaFileAlt", "Datos generales de la empresa"], ["FaClipboardCheck", "Gestión administrativa y técnica"], ["FaTools", "Procedimientos operativos básicos"], ["FaHospital", "Servicios permanentes"]], 2, 2.15, 0.8);
  tcard(s, RX, 4.15, RW, 1.5, "Cada ítem se califica igual", "Cumple · No cumple · No aplica, con la norma que lo exige y el medio de verificación. El porcentaje de incumplimiento es uno de los criterios para fijar la multa (AM 196, Art. 28).");
  key(s, "úsala como autoevaluación antes de que llegue la inspección: es la misma lista que llevará el MDT.");
  footer(s);
  s.addNotes("Qué es: la Lista de Verificación de Cumplimiento de Obligaciones de SST. La Disposición General Sexta del AM MDT-2024-196 dispone que la Dirección de Seguridad en el Trabajo y Prevención de Riesgos Laborales la emita «para empresas e instituciones públicas y privadas, talleres artesanales y organizaciones de economía popular y solidaria, constante en el Anexo 1», y que pueda actualizarla de oficio.\nEstructura (texto del Anexo 1): datos generales de la empresa (número de trabajadores por grupo, centros de trabajo, horario); normativa legal en SST con la organización de la SST (gestión administrativa y gestión técnica); procedimientos operativos básicos (vigilancia de la salud, accidentes y enfermedades profesionales, inspecciones internas, entre otros) y servicios permanentes (por ejemplo, botiquín, con base en el Código del Trabajo). Cada ítem se marca como cumple, no cumple o no aplica, e indica su base legal: cita artículos del D.E. 255, del AM 196 y la norma técnica como «Acuerdo Ministerial 196 (2024) Anexo 3».\nRelación con las sanciones: el AM 196, Art. 28, usa el porcentaje de incumplimiento en la lista de verificación como criterio para fijar la multa.\nSobre la atribución: los tres Anexos desarrollan el D.E. 255, pero se expidieron como anexos del AM MDT-2024-196 (Disposiciones Generales Sexta, Séptima y Octava). Si un participante dice «el Anexo 1 del D.E. 255», no es un error grave de fondo: es la forma habitual de llamarlos; la cita formal es la del acuerdo.\nActividad sugerida: pide a cada participante que descargue la lista y marque cinco ítems de su empresa.");

  // ============ 12b. ANEXO 2 ============
  s = concept("2.2 · Anexo 2 de 3", "Anexo 2: cuánto riesgo tiene tu actividad", "Nivel de riesgo",
    "Tabla de clasificación del nivel de riesgo de las actividades económicas en materia de seguridad y prevención de riesgos laborales.",
    "AM MDT-2024-196, Disposición General Séptima y Anexo 2.\nD.E. 255, Disp. Transitoria Décima Tercera.", { symSize: 28, howSize: 11 });
  sub(s, "Tres niveles por código de actividad", RX, 1.7, RW);
  [["Bajo", P.bone, P.navy], ["Medio", P.sky, P.white], ["Alto", P.navy, P.white]].forEach(([t, f, c], i) => {
    const x = RX + i * 2.4;
    card(s, x, 2.15, 2.3, 1.0, f, 0.08);
    s.addText("Riesgo " + t, { x, y: 2.15, w: 2.3, h: 1.0, fontFace: HF, bold: true, fontSize: 17, color: c === P.white ? P.white : P.navy, align: "center", valign: "middle", margin: 0 });
  });
  example(s, "Cada actividad aparece con su código, por ejemplo «A0111.12 Cultivo de maíz — Riesgo Bajo». Busca el código de tu empresa, no su nombre comercial.", 3.35, 1.15);
  tcard(s, RX, 4.65, RW, 1.05, "Para qué sirve", "Nivel de riesgo + número de trabajadores = responsables de SST obligatorios (D.E. 255, Art. 18).", P.bone, P.navy, 12);
  key(s, "una clasificación equivocada lleva a contratar menos responsables de SST de los que exige la ley.");
  footer(s);
  s.addNotes("Qué es: la Tabla de Clasificación de nivel de riesgo de las actividades económicas en materia de seguridad y prevención de riesgos laborales. La Disposición General Séptima del AM MDT-2024-196 dispone su actualización, «constante en el Anexo 2». El D.E. 255, en su Disposición Transitoria Décima Tercera, había ordenado al ente rector actualizar esa clasificación en cinco meses.\nFormato: lista cada actividad con su código (por ejemplo, A0111.12 Cultivo de maíz), su descripción y su nivel de riesgo: bajo, medio o alto.\nUso práctico: el nivel de riesgo, junto con el número de trabajadores del lugar o centro de trabajo, define qué responsables de SST debe designar el empleador (monitor o técnico de seguridad e higiene y personal de salud), según la tabla del D.E. 255, Art. 18 (siguiente bloque).\nConsejo: busca por el código de la actividad económica, no por el nombre comercial ni por lo que «parece» la empresa. Dos empresas del mismo sector pueden tener códigos con niveles distintos.\nNo afirmes cuántas actividades hay en cada nivel: la tabla es extensa y puede actualizarse.");

  // ============ 12c. ANEXO 3 ============
  s = concept("2.2 · Anexo 3 de 3", "Anexo 3: los requisitos técnicos", "Norma técnica",
    "Norma Técnica en Seguridad e Higiene del Trabajo: establece los lineamientos técnicos para la seguridad en el trabajo y la prevención de riesgos laborales en los lugares y centros de trabajo.",
    "AM MDT-2024-196, Disposición General Octava y Anexo 3, Art. 1.\nD.E. 255, Disp. Transitoria Décima Segunda.", { howSize: 11 });
  sub(s, "Tres Títulos", RX, 1.7, RW);
  cells(s, [["FaFlask", "Título I · Higiene industrial: riesgos físicos, químicos y biológicos"], ["FaUsers", "Título II · Riesgos ergonómicos y psicosociales"], ["FaHardHat", "Título III · Seguridad en el trabajo: locativos, máquinas, eléctricos, incendios…"]], 1, 2.15, 0.78, P.bone, 12);
  tcard(s, RX, 4.85, RW, 0.85, "Obligatoria para todos", "Para todos los empleadores definidos en el D.E. 255 (Anexo 3, Art. 1).", P.bone, P.navy, 12);
  key(s, "reemplazó a los Arts. 21–184 del D.E. 2393, que siguieron vigentes hasta que se emitió esta norma.");
  footer(s);
  s.addNotes("Qué es: la Norma Técnica en Seguridad e Higiene del Trabajo. Su Art. 1 dice que tiene por objeto «establecer los lineamientos técnicos para la seguridad en el trabajo y la prevención de riesgos laborales en los lugares y/o centros de trabajo» y que es de cumplimiento obligatorio para todos los empleadores definidos en el D.E. 255; también aplica a empleadores que comparten un mismo centro de trabajo, con el deber de colaborar.\nOrigen: el D.E. 255, Disposición Transitoria Décima Segunda, ordenó al ente rector emitir la normativa técnica en cinco meses y mantuvo vigentes, mientras tanto, los Arts. 21 a 184 del D.E. 2393 (excepto los Arts. 64, 65 y 67). El AM MDT-2024-196, Disposición General Octava, dispone la emisión de esa normativa, «constante en el Anexo 3».\nEstructura: Título I Higiene industrial (riesgos físicos, químicos y biológicos); Título II Prevención de riesgos ergonómicos y psicosociales; Título III Seguridad en el trabajo (riesgos locativos, mecánicos, eléctricos, incendios y explosiones, entre otros). En el M3 vimos qué artículos corresponden a cada categoría.\nCómo citarlo: la propia lista de verificación oficial lo cita como «Acuerdo Ministerial 196 (2024) Anexo 3».");

  // ============ 13. ART. 15 ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.2 · Deberes del empleador"); title(s, "Art. 15: diez obligaciones");
  const a15 = ["Designar responsables de SST, con independencia de funciones", "Identificar peligros, evaluar y controlar riesgos", "Capacitar e informar a los trabajadores", "Gestión integral de la salud", "Monitorear las condiciones de salud y de trabajo", "Sistemas de respuesta ante emergencias", "Registros, documentación y notificación", "Investigar accidentes y presuntas enfermedades profesionales", "Rehabilitación, recuperación y reinserción laboral", "Proteger a grupos de atención prioritaria o vulnerables"];
  a15.forEach((t, i) => {
    const col = Math.floor(i / 5), row = i % 5, x = 0.6 + col * 6.15, y = 1.75 + row * 0.92;
    card(s, x, y, 5.95, 0.78, P.white, 0.08);
    badge(s, String(i + 1), x + 0.18, y + 0.14, 0.5, i < 2 ? P.orange : P.navy, i < 2 ? P.navy : P.white, 13);
    s.addText(t, { x: x + 0.85, y, w: 4.95, h: 0.78, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("Texto del PDF (2.2.3): 1. Designar los responsables de SST, según lo establecido en el Reglamento, con independencia de funciones. 2. Identificar peligros, evaluar y controlar los riesgos laborales. 3. Capacitar e informar a los trabajadores sobre medidas de prevención y protección. 4. Garantizar la gestión integral de la salud de los trabajadores. 5. Monitoreo y análisis de las condiciones de salud y de trabajo. 6. Instalar y aplicar sistemas de respuesta ante emergencias derivadas de amenazas naturales y riesgos antrópicos. 7. Mantener registros, documentación y notificación de la información sobre SST. 8. Investigar los accidentes de trabajo y la presunción de enfermedades profesionales. 9. Garantizar el cumplimiento del proceso de rehabilitación, recuperación y reinserción laboral de quienes sufrieron un AT o EP. 10. Garantizar de manera específica la protección de grupos de atención prioritaria y/o en condición de vulnerabilidad.\n\nAUTOCHEQUEO (7 min): cada participante marca mentalmente cuáles de las 10 cumple su empresa y escribe en el chat el número de la que considera MÁS débil. Cuenta las respuestas: la más repetida es una buena discusión de 3 minutos.");

  // ============ 14. CAMBIOS 2393 → 255 ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.2 · D.E. 255 vs D.E. 2393"); title(s, "Seis cambios clave");
  const chg = [["FaUsers", "Ámbito más amplio", "Servidores públicos, FF.AA., trabajo del hogar, autónomos (Art. 2)"], ["FaBell", "Riesgo psicosocial", "Categoría propia (Arts. 40 y 46)"], ["FaUserMd", "Responsables de SST", "Según número de trabajadores y nivel de riesgo (Art. 18)"], ["FaLayerGroup", "Jerarquía de controles", "Su aplicación es exigible (Anexo 3)"], ["FaHospital", "Servicios Integrales", "de Salud en el Trabajo"], ["FaClipboardCheck", "Tres Anexos", "Lista de verificación, riesgo por actividad, norma técnica"]];
  chg.forEach(([k, t, d], i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.8 + row * 2.2;
    circleIcon(s, k, x, y + 0.1, 0.95, i === 1 ? P.orange : P.bone);
    s.addText(t, { x: x + 1.15, y, w: 2.75, h: 0.75, fontFace: HF, bold: true, fontSize: 16, color: P.navy, margin: 0, valign: "bottom" });
    s.addText(d, { x: x + 1.15, y: y + 0.8, w: 2.75, h: 1.1, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Cambios clave (recuadro del PDF): (1) su ámbito (Art. 2) incluye expresamente a servidores públicos, Fuerzas Armadas y entidades de seguridad, trabajadores remunerados del hogar, autónomos y sin relación de dependencia; (2) reconoce los riesgos psicosociales como categoría propia (Arts. 40 y 46); (3) fija responsables de SST según número de trabajadores y nivel de riesgo (Art. 18); (4) exige aplicar la jerarquía de controles (Anexo 3); (5) introduce los Servicios Integrales de Salud en el Trabajo; (6) incluye tres Anexos.\nSus disposiciones transitorias dieron a las autoridades plazos de 5 a 6 meses para expedir la normativa complementaria.\n\nPAUSA ACTIVA 1 (10 min) al terminar esta diapositiva: de pie, estiramiento de cuello, hombros, espalda y muñecas; descanso visual mirando a lo lejos; hidratación. Temporizador de la plataforma. Al volver: Acuerdos Ministeriales del MDT.");

  // ============ 14a. RESPONSABLES DE SST ============
  s = concept("2.2 · D.E. 255, Arts. 18–21", "Responsables de SST: quién y cuántos", "Responsables de SST",
    "Monitores o técnicos de seguridad e higiene del trabajo y personal de salud en el trabajo que el empleador designa según el número de trabajadores del centro de trabajo y su nivel de riesgo laboral.",
    "D.E. 255 (2024), Art. 18.\nNivel de riesgo: Anexo 2.", { symSize: 26, defSize: 13 });
  tcard(s, RX, 1.7, 3.45, 1.6, "Monitor de SHT · Art. 19", "Trabajador designado que acredita competencias, conocimientos y experiencia; actúa solo en su centro de trabajo.", P.bone, P.navy, 11.5);
  tcard(s, RX + 3.65, 1.7, 3.45, 1.6, "Técnico de SHT · Art. 20", "Profesional con título de tercer o cuarto nivel en SST, registrado por el órgano rector de Educación Superior.", P.bone, P.navy, 11.5);
  sub(s, "Personal de salud en el trabajo (tabla del Art. 18)", RX, 3.45, RW);
  const sal = [["1–99", "Médico con 4.º nivel en SST, de visita periódica"], ["100+", "Médico con 4.º nivel en SST y enfermería"], ["300+", "Se incluye un profesional en psicología"], ["1000+", "Se incluye un médico especialista en Medicina del Trabajo"]];
  sal.forEach(([nn, t], i) => {
    const x = RX + (i % 2) * 3.6, y = 3.9 + Math.floor(i / 2) * 0.9;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 3.5, h: 0.8, fill: { color: P.white }, line: { color: P.gray, width: 0.75 }, rectRadius: 0.08 });
    s.addText(nn, { x: x + 0.1, y, w: 0.95, h: 0.8, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0, valign: "middle" });
    s.addText(t, { x: x + 1.05, y, w: 2.35, h: 0.8, fontFace: BF, fontSize: 10.5, color: P.navy, margin: 0, valign: "middle" });
  });
  key(s, "cuenta los trabajadores del centro de trabajo y busca tu código en el Anexo 2 antes de decidir.");
  footer(s);
  s.addNotes("Base legal — D.E. 255, Art. 18: «Los empleadores, conforme el número de trabajadores que laboren en el lugar y/o centro de trabajo, y el nivel de riesgo laboral, designarán los monitores o técnicos de seguridad e higiene del trabajo y personal de salud en el trabajo», según la tabla del mismo artículo.\nSeguridad e higiene (tabla del Art. 18): cruza el tamaño (micro 1–9, pequeña 10–49, mediana A 50–99, mediana B 100–199, grande 200 o más) con el nivel de riesgo (bajo, medio, alto). En las empresas pequeñas y de menor riesgo basta un monitor por centro de trabajo; a mayor tamaño o riesgo se exige un técnico, y en las grandes un técnico adicional por cada 200 trabajadores (riesgo bajo o medio) o por cada 100 (riesgo alto). Revisa la tabla original con los participantes: la copia de texto disponible no permite reproducir celda por celda con seguridad.\nPersonal de salud (tabla del Art. 18): de 1 a 99 trabajadores, un médico con formación de cuarto nivel en SST de visita periódica; desde 100, médico con cuarto nivel en SST y un profesional de enfermería; a partir de 300 se incluye un profesional en psicología; a partir de 1000, un médico con especialidad en Medicina del Trabajo.\nArt. 19 (monitor): trabajador designado por el empleador que acredite competencias, conocimientos y experiencia en seguridad e higiene; cumple sus funciones únicamente en su centro de trabajo. Art. 20 (técnico): profesional con título de tercer y/o cuarto nivel en SST, registrado por el órgano rector en Educación Superior. Art. 21 (médico): cuarto nivel en SST, o médico general con especialidad en Medicina del Trabajo (mínimo 3 años de estudio). Art. 22: los responsables tienen independencia profesional.\nRegistro: los responsables de SST se registran en el SUT con vigencia de 12 meses (AM MDT-2024-196, Art. 20).");

  // ============ 14b. ORGANISMOS PARITARIOS ============
  s = concept("2.2 · D.E. 255, Arts. 30–34", "Organismos paritarios: la voz de los trabajadores", "Organismos paritarios",
    "Instancias internas de participación en SST, integradas por los trabajadores del centro de trabajo, para mejorar las condiciones de trabajo, su protección y la productividad. La participación es voluntaria, rotativa y sin remuneración adicional.",
    "D.E. 255 (2024), Arts. 30–34.\nRegistro en el SUT: AM MDT-2024-196, Art. 20.", { symSize: 24, defSize: 12.5, defH: 2.05, howSize: 11 });
  const par = [["50 o más", "Comité de SST", "3 representantes de los trabajadores y 3 del empleador, con suplentes. Sesiona cada 2 meses; funciones por 2 años (Art. 32)."], ["10 a 49", "Delegado de SST", "Principal y suplente, elegidos democráticamente por los trabajadores (Art. 33)."], ["1 a 9", "Participación directa", "Todos participan, en coordinación con el responsable de SST (Art. 34)."]];
  par.forEach(([nn, t, d], i) => {
    const y = 1.7 + i * 1.35;
    card(s, RX, y, RW, 1.2, i === 0 ? P.navy : P.bone, 0.08);
    s.addText(nn, { x: RX + 0.2, y, w: 1.7, h: 1.2, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0, valign: "middle" });
    s.addText([{ text: t, options: { bold: true, breakLine: true, fontFace: HF, fontSize: 13 } }, { text: d, options: { fontSize: 11.5 } }], { x: RX + 1.95, y, w: RW - 2.15, h: 1.2, fontFace: BF, color: i === 0 ? P.white : P.navy, margin: 0, valign: "middle" });
  });
  key(s, "con exactamente 10 trabajadores, el D.E. 255 pide delegado, pero el AM 196 lo registra en el grupo «1 a 10».", 5.85, 0.7);
  footer(s);
  s.addNotes("Definición — D.E. 255, Art. 30: «Los organismos paritarios son instancias internas de participación en materia de seguridad y salud en el trabajo, integrados por los trabajadores del lugar y/o centro de trabajo, con el objetivo de mejorar las condiciones de trabajo, su protección y la productividad laboral. La participación en organismos paritarios será voluntaria, rotativa y sin remuneración adicional».\nArt. 31: para pertenecer, el trabajador debe laborar en ese centro de trabajo y haber aprobado la capacitación que determine el ente rector del trabajo.\nArt. 32 — Comité (50 o más trabajadores): 3 representantes de los trabajadores elegidos por mayoría simple y 3 designados por el empleador, cada uno con su suplente. Eligen presidente y secretario (si el presidente representa al empleador, el secretario representa a los trabajadores, y viceversa). Funciones por dos años, con posibilidad de reelección. Sesiona ordinariamente cada 2 meses y extraordinariamente ante un accidente de trabajo, una presunta enfermedad profesional, después de una inspección o a petición motivada. Acuerdos por mayoría simple; si no la hay, voto dirimente de los responsables de SST.\nArt. 33 — Delegado (10 a 49): un delegado principal y su suplente, elegidos democráticamente por los trabajadores.\nArt. 34 — Participación (1 a 9): todos los trabajadores participan de forma activa, en coordinación con el responsable de SST.\nPunto fino para explicar, no un error del material: el AM MDT-2024-196 agrupa las vigencias del SUT en «1 a 10» (12 meses) y «más de 10» (24 meses). Una empresa con exactamente 10 trabajadores debe tener delegado según el D.E. 255, Art. 33, pero cae en el grupo «1 a 10» del AM 196 a efectos de registro. Si surge la duda, recomienda consultar a la Dirección Regional del Trabajo.");

  // ============ 15. ACUERDOS MDT ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.3 · Acuerdos Ministeriales clave"); title(s, "Cuatro acuerdos que debes ubicar");
  const am = [["2008", "A.M. 174", "Seguridad en la construcción y obras públicas", "Altura, excavaciones, andamios, maquinaria, EPP por fase. Se aplica junto con el Anexo 3."], ["2017", "MDT-2017-0082", "Erradicación de la discriminación laboral", "Más de 10 trabajadores: programa de prevención de riesgos psicosociales."], ["2017", "MDT-2017-0135", "Obligaciones de empleadores", "Registro en el SUT. Su Cap. IV (SST) fue derogado por el MDT-2024-196."], ["2024", "MDT-2024-196", "Cumplimiento y control en SST", "La norma complementaria que ordenó el D.E. 255."]];
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 2.55, w: 12.15, h: 0.06, fill: { color: P.navy } });
  am.forEach(([yr, code, t, d], i) => {
    const x = 0.6 + i * 3.1, last = i === 3;
    s.addText(yr, { x, y: 1.7, w: 2.9, h: 0.6, fontFace: HF, bold: true, fontSize: 26, color: P.orange, margin: 0 });
    s.addShape(pres.shapes.OVAL, { x: x + 0.05, y: 2.38, w: 0.4, h: 0.4, fill: { color: last ? P.orange : P.sky }, line: { color: P.bone, width: 3 } });
    card(s, x, 2.95, 2.9, 3.5, last ? P.navy : P.white);
    s.addText(code, { x: x + 0.25, y: 3.15, w: 2.5, h: 0.45, fontFace: HF, bold: true, fontSize: 15, color: last ? P.orange : P.navy, margin: 0 });
    s.addText(t, { x: x + 0.25, y: 3.65, w: 2.45, h: 0.85, fontFace: HF, bold: true, fontSize: 12, color: last ? P.white : P.sky, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.25, y: 4.55, w: 2.45, h: 1.75, fontFace: BF, fontSize: 11.5, color: last ? P.gray : P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("Los Acuerdos Ministeriales del MDT tienen rango normativo administrativo y son de cumplimiento obligatorio para los empleadores a quienes aplican.\nMDT-2017-0082 — Normativa para la erradicación de la discriminación en el ámbito laboral: incluye la obligación de que los empleadores con más de 10 trabajadores implementen un programa de prevención de riesgos psicosociales, con evaluación periódica, y lo reporten al MDT (pregunta 7 de la evaluación).\nMDT-2017-0135 — Instructivo para el cumplimiento de las obligaciones de los empleadores públicos y privados (RO 104, 20-oct-2017): registro en el SUT de contratos, actas de finiquito e inclusión laboral. Su Capítulo IV (obligaciones de SST) fue derogado por el MDT-2024-196. Reformado también por el MDT-2020-081 (emergencia sanitaria).\nA.M. 174 (2008) — Reglamento de Seguridad para la Construcción y Obras Públicas: trabajos en altura, excavaciones, andamios, maquinaria y EPP por fase de obra. Se aplica junto con el Anexo 3 (AM MDT-2024-196).\nAviso del PDF: verifique siempre en el Registro Oficial el número, la vigencia y las reformas de cada acuerdo.");

  // ============ 16. MDT-2024-196 ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.3 · AM MDT-2024-196 (9-oct-2024)"); title(s, "Lo que regula el acuerdo que complementa al D.E. 255", { w: 12.1 });
  const r196 = [["Arts. 4–7", "Deberes y prohibiciones"], ["Arts. 8–13", "Monitor y técnico de seguridad e higiene"], ["Art. 15", "Servicios externos"], ["Arts. 17–20", "Registro en el SUT y vigencias"], ["Arts. 21–22", "Organismos paritarios"], ["Arts. 24–26", "Inspecciones especializadas"], ["Arts. 27–30", "Sanciones"]];
  r196.forEach(([a, t], i) => {
    const col = i % 4, row = Math.floor(i / 4), x = 0.6 + col * 2.05, y = 1.9 + row * 1.75;
    card(s, x, y, 1.9, 1.55, i === 6 ? P.orange : P.bone, 0.1);
    s.addText(a, { x: x + 0.15, y: y + 0.15, w: 1.65, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: i === 6 ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.15, y: y + 0.6, w: 1.65, h: 0.85, fontFace: BF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  s.addText("Incluye como anexo la lista de verificación usada en las inspecciones.", { x: 6.75, y: 3.65, w: 1.95, h: 1.55, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
  card(s, 8.95, 1.9, 3.8, 4.4, P.navy);
  s.addText("¿Reemplaza al D.E. 255?", { x: 9.25, y: 2.15, w: 3.3, h: 0.8, fontFace: HF, bold: true, fontSize: 17, color: P.white, margin: 0, valign: "top" });
  s.addText("No: lo complementa.", { x: 9.25, y: 2.95, w: 3.3, h: 0.5, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0 });
  s.addText("El D.E. 255 fija el marco general; los acuerdos regulan con más detalle técnico. Se cumplen en conjunto y, si se contradicen, prevalece la norma de mayor jerarquía.", { x: 9.25, y: 3.6, w: 3.3, h: 2.5, fontFace: BF, fontSize: 12.5, color: P.gray, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("MDT-2024-196 (9-oct-2024) — Normas generales para el cumplimiento y control de las obligaciones laborales de los empleadores públicos y privados en materia de SST. Es la norma complementaria que ordenó el D.E. 255 (Disposición Transitoria Octava: nueva normativa del MDT sobre responsables, registro de obligaciones, inspecciones y sanciones). Regula: deberes y prohibiciones de empleadores y trabajadores (Arts. 4–7); monitor y técnico de seguridad e higiene (Arts. 8–13); servicios externos (Art. 15); registro de obligaciones en el SUT y sus vigencias (Arts. 17–20); organismos paritarios (Arts. 21–22); inspecciones especializadas (Arts. 24–26); y sanciones (Arts. 27–30). Incluye como anexo la lista de verificación usada en las inspecciones.\n¿Cómo se articulan los Acuerdos con el D.E. 255? No lo reemplazan; lo complementan. Cuando existe un Acuerdo aplicable, debe cumplirse en conjunto con el D.E. 255. En caso de contradicción, prevalece la norma de mayor jerarquía.");

  // ============ 17. DIVISOR 03 ============
  s = divider("03", "IESS y SUT", "Prestaciones, avisos, registros y sanciones", "d3", "Imagen referencial generada con IA");
  s.addNotes("Dos frentes que el empleador debe atender: ante el IESS (Seguro General de Riesgos del Trabajo, CD 513) y ante el MDT a través del Sistema Único de Trabajo (SUT).");

  // ============ 18a. ACCIDENTE DE TRABAJO ============
  s = concept("2.4 · CD 513 — Concepto 1 de 6", "Accidente de trabajo", "Accidente de trabajo",
    "Todo suceso imprevisto y repentino que sobrevenga por causa, consecuencia o con ocasión del trabajo, originado por la actividad laboral relacionada con el puesto, que ocasione lesión corporal o perturbación funcional, una incapacidad, o la muerte inmediata o posterior.",
    "Resolución CD 513 (IESS), Art. 11.\nD.E. 255 (2024), Art. 3, num. 1.", { symSize: 26, defSize: 12.5, defH: 2.05 });
  sub(s, "Tres elementos que deben concurrir", RX, 1.7, RW);
  cells(s, [["FaExclamationTriangle", "Suceso imprevisto y repentino"], ["FaBriefcase", "Por causa, consecuencia u ocasión del trabajo"], ["FaUserInjured", "Lesión, perturbación funcional, incapacidad o muerte"]], 1, 2.15, 0.62, P.bone, 12);
  example(s, "En Industrias del Litoral S.A., un operador se corta la mano con una cizalla durante su turno: es un accidente de trabajo.", 4.5, 1.15);
  key(s, "el aviso al IESS se presenta en el término de 10 días desde el siniestro (CD 513, Art. 44).");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 11: «Para efectos de este Reglamento, accidente del trabajo es todo suceso imprevisto y repentino que sobrevenga por causa, consecuencia o con ocasión del trabajo originado por la actividad laboral relacionada con el puesto de trabajo, que ocasione en el afiliado lesión corporal o perturbación funcional, una incapacidad, o la muerte inmediata o posterior». El mismo artículo extiende el concepto a los trabajadores sin relación de dependencia o autónomos.\nArt. 12 — eventos calificados como AT: en el lugar de trabajo o fuera de él con ocasión del trabajo; en misión o comisión de servicio; por acción de terceros, del empleador o de otro trabajador durante las tareas; durante pausas si el trabajador está a disposición del empleador; en actividades gremiales o sindicales; el accidente in itinere (trayecto domicilio–trabajo sin interrupciones ni desvíos por interés personal, que debe comprobarse).\nArt. 13 — no se consideran AT, entre otros: embriaguez o efecto de drogas (salvo que un tercero lo provoque dolosamente), accidente provocado intencionalmente, riña, juego o intento de suicidio, delito con sentencia condenatoria y caso fortuito o fuerza mayor ajena al trabajo.\nPregunta al grupo: ¿una caída en la escalera de la casa mientras se teletrabaja es AT? Deja que discutan con los Arts. 11 y 12; la respuesta depende de que se compruebe la relación con el trabajo.");

  // ============ 18b. ENFERMEDAD PROFESIONAL ============
  s = concept("2.4 · CD 513 — Concepto 2 de 6", "Enfermedad profesional u ocupacional", "Enfermedad profesional",
    "Afecciones crónicas causadas de manera directa por el ejercicio de la profesión u ocupación que realiza el trabajador y como resultado de la exposición a factores de riesgo, que producen o no incapacidad laboral.",
    "Resolución CD 513 (IESS), Art. 6.\nD.E. 255 (2024), Art. 3, num. 25.", { symSize: 24 });
  sub(s, "¿Cómo se reconoce?", RX, 1.7, RW);
  tcard(s, RX, 2.15, 3.45, 1.85, "Lista de la OIT", "Son enfermedades profesionales las publicadas en la lista de la Organización Internacional del Trabajo.");
  tcard(s, RX + 3.65, 2.15, 3.45, 1.85, "Calificación de la CVIRP", "O las que determine la CVIRP, comprobando la relación causa–efecto con el informe técnico del SGRT.");
  example(s, "Un operador de prensa expuesto durante años a ruido sin protección presenta pérdida auditiva: se notifica como presunta enfermedad profesional.", 4.2, 1.45);
  key(s, "«producen o no incapacidad»: hay enfermedad profesional aunque el trabajador siga trabajando. Aviso: 10 días (Art. 45).");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 6: «Enfermedades Profesionales u Ocupacionales. Son afecciones crónicas, causadas de una manera directa por el ejercicio de la profesión u ocupación que realiza el trabajador y como resultado de la exposición a factores de riesgo, que producen o no incapacidad laboral».\nSegundo inciso: «Se considerarán enfermedades profesionales u ocupacionales las publicadas en la lista de la Organización Internacional del Trabajo OIT, así como las que determinare la CVIRP para lo cual se deberá comprobar la relación causa–efecto entre el trabajo desempeñado y la enfermedad crónica resultante en el asegurado, a base del informe técnico del SGRT».\nCorrección respecto de la versión anterior de esta diapositiva: decía «y que produce incapacidad». El texto de la CD 513 dice lo contrario: «que producen o no incapacidad laboral». Es una diferencia importante: la empresa debe notificar la presunta enfermedad aunque el trabajador no haya dejado de trabajar.\nAviso: en el término de 10 días desde el diagnóstico presuntivo (CD 513, Art. 45). Los factores de riesgo de las EP están en el Art. 9 y la relación causa–efecto en el Art. 10.\nCVIRP: Comité de Valuación de Incapacidades y de Responsabilidad Patronal. SGRT: Seguro General de Riesgos del Trabajo.");

  // ============ 18c. INCAPACIDAD TEMPORAL ============
  s = concept("2.4 · CD 513 — Concepto 3 de 6", "Incapacidad temporal: no puede ir a trabajar, por ahora", "Incapacidad temporal",
    "La del trabajador que, por una enfermedad profesional o un accidente de trabajo, está imposibilitado temporalmente para concurrir a laborar y recibe atención médica, quirúrgica, hospitalaria o de rehabilitación, incluidos los períodos de observación.",
    "Resolución CD 513 (IESS), Arts. 20–25.", { symSize: 26, defSize: 12.5, defH: 2.05, titleSize: 28 });
  tcard(s, RX, 1.7, 3.45, 1.9, "1 · Subsidio", "Desde el día siguiente, por el período que señale el médico tratante, hasta 1 año (Art. 22).", P.bone, P.navy, 12);
  tcard(s, RX + 3.65, 1.7, 3.45, 1.9, "2 · Pensión provisional", "Si persiste la imposibilidad: 80 % del promedio de 360 días, hasta 12 meses (Arts. 24–25).", P.bone, P.navy, 12);
  tcard(s, RX, 3.8, RW, 1.85, "Estabilidad laboral · Art. 21", "El IESS notifica al empleador la obligación de mantener la relación laboral mientras el trabajador recibe el subsidio y durante el año de pensión provisional.", P.navy, P.navy, 12.5);
  key(s, "al terminar la pensión provisional, la CVIRP decide: incapacidad permanente o recuperación (Art. 24).");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 20: «Es la que se produce cuando el trabajador, debido a una enfermedad profesional u ocupacional; o accidente de trabajo, se encuentra imposibilitado temporalmente para concurrir a laborar, y recibe atención médica, quirúrgica, hospitalaria o de rehabilitación y tratándose de períodos de observación». Calificada, genera derecho a subsidio y a pensión provisional, según corresponda.\nArt. 22 — Subsidio: desde el día siguiente de producida la incapacidad, por el período que señale el médico tratante, hasta un (1) año, en los porcentajes que fija la normativa de subsidios económicos del IESS (no los cites de memoria: remite a esa normativa).\nArts. 24–25 — Pensión provisional: si al terminar el período de subsidio persiste la imposibilidad, previa valoración médica; no puede superar 12 meses; equivale al 80 % del promedio mensual de la remuneración de aportación de los 360 días anteriores al accidente o a la calificación de la enfermedad. El afiliado debe someterse a los tratamientos y evaluaciones; si no lo hace, se suspende el pago.\nAl concluir, nueva valoración: la CVIRP resuelve si hay incapacidad permanente parcial, total, absoluta o recuperación (Art. 24).\nArt. 21 — Estabilidad: la unidad de Riesgos del Trabajo notifica al empleador la obligación de mantener la relación laboral durante el subsidio y el año de pensión provisional.");

  // ============ 18d. INCAPACIDAD PERMANENTE PARCIAL ============
  s = concept("2.4 · CD 513 — Concepto 4 de 6", "Incapacidad permanente parcial: queda una secuela", "Permanente parcial",
    "La que deja al trabajador, por un AT o una EP, reducciones anatómicas o perturbaciones funcionales definitivas: una secuela para su profesión u ocupación habitual, sin impedirle realizar las tareas fundamentales.",
    "Resolución CD 513 (IESS), Arts. 28–32 y Disposición Final Segunda.", { symSize: 26, defSize: 13, howSize: 11, titleSize: 28 });
  card(s, RX, 1.7, RW, 1.0, P.navy, 0.1);
  s.addText("INDEMNIZACIÓN = % CVIRP × PROMEDIO MENSUAL × 60", { x: RX + 0.25, y: 1.7, w: RW - 0.5, h: 1.0, fontFace: HF, bold: true, fontSize: 16, color: P.white, margin: 0, valign: "middle", align: "center" });
  tcard(s, RX, 2.9, 3.45, 1.55, "Pago único", "Indemnización global única, pagadera una sola vez (Art. 32).", P.bone, P.navy, 12);
  tcard(s, RX + 3.65, 2.9, 3.45, 1.55, "Varios siniestros", "Los grados se suman, pero el total no supera el 80 % (Art. 31).", P.bone, P.navy, 12);
  card(s, RX, 4.65, RW, 1.05, P.bone, 0.08);
  s.addImage({ data: ic.FaExclamationTriangle, x: RX + 0.25, y: 4.9, w: 0.55, h: 0.55 });
  s.addText([{ text: "Tope: dos cifras en la misma norma. ", options: { bold: true } }, { text: "El Art. 32 dice 100 SBU; la Disposición Final Segunda fija un máximo de 50 SBU." }], { x: RX + 1.0, y: 4.65, w: RW - 1.2, h: 1.05, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
  key(s, "el porcentaje de incapacidad lo fija la CVIRP con el Cuadro Valorativo del Segundo Anexo de la CD 513 (Art. 30).");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 28: «Es la que se produce cuando el trabajador, como consecuencia de una enfermedad profesional u ocupacional, o accidente de trabajo; y que debido a que presenta reducciones anatómicas o perturbaciones funcionales definitivas; presenta una secuela de su siniestro para el ejercicio de la profesión u ocupación habitual, sin impedirle realizar las tareas fundamentales».\nArt. 29: derecho a indemnización, sin perjuicio de la pensión de vejez. Art. 30: la CVIRP dictamina el grado con el Cuadro Valorativo de Incapacidades Permanentes Parciales (Segundo Anexo de la CD 513). Art. 31: puede elevarse hasta un 10 % por factores de ponderación; si hay nuevos siniestros, los grados se suman, pero el total no supera el 80 %.\nArt. 32 — Cuantía: porcentaje de incapacidad × promedio mensual de la remuneración de aportación del año anterior × 60 mensualidades (cinco años de protección), pagadero por una sola vez, «con un límite máximo de cien (100) salarios básicos unificados».\nATENCIÓN — conflicto en la misma resolución: la Disposición Final Segunda dice que, por la relación entre egresos e ingresos del seguro, «se determina un máximo de cincuenta (50) salarios básicos unificados del trabajador en general para la entrega de la prestación por indemnización». La Disposición General Séptima también usa 50 SBU para la reliquidación por agravamiento. No enseñes una sola cifra como definitiva: explica que hay dos y que el valor aplicado debe confirmarse con el IESS o con la versión vigente y codificada de la CD 513.\nSi la pregunta 9 de la evaluación pregunta por el tope, revisa su redacción en el material del instructor antes de aplicarla.");

  // ============ 18e. INCAPACIDAD PERMANENTE TOTAL ============
  s = concept("2.4 · CD 513 — Concepto 5 de 6", "Incapacidad permanente total: no puede volver a su oficio", "Permanente total",
    "La que inhabilita al trabajador para todas o las fundamentales tareas de su profesión u oficio habitual, y es compatible con la realización de una tarea distinta a la que ocasionó la incapacidad.",
    "Resolución CD 513 (IESS), Arts. 33–35.", { symSize: 28, titleSize: 28 });
  bigfig(s, "80 %", "Pensión mensual del promedio de la remuneración base de aportación de los 360 días anteriores (Art. 34).");
  tcard(s, RX, 3.35, 3.45, 2.3, "Otra tarea, sí", "Puede hacer una tarea distinta a la que causó la incapacidad. Para volver a cotizar necesita autorización del Director del SGRT (Art. 33).", P.bone, P.navy, 11.5);
  tcard(s, RX + 3.65, 3.35, 3.45, 2.3, "Supervivientes", "Si el asegurado fallece, causa pensiones de viudedad y orfandad (Art. 34).", P.bone, P.navy, 11.5);
  key(s, "inhabilita para su oficio habitual, no para todo trabajo: esa es la diferencia con la absoluta.");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 33: «Es aquella que inhabilita al trabajador para la realización de todas o las fundamentales tareas de su profesión u oficio habitual, y es compatible con la realización de una tarea distinta a la que ocasionó esta incapacidad». Se produce por reducciones anatómicas o perturbaciones funcionales definitivas.\nVolver a cotizar: con autorización expresa del Director del Seguro General de Riesgos, según su capacidad laboral remanente (Art. 33).\nArt. 34 — Pensión: 80 % del promedio mensual de la remuneración base de aportación de los 360 días anteriores a la fecha del accidente o de la calificación de la enfermedad; si no acredita 360 días, el promedio del tiempo aportado. Causa pensiones de viudedad y orfandad.\nArt. 35: la pensión cesa, entre otras causas, por ingresar al Seguro General Obligatorio sin autorización, por negarse a los tratamientos o por acogerse a la jubilación por invalidez.\nEjemplo para el aula: un soldador que pierde la visión de un ojo podría no volver a soldar, pero sí trabajar en bodega. Aclara que la calificación siempre la hace la CVIRP.");

  // ============ 18f. INCAPACIDAD PERMANENTE ABSOLUTA ============
  s = concept("2.4 · CD 513 — Concepto 6 de 6", "Incapacidad permanente absoluta: ninguna ocupación", "Permanente absoluta",
    "La que inhabilita por completo al asegurado para toda profesión u ocupación y le obliga a requerir de otra persona para su cuidado y atención permanente.",
    "Resolución CD 513 (IESS), Arts. 36–39.", { symSize: 26, titleSize: 28 });
  bigfig(s, "100 %", "Pensión mensual del promedio de la remuneración de los 360 días anteriores (Art. 38).");
  tcard(s, RX, 3.35, 3.45, 2.3, "Causas · Art. 37", "Además, el artículo enumera lesiones de origen laboral que producen esta incapacidad, como hemiplejía o cuadriplejía.", P.bone, P.navy, 11.5);
  tcard(s, RX + 3.65, 3.35, 3.45, 2.3, "Supervivientes", "Si el asegurado fallece, causa pensiones de viudedad y orfandad (Art. 38).", P.bone, P.navy, 11.5);
  key(s, "temporal → parcial → total → absoluta: a mayor pérdida de capacidad, mayor prestación.");
  footer(s);
  s.addNotes("Definición — CD 513, Art. 36: «Es aquella que le inhabilita por completo al asegurado para el ejercicio de toda profesión u ocupación, requiriendo de otra persona para su cuidado y atención permanente». Se produce por un AT o una EP con reducciones anatómicas o perturbaciones funcionales definitivas.\nArt. 37: también producen IPA ciertas lesiones de origen laboral, entre ellas la alteración orgánica o funcional que produzca hemiplejía o cuadriplejía, y otras lesiones definitivas que no permitan una actividad laboral rentable (lee la lista completa en la norma si te preguntan).\nArt. 38 — Pensión: 100 % del promedio mensual de la remuneración de los 360 días anteriores. Causa pensiones de viudedad y orfandad. Art. 39: causas de cesación.\nCierre del bloque: la diapositiva siguiente reúne las cinco prestaciones en una sola referencia rápida.");

  // ============ 19. PRESTACIONES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.4 · Referencia rápida"); title(s, "Más grave la incapacidad, mayor la prestación");
  const pre = [["IT", "Incapacidad temporal", "Subsidio desde el día siguiente, hasta 1 año; luego pensión provisional (80 %) hasta 12 meses", "Arts. 20–24", P.gray, P.navy], ["IPP", "Permanente parcial", "Indemnización global única: % × promedio × 60 (tope: 100 SBU en el Art. 32; 50 SBU en la Disp. Final 2.ª)", "Arts. 28–32", P.sky, P.white], ["IPT", "Permanente total", "Pensión mensual del 80 % del promedio de remuneración", "Arts. 33–34", P.navy, P.white], ["IPA", "Permanente absoluta", "Pensión mensual del 100 % del promedio de remuneración", "Arts. 36–38", P.navy, P.white], ["†", "Muerte", "Montepío (viudedad y orfandad) y auxilio de funerales", "Arts. 40–42", P.coal, P.white]];
  pre.forEach(([ab, t, d, a, fill, tc], i) => {
    const x = 0.6 + i * 2.45, hh = 3.0 + i * 0.3, y = 6.25 - hh;
    s.addShape(pres.shapes.RECTANGLE, { x, y, w: 2.3, h: hh, fill: { color: fill } });
    s.addText(ab, { x: x + 0.2, y: y + 0.12, w: 1.9, h: 0.6, fontFace: HF, bold: true, fontSize: 24, color: i < 2 ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.2, y: y + 0.72, w: 1.95, h: 0.45, fontFace: HF, bold: true, fontSize: 11.5, color: tc, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.2, y: y + 1.15, w: 1.95, h: hh - 1.55, fontFace: BF, fontSize: 10.5, color: tc, margin: 0, valign: "top" });
    s.addText("CD 513, " + a, { x: x + 0.2, y: 5.85, w: 1.95, h: 0.3, fontFace: HF, bold: true, fontSize: 9, color: i === 0 ? P.navy : i === 1 ? P.white : P.gray, margin: 0 });
  });
  footer(s);
  s.addNotes("Estructura de prestaciones (2.4.2):\nIT — Art. 20: subsidio (Art. 22) desde el día siguiente a la incapacidad, hasta 1 año, en los porcentajes de la normativa de subsidios del IESS; si persiste, pensión provisional (Arts. 24–25) del 80 %, hasta 12 meses. Estabilidad laboral garantizada (Art. 21).\nIPP — Art. 28: indemnización global única (Art. 32): % de incapacidad fijado por la CVIRP × promedio mensual de aportación × 60 mensualidades; pago único. Tope: el Art. 32 dice 100 SBU, pero la Disposición Final Segunda de la misma CD 513 fija un máximo de 50 SBU; explica ambas cifras (pregunta 9 de la evaluación: revisa su redacción).\nIPT — Art. 33: pensión mensual (Art. 34) del 80 % del promedio mensual de la remuneración de aportación (360 días anteriores). Compatible con una tarea distinta.\nIPA — Art. 36: pensión mensual (Art. 38) del 100 %. Inhabilita para toda profesión y requiere cuidado permanente de otra persona.\nMuerte — Art. 40: pensiones de montepío (Art. 41) y auxilio de funerales (Art. 42), según la Ley de Seguridad Social y la reglamentación del IESS.\nLa prevención de riesgos (Arts. 4 y 51–57) y la asistencia médica y rehabilitación (Arts. 4, 18 y 59–61) también son prestaciones del SGRT (tabla 2.1.4).");

  // ============ 20. OBLIGACIONES IESS ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "2.4 · Obligaciones del empleador ante el IESS"); title(s, "Tres fechas que no se negocian", { color: P.white });
  const big = [["10", "días", "Aviso de accidente de trabajo, desde el siniestro", "CD 513, Art. 44"], ["10", "días", "Aviso de enfermedad profesional, desde el diagnóstico presuntivo", "CD 513, Art. 45"], ["ENE", "cada año", "Índices de frecuencia, gravedad y tasa de riesgo", "CD 513, Art. 57"]];
  big.forEach(([b, u, d, src], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.85, 3.85, 3.0, P.coal);
    s.addText([{ text: b, options: { fontSize: 66, color: P.orange } }, { text: "  " + u, options: { fontSize: 16, color: P.white } }], { x: x + 0.3, y: 1.95, w: 3.4, h: 1.25, fontFace: HF, bold: true, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.3, y: 3.25, w: 3.3, h: 0.95, fontFace: BF, fontSize: 13, color: P.white, margin: 0, valign: "top" });
    s.addText(src, { x: x + 0.3, y: 4.3, w: 3.3, h: 0.35, fontFace: HF, bold: true, fontSize: 10, color: P.gray, margin: 0 });
  });
  card(s, 0.6, 5.15, 12.15, 1.3, P.bone);
  s.addImage({ data: ic.FaExclamationTriangle, x: 0.95, y: 5.45, w: 0.7, h: 0.7 });
  s.addText([{ text: "Si no notificas a tiempo, ", options: { bold: true, color: P.navy } }, { text: "el SGRT puede imputar al empleador el costo total de las prestaciones (gastos médicos y rentas) y el MDT puede multar.", options: { color: P.coal } }], { x: 1.9, y: 5.15, w: 10.6, h: 1.3, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s, true);
  s.addNotes("Obligaciones ante el IESS (2.4.3): aviso de AT en el término de 10 días desde el siniestro (Art. 44); aviso de EP en el término de 10 días desde el diagnóstico médico presuntivo (Art. 45); remitir cada año, en enero, los índices de frecuencia, gravedad y tasa de riesgo (Art. 57). Además: implementar los mecanismos de prevención de riesgos del trabajo de la CD 513, Art. 55 (identificación, medición, evaluación y control de factores de riesgo, vigilancia ambiental y de la salud); investigar los accidentes de trabajo y la presunción de enfermedades profesionales (D.E. 255, Art. 15, num. 8); colaborar con las investigaciones de las unidades de Riesgos del Trabajo (CD 513, Art. 56); realizar las evaluaciones médicas pre ocupacional, periódica, de reintegro y de retiro (D.E. 255, Art. 3, num. 14), usando el FEMO, herramienta obligatoria según el Acuerdo MSP 00025-2025 (ver M4 y M7); su base no es la CD 513 ni el D.E. 255 y registrar en el SUT el programa de vigilancia de la salud, con vigencia de 12 meses (AM MDT-2024-196, Arts. 19–20).\nCorrección respecto de la versión anterior: se retiró el «Sistema de Gestión conforme a las normas técnicas del IESS»: la CD 513 derogó el SART (CD 333) en su Disposición Final Primera, y lo exigible hoy son los mecanismos de prevención del Art. 55.\nConsecuencia del incumplimiento: si el empleador no notifica oportunamente un AT, el SGRT puede imputarle el costo total de las prestaciones pagadas al trabajador, incluidos gastos médicos y rentas. Además, el MDT puede multar conforme al AM MDT-2024-196. El término de 10 días (Art. 44) corre desde la fecha del siniestro. Según el PDF, un aviso presentado después de 3 años no genera derecho a prestaciones (Art. 22).\n«Término» se cuenta en días hábiles: es la pregunta 3 de la evaluación.\n\nPAUSA ACTIVA 2 (10 min) al terminar esta diapositiva. Al volver: el SUT.");

  // ============ 21. SUT VIGENCIAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.5 · Sistema Único de Trabajo (SUT)"); title(s, "Qué se registra y cuánto dura");
  const sut = [["Reglamento de higiene y seguridad (más de 10 trabajadores)", 24, "24 meses"], ["Organismos paritarios (más de 10 trabajadores)", 24, "24 meses"], ["Plan de prevención de riesgos (1 a 10 trabajadores)", 12, "12 meses"], ["Organismos paritarios (1 a 10 trabajadores)", 12, "12 meses"], ["Responsables de SST: monitor, técnico, personal de salud", 12, "12 meses"], ["Programas: psicosocial, drogas, capacitación, emergencias, vigilancia de la salud", 12, "12 meses"]];
  const bx = 6.6, unit = 0.22;
  sut.forEach(([t, m, lbl], i) => {
    const y = 1.75 + i * 0.66;
    s.addText(t, { x: 0.6, y, w: 5.8, h: 0.55, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "middle", align: "right" });
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: y + 0.06, w: m * unit, h: 0.43, fill: { color: m === 24 ? P.navy : P.sky } });
    s.addText(lbl, { x: bx + m * unit + 0.12, y, w: 1.4, h: 0.55, fontFace: HF, bold: true, fontSize: 12, color: m === 24 ? P.navy : P.sky, margin: 0, valign: "middle" });
  });
  card(s, 0.6, 5.85, 12.15, 0.75, P.white, 0.1);
  s.addText([{ text: "No es SUT, es IESS:  ", options: { bold: true, color: P.orange } }, { text: "avisos de AT y EP en 10 días (CD 513, Arts. 44–45) e índices en enero (Art. 57), por el sistema del IESS.", options: { color: P.navy } }], { x: 0.85, y: 5.85, w: 11.7, h: 0.75, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  source(s, "Vigencias: AM MDT-2024-196, Arts. 19–20. Los nombres de los módulos de la plataforma pueden cambiar.");
  footer(s);
  s.addNotes("¿Qué es el SUT? Plataforma digital del MDT (www.trabajo.gob.ec) en la que los empleadores gestionan en línea sus procesos laborales, incluido el registro, reporte y control de los documentos de SST. Uso obligatorio para todos los empleadores del sector privado con relación de dependencia.\nMódulos (2.5.1): Registro de Empleador (una vez, se actualiza ante cambios). Reglamento de higiene y seguridad (más de 10 trabajadores): aprobación por la Dirección Regional del Trabajo; se descarga en 15 días tras su aprobación (MDT-2024-196, Art. 19); vigencia 24 meses (Art. 20). Plan de Prevención de Riesgos Laborales (1 a 10 trabajadores): reemplaza al reglamento en empresas pequeñas (Art. 18); 12 meses. Organismos paritarios: 24 meses (más de 10) / 12 meses (1 a 10). Responsables de SST (monitor, técnico y personal de salud): 12 meses. Programas de prevención de riesgos psicosociales y de consumo de alcohol, tabaco u otras drogas; plan anual de capacitaciones; prevención de amenazas naturales y riesgos antrópicos; vigilancia de la salud: registro anual (Art. 19), 12 meses. Lo que NO es un registro del SUT (corrección respecto de la versión anterior): los avisos de accidente y de enfermedad profesional (CD 513, Arts. 43–45, término de 10 días) y los índices de siniestralidad (IF, IG y tasa de riesgo; CD 513, Art. 57, en enero) se presentan al IESS. La matriz de riesgos (D.E. 255, Art. 47: inicial, periódica e inmediata ante accidentes o cambios) no figura entre los registros de los Arts. 18–20 del AM 196: es el sustento técnico del reglamento o plan de prevención y de los programas, y el inspector la pide en la visita.\n\nEJERCICIO «Mi calendario SUT» (8 min): con esta tabla, cada participante anota en qué mes vence el próximo registro de su empresa (o de una empresa que conozca). Pregunta al grupo: ¿quién no sabe la fecha? Ese es el primer hallazgo.");

  // ============ 22. SANCIONES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.5 · Sanciones"); title(s, "Cuánto cuesta incumplir");
  s.addText([{ text: "3 a 20", options: { color: P.orange } }], { x: 0.6, y: 1.6, w: 5.2, h: 1.5, fontFace: HF, bold: true, fontSize: 80, margin: 0, valign: "middle" });
  s.addText("salarios básicos unificados por infracción, impuestos por el Director Regional del Trabajo", { x: 0.6, y: 3.1, w: 5.2, h: 0.9, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "top" });
  s.addText("Mandato Constituyente 8, Art. 7 · los inspectores pueden imponer hasta 3 SBU", { x: 0.6, y: 4.05, w: 5.2, h: 0.6, fontFace: BF, fontSize: 11.5, color: "6B7686", margin: 0, valign: "top" });
  card(s, 0.6, 4.9, 5.2, 1.5, P.navy);
  s.addText([{ text: "Pagar no exime de cumplir.", options: { bold: true, color: P.orange, breakLine: true } }, { text: "Art. 30 · en el sector público, el caso va a la Contraloría", options: { color: P.gray, fontSize: 12 } }], { x: 0.9, y: 4.9, w: 4.7, h: 1.5, fontFace: HF, fontSize: 17, margin: 0, valign: "middle" });
  const sn = [["FaClipboardCheck", "Criterios para fijar la multa", "% de incumplimiento en la lista de verificación, tamaño de la empresa y nivel de riesgo (Art. 28)"], ["FaRedo", "Reincidencia", "Misma infracción en dos inspecciones con al menos 90 días de diferencia: la multa puede llegar al doble (Art. 29; CT, Art. 632)"], ["FaLock", "Suspensión o cierre", "Posible cuando se atenta contra la seguridad y salud (CT, Art. 436). Impedir la inspección también se sanciona"], ["FaHospital", "Ante el IESS", "La CD 513 establece responsabilidad patronal, por ejemplo, si no se presenta el aviso de accidente"]];
  sn.forEach(([k, t, d], i) => {
    const y = 1.65 + i * 1.2;
    circleIcon(s, k, 6.4, y + 0.1, 0.8, k === "FaHospital" ? P.orange : P.bone);
    s.addText(t, { x: 7.4, y, w: 5.35, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0 });
    s.addText(d, { x: 7.4, y: y + 0.4, w: 5.35, h: 0.7, fontFace: BF, fontSize: 11.5, color: P.coal, margin: 0, valign: "top" });
  });
  source(s, "Régimen de sanciones: AM MDT-2024-196, Arts. 27–30. El D.E. 255 no contiene tabla de multas (Disposición General Cuarta).");
  footer(s);
  s.addNotes("2.5.2: el D.E. 255 no contiene una tabla de infracciones ni de multas; su Disposición General Cuarta remite a la normativa de las autoridades competentes. Ese régimen lo desarrolla el AM MDT-2024-196 (Arts. 27–30):\nBase legal (Art. 27): D.E. 255, Código del Trabajo, Mandato Constituyente 8 y el propio acuerdo. Se sanciona cada infracción, según la lista de verificación de la inspección especializada.\nMonto: el Mandato Constituyente 8 (Art. 7) permite al Director Regional del Trabajo imponer multas de 3 a 20 SBU cuando no hay sanción especial; los inspectores pueden imponer hasta 3 SBU.\nCriterios (Art. 28): porcentaje de incumplimiento en la lista de verificación, tamaño de la empresa y nivel de riesgo.\nSuspensión o cierre: posible cuando se atenta contra la seguridad y salud (CT, Art. 436). Impedir la inspección también se sanciona (Art. 44, lit. k).\nReincidencia (Art. 29): la misma infracción en dos inspecciones con al menos 90 días de diferencia; la multa puede llegar al doble (CT, Art. 632).\nPagar no exime de cumplir (Art. 30). En el sector público, el caso se remite a la Contraloría.\nAnte el IESS, la CD 513 establece responsabilidad patronal cuando el empleador incumple (por ejemplo, no presenta el aviso de accidente).");

  // ============ 23. CONSEJO PRÁCTICO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.5 · Consejo práctico"); title(s, "Gestiona el SUT antes del vencimiento");
  card(s, 0.6, 1.8, 5.0, 4.6, P.navy);
  s.addImage({ data: ic.FaCalW, x: 0.95, y: 2.15, w: 0.9, h: 0.9 });
  s.addText("Un calendario de obligaciones SUT con alertas mensuales.", { x: 0.95, y: 3.25, w: 4.4, h: 1.6, fontFace: QF, italic: true, fontSize: 22, color: P.white, margin: 0, valign: "top" });
  s.addText("En una inspección, el MDT revisa el historial de registros y su vigencia.", { x: 0.95, y: 5.0, w: 4.4, h: 1.1, fontFace: BF, fontSize: 13, color: P.gray, margin: 0, valign: "top" });
  s.addText("Tres errores que conviene evitar", { x: 6.1, y: 1.8, w: 6.6, h: 0.5, fontFace: HF, bold: true, fontSize: 17, color: P.navy, margin: 0 });
  const err = [["FaFileAlt", "Subir documentos con formato incorrecto"], ["FaSyncAlt", "Dejar vencer los registros anuales (responsables y programas)"], ["FaUserMd", "No registrar al personal de salud que exige el Art. 18"]];
  err.forEach(([k, t], i) => {
    const y = 2.5 + i * 1.3;
    card(s, 6.1, y, 6.65, 1.1, P.white, 0.1);
    badge(s, String(i + 1), 6.35, y + 0.27, 0.56, P.orange, P.navy, 15);
    s.addText(t, { x: 7.15, y, w: 5.4, h: 1.1, fontFace: BF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("No esperes el vencimiento de los plazos para actualizar el SUT. Establece en tu empresa un calendario de obligaciones SUT con alertas mensuales. Tres errores que conviene evitar (experiencia práctica, no estadística oficial): (1) subir documentos con formato incorrecto; (2) dejar vencer los registros de 12 meses (responsables de SST y programas); (3) no registrar al personal de salud que exige el D.E. 255, Art. 18. En una inspección especializada, el MDT revisa el historial de registros del SUT y su vigencia.");

  // ============ 24. DIVISOR 04 ============
  s = divider("04", "Referentes internacionales", "OSHA e ISO 45001:2018", "d4", "Imagen referencial generada con IA");
  s.addNotes("OSHA (EE.UU.) e ISO 45001 no son ley en Ecuador, pero son los referentes más reconocidos del mundo y muchas empresas multinacionales exigen cumplirlos junto con la normativa ecuatoriana.");

  // ============ 25. OSHA ESTRUCTURA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.6 · OSHA"); title(s, "La agencia de EE.UU. que se volvió referente mundial", { w: 12.1 });
  card(s, 0.6, 1.8, 4.2, 4.65, P.navy);
  s.addText("1970", { x: 0.9, y: 2.0, w: 3.6, h: 1.0, fontFace: HF, bold: true, fontSize: 54, color: P.orange, margin: 0 });
  s.addText("Creada por la Ley OSH, dentro del Departamento de Trabajo de los Estados Unidos.", { x: 0.9, y: 3.05, w: 3.6, h: 1.3, fontFace: BF, fontSize: 14, color: P.white, margin: 0, valign: "top" });
  s.addText("Occupational Safety and Health Administration", { x: 0.9, y: 5.4, w: 3.6, h: 0.8, fontFace: QF, italic: true, fontSize: 14, color: P.gray, margin: 0, valign: "top" });
  const os = [["FaFlagUsa", "OSHA Federal", "Estándares nacionales para la mayoría de empleadores privados"], ["FaBuilding", "29 planes estatales", "Al menos tan protectores como los federales"], ["FaSearch", "Inspectores", "Citaciones y multas de más de USD 160.000 por infracción intencional o repetida"], ["FaFlask", "NIOSH", "Instituto hermano (CDC): investiga y fija los REL"]];
  os.forEach(([k, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 5.2 + col * 3.8, y = 1.8 + row * 2.35;
    card(s, x, y, 3.55, 2.15, P.bone, 0.1);
    s.addImage({ data: ic[k], x: x + 0.25, y: y + 0.25, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.95, y: y + 0.2, w: 2.5, h: 0.65, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.25, y: y + 0.95, w: 3.1, h: 1.1, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  footer(s);
  s.addNotes("OSHA (Occupational Safety and Health Administration) es la agencia del Departamento de Trabajo de los EE.UU. responsable de garantizar condiciones de trabajo seguras y saludables. Creada por la Ley OSH de 1970. Sus estándares técnicos son reconocidos mundialmente y muchas empresas transnacionales los adoptan como estándar global.\nEstructura (2.6.1): OSHA Federal establece estándares nacionales para la mayoría de empleadores del sector privado y algunos del sector público. Existen 29 planes estatales aprobados (algunos cubren solo al sector público); deben ser al menos tan protectores como los federales. Los inspectores (Compliance Officers) realizan inspecciones programadas y no programadas y pueden emitir citaciones y multas que, para infracciones intencionales o repetidas, superan los USD 160.000 por infracción (montos ajustados cada año por inflación). OSHA emite guidance documents y letters of interpretation: no son vinculantes, pero son ampliamente adoptados. NIOSH, dependiente de los CDC, investiga riesgos laborales y establece los REL (Recommended Exposure Limits).");

  // ============ 26. 29 CFR ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.6 · 29 CFR — Código de Regulaciones Federales"); title(s, "Partes del 29 CFR y subpartes clave de la 1910");
  const parts = [["FaIndustry", "1910", "Industria general", true], ["FaHardHat", "1926", "Construcción", true], ["FaShip", "1915", "Astilleros", false], ["FaAnchor", "1917–18", "Puertos y estiba", false], ["FaFileAlt", "1904", "Registro de lesiones (300, 300A, 301)", false]];
  parts.forEach(([k, p, t, hl], i) => {
    const y = 1.75 + i * 0.95;
    card(s, 0.6, y, 5.1, 0.8, hl ? P.navy : P.white, 0.08);
    s.addImage({ data: hl ? ic[k + "W"] : ic[k], x: 0.8, y: y + 0.17, w: 0.46, h: 0.46 });
    s.addText("Part " + p, { x: 1.45, y, w: 1.6, h: 0.8, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0, valign: "middle" });
    s.addText(t, { x: 3.05, y, w: 2.55, h: 0.8, fontFace: BF, fontSize: 12, color: hl ? P.white : P.navy, margin: 0, valign: "middle" });
  });
  const subp = [["D", "Superficies y caídas", "Protección a 4 pies"], ["E", "Rutas de evacuación", "Mínimo 28 pulgadas"], ["G", "Salud ocupacional", "Ruido 1910.95"], ["H", "Materiales peligrosos", "Inflamables, gases"], ["I", "EPP", "Según evaluación"], ["J", "Controles generales", ".145 · .146 · .147"], ["Z", "Sustancias tóxicas", "PEL de 500+"]];
  subp.forEach(([l, t, d], i) => {
    const col = i % 4, row = Math.floor(i / 4), x = 6.1 + col * 1.68, y = 1.75 + row * 2.35;
    card(s, x, y, 1.55, 2.15, l === "J" ? P.orange : P.white, 0.1);
    s.addText(l, { x: x + 0.15, y: y + 0.1, w: 1.2, h: 0.7, fontFace: HF, bold: true, fontSize: 32, color: l === "J" ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.15, y: y + 0.8, w: 1.3, h: 0.7, fontFace: HF, bold: true, fontSize: 10.5, color: P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.15, y: y + 1.5, w: 1.3, h: 0.55, fontFace: BF, fontSize: 9.5, color: P.navy, margin: 0, valign: "top" });
  });
  s.addText("Subpartes de la 29 CFR 1910", { x: 11.15, y: 4.1, w: 1.6, h: 2.15, fontFace: QF, italic: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Partes del 29 CFR (2.6.2): Part 1910 General Industry Standards (manufactura, servicios, comercio; el estándar base de OSHA más referenciado; pregunta 6 de la evaluación). Part 1926 Construction (construcción, demolición, renovación; trabajo en altura Subpart M, excavaciones Subpart P, escaleras Subpart X). Part 1915 Shipyard Employment. Parts 1917–1918 Marine Terminals & Longshoring. Part 1904 Recording and Reporting Occupational Injuries (formularios OSHA 300, 300A, 301).\nSubpartes clave de la 1910 (2.6.3): D Walking-Working Surfaces (protección contra caídas en plataformas a 4 pies; guardrails, safety nets, PFAS). E Emergency Exit Routes (acceso no obstruido, señalización, mínimo 28 pulgadas de ancho, plan de evacuación documentado). G Occupational Health and Environmental Control (ventilación, ruido 1910.95, radiaciones). H Hazardous Materials (líquidos inflamables, gas comprimido, explosivos). I PPE (selección basada en evaluación de riesgos, prueba de ajuste de respiradores, certificaciones ANSI). J General Environmental Controls (saneamiento, señales 1910.145, espacios confinados con permiso 1910.146, Lockout/Tagout 1910.147). Z Toxic and Hazardous Substances (PEL para 500+ sustancias: asbesto, plomo, benceno, sílice cristalina).");

  // ============ 27. OSHA EN ECUADOR ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "2.6 · OSHA como referente para Ecuador"); title(s, "Donde OSHA complementa mejor a nuestra norma", { color: P.white });
  const comp = [["FaLock", "Lockout/Tagout", "1910.147", "Mucho más específico en procedimientos de control de energías"], ["FaDoorOpen", "Espacios confinados", "1910.146", "El estándar de mayor detalle técnico; muy adoptado en Ecuador"], ["FaHardHat", "Caídas en construcción", "1926 Subpart M", "Umbral de 1,8 m (6 pies), referencia en muchas empresas"], ["FaFlask", "Comunicación de peligros", "1910.1200", "Coincide con el GHS/SGA, adoptado en Ecuador para fichas de seguridad"]];
  comp.forEach(([k, t, c, d], i) => {
    const x = 0.6 + i * 3.08;
    card(s, x, 1.85, 2.85, 4.3, P.bone);
    circleIcon(s, k, x + 0.3, 2.15, 0.9, P.white);
    s.addText(t, { x: x + 0.3, y: 3.25, w: 2.4, h: 0.75, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "top" });
    s.addText(c, { x: x + 0.3, y: 4.0, w: 2.4, h: 0.4, fontFace: HF, bold: true, fontSize: 12, color: P.orange, margin: 0 });
    s.addText(d, { x: x + 0.3, y: 4.45, w: 2.35, h: 1.55, fontFace: BF, fontSize: 12, color: P.coal, margin: 0, valign: "top" });
  });
  s.addText("No son de aplicación directa en Ecuador, pero el MDT y el IESS reconocen su valor técnico.", { x: 0.6, y: 6.35, w: 12.1, h: 0.4, fontFace: QF, italic: true, fontSize: 15, color: P.gray, margin: 0 });
  footer(s, true);
  s.addNotes("Aunque los estándares OSHA no son de aplicación directa en Ecuador, su valor como referente técnico es reconocido por el MDT y el IESS. Es habitual que las multinacionales exijan cumplir a la vez la normativa ecuatoriana y OSHA.\nLOTO: el D.E. 255 menciona el control de energías, pero 29 CFR 1910.147 es mucho más específico en procedimientos. Espacios confinados: 29 CFR 1910.146, el de mayor detalle técnico, ampliamente adoptado en Ecuador. Caídas en construcción: 29 CFR 1926 Subpart M establece el umbral de 1,8 m (6 pies) usado como referencia en muchas empresas ecuatorianas. HazCom: 29 CFR 1910.1200 coincide con el GHS/SGA, adoptado también en Ecuador para fichas de seguridad.\nPregunta al grupo: ¿en sus empresas se usa algún estándar OSHA? ¿cuál?");

  // ============ 28. ISO 45001 HLS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.7 · ISO 45001:2018"); title(s, "Diez cláusulas con la estructura de alto nivel (HLS)", { w: 12.1 });
  const facts = [["12 mar 2018", "publicación"], ["OHSAS 18001", "norma que reemplazó"], ["Voluntaria", "y certificable"]];
  facts.forEach(([b, t], i) => {
    const x = 0.6 + i * 4.1;
    s.addText([{ text: b, options: { bold: true, color: P.orange, fontFace: HF, fontSize: 20, breakLine: true } }, { text: t, options: { color: "6B7686", fontSize: 12 } }], { x, y: 1.6, w: 3.9, h: 0.85, fontFace: BF, margin: 0, valign: "middle" });
  });
  const cl = ["Alcance", "Referencias normativas", "Términos y definiciones", "Contexto de la organización", "Liderazgo y participación", "Planificación", "Apoyo", "Operación", "Evaluación del desempeño", "Mejora"];
  cl.forEach((t, i) => {
    const col = i % 5, row = Math.floor(i / 5), x = 0.6 + col * 2.45, y = 2.75 + row * 1.75;
    const req = i >= 3, hl = i === 5;
    card(s, x, y, 2.3, 1.55, hl ? P.orange : req ? P.navy : P.bone, 0.1);
    s.addText(String(i + 1), { x: x + 0.2, y: y + 0.1, w: 1, h: 0.65, fontFace: HF, bold: true, fontSize: 28, color: hl ? P.navy : req ? P.orange : P.gray, margin: 0 });
    s.addText(t, { x: x + 0.2, y: y + 0.75, w: 1.95, h: 0.7, fontFace: HF, bold: true, fontSize: 12, color: hl ? P.navy : req ? P.white : P.navy, margin: 0, valign: "top" });
  });
  s.addText("Misma estructura que ISO 9001:2015 e ISO 14001:2015: facilita los sistemas integrados.", { x: 0.6, y: 6.3, w: 12.1, h: 0.4, fontFace: QF, italic: true, fontSize: 14, color: P.navy, margin: 0 });
  footer(s);
  s.addNotes("ISO 45001:2018 es la primera norma internacional para Sistemas de Gestión de SST desarrollada directamente por ISO. Publicada el 12 de marzo de 2018, reemplazó a OHSAS 18001:2007. Su certificación es voluntaria, pero cada vez más demandada por clientes, inversores y organismos del Estado.\nAdopta la Estructura de Alto Nivel (HLS, o Anexo SL), compartida con ISO 9001:2015 e ISO 14001:2015.\nCláusulas (2.7.1): 1 Alcance. 2 Referencias normativas (no hay). 3 Términos y definiciones (37 términos). 4 Contexto: comprensión de la organización, partes interesadas, alcance del SG-SST. 5 Liderazgo y participación de los trabajadores: compromiso de la alta dirección, política, roles, consulta y participación. 6 Planificación: identificación de peligros, evaluación de riesgos y oportunidades, requisitos legales, objetivos (pregunta 8 de la evaluación; por eso está resaltada). 7 Apoyo: recursos, competencia, toma de conciencia, comunicación, información documentada. 8 Operación: control operacional, gestión del cambio, contratistas y adquisiciones, emergencias. 9 Evaluación del desempeño: seguimiento, medición, auditoría interna, revisión por la dirección. 10 Mejora: incidentes, no conformidades, acciones correctivas, mejora continua.");

  // ============ 29. PHVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "2.7 · Ciclo PHVA"); title(s, "Cómo encajan las cláusulas en el ciclo");
  const phva = [["P", "Planificar", "4 · 5 · 6", "Contexto, peligros y riesgos, política, objetivos, requisitos legales", P.navy, P.white], ["H", "Hacer", "7 · 8", "Controles operacionales, contratistas, competencias, comunicación, emergencias", P.sky, P.white], ["V", "Verificar", "9", "Indicadores, auditorías internas, investigación de incidentes, revisión por la dirección", P.white, P.navy], ["A", "Actuar", "10", "Acciones correctivas, mejoras, comunicar resultados, actualizar el sistema", P.orange, P.navy]];
  const pos = [[0.6, 1.7], [4.0, 1.7], [4.0, 4.15], [0.6, 4.15]];
  phva.forEach(([l, t, c, d, fill, tc], i) => {
    const [x, y] = pos[i];
    card(s, x, y, 3.0, 2.3, fill);
    s.addText(l, { x: x + 0.2, y: y + 0.1, w: 0.9, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: fill === P.orange ? P.navy : P.orange, margin: 0 });
    s.addText([{ text: t, options: { bold: true, breakLine: true } }, { text: "Cláusulas " + c, options: { fontSize: 11 } }], { x: x + 1.1, y: y + 0.15, w: 1.9, h: 0.85, fontFace: HF, fontSize: 15, color: tc, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.2, y: y + 1.1, w: 2.65, h: 1.1, fontFace: BF, fontSize: 11, color: tc, margin: 0, valign: "top" });
  });
  s.addShape(pres.shapes.OVAL, { x: 3.4, y: 3.675, w: 0.8, h: 0.8, fill: { color: P.navy }, line: { color: P.bone, width: 4 } });
  s.addImage({ data: ic.FaSyncAlt, x: 3.6, y: 3.875, w: 0.4, h: 0.4 });
  card(s, 7.4, 1.7, 5.35, 4.75, P.navy);
  s.addText("¿Qué cambió frente a OHSAS 18001?", { x: 7.7, y: 1.9, w: 4.8, h: 0.5, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0 });
  const ohs = [["Liderazgo", "responsabilidad directa e indelegable de la alta dirección"], ["Trabajadores", "consulta y participación activa en todos los niveles"], ["Contexto", "factores internos/externos y partes interesadas (cl. 4)"], ["Cambio", "proceso formal de gestión del cambio (8.1.3)"], ["Contratistas", "gestión específica de externos"], ["Riesgos", "y también oportunidades"], ["Negocio", "integrado en sus procesos"]];
  s.addText(ohs.map(([a, b], j) => [{ text: a + ": ", options: { bold: true, color: P.white } }, { text: b, options: { color: P.gray, breakLine: j < ohs.length - 1 } }]).flat(), { x: 7.7, y: 2.5, w: 4.85, h: 3.8, fontFace: BF, fontSize: 12, margin: 0, valign: "top", paraSpaceAfter: 6 });
  footer(s);
  s.addNotes("Ciclo PHVA (2.7.2): P — Planificar (cláusulas 4, 5, 6): analizar el contexto, identificar peligros y evaluar riesgos, establecer la política SST, definir objetivos, identificar requisitos legales. H — Hacer (7, 8): controles operacionales, contratistas, competencias, comunicación, emergencias. V — Verificar (9): monitorear indicadores, auditorías internas, investigar incidentes, revisión por la dirección. A — Actuar (10): acciones correctivas ante no conformidades, mejoras, comunicar resultados, actualizar el sistema.\nInnovaciones frente a OHSAS 18001:2007 (2.7.3): Liderazgo — antes el representante de la dirección podía asumir toda la responsabilidad; ahora la alta dirección tiene responsabilidad directa y no delegable (pregunta 10 de la evaluación). Participación — de mención genérica de consulta a requisito explícito de consulta y participación activa. Contexto — no considerado; ahora cláusula 4. Gestión del cambio — no estructurada; ahora proceso formal (8.1.3). Contratistas — de requisito básico a gestión específica de contratistas, subcontratistas y proveedores externos. Riesgos y oportunidades — antes solo riesgos. Integración con el negocio — de sistema separado a integrado en los procesos de la organización.");

  // ============ 30. COMPARATIVA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "2.7 · Tabla comparativa"); title(s, "D.E. 255 vs ISO 45001 vs OSHA");
  const hdr = (t) => ({ text: t, options: { bold: true, color: P.white, fill: { color: P.navy }, fontFace: HF, fontSize: 13, align: "center" } });
  const rowC = (a, b, c, d, i) => [{ text: a, options: { bold: true, color: P.navy, fontFace: HF, fill: { color: i % 2 ? P.white : P.bone } } }, { text: b, options: { fill: { color: i % 2 ? P.white : P.bone } } }, { text: c, options: { fill: { color: i % 2 ? P.white : P.bone } } }, { text: d, options: { fill: { color: i % 2 ? P.white : P.bone } } }];
  const tb = [["Naturaleza", "Obligatoria (ley nacional)", "Voluntaria (certificación)", "Obligatoria (en EE.UU.)"], ["Alcance", "Ecuador", "Internacional", "EE.UU. (y multinacionales)"], ["Enfoque", "Requisitos técnicos y administrativos", "Sistema de gestión (proceso)", "Estándares técnicos por industria"], ["Estructura", "9 Títulos; Anexos 1–3 (AM 196)", "Cláusulas 1–10 (HLS)", "Partes 1904–1928 del 29 CFR"], ["Mejora continua", "Mencionada (implícita)", "Ciclo PHVA (explícito)", "Estándares de cumplimiento"], ["Participación", "Comité (50+), delegado (10–49) o directa (1–9)", "Consulta y participación activa", "Derecho a conocer riesgos"], ["Certificación", "No aplica (es ley)", "Por tercera parte", "No; inspección estatal"]];
  const rows = [[{ text: "", options: { fill: { color: P.navy } } }, hdr("D.E. 255 (Ecuador)"), hdr("ISO 45001:2018"), hdr("OSHA (EE.UU.)")], ...tb.map((r, i) => rowC(...r, i))];
  s.addTable(rows, { x: 0.6, y: 1.7, w: 12.15, colW: [2.25, 3.4, 3.2, 3.3], rowH: 0.6, fontFace: BF, fontSize: 12, color: P.coal, valign: "middle", border: { type: "solid", pt: 0.5, color: "DDDDDD" }, margin: [3, 8, 3, 8] });
  footer(s);
  s.addNotes("Tabla 2.7.4 del PDF, completa en pantalla. Mensaje central (pregunta 5 de la evaluación): ISO 45001 es un estándar internacional de aplicación voluntaria; el D.E. 255 es ley nacional de cumplimiento obligatorio. Una empresa certificada en ISO 45001 igual debe cumplir el D.E. 255.\n\nRETO DE COMPARACIÓN (5 min): lee en voz alta tres afirmaciones y pide «verdadero o falso» en el chat: 1) «Si tengo ISO 45001 ya cumplo el D.E. 255» (falso). 2) «OSHA es obligatoria en Ecuador» (falso: es referente). 3) «El D.E. 255 y la ISO 45001 piden identificar peligros y evaluar riesgos» (verdadero: Art. 15 num. 2 y cláusula 6).\n\nPAUSA BREVE (5 min) antes de la actividad práctica.");

  // ============ 31. ACTIVIDAD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 45 min"); title(s, "Caso: Industrias del Litoral S.A.", { w: 12 });
  s.addImage({ data: ph.crane, x: 0.6, y: 1.6, w: 5.6, h: 3.9 });
  credit(s, "Imagen referencial generada con IA", 0.6, 5.25, 5.6);
  s.addText([{ text: "85 trabajadores", options: { bold: true, color: P.navy } }, { text: "  ·  metalmecánica  ·  2 líneas  ·  Guayaquil", options: { color: P.coal } }], { x: 0.6, y: 5.65, w: 5.6, h: 0.4, fontFace: BF, fontSize: 12, margin: 0 });
  s.addText("Lo que encontró el inspector del MDT", { x: 6.6, y: 1.6, w: 6.1, h: 0.4, fontFace: HF, bold: true, fontSize: 14, color: P.orange, margin: 0 });
  const hall = ["Sin Reglamento Interno de SST aprobado ni registrado en el SUT", "Accidente de hace 12 días (fractura de cúbito) sin aviso al IESS", "Sin médico ocupacional: «no es obligatorio para nuestro tamaño»", "Matriz de riesgos de 2021, sin riesgos psicosociales", "Sin Comité de Seguridad y Salud en el Trabajo"];
  hall.forEach((t, i) => {
    const y = 2.1 + i * 0.68;
    s.addImage({ data: ic.FaExclamationTriangle, x: 6.6, y: y + 0.12, w: 0.36, h: 0.36 });
    s.addText(t, { x: 7.15, y, w: 5.6, h: 0.6, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 6.6, 5.6, 6.15, 0.9, P.navy, 0.1);
  s.addText([{ text: "Tu tarea: ", options: { bold: true, color: P.orange } }, { text: "infracciones con su artículo · comité · consecuencias del aviso tardío · médico ocupacional · plan de 90 días", options: { color: P.white } }], { x: 6.85, y: 5.6, w: 5.75, h: 0.9, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo: 30 min de trabajo + 15 min de puesta en común. Materiales: hoja de trabajo (descargable desde la plataforma) y acceso al SUT (opcional). Competencia: evaluar el cumplimiento normativo de una organización.\nCaso (empresa ficticia): Industrias del Litoral S.A., Guayaquil. 85 trabajadores en total; manufactura metalmecánica (corte, doblado y soldadura de piezas); dos líneas de producción. Es la misma empresa ficticia del resto del curso, vista aquí como planta completa. En una visita de inspección del MDT se detectó: 1) no tiene Reglamento Interno de SST aprobado y registrado en el SUT; 2) no ha notificado al IESS un accidente de trabajo ocurrido hace 12 días (fractura de cúbito); 3) no cuenta con médico ocupacional (alega que no es obligatorio para su tamaño); 4) matriz de riesgos desactualizada (2021) y sin riesgos psicosociales; 5) no ha conformado el Comité de SST.\nPreguntas: 1. Identifica TODAS las infracciones y, para cada una, cita el artículo del D.E. 255, del Anexo 3 (norma técnica del AM MDT-2024-196) o de la CD 513 que se incumple. 2. ¿Qué norma obliga a tener Comité de SST y cómo debe integrarse? (pista: D.E. 255, Arts. 30–33). 3. Accidente no notificado: ¿qué consecuencias legales enfrenta ante el IESS y el MDT? Fundamenta con la CD 513. 4. ¿Es correcto que no necesita médico ocupacional? Revisa el Art. 18 del D.E. 255 (de 1 a 99 trabajadores se exige un médico con cuarto nivel en SST de visita periódica) y busca en el Anexo 2 el código de su actividad para conocer su nivel de riesgo. 5. Elabora un plan de acción de 90 días, priorizando por urgencia legal.\nCriterios de evaluación: identificación correcta y completa de las infracciones; aplicación precisa de la normativa con artículos específicos; coherencia del plan con los plazos normativos; calidad del análisis. Puntuación máxima: 10 puntos.\nDinámica sugerida: grupos de 3–4 en salas paralelas; cada grupo presenta una pregunta en la puesta en común y los demás completan.");

  // ============ 32. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["Constitución > Convenios OIT > Código del Trabajo > D.E. 255 > Acuerdos MDT > normas de la empresa", "El D.E. 255 reemplazó al 2393; los Anexos 1–3 lo desarrollan", "CD 513: aviso de accidente en el término de 10 días", "SUT: registros con vigencia; multas de 3 a 20 SBU", "OSHA 1910 y 1926: referentes técnicos, no ley en Ecuador", "ISO 45001: voluntaria, 10 cláusulas, ciclo PHVA"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 2 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: i === 0 ? 12.5 : 15, color: i === 2 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del módulo (tabla del PDF): D.E. 255 (2024) es el Reglamento de SST vigente; reemplazó al D.E. 2393; 9 Títulos; lo desarrollan los Anexos 1–3 expedidos con el AM MDT-2024-196 (lista de verificación, clasificación de riesgo por actividad económica y norma técnica). Jerarquía: Constitución > Convenios OIT > Código del Trabajo > D.E. 255 > Acuerdos MDT > normas empresariales. CD 513 regula el SGRT; aviso de accidente: término de 10 días (Art. 44). SUT: plataforma del MDT para registrar las obligaciones de SST con sus vigencias (AM MDT-2024-196); multas de 3 a 20 SBU según el Mandato 8 y los criterios del AM 196. OSHA 29 CFR: estándar técnico de EE.UU.; las Partes 1910 y 1926 son las más relevantes. ISO 45001:2018: norma voluntaria de SG-SST, estructura HLS de 10 cláusulas, ciclo PHVA, sustituye a OHSAS 18001:2007, certificable.\nRetoma la lista del rompehielos «La norma que me pidieron»: pide que ubiquen cada obligación en su norma.\nEVALUACIÓN: 10 preguntas, 1 punto cada una, mínimo 7/10. Las respuestas están en el material del instructor; no las muestres en pantalla.");

  // ============ 33. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 2 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Marco normativo: Ecuador y referentes internacionales", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 3"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo: Constitución (2008); D.E. 255 (2024); AM MDT-2024-196 y sus Anexos 1–3; Código del Trabajo (Arts. 42, 45, 410); IESS (2016) Resolución C.D. 513; AM MDT-2024-196, MDT-2017-0082 y MDT-2017-0135; Decisión 584 de la CAN y Resolución 957; OSHA 29 CFR Part 1910; ISO 45001:2018; SUT (www.trabajo.gob.ec).");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_02_Marco_normativo.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
