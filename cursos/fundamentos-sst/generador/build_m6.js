// Módulo 6 — Presentación con marca #HablemosClarodeSST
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
  pres.title = "Módulo 6 — Seguridad en el trabajo";


  const img = { logo: await png(logoSvg, 400) };
  const ph = {
    cover: await photo("canva/S1.png", 5.933, 7.5, "centre", 900),
    d1: await photo("canva/S2.png", 6.0, 7.5, "centre", 960),
    d2: await photo("canva/S3.png", 6.0, 7.5, "centre", 960),
    d3: await photo("canva/S4.png", 6.0, 7.5, "centre", 960),
    d4: await photo("canva/S5.png", 6.0, 7.5, "centre", 960),
    caseImg: await photo("canva/S6.png", 4.6, 3.45),
  };
  const ic = {};
  const need = {
    FaExclamationTriangle: P.orange, FaMapSigns: P.orange, FaCogs: P.orange, FaHardHat: P.orange, FaLock: P.orange, FaFireExtinguisher: P.orange, FaUserShield: P.orange,
    FaQuoteLeft: P.orange, FaPenFancy: P.orange, FaFlagCheckered: P.orange, FaBan: P.orange, FaLightbulb: P.orange, FaBalanceScale: P.orange, FaFire: P.orange, FaSkullCrossbones: P.orange,
    FaCheck: P.navy, FaTools: P.navy, FaHammer: P.navy, FaCut: P.navy, FaBolt: P.navy, FaWind: P.navy, FaTag: P.navy, FaPowerOff: P.navy, FaBell: P.navy, FaSearch: P.navy,
    FaGlasses: P.navy, FaHeadphones: P.navy, FaMitten: P.navy, FaShoePrints: P.navy, FaVest: P.navy, FaLink: P.navy, FaAnchor: P.navy, FaRunning: P.navy, FaDoorOpen: P.navy,
    FaFileSignature: P.navy, FaUserCheck: P.navy, FaClipboardList: P.navy, FaHandPaper: P.navy, FaSitemap: P.navy, FaCloudRain: P.navy, FaUserMd: P.navy, FaEye: P.navy,
    FaFlask: P.navy, FaThermometerFull: P.navy, FaWater: P.navy, FaArrowsAltV: P.navy, FaSearchPlus: P.navy, FaUsers: P.navy, FaHeartbeat: P.orange, FaLayerGroup: P.navy,
  };
  for (const [k, c] of Object.entries(need)) ic[k] = await icon(k, c);
  ic.FaLockW = await icon("FaLock", P.white);
  ic.FaFireW = await icon("FaFire", P.white);
  ic.FaLockN = await icon("FaLock", P.navy);
  ic.FaDoorOpenW = await icon("FaDoorOpen", P.white);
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


  // ============ 1. PORTADA ============
  let s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: ph.cover, x: 7.4, y: 0, w: 5.933, h: 7.5 });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.4, y: 0, w: 0.12, h: 7.5, fill: { color: P.orange } });
  credit(s, AI, 7.7, 7.1, 5.4);
  s.addImage({ data: img.logo, x: 0.6, y: 0.5, w: 1.1, h: 1.1 });
  s.addText("CURSO VIRTUAL · FUNDAMENTOS DE SEGURIDAD Y SALUD EN EL TRABAJO", { x: 0.6, y: 2.0, w: 6.6, h: 0.4, fontFace: HF, fontSize: 10, color: P.gray, charSpacing: 3, margin: 0 });
  s.addText("MÓDULO 06", { x: 0.6, y: 2.45, w: 6, h: 0.45, fontFace: HF, bold: true, fontSize: 16, color: P.orange, charSpacing: 4, margin: 0 });
  s.addText("Seguridad en el trabajo", { x: 0.6, y: 2.95, w: 6.7, h: 1.4, fontFace: HF, bold: true, fontSize: 40, color: P.white, margin: 0, valign: "top" });
  s.addText("prevenir lo que ocurre de golpe", { x: 0.6, y: 4.35, w: 6.7, h: 0.5, fontFace: QF, italic: true, fontSize: 21, color: P.gray, margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.6, y: 5.0, w: 1.2, h: 0.08, fill: { color: P.orange } });
  s.addText([{ text: "4 horas", options: { bold: true, color: P.white } }, { text: "   ·   D.E. 255 · Anexo 3 (AM 196) · CD 513 · ISO 45001 · OSHA · NFPA", options: { color: P.gray } }],
    { x: 0.6, y: 5.25, w: 6.7, h: 0.4, fontFace: BF, fontSize: 11.5, margin: 0 });
  s.addText([{ text: "Ing. Héctor Clavijo Ayala", options: { bold: true, color: P.white, breakLine: true } }, { text: "Consultor en Seguridad y Salud en el Trabajo", options: { color: P.gray } }],
    { x: 0.6, y: 6.1, w: 6.7, h: 0.7, fontFace: BF, fontSize: 12, margin: 0 });
  n++;
  s.addNotes("Bienvenida al Módulo 6: Seguridad en el trabajo. 4 horas, ocho áreas críticas de la seguridad operativa, un caso práctico (auditoría de seguridad en un taller de Industrias del Litoral S.A.) y una evaluación de 10 preguntas (aprobación 7/10) que se rinde en la plataforma.\nIdea fuerza (Introducción del material): la seguridad en el trabajo es el conjunto de acciones técnicas, administrativas y normativas para identificar, evaluar y controlar los factores de riesgo y prevenir accidentes, enfermedades profesionales y daños a la propiedad. A diferencia de la higiene industrial (M4), que trata agentes de efecto gradual, aquí nos concentramos en los riesgos de materialización súbita: caídas, atrapamientos, descargas eléctricas, incendios.\nMarco: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo, y su norma técnica, el Anexo 3 del AM MDT-2024-196 (Norma Técnica en Seguridad e Higiene del Trabajo), que es donde están los requisitos concretos de este módulo: trabajos especiales, altura, espacios confinados, resguardos, EPP, incendios. Referentes internacionales: OSHA 29 CFR, ISO 45001:2018 y NFPA 10.\nMensaje para desmontar el mito: el profesional de SST no solo llena formatos; toma decisiones técnicas —calcular una distancia libre de caída, elegir el agente extintor, definir puntos de bloqueo— cuyo error puede costar una vida.\n\nREPASO DEL M5 (2 min): ¿qué nivel de la jerarquía de controles es más eficaz para un riesgo psicosocial? (el organizacional). Hoy volvemos a la jerarquía, pero aplicada a máquinas, alturas y energía.");

  // ============ 2. RUTA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Ruta del módulo"); title(s, "Ocho áreas críticas de la seguridad operativa");
  const ruta = [["FaExclamationTriangle", "6.1", "Accidentes y su prevención"], ["FaMapSigns", "6.2", "Señalización"], ["FaHardHat", "6.3", "Trabajo en altura"], ["FaSkullCrossbones", "6.4", "Espacios confinados"], ["FaLock", "6.5", "Control de energías (LOTO)"], ["FaCogs", "6.6", "Herramientas y equipos"], ["FaUserShield", "6.7", "EPP"], ["FaFireExtinguisher", "6.8", "Incendios y evacuación"]];
  ruta.forEach(([k, num, t], i) => {
    const x = 0.6 + i * 1.53;
    card(s, x, 2.0, 1.4, 3.2, P.white);
    s.addText(num, { x: x + 0.18, y: 2.2, w: 1.1, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addImage({ data: ic[k], x: x + 0.18, y: 2.9, w: 0.55, h: 0.55 });
    s.addText(t, { x: x + 0.18, y: 3.7, w: 1.15, h: 1.3, fontFace: HF, bold: true, fontSize: 11.5, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.6, 12.15, 0.85, P.navy, 0.1);
  s.addText([{ text: "Cierre:  ", options: { bold: true, color: P.orange } }, { text: "auditoría de seguridad en un taller de Industrias del Litoral S.A.  ·  evaluación de 10 preguntas en la plataforma (mínimo 7/10)", options: { color: P.white } }],
    { x: 0.9, y: 5.6, w: 11.6, h: 0.85, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  footer(s);
  s.addNotes("AGENDA DE REFERENCIA (4 h = 240 min; horas contadas desde el inicio):\n0:00 Bienvenida, repaso del M5, objetivos y rompehielos (10 min)\n0:10 Bloque 01 · Accidentes y su prevención: definiciones legales, Heinrich, Bird, Reason, causas y jerarquía de controles (40 min)\n0:50 Bloque 02 · Señalización, resguardos, herramientas, escaleras y el caso de la amoladora (35 min)\n1:25 PAUSA ACTIVA (10 min)\n1:35 Bloque 03 · Trabajos especiales: permiso, altura, sistemas anticaídas, distancia libre de caída, espacios confinados y LOTO (60 min, incluye la dinámica «¿Alcanza el espacio?»)\n2:35 Bloque 04 · EPP, fuego, extintores, PASS, evacuación y simulacros (35 min)\n3:10 Caso práctico: auditoría del taller (25 min de trabajo + 15 de puesta en común)\n3:50 Puntos clave y cierre (10 min)\nLa evaluación (10 preguntas) se rinde en la plataforma al terminar la sesión. La entrega escrita del caso (máximo 3 páginas) queda como tarea.\nSi un bloque se alarga, recorta la comparativa normativa y los sistemas fijos de detección, no el permiso de trabajo especial, la distancia libre de caída ni el LOTO, que se usan en el caso.");

  // ============ 3. OBJETIVOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Objetivos"); title(s, "Al terminar este módulo podrás…", { w: 7.5 });
  const objs = [["Distinguir", "accidente, incidente, casi-accidente y enfermedad profesional según la norma"], ["Explicar", "por qué ocurren los accidentes: Heinrich, Bird, Reason y la causa raíz"], ["Aplicar", "la jerarquía de controles del D.E. 255 (Art. 49)"], ["Gestionar", "el permiso de trabajo especial: altura, espacio confinado, caliente"], ["Calcular", "la distancia libre de caída de un sistema anticaídas"], ["Ejecutar", "un bloqueo y etiquetado (LOTO) de seis pasos"], ["Seleccionar", "el EPP y el extintor correctos para cada riesgo"]];
  objs.forEach(([v, t], i) => {
    const y = 1.7 + i * 0.7;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y, w: 0.48, h: 0.48, fill: { color: P.orange } });
    s.addImage({ data: ic.FaCheck, x: 0.72, y: y + 0.12, w: 0.24, h: 0.24 });
    s.addText([{ text: v + " ", options: { bold: true, color: P.navy, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 1.25, y: y - 0.06, w: 7.0, h: 0.6, fontFace: BF, fontSize: 14, valign: "middle", margin: 0 });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 8.6, y: 0, w: 4.733, h: 7.5, fill: { color: P.navy } });
  s.addImage({ data: ic.FaQuoteLeft, x: 9.1, y: 1.4, w: 0.6, h: 0.6 });
  s.addText("Aplicar los principios y procedimientos de seguridad para prevenir accidentes y controlar los riesgos operativos, conforme a la normativa vigente.", { x: 9.1, y: 2.2, w: 3.7, h: 2.9, fontFace: QF, italic: true, fontSize: 20, color: P.white, margin: 0, valign: "top" });
  s.addText("OBJETIVO GENERAL", { x: 9.1, y: 5.3, w: 3.7, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  footer(s);
  s.addNotes("Objetivo general (material): aplicar los principios y procedimientos de seguridad en el trabajo para prevenir accidentes, controlar riesgos operativos y cumplir con la normativa ecuatoriana e internacional vigente.\nCompetencias — Saber: reconocer los principios de prevención de accidentes; identificar tipos de señalización y su normativa; explicar los requisitos de trabajo en altura y espacios confinados; describir el procedimiento LOTO; clasificar el EPP y las clases de fuego. Saber hacer: diseñar señalización básica para un puesto; elaborar un permiso de trabajo especial; aplicar el LOTO paso a paso; seleccionar el EPP según el riesgo; identificar la clase de fuego y el extintor correcto. Saber ser: cultura de seguridad proactiva; cumplir procedimientos aun bajo presión productiva; promover el uso correcto del EPP; actuar con responsabilidad ante emergencias; valorar la vida como prioridad.\n\nROMPEHIELOS «El susto» (5 min): pide que cada participante escriba en el chat, en una línea, el casi-accidente más serio que haya visto en su trabajo (sin nombres de empresas ni de personas). Lee dos o tres en voz alta y pregunta: ¿alguien lo reportó? Casi siempre la respuesta es no. Ese es el punto de partida de la pirámide de Bird.");

  // ============ 4. DIVISOR 01 ============
  s = divider("01", "Accidentes y su prevención", "Ningún accidente es mala suerte", "d1", AI);
  s.addNotes("Bloque 01 (6.1 del material): definiciones legales de accidente, incidente y enfermedad profesional; las tres teorías clásicas de causalidad (Heinrich, Bird, Reason); los tres niveles de causas, y la jerarquía de controles según el D.E. 255. Es la base conceptual de todo el módulo y del Módulo 8 (investigación de accidentes).");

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

  // ============ 5. ACCIDENTE DE TRABAJO ============
  s = concept("6.1.1 · Definiciones legales", "Accidente de trabajo", "AT",
    "Todo suceso imprevisto y repentino que sobreviene por causa, consecuencia o con ocasión del trabajo y que ocasiona al trabajador lesión orgánica corporal o perturbación funcional, incapacidad o muerte.",
    "D.E. 255, Art. 3 num. 1 · CD 513 (IESS), Art. 11", { defH: 2.05, defSize: 13.5 });
  sub(s, "Los tres elementos que lo configuran", RX, 1.7, RW);
  rows(s, [["Imprevisto y repentino", "Ocurre de golpe; no es un proceso gradual como la enfermedad"], ["Por causa o con ocasión del trabajo", "Relación con la actividad laboral y el puesto"], ["Con resultado", "Lesión, perturbación funcional, incapacidad o muerte"]], RX, 2.1, RW, 0.62, 2.7, 12);
  example(s, "In itinere: el trayecto directo entre el domicilio y el trabajo, sin desvíos por interés personal, familiar o social (CD 513, Art. 12, lit. f).", 4.3, 1.0);
  key(s, "el empleador presenta el aviso de accidente al IESS en el término de 10 días desde el siniestro (CD 513, Art. 44).", 5.5, 0.85);
  footer(s);
  s.addNotes("DEFINICIÓN VERIFICADA (D.E. 255, Art. 3, num. 1): «Accidente de trabajo: es todo suceso imprevisto y repentino que sobreviene por causa, consecuencia o con ocasión del trabajo originado por la actividad laboral, relacionado con el puesto de trabajo, ocasione al trabajador lesión orgánica corporal o perturbación funcional, incapacidad o muerte». La CD 513 del IESS (Art. 11) usa una definición casi idéntica, con la precisión de «muerte inmediata o posterior».\nIn itinere (CD 513, Art. 12, lit. f): se aplica cuando el recorrido guarda relación cronológica de inmediación entre las horas de entrada y salida; el trayecto no puede ser interrumpido o modificado por motivos de interés personal, familiar o social.\nAVISO AL IESS (CD 513, Art. 44, verificado): el empleador está obligado a presentar el formulario de aviso del accidente de trabajo «en el término de diez (10) días contados desde la fecha del siniestro». Para la enfermedad profesional, el Art. 45 fija el mismo término desde el diagnóstico médico presuntivo inicial. Nota: el material decía «diez días hábiles»; la norma dice «término de diez días». Si un participante pregunta cómo se cuentan, remítelo a las reglas de cómputo de términos de la normativa administrativa vigente (no se verificó en esta revisión).\nLa omisión o el aviso tardío pueden derivar en responsabilidad patronal ante el IESS.");

  // ============ 6. INCIDENTE / CASI-ACCIDENTE / EVENTO CENTINELA ============
  s = concept("6.1.1 · Definiciones legales", "Incidente, casi-accidente y evento centinela", "Incidente",
    "Suceso que surge del trabajo o en el transcurso del trabajo y que podría tener o tiene como resultado lesiones o deterioro de la salud. El accidente es un tipo de incidente.",
    "ISO 45001:2018, 3.35 · D.E. 255, Art. 3 num. 29", { defH: 1.9, symSize: 32, titleSize: 26 });
  sub(s, "Del más amplio al más específico", RX, 1.7, RW);
  rows(s, [["Incidente", "Causó o pudo causar lesión o deterioro de la salud"], ["Casi-accidente", "Incidente sin lesión ni deterioro de la salud, pero con potencial de causarlos (near miss)"], ["Evento centinela", "Circunstancia que, sin haber causado aún daño, evidencia un riesgo significativo que podría derivar en lesión, enfermedad o muerte"]], RX, 2.1, RW, 0.78, 1.9, 12);
  key(s, "el casi-accidente no genera baja médica, pero revela una falla del sistema: se reporta y se investiga.", 5.5, 0.85);
  footer(s);
  s.addNotes("ISO 45001:2018, definición 3.35 (incidente): suceso que surge del trabajo o en el transcurso del trabajo que podría tener o tiene como resultado lesiones y deterioro de la salud. Nota 1 de la misma definición: un incidente donde no se producen lesiones ni deterioro de la salud, pero tiene el potencial de causarlos, puede denominarse «cuasi accidente» (near miss, near hit o close call). Nota 2: un incidente donde sí hay lesiones y deterioro de la salud a veces se denomina «accidente».\nD.E. 255, Art. 3, num. 29 (verificado): «Evento centinela: es cualquier circunstancia o incidente dentro del entorno laboral que, sin haber causado aún lesión, enfermedad o muerte, evidencia un riesgo significativo que, de no ser gestionado, podría derivar en tales desenlaces». Es el término que usa la norma ecuatoriana para las señales tempranas, también en vigilancia de la salud.\nPregunta al grupo: ¿quién recibe en tu empresa los reportes de casi-accidentes y qué se hace con ellos? Si nadie los analiza, la gente deja de reportar.");

  // ============ 7. ENFERMEDAD PROFESIONAL ============
  s = concept("6.1.1 · Definiciones legales", "Enfermedad profesional u ocupacional", "EP",
    "Afección crónica causada de manera directa por el ejercicio de la profesión u ocupación, como resultado de la exposición a factores de riesgo, que produce o no incapacidad laboral.",
    "CD 513 (IESS), Art. 6 · D.E. 255, Art. 3 num. 25", { defH: 2.0 });
  sub(s, "Accidente frente a enfermedad profesional", RX, 1.7, RW);
  tbl(s, ["", "Accidente", "Enfermedad profesional"], [["Inicio", "Súbito", "Progresivo"], ["Causa", "Un suceso concreto", "Exposición repetida a un factor de riesgo"], ["Aviso al IESS", "10 días desde el siniestro (Art. 44)", "10 días desde el diagnóstico presuntivo (Art. 45)"]],
    { x: RX, y: 2.1, w: RW, colW: [1.7, 2.4, 3.0], rowH: [0.45, 0.6, 0.7, 0.75], fs: 11.5 });
  key(s, "la CD 513 dice «que producen o no incapacidad laboral»: no hace falta incapacidad para que sea enfermedad profesional.", 5.5, 0.85);
  footer(s);
  s.addNotes("CD 513, Art. 6 (verificado): «Enfermedades profesionales u ocupacionales. Son afecciones crónicas, causadas de una manera directa por el ejercicio de la profesión u ocupación que realiza el trabajador y como resultado de la exposición a factores de riesgo, que producen o no incapacidad laboral».\nCORRECCIÓN respecto al material: el material decía «que produce incapacidad». La CD 513 dice expresamente «que producen o no incapacidad laboral».\nD.E. 255, Art. 3, num. 25: «Enfermedad profesional: es la patología médica contraída o daño sufrido, como resultado de la exposición a factores de riesgo inherentes a la actividad laboral, que el trabajador realiza por cuenta ajena».\nEjemplo típico: hipoacusia por exposición prolongada a ruido (M4). Este módulo se centra en el accidente; la enfermedad profesional se trató en los módulos 4 y 5.");

  // ============ 8. HEINRICH ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.1.2 · Teoría del dominó"); title(s, "Heinrich (1931): retira la ficha central");
  const dom = ["Ascendencia y entorno social", "Fallo o defecto de la persona", "Acto inseguro o condición insegura", "Accidente", "Lesión o daño"];
  dom.forEach((t, i) => {
    const x = 0.6 + i * 2.45, c = i === 2;
    card(s, x, 1.9, 2.25, 3.1, c ? P.orange : P.white);
    s.addText(String(i + 1), { x: x + 0.25, y: 2.05, w: 1.0, h: 0.8, fontFace: HF, bold: true, fontSize: 36, color: c ? P.navy : P.orange, margin: 0 });
    s.addText(t, { x: x + 0.25, y: 3.0, w: 1.85, h: 1.8, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.3, 12.15, 1.15, P.navy, 0.1);
  s.addText([{ text: "La lección que sigue vigente:  ", options: { bold: true, color: P.orange } }, { text: "si se retira la ficha 3 —el acto o la condición insegura— la cadena se detiene y el accidente no ocurre. Su límite: pone el foco en la persona y no en el sistema.", options: { color: P.white } }],
    { x: 0.9, y: 5.3, w: 11.6, h: 1.15, fontFace: BF, fontSize: 14, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.1.2 del material. Principio de causalidad: ningún accidente ocurre por azar; todo accidente tiene causas que pueden identificarse y controlarse.\nHerbert W. Heinrich, «Industrial Accident Prevention: A Scientific Approach» (McGraw-Hill, 1931), propuso la teoría del dominó: cinco fichas que caen en cadena: 1) ascendencia y entorno social; 2) fallo o defecto de la persona; 3) acto inseguro o condición insegura; 4) accidente; 5) lesión o daño.\nConclusión práctica: retirar la ficha central detiene la cadena; ahí concentra el profesional de SST su intervención.\nCrítica actual (para el debate): Heinrich atribuyó la mayoría de los accidentes a actos inseguros de los trabajadores; los enfoques posteriores (Bird, Reason) desplazan el foco a las fallas de gestión. Úsalo como puente hacia las dos diapositivas siguientes.");

  // ============ 9. BIRD ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.1.2 · Pirámide de Bird"); title(s, "Bird (1969): los graves son la punta del iceberg");
  const pyr = [["1", "lesión grave o incapacitante", P.navy, P.white, 2.2], ["10", "lesiones menores", P.sky, P.white, 3.6], ["30", "accidentes con daño a la propiedad", "F4A27F", P.navy, 5.0], ["600", "incidentes sin lesión ni daño visible", P.orange, P.navy, 6.4]];
  pyr.forEach(([v, t, f, c, w], i) => {
    const y = 1.8 + i * 1.12, x = 0.6 + (6.4 - w) / 2;
    card(s, x, y, w, 0.98, f, 0.06);
    s.addText(v, { x, y, w, h: 0.98, fontFace: HF, bold: true, fontSize: 28, color: c, align: "center", valign: "middle", margin: 0 });
    s.addText(t, { x: 7.3, y, w: 5.45, h: 0.98, fontFace: BF, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
  });
  s.addShape(pres.shapes.RECTANGLE, { x: 7.1, y: 1.8, w: 0.05, h: 4.34, fill: { color: P.gray } });
  card(s, 0.6, 6.3, 12.15, 0.55, P.bone, 0.08);
  s.addText([{ text: "Zona de intervención preventiva: ", options: { bold: true, color: P.orange } }, { text: "la base. Una cultura que solo reacciona ante lo grave llega siempre tarde.", options: { color: P.navy } }], { x: 0.85, y: 6.3, w: 11.7, h: 0.55, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.1.2 del material. Frank E. Bird Jr. (1969) analizó más de 1,7 millones de accidentes reportados por cerca de 300 empresas y encontró una proporción estable: por cada accidente con lesión grave o incapacitante hubo 10 con lesiones menores, 30 con daños a la propiedad y 600 incidentes sin lesión ni daño visible (1:10:30:600). La obra de referencia posterior es Bird y Germain, «Practical Loss Control Leadership» (1985).\nBird desplazó el foco del acto inseguro individual hacia las fallas de gestión como origen de la cadena causal (modelo de causalidad de pérdidas).\nPrecisión didáctica: la proporción es una relación estadística de ese estudio, no una ley exacta para cada empresa. El mensaje útil es que los eventos graves comparten causas con los menores, y que gestionar la base (incidentes y casi-accidentes) es lo más eficiente.\nConexión con el rompehielos: los «sustos» del chat son la base de la pirámide.");

  // ============ 10. REASON ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.1.3 · Modelo del queso suizo"); title(s, "Reason (1990): cuando los agujeros se alinean");
  const sl = ["Procedimientos", "Ingeniería", "Supervisión", "EPP"];
  sl.forEach((t, i) => {
    const x = 0.9 + i * 1.55;
    card(s, x, 1.9, 1.15, 3.6, "F2C14E", 0.06);
    [0.5, 1.6, 2.7].forEach((yy, j) => s.addShape(pres.shapes.OVAL, { x: x + 0.3 + ((i + j) % 2) * 0.2, y: 1.9 + yy + (i % 2) * 0.25, w: 0.4, h: 0.4, fill: { color: P.bone } }));
    s.addText(t, { x: x - 0.2, y: 5.6, w: 1.55, h: 0.35, fontFace: HF, bold: true, fontSize: 11, color: P.navy, align: "center", margin: 0 });
  });
  s.addShape(pres.shapes.LINE, { x: 0.6, y: 3.0, w: 6.2, h: 0, line: { color: P.orange, width: 3, endArrowType: "triangle" } });
  s.addText("Peligro", { x: 0.6, y: 2.6, w: 1.2, h: 0.3, fontFace: HF, bold: true, fontSize: 11, color: P.orange, margin: 0 });
  const fl = [["Fallos activos", "Errores u omisiones en la primera línea: el operador que no bloqueó la energía. Efecto inmediato."], ["Fallos latentes", "Decisiones de diseño, gestión o mantenimiento tomadas antes: un procedimiento mal escrito, mantenimiento diferido por presupuesto. Esperan a combinarse."]];
  fl.forEach(([t, d], i) => {
    const y = 1.9 + i * 1.85;
    card(s, 7.3, y, 5.45, 1.7, i ? P.navy : P.white);
    s.addText(t, { x: 7.55, y: y + 0.15, w: 5.0, h: 0.4, fontFace: HF, bold: true, fontSize: 16, color: P.orange, margin: 0 });
    s.addText(d, { x: 7.55, y: y + 0.55, w: 5.0, h: 1.05, fontFace: BF, fontSize: 12.5, color: i ? P.white : P.coal, margin: 0, valign: "top" });
  });
  s.addText("Buscar «al culpable» en la primera línea es un análisis incompleto.", { x: 7.3, y: 5.65, w: 5.45, h: 0.8, fontFace: QF, italic: true, fontSize: 16, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.1.3 del material. James Reason, «Human Error» (Cambridge University Press, 1990), perfeccionó el enfoque sistémico con el modelo del queso suizo, hoy referencia en la investigación de accidentes graves (aviación, química, energía). Toda organización tiene varias barreras de defensa (procedimientos, ingeniería, supervisión, EPP), representadas como lonchas de queso. Cada barrera tiene agujeros que aparecen y desaparecen. El accidente ocurre cuando los agujeros de todas las lonchas se alinean y la trayectoria del peligro las atraviesa.\nFallos activos: errores u omisiones en la primera línea, con efecto inmediato. Fallos latentes: decisiones de diseño, gestión o mantenimiento tomadas antes, que permanecen ocultas hasta combinarse con un fallo activo.\nLección: el fallo activo casi siempre es el último eslabón de una serie de fallos latentes creados por la propia organización.\nPregunta al grupo: en el último accidente que investigaron, ¿se quedaron en el fallo activo?");

  // ============ 11. CAUSAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.1.5 · Causas de los accidentes"); title(s, "Tres niveles: del síntoma a la raíz");
  const cz = [["Causas inmediatas", "Lo visible, justo antes del evento", "Actos inseguros (retirar una guarda, no usar el arnés) y condiciones inseguras (piso resbaloso, cable pelado). Actuar solo aquí es tratar el síntoma.", P.bone, P.navy], ["Causas básicas", "Por qué ocurrió el acto o la condición", "Factores personales (conocimiento, habilidad, motivación, fatiga) y del trabajo (procedimientos deficientes, mantenimiento, herramientas defectuosas, presión de tiempo).", "F4A27F", P.navy], ["Causa raíz", "Qué falló en el sistema de gestión", "Políticas ausentes, falta de liderazgo visible, presupuesto insuficiente, presión productiva por encima de la seguridad. Aquí la acción correctiva evita la repetición.", P.navy, P.white]];
  cz.forEach(([t, st, d, f, c], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 1.7, 3.95, 4.15, f);
    badge(s, String(i + 1), x + 0.3, 1.95, 0.6, i === 2 ? P.orange : P.navy, i === 2 ? P.navy : P.white, 16);
    s.addText(t, { x: x + 1.05, y: 1.95, w: 2.75, h: 0.6, fontFace: HF, bold: true, fontSize: 17, color: c, margin: 0, valign: "middle" });
    s.addText(st, { x: x + 0.3, y: 2.75, w: 3.4, h: 0.55, fontFace: QF, italic: true, fontSize: 14, color: c, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.3, y: 3.4, w: 3.4, h: 2.3, fontFace: BF, fontSize: 12.5, color: c, margin: 0, valign: "top" });
  });
  card(s, 0.6, 6.0, 12.15, 0.55, P.bone, 0.08);
  s.addText([{ text: "La pregunta correcta no es «¿por qué lo hizo?», sino ", options: { color: P.navy } }, { text: "«¿qué falló en el sistema para que fuera posible?»", options: { bold: true, color: P.orange } }], { x: 0.85, y: 6.0, w: 11.7, h: 0.55, fontFace: BF, fontSize: 13.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.1.5 del material. El análisis causal clasifica las causas en tres niveles de profundidad (se profundiza en el Módulo 8, investigación de accidentes):\nCausas inmediatas: actos inseguros y condiciones inseguras. Responder aquí es tratar el síntoma.\nCausas básicas o subyacentes: factores personales (falta de conocimiento, habilidad o motivación, fatiga) y factores del trabajo (procedimientos deficientes, mantenimiento inadecuado, herramientas defectuosas, presión de tiempo).\nCausas raíz: fallas del sistema de gestión de SST que permitieron las causas básicas.\nPRECISIÓN: el material afirmaba que «diversos estudios» atribuyen la gran mayoría de los accidentes a deficiencias del sistema de gestión, sin citar un estudio concreto. Preséntalo como el enfoque del análisis sistémico (Bird, Reason), no como una cifra.\nMINI DINÁMICA (3 min): un operario se corta con una amoladora sin guarda. Pide al grupo una causa de cada nivel. Inmediata: guarda retirada. Básica: la guarda estorbaba para cierto corte y no había un disco o accesorio adecuado. Raíz: nadie revisa los resguardos; la meta de producción premia la rapidez.");

  // ============ 12. JERARQUÍA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.1.4 · Jerarquía de controles"); title(s, "Cinco niveles, en orden obligatorio");
  const jer = [["Eliminación", "Suprimir físicamente el peligro", "Rediseñar el proceso para trabajar a nivel del suelo"], ["Sustitución", "Reemplazar por algo menos peligroso", "Cambiar un solvente inflamable por uno de base acuosa"], ["Control de ingeniería", "Aislar a la persona del peligro", "Resguardos, ventilación forzada, barandillas"], ["Control administrativo", "Cambiar la forma de trabajar", "Procedimientos, permisos de trabajo, señalización, capacitación"], ["Control sobre el trabajador", "Proteger a la persona: protege, pero no elimina el peligro", "EPP: casco, arnés, respirador"]];
  jer.forEach(([t, d, e], i) => {
    const y = 1.65 + i * 0.97, w = 12.15 - i * 0.5;
    card(s, 0.6, y, w, 0.85, i === 0 ? P.navy : i < 3 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), 0.8, y + 0.17, 0.5, P.orange, P.navy, 14);
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 13.5, color: i === 0 ? P.white : P.navy, breakLine: true } }, { text: d, options: { fontSize: 10.5, color: i === 0 ? "D6DCE4" : P.coal } }], { x: 1.5, y, w: 4.6, h: 0.85, fontFace: BF, margin: 0, valign: "middle" });
    s.addText(e, { x: 6.2, y, w: w - 5.8, h: 0.85, fontFace: QF, italic: true, fontSize: 12.5, color: i === 0 ? P.white : P.navy, margin: 0, valign: "middle" });
  });
  s.addText("D.E. 255, Art. 49 · ISO 45001:2018, 8.1.2 · el EPP se usa cuando los riesgos no se han podido evitar con los niveles superiores (Anexo 3, Art. 140)", { x: 0.6, y: 6.55, w: 12.15, h: 0.3, fontFace: BF, italic: true, fontSize: 9.5, color: "6B7686", margin: 0 });
  footer(s);
  s.addNotes("CORRECCIÓN respecto al material: el material atribuía la jerarquía de controles y la entrega de EPP al Art. 15 del D.E. 255. El Art. 15 solo enumera los deberes generales del empleador. La jerarquía está en el D.E. 255, Art. 49 (verificado): «La jerarquía para la implementación de las medidas de prevención y/o protección será: 1. Eliminación; 2. Sustitución; 3. Control de ingeniería; 4. Control administrativo; y, 5. Control sobre el trabajador». El Anexo 3, Art. 3, num. 7, define el «control sobre el trabajador» como la técnica que detalla los equipos de protección colectiva y personal necesarios.\nOtros artículos del D.E. 255 que se usan en este módulo: Art. 50 (uso y mantenimiento de máquinas, equipos y herramientas); Art. 55 (medidas de protección colectiva); Art. 56 (EPP sin costo alguno para el trabajador); Art. 57 (señalización); Art. 58 (trabajos especiales con permiso).\nISO 45001:2018, cláusula 8.1.2, establece el mismo orden (eliminar, sustituir, controles de ingeniería y reorganización del trabajo, controles administrativos y formación, EPP).\nNo es una lista de opciones equivalentes: solo se pasa al nivel siguiente cuando el anterior no es técnicamente viable o no elimina el riesgo. Aplicar el EPP sin agotar los niveles superiores es un error técnico (pregunta 6 de la evaluación).");

  // ============ 13. DIVISOR 02 ============
  s = divider("02", "Señalización y equipos de trabajo", "Comunicar el riesgo y proteger la máquina", "d2", AI);
  s.addNotes("Bloque 02 (6.2 y 6.6 del material): señalización de seguridad (colores, formas y su función), resguardos de máquinas, herramientas manuales y portátiles, escaleras de mano y el caso de la amoladora angular. Base normativa: D.E. 255 (Arts. 50 y 57) y el Anexo 3 del AM MDT-2024-196 (Arts. 50, 59, 60, 66, 69 a 72, 77 y 78).");

  // ============ 14. SEÑALIZACIÓN: COLORES Y FORMAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.2 · Señalización de seguridad"); title(s, "Cada color y cada forma dicen algo distinto");
  const sig = [["Prohibición", "Rojo", "Círculo con barra diagonal", "No fumar · No pasar", "C62828", "circle"], ["Obligación", "Azul", "Círculo", "Uso obligatorio de casco, guantes, lentes", "1F5FA8", "circle"], ["Advertencia", "Amarillo", "Triángulo", "Riesgo eléctrico · Piso resbaloso", "F2C14E", "tri"], ["Condición segura", "Verde", "Cuadrado o rectángulo", "Salida de emergencia · Botiquín · Punto de reunión", "2E7D32", "sq"], ["Equipo contra incendio", "Rojo", "Cuadrado o rectángulo", "Extintor · Pulsador de alarma", "C62828", "sq"]];
  sig.forEach(([t, c, f, e, col, sh], i) => {
    const y = 1.7 + i * 0.93;
    card(s, 0.6, y, 12.15, 0.82, i % 2 ? P.white : P.bone, 0.06);
    const shp = sh === "circle" ? pres.shapes.OVAL : sh === "tri" ? pres.shapes.ISOSCELES_TRIANGLE : pres.shapes.RECTANGLE;
    s.addShape(shp, { x: 0.85, y: y + 0.13, w: 0.56, h: 0.56, fill: { color: col }, line: { color: sh === "tri" ? P.coal : col, width: 1 } });
    if (i === 0) s.addShape(pres.shapes.LINE, { x: 0.93, y: y + 0.21, w: 0.4, h: 0.4, line: { color: P.white, width: 3 } });
    s.addText(t, { x: 1.65, y, w: 2.7, h: 0.82, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
    s.addText(c, { x: 4.4, y, w: 1.4, h: 0.82, fontFace: BF, bold: true, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
    s.addText(f, { x: 5.85, y, w: 2.9, h: 0.82, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
    s.addText(e, { x: 8.8, y, w: 3.8, h: 0.82, fontFace: BF, italic: true, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
  });
  source(s, "D.E. 255, Art. 57: señalización «conforme la norma técnica vigente» · la lista de verificación del AM MDT-2024-196 remite a la NTE INEN-ISO 3864-1");
  footer(s);
  s.addNotes("6.2 del material, con correcciones.\nBase normativa verificada: D.E. 255, Art. 57: «En los lugares y/o centros de trabajo se utilizará señalización e indicaciones de seguridad para prevenir accidentes, protección contra incendios, información sobre los riesgos a la salud, evacuación de emergencia y otros conforme la norma técnica vigente y aplicable según corresponda». La lista de verificación del AM MDT-2024-196 cita, para la señalización de seguridad, la NTE INEN-ISO 3864-1 (colores y señales de seguridad). El Anexo 3, Art. 142, num. 3, pide señalizar los puestos donde el uso de EPP es obligatorio.\nCORRECCIONES respecto al material: 1) El material afirmaba que el Anexo 3 «referencia la norma ISO 7010»; el Anexo 3 no la menciona. La ISO 7010 es el catálogo internacional de pictogramas y puede usarse como referencia técnica, pero la norma que cita la lista de verificación ecuatoriana es la NTE INEN-ISO 3864-1. 2) Advertencia es amarillo (no «amarillo/naranja»). 3) Se retira la fila «blanco/negro: información general», que no es una categoría de señal de seguridad de la ISO 3864-1.\nOSHA 29 CFR 1910.145 regula las señales y tarjetas de prevención de accidentes en EE. UU. (referencia comparativa).\nDINÁMICA (2 min): muestra la diapositiva y pregunta qué forma tendría una señal de «uso obligatorio de protección auditiva» (círculo azul).");

  // ============ 15. FUNCIÓN DE LA SEÑAL ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.2 · Función preventiva"); title(s, "La señal advierte; no elimina el peligro");
  const fn = [["FaExclamationTriangle", "Advertir", "de un peligro que existe"], ["FaBan", "Prohibir", "una conducta que aumenta el riesgo"], ["FaHardHat", "Obligar", "a una conducta segura, como usar EPP"], ["FaRunning", "Informar", "dónde están la salida, el botiquín o el extintor"]];
  fn.forEach(([k, t, d], i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.7, 2.9, 2.0, P.white);
    s.addImage({ data: ic[k], x: x + 0.25, y: 1.9, w: 0.55, h: 0.55 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 16, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal } }], { x: x + 0.25, y: 2.55, w: 2.5, h: 1.05, fontFace: BF, fontSize: 12, margin: 0, valign: "top" });
  });
  sub(s, "Para que funcione, la señal debe ser…", 0.6, 3.95, 6.0);
  const req = ["Visible a tiempo, con tamaño acorde a la distancia de observación", "Contrastada e iluminada; las de evacuación, visibles aun sin energía", "Ubicada a la altura de la vista y en el lugar del riesgo", "Mantenida: limpia, completa y vigente"];
  req.forEach((t, i) => {
    const y = 4.4 + i * 0.52;
    s.addShape(pres.shapes.OVAL, { x: 0.6, y: y + 0.1, w: 0.22, h: 0.22, fill: { color: P.orange } });
    s.addText(t, { x: 0.95, y, w: 5.9, h: 0.44, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
  });
  card(s, 7.1, 3.95, 5.65, 2.55, P.navy);
  s.addImage({ data: ic.FaLightbulb, x: 7.4, y: 4.2, w: 0.5, h: 0.5 });
  s.addText("Un piso resbaloso se corrige; la señal «piso mojado» solo avisa mientras tanto. Cubrir de señales una instalación insegura no la vuelve segura.", { x: 7.4, y: 4.8, w: 5.1, h: 1.6, fontFace: QF, italic: true, fontSize: 15, color: P.white, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("6.2.3 y 6.2.4 del material. La señalización es un control administrativo: comunica un riesgo que no se ha podido eliminar con los niveles superiores de la jerarquía. Sus cuatro funciones: advertir, prohibir, obligar e informar.\nRequisitos de eficacia (criterios técnicos generales): visibilidad a la distancia de observación, contraste e iluminación, ubicación en el lugar del riesgo y mantenimiento.\nRETIRADO DE LA DIAPOSITIVA (sin fuente ecuatoriana verificada): 1) la fórmula «área ≥ L²/2000»: proviene de la normativa europea (en España, el RD 485/1997); no está en el D.E. 255 ni en el Anexo 3. Puedes mencionarla solo como referente extranjero. 2) La «inspección mensual recomendada» de señales: no tiene fuente normativa; la frecuencia la fija el programa de inspecciones de la empresa. 3) La altura «entre 1,5 y 2,0 m»: es una práctica habitual, no un requisito verificado.\nBuena práctica del material: la señal nunca sustituye a un control de ingeniería. Una señal de «peligro eléctrico» no reemplaza a un resguardo o a un tablero cerrado.");

  // ============ 16. RESGUARDOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.6.1 · Resguardos de máquinas"); title(s, "Resguardos: la primera defensa ante el peligro mecánico", { size: 28 });
  rows(s, [["Art. 69", "Las partes móviles con acción atrapante, cortante, punzante, aplastante o proyectiva se protegen con resguardos. Se prohíbe retirarlos sin autorización expresa."], ["Art. 70", "Prohibido anular o desmontar resguardos, salvo para mantenimiento o con autorización de jefatura."], ["Art. 71", "Los resguardos fijos solo se desmontan con herramientas."], ["Art. 72", "Los resguardos móviles con enclavamiento impiden el arranque mientras están abiertos y detienen la máquina si se abren."]], 0.6, 1.7, 7.7, 0.95, 1.1, 12.5, 0.1, P.bone);
  card(s, 8.6, 1.7, 4.15, 4.1, P.navy);
  s.addText("80 cm", { x: 8.9, y: 1.9, w: 3.6, h: 0.9, fontFace: HF, bold: true, fontSize: 44, color: P.orange, margin: 0 });
  s.addText("separación mínima entre máquinas, medida desde el punto más saliente del recorrido de sus órganos móviles", { x: 8.9, y: 2.85, w: 3.6, h: 1.5, fontFace: BF, fontSize: 13, color: P.white, margin: 0, valign: "top" });
  s.addText("Anexo 3, Art. 50 num. 2", { x: 8.9, y: 5.25, w: 3.6, h: 0.35, fontFace: BF, italic: true, fontSize: 11, color: P.gray, margin: 0 });
  card(s, 0.6, 6.05, 12.15, 0.55, P.orange, 0.08);
  s.addText("Retirar un resguardo «para trabajar más rápido» es una de las causas más frecuentes de amputaciones.", { x: 0.85, y: 6.05, w: 11.7, h: 0.55, fontFace: BF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  source(s, "Anexo 3 del AM MDT-2024-196 (Norma Técnica en Seguridad e Higiene del Trabajo)");
  footer(s);
  s.addNotes("6.6.1 del material, con la base ecuatoriana verificada en el Anexo 3 del AM MDT-2024-196:\nArt. 69, num. 1, lit. a: «Los resguardos se considerarán como la primera medida de protección a tomar para el control de los peligros mecánicos en máquinas». Lit. b: las partes fijas o móviles de motores, órganos de transmisión y máquinas con riesgo por acción atrapante, cortante, lacerante, punzante, aplastante, abrasiva y proyectiva deben protegerse eficazmente. Lit. c: solo se retiran para mantenimiento o reparación y se reponen de inmediato. Lit. d: se prohíbe el retiro de un resguardo sin autorización expresa. El num. 2 fija requisitos de diseño (protección eficaz, que no dificulten la tarea, anclados, difíciles de desactivar).\nArt. 70: prohibir la anulación o desmontaje de resguardos, excepto en mantenimiento o con autorización expresa de jefatura. Art. 71: resguardos fijos que solo puedan desmontarse con herramientas. Art. 72: resguardos móviles con enclavamiento que impidan la puesta en marcha mientras estén abiertos y generen una orden de parada al abrirse.\nArt. 50, num. 2: separación mínima de 80 cm entre máquinas, medida desde el punto más saliente del recorrido de los órganos móviles.\nReferencia comparativa: OSHA 29 CFR 1910.212 exige resguardos en puntos de operación, transmisiones y partes en movimiento.\nEl resguardo es un control de ingeniería (nivel 3 de la jerarquía).");

  // ============ 17. HERRAMIENTAS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.6.2 – 6.6.3 · Herramientas"); title(s, "Lo cotidiano también corta, golpea y electrocuta");
  tbl(s, ["Tipo", "Riesgos principales", "Controles clave"], [
    ["De corte", "Cortes, amputaciones", "Guantes anticorte, corte alejado del cuerpo, hoja afilada"],
    ["De golpe", "Golpes, proyección de fragmentos", "Lentes de seguridad, mangos sin grietas, cabezas sin rebabas"],
    ["Eléctricas portátiles", "Descarga, proyección del disco, atrapamiento", "Doble aislamiento, diferencial, guarda instalada, sin ropa suelta"],
    ["Neumáticas", "Proyección, ruido, latigazo de manguera", "Acoples con seguro, protección auditiva, purgar antes de intervenir"]],
    { y: 1.7, w: 7.6, colW: [1.9, 2.6, 3.1], rowH: [0.45, 0.82, 0.82, 0.82, 0.82], fs: 11.5 });
  card(s, 8.5, 1.7, 4.25, 4.8, P.navy);
  s.addText("LO QUE EXIGE EL ANEXO 3", { x: 8.75, y: 1.85, w: 3.8, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText([
    { text: "Herramienta adecuada a la tarea y mantenimiento preventivo ", options: { color: P.white } }, { text: "(Art. 66)", options: { color: P.gray, breakLine: true } },
    { text: "Cajas de herramientas de hasta 25 kg; más, con ayuda ", options: { color: P.white } }, { text: "(Art. 66)", options: { color: P.gray, breakLine: true } },
    { text: "Desconectar la máquina portátil al dejar de usarla, aunque sea por poco tiempo ", options: { color: P.white } }, { text: "(Art. 77)", options: { color: P.gray, breakLine: true } },
    { text: "Inspección completa por personal calificado ", options: { color: P.white } }, { text: "(Art. 77)", options: { color: P.gray, breakLine: true } },
    { text: "Herramientas de mano ergonómicas, sin defectos ni desgaste ", options: { color: P.white } }, { text: "(Art. 78)", options: { color: P.gray } }],
    { x: 8.75, y: 2.25, w: 3.8, h: 4.1, fontFace: BF, fontSize: 12, margin: 0, valign: "top", paraSpaceAfter: 6 });
  card(s, 0.6, 5.85, 7.6, 0.65, P.white, 0.08);
  s.addText([{ text: "D.E. 255, Art. 50: ", options: { bold: true, color: P.orange } }, { text: "máquinas y herramientas operadas por personal capacitado, según el fabricante.", options: { color: P.navy } }], { x: 0.85, y: 5.85, w: 7.2, h: 0.65, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.6.2 y 6.6.3 del material. Tres categorías con perfiles de riesgo distintos: herramientas manuales (esfuerzo, filo, proyección); eléctricas portátiles (suman riesgo eléctrico y elementos rotativos); equipos fijos (el control clave es el resguardo).\nBase ecuatoriana verificada: D.E. 255, Art. 50: las máquinas, equipos y herramientas deben cumplir los estándares de uso, mantenimiento y seguridad del fabricante y ser operados por personal capacitado y entrenado. Anexo 3, Art. 66: seleccionar la herramienta adecuada; almacenarlas limpias y en buen estado; plan de mantenimiento preventivo; reportar el mantenimiento correctivo; transportar varias herramientas en cajas que no excedan 25 kg (si se supera, ayuda mecánica o dos o más personas). Art. 77 (máquinas portátiles): desconectarlas al dejar de usarlas, incluso por períodos breves; inspección completa por personal calificado a intervalos regulares; mandos protegidos contra la puesta en marcha involuntaria. Art. 78 (herramientas manuales): diseño ergonómico, materiales resistentes, sin defectos ni desgastes, mangos adecuados y aislantes si es necesario.\nPrincipios de uso seguro (material): herramienta correcta para la tarea (no usar un destornillador como palanca); inspección antes de cada uso y retiro con etiqueta de la herramienta defectuosa; mantenimiento preventivo documentado; almacenamiento seguro; capacitación específica por tipo de equipo.\nLa fila de escaleras y polipastos de la tabla del material se trata en la diapositiva siguiente (escaleras) y en el caso práctico.");

  // ============ 18. ESCALERAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.6.2 · Escaleras de mano"); title(s, "La escalera portátil: lo que dice el Anexo 3");
  card(s, 0.6, 1.7, 4.2, 4.8, P.navy);
  s.addShape(pres.shapes.LINE, { x: 1.5, y: 2.2, w: 1.0, h: 3.6, line: { color: P.orange, width: 6 } });
  s.addShape(pres.shapes.LINE, { x: 2.5, y: 2.2, w: 0, h: 3.6, line: { color: P.gray, width: 1.5, dashType: "dash" } });
  s.addShape(pres.shapes.LINE, { x: 1.5, y: 5.8, w: 1.0, h: 0, line: { color: P.white, width: 2 } });
  s.addText("¼ de la longitud", { x: 1.0, y: 5.85, w: 2.2, h: 0.35, fontFace: HF, bold: true, fontSize: 12, color: P.white, margin: 0, align: "center" });
  s.addText("1 m sobre el punto de apoyo", { x: 2.65, y: 2.2, w: 2.0, h: 0.8, fontFace: HF, bold: true, fontSize: 12, color: P.white, margin: 0, valign: "top" });
  s.addText("≈ 75°", { x: 2.65, y: 4.9, w: 1.8, h: 0.5, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0 });
  const esc = [["Apoyo", "Superficie plana y sólida, con zapatas antideslizantes o sujeta arriba"], ["De frente", "Subir, bajar y trabajar siempre de frente a la escalera"], ["Una persona", "Prohibido que dos trabajadores la usen a la vez"], ["Carga", "Prohibido subir pesos de más de 20 kg; con menos, manos libres"], ["Más de 3 m", "Arnés con freno y línea de vida vertical para trabajar en ella"], ["Peldaños", "Separación uniforme, no mayor a 300 mm"]];
  esc.forEach(([t, d], i) => {
    const y = 1.7 + i * 0.8;
    card(s, 5.1, y, 7.65, 0.7, i % 2 ? P.white : P.bone, 0.06);
    s.addText(t, { x: 5.3, y, w: 1.7, h: 0.7, fontFace: HF, bold: true, fontSize: 12.5, color: P.orange, margin: 0, valign: "middle" });
    s.addText(d, { x: 7.05, y, w: 5.6, h: 0.7, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
  });
  source(s, "Anexo 3 del AM MDT-2024-196, Art. 59 · escaleras fijas: dispositivos anticaídas a partir de 4 m (Art. 60)");
  footer(s);
  s.addNotes("Anexo 3 del AM MDT-2024-196, Art. 59 (escaleras manuales o portátiles), num. 5, verificado: a) apoyar en superficies planas y sólidas; b) zapatas, puntas de hierro, grapas u otros medios antideslizantes en el pie, o sujeción en la parte superior; c) para acceder a lugares elevados, sobresalir al menos un metro sobre los puntos superiores de sujeción; d) ascenso, descenso y trabajo siempre de frente; f) prohibido que dos trabajadores la usen simultáneamente; g) se prohíbe el transporte manual de pesos superiores a 20 kg y, para pesos inferiores, se deben garantizar ambas manos libres; h) la distancia entre el pie y la vertical del punto superior de apoyo será la cuarta parte de la longitud de la escalera hasta ese punto; j) a alturas superiores a tres metros, cinturón o arnés de seguridad con freno y línea de vida vertical; l) distancia entre peldaños uniforme y no mayor a 300 mm. El num. 10 fija la inspección (peldaños flojos o rotos, sujeciones, corrosión) y el num. 11 el transporte (una persona hasta 25 kg).\nArt. 60: dispositivos anticaídas certificados en escaleras fijas de servicio a partir de los 4 metros.\nLa relación 1:4 equivale a un ángulo de unos 75° con el suelo, que es lo que el material expresaba como «75° (relación 4:1)». La regla de «no subir más allá del penúltimo peldaño» es una práctica habitual de fabricantes, no un texto del Anexo 3.\nPregunta al grupo: ¿cuántos han visto a dos personas en la misma escalera? Es una de las infracciones más comunes.");

  // ============ 19. CASO AMOLADORA ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "6.6 · Caso crítico"); title(s, "La amoladora angular y el rebote (kickback)", { color: P.white });
  s.addText("Un atascamiento súbito del disco lanza la herramienta hacia el operador antes de que alcance a reaccionar. La mayoría de estos accidentes nacen de tres fallas evitables:", { x: 0.6, y: 1.65, w: 12.15, h: 0.9, fontFace: BF, fontSize: 15, color: "D6DCE4", margin: 0, valign: "middle" });
  const am = [["1", "Disco inadecuado o dañado", "para el material, o con velocidad máxima menor que la de la máquina"], ["2", "Guarda retirada", "para «ver mejor» o para meter un disco más grande"], ["3", "Pieza mal sujeta", "que se mueve durante el corte y atasca el disco"]];
  am.forEach(([nn, t, d], i) => {
    const x = 0.6 + i * 4.1;
    card(s, x, 2.75, 3.95, 2.75, P.coal);
    s.addText(nn, { x: x + 0.3, y: 2.9, w: 1.0, h: 0.8, fontFace: HF, bold: true, fontSize: 40, color: P.orange, margin: 0 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 16, color: P.white, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 0.3, y: 3.75, w: 3.4, h: 1.65, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  });
  card(s, 0.6, 5.75, 12.15, 0.75, P.bone, 0.08);
  s.addText("Ninguna es mala suerte: las tres se controlan con inspección, resguardo y procedimiento.", { x: 0.85, y: 5.75, w: 11.7, h: 0.75, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0, valign: "middle" });
  footer(s, true);
  s.addNotes("Caso crítico del material (6.6.3). La amoladora angular es una de las herramientas portátiles con más accidentes graves en talleres. El rebote (kickback) ocurre cuando el disco se atasca: la herramienta es lanzada hacia el operador.\nTres fallas evitables: disco inadecuado o dañado para el material; guarda de protección retirada; pieza mal asegurada que se mueve durante el corte.\nPRECISIÓN: el material daba velocidades de «10.000 a 11.000 RPM». La velocidad depende del modelo y del diámetro del disco; lo verificable en campo es que la velocidad máxima marcada en el disco sea igual o mayor que la velocidad de la amoladora (instrucciones del fabricante). Por eso la cifra no va en la diapositiva.\nConexión normativa: Anexo 3, Art. 69 (resguardos), Art. 77 (máquinas portátiles: protección eficaz de las partes agresivas, inspección por personal calificado) y D.E. 255, Art. 50 (uso según el fabricante, personal capacitado).\nPregunta al grupo: ¿qué control de la jerarquía corresponde a cada falla? (1: administrativo, inspección y selección del disco; 2: ingeniería, resguardo; 3: ingeniería, prensa o sujeción).");

  // ============ 20. DIVISOR 03 ============
  s = divider("03", "Trabajos especiales", "Altura, espacios confinados y energía", "d3", AI);
  s.addNotes("Bloque 03 (6.3, 6.4 y 6.5 del material): el concepto legal de trabajo especial y su permiso; trabajo en altura y sistemas de protección contra caídas; distancia libre de caída; síndrome de suspensión; espacios confinados, atmósfera y medidas; control de energías peligrosas (LOTO). Es el bloque más largo (60 min) y el más usado en el caso.\nCAMBIO DE ENFOQUE respecto al material: el material hablaba de «TRA — tarea de riesgo alto». La norma ecuatoriana usa el término «trabajos especiales» (D.E. 255, Art. 58; Anexo 3, Arts. 110 a 115). Se usa ese término.");

  // ============ 21. TRABAJOS ESPECIALES ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Trabajos especiales"); title(s, "Once trabajos que exigen permiso");
  const te = ["En caliente", "En frío", "En alturas", "Eléctricos", "En espacios confinados", "Marítimos, submarinos y en aguas abiertas", "Aéreos", "Con radiaciones ionizantes", "Subterráneos", "Con sustancias y materiales peligrosos", "Otros que determine la normativa técnica"];
  te.forEach((t, i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 3.85, y = 1.7 + row * 0.78;
    const hi = [0, 2, 3, 4].includes(i);
    card(s, x, y, 3.7, 0.66, hi ? P.orange : P.bone, 0.06);
    s.addText([{ text: String(i + 1).padStart(2, "0") + "  ", options: { bold: true, fontFace: HF, color: P.navy } }, { text: t, options: { color: P.navy } }], { x: x + 0.2, y, w: 3.4, h: 0.66, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
  });
  card(s, 8.5, 1.7, 4.25, 4.8, P.navy);
  s.addText("¿QUÉ LOS HACE ESPECIALES?", { x: 8.75, y: 1.85, w: 3.8, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText(["Riesgo significativo de accidente grave", "Análisis minucioso de peligros y emergencias", "Procedimiento escrito", "Formación y experiencia específicas", "Equipos y herramientas específicos", "Supervisión continua", "No rutinarios"].map((t, i, a) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: i < a.length - 1 } })), { x: 8.75, y: 2.25, w: 3.8, h: 4.1, fontFace: BF, fontSize: 12.5, color: P.white, margin: 0, valign: "top", paraSpaceAfter: 5 });
  source(s, "D.E. 255, Art. 58 · Anexo 3 del AM MDT-2024-196, Arts. 110 y 111 · en naranja, los de este módulo");
  footer(s);
  s.addNotes("D.E. 255, Art. 58 (verificado): «De los trabajos especiales.- Son aquellas actividades que por su naturaleza son consideradas de alto riesgo y que, previo a su ejecución o reanudación, requieren un permiso de trabajo emitido por el empleador a través del técnico de seguridad e higiene del trabajo». Enumera los 11 tipos de la diapositiva; el Anexo 3, Art. 111, repite la misma lista.\nAnexo 3, Art. 110 (características): 1) riesgo significativo de accidentes graves o enfermedades profesionales; 2) requieren un análisis minucioso de peligros, controles y respuesta a emergencias; 3) procedimientos escritos; 4) conocimientos, formación y experiencia específica; 5) equipos y herramientas específicos; 6) supervisión continua; 7) se consideran trabajos especiales si su frecuencia no es recurrente (no rutinarios).\nPrecisión sobre el num. 7: es lo que dice el texto; en la práctica, cuando una de estas tareas es rutinaria, sigue exigiendo procedimiento y controles. Si surge la discusión, remite al texto del artículo.\nEl Anexo 3 desarrolla cada tipo en capítulos propios: trabajos en caliente (Cap. II), en altura (Cap. III, Arts. 118 y 119), espacios confinados (Cap. IV, Arts. 120 y 121), subterráneos (Cap. VI), entre otros.");

  // ============ 22. PERMISO DE TRABAJO ESPECIAL ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Permiso de trabajo especial (PTE)"); title(s, "Sin permiso, el trabajo especial no empieza");
  const pte = [["FaFileSignature", "Lo emite", "el empleador a través del técnico de seguridad e higiene del trabajo, antes de ejecutar o reanudar la tarea (Art. 113)"], ["FaSearch", "Evaluación in situ", "con todos los trabajadores que participarán y el técnico; firman el técnico, el supervisor y todos los involucrados (Art. 113)"], ["FaClipboardList", "Contenido", "evaluación de riesgos, protocolos de seguridad, comunicación, supervisión y respuesta a emergencias (Art. 113)"], ["FaUserCheck", "Personal habilitado", "trabajadores que conocen los riesgos, el procedimiento seguro y el de emergencia (Art. 115)"]];
  pte.forEach(([k, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 4.0, y = 1.7 + row * 2.0;
    card(s, x, y, 3.85, 1.85, P.white);
    circleIcon(s, k, x + 0.2, y + 0.2, 0.6, P.bone);
    s.addText(t, { x: x + 0.95, y: y + 0.2, w: 2.8, h: 0.6, fontFace: HF, bold: true, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
    s.addText(d, { x: x + 0.2, y: y + 0.85, w: 3.5, h: 0.95, fontFace: BF, fontSize: 11, color: P.coal, margin: 0, valign: "top" });
  });
  card(s, 8.75, 1.7, 4.0, 3.85, P.navy);
  s.addText("1 jornada", { x: 9.0, y: 1.85, w: 3.6, h: 0.75, fontFace: HF, bold: true, fontSize: 32, color: P.orange, margin: 0 });
  s.addText([{ text: "Duración máxima. No se renueva: al vencer, se reinicia el proceso y se emite uno nuevo.", options: { color: P.white, breakLine: true } }, { text: " ", options: { breakLine: true } }, { text: "Pierde vigencia si cambian las condiciones, el grupo de trabajo o las actividades.", options: { color: "D6DCE4" } }], { x: 9.0, y: 2.65, w: 3.55, h: 2.8, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  s.addText("Art. 114", { x: 9.0, y: 5.15, w: 3.5, h: 0.3, fontFace: BF, italic: true, fontSize: 10, color: P.gray, margin: 0 });
  card(s, 0.6, 5.85, 12.15, 0.65, P.orange, 0.08);
  s.addText("Si no se cuenta con las medidas de control, el trabajo especial no se ejecuta hasta garantizar que sea seguro (Art. 113).", { x: 0.85, y: 5.85, w: 11.7, h: 0.65, fontFace: BF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Anexo 3 del AM MDT-2024-196, verificado:\nArt. 113: previo a la ejecución o reanudación de un trabajo especial, el empleador, a través del técnico de seguridad e higiene del trabajo, emite un permiso que incluye la evaluación de riesgos, protocolos de seguridad, comunicación y supervisión. La evaluación de riesgos se realiza in situ, con la presencia de todos los trabajadores que participarán y del técnico; identifica tareas, peligros, riesgos y procedimientos de respuesta ante emergencias, y cuenta con las firmas del técnico, del supervisor y de todos los trabajadores involucrados. Si no se cuenta con las medidas de control, el trabajo no puede ejecutarse.\nArt. 114: el permiso queda sin efecto si cambian las condiciones evaluadas (físicas, climáticas, proceso, equipamiento), el grupo de trabajo, o se incrementan actividades no contempladas; duración máxima de una jornada laboral diaria; no puede renovarse: al vencer se reinicia el proceso y se genera un permiso nuevo.\nArt. 115: el empleador garantiza que los trabajadores conozcan los riesgos del trabajo especial, la identificación de peligros y evaluación de riesgos, los procedimientos de trabajo seguro y de emergencia.\nArt. 112: los trabajos especiales se comunican a todas las áreas y trabajadores involucrados, con sistemas eficaces de supervisión.\nCORRECCIÓN respecto al material: el material decía que el permiso lo firman «el responsable de área y el supervisor SST». La norma ecuatoriana dice que lo emite el empleador a través del técnico de seguridad e higiene del trabajo, y que la evaluación in situ la firman el técnico, el supervisor y todos los trabajadores.\nLa lista de verificación del permiso de altura del material (6.3.5) sigue siendo útil como formato interno: identificación, tarea, peligros y controles, EPP certificado, anclajes, plan de rescate, clima, aptitud médica y firmas.");

  // ============ 23. TRABAJO EN ALTURA ============
  s = concept("6.3.1 · Trabajo en altura", "¿Desde qué altura es «trabajo en altura»?", "> 1,80 m",
    "El que se realiza a una altura superior a 1,80 m respecto de un nivel inferior, con el trabajador expuesto a riesgo de caída, sea rutinario o no: andamios, techos, estructuras, plataformas, torres.",
    "Anexo 3 del AM MDT-2024-196, Art. 3 num. 34", { defH: 2.05, defSize: 13, titleSize: 28 });
  sub(s, "Lo que exige el Anexo 3 (Arts. 118 y 119)", RX, 1.7, RW);
  const alt = [["FaClipboardList", "Planificar y autorizar", "personal con conocimiento, experiencia y salud adecuados"], ["FaUserMd", "Aptitud médica", "verificada para cada trabajador (Art. 119, num. 17)"], ["FaCloudRain", "Detener por clima", "lluvia intensa, tormenta eléctrica, viento fuerte (num. 11)"], ["FaSearchPlus", "Revisión anual", "de sistemas y equipos, o la que indique el fabricante (num. 12)"]];
  alt.forEach(([k, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = RX + col * 3.6, y = 2.1 + row * 1.6;
    card(s, x, y, 3.45, 1.45, P.bone);
    s.addImage({ data: ic[k], x: x + 0.2, y: y + 0.2, w: 0.45, h: 0.45 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal, fontSize: 11 } }], { x: x + 0.8, y: y + 0.12, w: 2.55, h: 1.25, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  });
  key(s, "OSHA usa otros umbrales: 6 pies (1,8 m) en construcción y 4 pies (1,2 m) en industria general. En Ecuador rige el Anexo 3.", 5.4, 0.95);
  footer(s);
  s.addNotes("DEFINICIÓN VERIFICADA (Anexo 3 del AM MDT-2024-196, Art. 3, num. 34): «Trabajo en altura: aquel que se realiza a una altura superior a 1,80 m respecto de un nivel inferior y en donde el trabajador está expuesto a riesgo de caída, sin importar si dichos trabajos son rutinarios o no».\nCORRECCIÓN respecto al material: el material decía «1,8 m o más» con base en OSHA 29 CFR 1926.502 y afirmaba que era «el criterio más conservador». En realidad: 1) en Ecuador la definición está en el Anexo 3 y dice «superior a 1,80 m»; 2) en OSHA, el umbral de construcción está en 1926.501(b)(1) (6 pies ≈ 1,8 m) y el de industria general en 1910.28(b)(1) (4 pies ≈ 1,2 m), que es más bajo; la 1926.502 fija criterios de los sistemas, no el umbral. La pregunta 1 de la evaluación se ajustó a la definición del Anexo 3.\nAnexo 3, Art. 118 (normas generales): planificar; autorizar a trabajadores con conocimiento, experiencia y condiciones de salud adecuadas; designar una persona competente para supervisar; dotar EPC y EPP certificados; mantenerlos según el fabricante.\nArt. 119 (medidas): barreras perimetrales y redes (num. 1 y 16, la protección colectiva primero); evaluar el viento (num. 4); desenergizar líneas cercanas (num. 6 a 8); delimitar el área inferior (num. 10); detener los trabajos con lluvia intensa, tormentas eléctricas o vientos fuertes sostenidos (num. 11); revisión anual o según el fabricante, realizada por el técnico de seguridad (num. 12) y registrada (num. 13); verificar la aptitud médica (num. 17).");

  // ============ 24. SISTEMAS DE PROTECCIÓN CONTRA CAÍDAS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.3.3 · Protección contra caídas"); title(s, "Primero lo colectivo; después, el arnés");
  const spc = [["Protección colectiva", "Barandillas, redes, rodapiés, protección de borde. No depende de lo que haga el trabajador.", "Bordes de losa, andamios, plataformas", P.navy, P.white], ["Restricción", "Impide llegar al borde. No está diseñada para detener una caída.", "Techos con borde delimitado", P.bone, P.navy], ["Posicionamiento", "Permite trabajar con las manos libres. Caída libre máxima de 0,6 m; no reemplaza a la detención.", "Postes, columnas, estructuras verticales", P.bone, P.navy], ["Detención de caídas", "Detiene una caída ya iniciada: arnés de cuerpo completo, conector con absorbedor y anclaje.", "Donde no es posible la protección colectiva", "F4A27F", P.navy]];
  spc.forEach(([t, d, a, f, c], i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.7, 2.92, 3.6, f);
    s.addText(t, { x: x + 0.2, y: 1.85, w: 2.55, h: 0.75, fontFace: HF, bold: true, fontSize: 15, color: i === 0 ? P.orange : P.navy, margin: 0, valign: "top" });
    s.addText(d, { x: x + 0.2, y: 2.65, w: 2.55, h: 1.6, fontFace: BF, fontSize: 12, color: c, margin: 0, valign: "top" });
    s.addText(a, { x: x + 0.2, y: 4.3, w: 2.55, h: 0.9, fontFace: QF, italic: true, fontSize: 12, color: c, margin: 0, valign: "top" });
  });
  sub(s, "Valores de referencia OSHA 29 CFR 1926.502 (no son requisitos del Anexo 3)", 0.6, 5.5, 12.15);
  const os = [["22,2 kN", "resistencia del anclaje por trabajador (5 000 lb)"], ["8 kN", "fuerza máxima de detención con arnés (1 800 lb)"], ["1,8 m", "caída libre máxima del sistema de detención"]];
  os.forEach(([v, t], i) => {
    const x = 0.6 + i * 4.1;
    s.addText([{ text: v + "  ", options: { bold: true, fontFace: HF, fontSize: 16, color: P.orange } }, { text: t, options: { color: P.coal } }], { x, y: 5.9, w: 3.95, h: 0.6, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  });
  footer(s);
  s.addNotes("6.3.3 del material. Orden de preferencia: protección colectiva (Anexo 3, Art. 119, num. 1 y 16: barandillas, redes, rodapiés, protección de borde, restricción hacia bordes); después, los sistemas personales.\nRestricción: impide alcanzar la zona de caída. Posicionamiento: OSHA 1926.502(e)(1) exige que el trabajador no pueda caer libremente más de 2 pies (0,6 m). Detención (PFAS): arnés de cuerpo completo + conector con absorbedor de energía + anclaje.\nCORRECCIÓN respecto al material: el material atribuía estos valores a «OSHA 29 CFR 1926.502 e ISO 45001». La ISO 45001 es una norma de sistema de gestión y no fija valores de anclaje ni de fuerza. Los valores son de OSHA 1926.502(d): anclaje capaz de soportar al menos 5 000 lb (22,2 kN) por trabajador conectado, o diseñado con factor de seguridad de al menos 2 bajo supervisión de una persona calificada (d)(15); fuerza máxima de detención de 1 800 lb (8 kN) con arnés (d)(16)(ii); caída libre máxima de 6 pies (1,8 m) (d)(16)(iii); distancia de desaceleración máxima de 3,5 pies (1,07 m) (d)(16)(iv). El Anexo 3 exige equipos con certificación nacional o internacional y uso según el fabricante (Art. 118, num. 4 a 6).\nInspección del arnés: antes de cada uso (costuras, hebillas, argollas, cintas) y retiro si ha detenido una caída, según las instrucciones del fabricante.");

  // ============ 25. DISTANCIA LIBRE DE CAÍDA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.3.4 · Distancia libre de caída"); title(s, "¿Alcanza el espacio debajo del trabajador?");
  const fc = [["Conector (eslinga)", "≈ 1,8 m", 1.8], ["Despliegue del absorbedor", "hasta ≈ 1,1 m", 1.1], ["Argolla dorsal a los pies", "≈ 1,5 m", 1.5], ["Margen de seguridad", "≈ 0,6 – 1,0 m", 0.9]];
  let yy = 1.75; const sc = 0.78;
  const cols = [P.navy, P.sky, "F4A27F", P.orange];
  fc.forEach(([t, v, h], i) => {
    const hh = h * sc;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.9, y: yy, w: 1.1, h: hh, fill: { color: cols[i] } });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: v, options: { color: P.coal } }], { x: 2.2, y: yy, w: 3.3, h: hh, fontFace: BF, fontSize: 12, margin: 0, valign: "middle" });
    yy += hh;
  });
  s.addShape(pres.shapes.LINE, { x: 0.6, y: 1.75, w: 0, h: yy - 1.75, line: { color: P.navy, width: 2, beginArrowType: "triangle", endArrowType: "triangle" } });
  s.addText("≈ 5 a 6 m bajo el anclaje", { x: 0.6, y: yy + 0.1, w: 5.0, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.orange, margin: 0 });
  card(s, 6.1, 1.75, 6.65, 2.3, P.navy);
  s.addText("FACTOR DE CAÍDA", { x: 6.4, y: 1.9, w: 6.0, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "Caída libre ÷ longitud del conector. ", options: { bold: true, color: P.white } }, { text: "Anclar por encima de la cabeza lo acerca a 0; anclar a los pies lo lleva a 2, el caso más peligroso. Regla práctica: anclar lo más alto posible.", options: { color: "D6DCE4" } }], { x: 6.4, y: 2.25, w: 6.1, h: 1.7, fontFace: BF, fontSize: 13, margin: 0, valign: "top" });
  card(s, 6.1, 4.25, 6.65, 2.25, P.white);
  s.addText("DINÁMICA · ¿ALCANZA?", { x: 6.4, y: 4.4, w: 6.0, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText("Un soldador trabaja sobre una plataforma a 4 m del suelo, con eslinga de 1,8 m enganchada a la altura de sus pies. ¿El sistema lo detiene antes de tocar el suelo? ¿Qué cambiarías?", { x: 6.4, y: 4.75, w: 6.1, h: 1.65, fontFace: BF, fontSize: 13, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("6.3.4 del material: la distancia libre de caída es la altura mínima que debe existir entre el anclaje y el obstáculo inferior más cercano para que el sistema de detención actúe antes del impacto. Se suman: longitud del conector (≈ 1,8 m); despliegue del absorbedor (OSHA limita la distancia de desaceleración a 3,5 pies, 1,07 m); distancia de la argolla dorsal a los pies (≈ 1,5 m); margen de seguridad (≈ 0,6–1,0 m). Total del orden de 5 a 6 m con un conector convencional anclado a la altura de la argolla dorsal.\nPRECISIÓN: estos valores son típicos. El cálculo real se hace con la tabla del fabricante del equipo (Anexo 3, Art. 118, num. 5: uso de acuerdo con las instrucciones del fabricante).\nFactor de caída (material): relación entre la distancia de caída libre y la longitud del conector. Anclar a los pies (factor 2) duplica la caída libre y multiplica la fuerza.\nSOLUCIÓN DE LA DINÁMICA (5 min): anclado a los pies con eslinga de 1,8 m, la caída libre es de unos 3,6 m (supera el máximo de 1,8 m de OSHA) y, sumando el despliegue, la estatura y el margen, el sistema necesita bastante más de los 4 m disponibles: no lo detiene. Opciones: anclaje por encima de la cabeza, dispositivo autorretráctil (SRL) o, mejor aún, protección colectiva (barandilla) en la plataforma.");

  // ============ 26. SÍNDROME DE SUSPENSIÓN ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "6.3.2 · Rescate"); title(s, "Detener la caída no termina la emergencia", { color: P.white });
  card(s, 0.6, 1.7, 6.0, 4.8, P.coal);
  s.addImage({ data: ic.FaHeartbeat, x: 0.9, y: 1.95, w: 0.65, h: 0.65 });
  s.addText("Síndrome de suspensión", { x: 1.75, y: 1.95, w: 4.7, h: 0.65, fontFace: HF, bold: true, fontSize: 18, color: P.orange, margin: 0, valign: "middle" });
  s.addText("El trabajador queda colgado e inmóvil en el arnés. La sangre se acumula en las piernas, disminuye el retorno venoso y puede perder la consciencia en minutos. Si el rescate se demora, puede ser mortal.", { x: 0.9, y: 2.85, w: 5.4, h: 2.4, fontFace: BF, fontSize: 14, color: P.white, margin: 0, valign: "top" });
  s.addText("Por eso el plan de rescate se prepara antes de subir, no después de la caída.", { x: 0.9, y: 5.3, w: 5.4, h: 1.0, fontFace: QF, italic: true, fontSize: 15, color: P.gray, margin: 0, valign: "top" });
  const rs = [["Antes", "Plan de rescate escrito, medios disponibles y personal entrenado"], ["Durante", "Nunca trabajar solo; comunicación con el vigía o el compañero"], ["Si ocurre", "Rescate inmediato; mientras tanto, mover las piernas o usar las cintas de alivio del arnés"]];
  rs.forEach(([t, d], i) => {
    const y = 1.7 + i * 1.65;
    card(s, 6.9, y, 5.85, 1.5, i === 2 ? P.orange : P.bone);
    s.addText(t, { x: 7.15, y: y + 0.15, w: 5.4, h: 0.4, fontFace: HF, bold: true, fontSize: 15, color: P.navy, margin: 0 });
    s.addText(d, { x: 7.15, y: y + 0.55, w: 5.4, h: 0.85, fontFace: BF, fontSize: 12.5, color: P.navy, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("6.3.2 del material (traumatismo o síndrome de suspensión). Cuando el trabajador queda suspendido inmóvil en el arnés, la sangre se acumula en las extremidades inferiores y disminuye el retorno venoso al corazón; puede producirse pérdida de consciencia y, si la suspensión se prolonga, la muerte. OSHA lo describe en su boletín SHIB 03-24-2004, «Suspension Trauma/Orthostatic Intolerance», y exige prever el rescate inmediato (29 CFR 1926.502(d)(20): «prompt rescue»).\nPRECISIÓN: el material daba un plazo fijo de «15 a 30 minutos». Es un rango que circula en la literatura técnica, pero el tiempo varía según la persona y las condiciones; la pérdida de consciencia puede ocurrir antes. Por eso la diapositiva habla de «minutos». En la pregunta 2 de la evaluación la respuesta correcta es la que describe la compresión y la interrupción del retorno venoso.\nCintas de alivio (trauma straps): accesorio de algunos arneses que permite apoyar los pies mientras llega el rescate; depende del modelo.\nConexión normativa: Anexo 3, Art. 113 (el permiso incluye procedimientos de respuesta ante emergencias) y Art. 115 (formación en procedimientos de emergencia).");

  // ============ 27. ESPACIOS CONFINADOS ============
  s = concept("6.4 · Espacios confinados", "Espacio confinado: Tipo I y Tipo II", "EC",
    "Espacio con tamaño suficiente para que un trabajador ingrese, con entradas y salidas restringidas, no diseñado para ocupación permanente, y que puede contener peligros por su atmósfera o su configuración.",
    "Anexo 3 del AM MDT-2024-196, Art. 3 num. 17 y Art. 120", { defH: 2.05, defSize: 13 });
  const ty = [["Tipo I", "Atmósfera dentro de los límites: oxígeno entre 19,5 % y 23,5 %, menos del 10 % del límite inferior de inflamabilidad, tóxicos por debajo de los límites de exposición.", P.bone, P.navy], ["Tipo II", "Contiene o puede contener una atmósfera peligrosa, deficiencia o exceso de oxígeno, una configuración que atrape o succione al trabajador, u otros peligros significativos.", P.navy, P.white]];
  ty.forEach(([t, d, f, c], i) => {
    const y = 1.7 + i * 1.95;
    card(s, RX, y, RW, 1.8, f);
    s.addText(t, { x: RX + 0.25, y: y + 0.15, w: 2, h: 0.45, fontFace: HF, bold: true, fontSize: 20, color: P.orange, margin: 0 });
    s.addText(d, { x: RX + 0.25, y: y + 0.65, w: RW - 0.5, h: 1.1, fontFace: BF, fontSize: 12.5, color: c, margin: 0, valign: "top" });
  });
  key(s, "el Tipo II exige un plan de rescate escrito como parte del permiso de trabajo especial (Art. 121, num. 10).", 5.7, 0.85);
  footer(s);
  s.addNotes("DEFINICIÓN VERIFICADA (Anexo 3, Art. 3, num. 17): «Espacio confinado: cualquier espacio suficientemente grande en el que un trabajador puede ingresar, cuenta con ingresos y salidas restringidas, no está diseñado para la ocupación permanente y puede contener peligros potenciales relacionados con su atmósfera o configuración física».\nAnexo 3, Art. 120 (clasificación): Tipo I: no presenta deficiencia ni exceso de oxígeno (rango entre 19,5 % y 23,5 % de volumen de oxígeno), no contiene atmósferas inflamables (por debajo del 10 % del límite inferior de inflamabilidad) y los tóxicos están por debajo de los niveles de exposición ocupacional. Tipo II: contiene o puede contener una atmósfera peligrosa, deficiencia o exceso de oxígeno (por debajo de 19,5 % o por encima de 23,5 %), puede tener una configuración interna que atrape o succione a un trabajador y/o contiene otros peligros significativos.\nCORRECCIÓN respecto al material: el material usaba la clasificación de OSHA 29 CFR 1910.146 (espacio sin permiso / con permiso) e incluía un «espacio confinado de rescate», que no es una categoría de OSHA. En Ecuador rige la clasificación Tipo I / Tipo II del Anexo 3. Equivalencia aproximada para quien conozca OSHA: Tipo II ≈ permit-required confined space. La pregunta 4 de la evaluación se ajustó al Anexo 3.\nEjemplos: tanques, silos, pozos, fosas sépticas, cámaras subterráneas, ductos.");

  // ============ 28. ATMÓSFERA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.4.2 · Peligros atmosféricos"); title(s, "El peligro que no se ve ni se huele");
  levels(s, [["> 23,5 %", "Exceso de oxígeno", "Riesgo extremo de incendio y explosión", "F4A27F", P.navy], ["19,5–23,5 %", "Rango aceptable (Anexo 3)", "Condición del Tipo I, si además no hay inflamables ni tóxicos", "8FB98B", P.navy], ["< 19,5 %", "Deficiencia de oxígeno", "Atmósfera peligrosa: no se ingresa sin control", P.orange, P.navy], ["< 6 %", "Orientativo", "Pérdida de consciencia y muerte en minutos", P.navy, P.white]], 0.6, 1.7, 7.4, 0.78, 12, 1.75);
  s.addText("Efectos orientativos de tablas técnicas de OSHA y NIOSH; varían según la persona y el tiempo.", { x: 0.6, y: 5.15, w: 7.4, h: 0.3, fontFace: BF, italic: true, fontSize: 10, color: "6B7686", margin: 0 });
  card(s, 8.3, 1.7, 4.45, 2.3, P.navy);
  s.addText("< 10 %", { x: 8.55, y: 1.85, w: 4.0, h: 0.75, fontFace: HF, bold: true, fontSize: 32, color: P.orange, margin: 0 });
  s.addText("del límite inferior de inflamabilidad para considerar el espacio sin atmósfera inflamable (Art. 120)", { x: 8.55, y: 2.6, w: 4.0, h: 1.3, fontFace: BF, fontSize: 12.5, color: P.white, margin: 0, valign: "top" });
  card(s, 8.3, 4.2, 4.45, 2.3, P.bone);
  s.addText("H₂S", { x: 8.55, y: 4.35, w: 4.0, h: 0.6, fontFace: HF, bold: true, fontSize: 24, color: P.orange, margin: 0 });
  s.addText("Huele a huevo podrido a bajas concentraciones, pero a concentraciones altas paraliza el olfato: el silencio del olor no es seguridad.", { x: 8.55, y: 4.95, w: 4.0, h: 1.45, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  card(s, 0.6, 5.6, 7.4, 0.9, P.bone, 0.08);
  s.addText([{ text: "Medición: ", options: { bold: true, color: P.orange } }, { text: "con equipos fiables y calibrados, antes del ingreso y de forma periódica (Anexo 3, Art. 121, num. 4).", options: { color: P.navy } }], { x: 0.85, y: 5.6, w: 7.0, h: 0.9, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.4.2 del material, con correcciones.\nLímites verificados en el Anexo 3, Art. 120: oxígeno entre 19,5 % y 23,5 % en volumen; inflamables por debajo del 10 % del límite inferior de inflamabilidad (LII, en inglés LEL); tóxicos por debajo de los niveles de exposición ocupacional. Art. 121, num. 4: mediciones iniciales y monitoreo atmosférico periódico con equipos fiables y calibrados, con referencia a valores de la normativa técnica nacional o, en su ausencia, internacional.\nCORRECCIÓN respecto al material: el material decía «< 16 % de O₂: pérdida de consciencia». Las tablas técnicas de OSHA y NIOSH ubican la pérdida de consciencia en concentraciones mucho más bajas (alrededor del 10 % o menos; por debajo del 6 %, muerte en minutos); entre 16 % y 12 % se describen respiración y pulso acelerados y pérdida de coordinación. Son valores orientativos: lo normativo es que por debajo de 19,5 % la atmósfera es peligrosa.\nH₂S: OSHA indica que alrededor de 100 ppm se pierde el sentido del olfato (parálisis olfativa). Los límites de exposición de referencia (CO, H₂S) deben tomarse de la normativa técnica vigente al momento de la medición; el material daba «CO < 25 ppm» y «H₂S < 1 ppm» sin fuente, por eso no van en la diapositiva.\nPregunta 7 de la evaluación: la concentración máxima de inflamables para ingresar es el 10 % del LII.");

  // ============ 29. MEDIDAS EN ESPACIOS CONFINADOS ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.4.3 · Medidas obligatorias"); title(s, "Antes de entrar: permiso, medición y vigía");
  const ecm = [["1", "Identificar y clasificar", "Tipo I o Tipo II"], ["2", "Permiso de trabajo especial", "antes de ejecutar o reanudar"], ["3", "Control de acceso", "nadie entra sin autorización"], ["4", "Medir y ventilar", "antes y durante la tarea"], ["5", "Personal apto", "capacitado y con aptitud médica"], ["6", "Vigía en el exterior", "comunicación y acciones de emergencia"], ["7", "Rescate escrito (Tipo II)", "parte del permiso"], ["8", "Bloqueo y etiquetado", "si hay energías peligrosas"]];
  ecm.forEach(([nn, t, d], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 3.95, y = 1.7 + row * 1.2;
    card(s, x, y, 3.8, 1.05, P.white);
    badge(s, nn, x + 0.2, y + 0.25, 0.55, P.orange, P.navy, 14);
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: d, options: { color: P.coal, fontSize: 11 } }], { x: x + 0.9, y, w: 2.8, h: 1.05, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  card(s, 8.6, 1.7, 4.15, 4.65, P.navy);
  s.addImage({ data: ic.FaSkullCrossbones, x: 8.9, y: 1.95, w: 0.6, h: 0.6 });
  s.addText("La trampa del rescatista", { x: 8.9, y: 2.7, w: 3.6, h: 0.5, fontFace: HF, bold: true, fontSize: 17, color: P.orange, margin: 0 });
  s.addText("NIOSH (1986) encontró que más del 60 % de las muertes en espacios confinados correspondía a personas que entraron a rescatar sin equipo. Nunca se entra a ayudar sin el protocolo: lo que incapacitó al primero sigue ahí.", { x: 8.9, y: 3.25, w: 3.6, h: 3.0, fontFace: BF, fontSize: 12.5, color: P.white, margin: 0, valign: "top" });
  source(s, "Anexo 3 del AM MDT-2024-196, Art. 121 · Art. 121 num. 13: señalizar el espacio con fechas de inicio y fin del trabajo");
  footer(s);
  s.addNotes("Anexo 3 del AM MDT-2024-196, Art. 121 (verificado): 1) identificar y clasificar los espacios confinados; 2) emitir el permiso de trabajo especial antes de ejecutar o reanudar; 3) evitar el ingreso de personas no autorizadas; 4) evaluar antes del ingreso, con mediciones iniciales y monitoreo atmosférico periódico con equipos fiables y calibrados; 5) ventilación adecuada antes del ingreso y durante las actividades; 6) capacitar y entrenar, con registros; 7) verificar la aptitud médica; 8) analizar el equipamiento y el EPP; 9) vigía en el exterior, que mantiene comunicación y ejecuta las acciones de emergencia desde afuera; 10) plan de rescate escrito para el Tipo II, como parte del permiso; 11) comunicar emergencias e implementar el autorrescate; 12) procedimientos de bloqueo y etiquetado si hay energías peligrosas; 13) señalización con fecha de inicio y de finalización.\nCORRECCIONES respecto al material: 1) el material pedía «purgar el espacio mínimo 10 minutos antes de medir»; ese tiempo no tiene fuente: el Anexo 3 exige ventilación adecuada antes y durante, y el tiempo depende del volumen y del equipo. 2) El dato del 60 % se atribuye a su fuente: NIOSH, «Preventing Occupational Fatalities in Confined Spaces» (Alert, publicación 86-110, 1986), que reportó que más del 60 % de las víctimas fueron rescatistas potenciales.\nRecordatorio de la pregunta 4 de la evaluación: Tipo II según el Anexo 3, Art. 120.");

  // ============ 30. LOTO PASOS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.5 · Control de energías peligrosas"); title(s, "Bloqueo y etiquetado (LOTO) en seis pasos");
  const lp = [["FaBell", "Notificar", "a todos los trabajadores afectados"], ["FaSearch", "Identificar", "todas las fuentes de energía"], ["FaPowerOff", "Apagar", "con la parada normal del equipo"], ["FaHandPaper", "Aislar", "cada fuente: interruptor, válvula, circuito"], ["FaLock", "Bloquear y etiquetar", "candado personal y tarjeta en cada punto"], ["FaCheck", "Verificar", "energía cero: probar el arranque y disipar la residual"]];
  lp.forEach(([k, t, d], i) => {
    const x = 0.6 + i * 2.05;
    card(s, x, 1.7, 1.9, 3.05, i === 4 ? P.navy : P.bone);
    s.addText(String(i + 1), { x: x + 0.2, y: 1.8, w: 0.8, h: 0.6, fontFace: HF, bold: true, fontSize: 26, color: P.orange, margin: 0 });
    s.addImage({ data: i === 4 ? ic.FaLockW : ic[k], x: x + 1.15, y: 1.9, w: 0.5, h: 0.5 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 14, color: i === 4 ? P.white : P.navy, breakLine: true } }, { text: d, options: { color: i === 4 ? "D6DCE4" : P.coal } }], { x: x + 0.2, y: 2.6, w: 1.6, h: 2.05, fontFace: BF, fontSize: 11.5, margin: 0, valign: "top" });
  });
  s.addText("Energías: eléctrica · mecánica · neumática · hidráulica · térmica · química · gravitacional · radiante", { x: 0.6, y: 4.9, w: 12.15, h: 0.4, fontFace: BF, italic: true, fontSize: 12.5, color: P.navy, margin: 0 });
  card(s, 0.6, 5.45, 12.15, 1.05, P.orange, 0.1);
  s.addImage({ data: ic.FaLockN, x: 0.85, y: 5.67, w: 0.6, h: 0.6 });
  s.addText([{ text: "Un candado por trabajador. ", options: { bold: true } }, { text: "Cada persona que interviene pone el suyo y solo ella lo retira. El equipo se energiza cuando todos los candados se han retirado." }], { x: 1.7, y: 5.45, w: 10.85, h: 1.05, fontFace: BF, fontSize: 14, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("6.5 del material. El control de energías peligrosas evita el arranque inesperado o la liberación de energía almacenada durante mantenimiento, limpieza o reparación. Tipos de energía: eléctrica (incluye capacitores), mecánica (inercia), neumática, hidráulica, térmica, química, gravitacional (partes suspendidas, contrapesos) y radiante.\nSeis pasos: 1) notificar; 2) identificar todas las fuentes; 3) apagar con la parada normal; 4) aislar cada fuente; 5) bloquear y etiquetar con candado personal y tarjeta en cada punto de aislamiento; 6) verificar energía cero intentando el arranque y disipando la energía residual (descargar capacitores, purgar presión, calzar partes por gravedad). Después de verificar, devolver los mandos a la posición de apagado.\nRegla crítica (material y OSHA 1910.147(f)(3), bloqueo en grupo): cada trabajador autorizado coloca su propio candado; nadie retira el candado de otro. Usar el candado de un compañero ausente es una violación grave.\nDINÁMICA (5 min): banda transportadora con motor eléctrico y un cilindro neumático tensor. Pide al grupo los puntos de bloqueo: seccionador eléctrico (candado + tarjeta), válvula de aire con purga (bloqueo de válvula) y calzo mecánico si hay partes que puedan caer.");

  // ============ 31. LOTO NORMATIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.5.3 · Dónde lo exige la norma"); title(s, "LOTO: Ecuador y OSHA");
  tbl(s, ["Aspecto", "Ecuador (Anexo 3 del AM MDT-2024-196)", "OSHA 29 CFR 1910.147"], [
    ["Base", "Bloqueo y etiquetado en espacios confinados con energías peligrosas (Art. 121, num. 12) y en otros artículos: instalaciones eléctricas (Arts. 85 y 88) y trabajos subterráneos (Art. 132), entre otros", "Norma específica de control de energía peligrosa"],
    ["Programa", "Procedimientos de trabajo seguro y, en trabajos especiales, permiso (Arts. 113 y 121)", "Programa escrito y procedimiento por equipo"],
    ["Capacitación", "Personal capacitado y entrenado (D.E. 255, Art. 50; Anexo 3, Art. 115)", "Inicial, y reentrenamiento si cambian equipos, procesos o procedimientos"],
    ["Revisión", "Supervisión de los trabajos especiales (Art. 112)", "Inspección periódica de cada procedimiento, al menos anual"]],
    { y: 1.7, colW: [1.9, 6.0, 4.25], rowH: [0.45, 1.25, 0.8, 0.85, 0.8], fs: 11.5 });
  footer(s);
  s.addNotes("CORRECCIONES respecto al material: 1) El material afirmaba que el LOTO es «exigido por el Art. 15 del D.E. 255». El Art. 15 no lo menciona. El bloqueo y etiquetado aparece en el Anexo 3 del AM MDT-2024-196: espacios confinados con energías peligrosas (Art. 121, num. 12, «se deberán implementar procedimientos de bloqueo y etiquetado para el control de estas energías»), y también en los Arts. 69, 75, 76, 85, 88 (trabajos con método sin tensión), 123 y 132 (verificación de energía cero en trabajos subterráneos). 2) El material decía que OSHA exige capacitación «anual». OSHA 1910.147(c)(7) exige capacitación inicial y reentrenamiento cuando cambian las tareas, los equipos, los procesos o los procedimientos, o cuando la inspección periódica detecta deficiencias; lo que es al menos anual es la inspección periódica de los procedimientos (1910.147(c)(6)).\nEn Ecuador no hay una norma específica equivalente a la 1910.147; por eso es habitual usarla como referencia técnica para el programa escrito, siempre que se cumplan los requisitos del Anexo 3.\nContratistas: OSHA 1910.147(f)(2) pide coordinar el LOTO con los contratistas que trabajan en el mismo sitio. Úsalo como buena práctica para los permisos de trabajo de contratistas.");

  // ============ 32. DIVISOR 04 ============
  s = divider("04", "EPP e incendios", "La última barrera y la primera respuesta", "d4", AI);
  s.addNotes("Bloque 04 (6.7 y 6.8 del material): obligaciones del empleador sobre el EPP, selección por zona del cuerpo y vida útil; el tetraedro del fuego, las clases de fuego del Anexo 3, extintores portátiles y técnica PASS; evacuación, salidas de emergencia y simulacros.");

  // ============ 33. EPP OBLIGACIONES ============
  s = concept("6.7 · Equipos de protección personal", "EPP: sin costo y como último recurso", "EPP",
    "Implemento destinado a proteger al trabajador de uno o varios riesgos que puedan amenazar su seguridad y salud. Se usa cuando los riesgos no se han podido evitar con la protección colectiva y la jerarquía de controles.",
    "D.E. 255, Arts. 3 num. 26 y 56 · Anexo 3, Arts. 140 a 143", { defH: 2.05, defSize: 13 });
  card(s, RX, 1.7, RW, 1.25, P.navy, 0.1);
  s.addText([{ text: "D.E. 255, Art. 56:  ", options: { bold: true, color: P.orange } }, { text: "se proporcionará, «sin costo alguno para el trabajador», la ropa y los EPP necesarios, con las especificaciones de uso, mantenimiento y reposición requeridas.", options: { color: P.white } }], { x: RX + 0.25, y: 1.7, w: RW - 0.5, h: 1.25, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  rows(s, [["No exime", "El EPP no exime de usar protección colectiva (Art. 140)"], ["Por puesto", "El técnico de SHT define qué EPP requiere cada puesto (Art. 140)"], ["Compatible", "Eficaz, adaptado a la persona y compatible con otros EPP (Art. 141)"], ["Fabricante", "Uso, limpieza y reposición según el fabricante; puestos señalizados (Art. 142)"], ["Formación", "Instrucción e instrucciones escritas sobre uso y mantenimiento (Art. 143)"]], RX, 3.1, RW, 0.6, 1.45, 12, 0.07, P.bone);
  footer(s);
  s.addNotes("CORRECCIÓN IMPORTANTE respecto al material: el material citaba el Art. 15 del D.E. 255 con la frase «suministrar gratuitamente a sus trabajadores los equipos de protección personal y colectivos adecuados a los riesgos de su trabajo, velando por su uso efectivo». Esa cita no existe en el decreto. La obligación está en el D.E. 255, Art. 56 (verificado): «En caso de que las medidas de prevención colectivas resulten insuficientes, se proporcionará, sin costo alguno para el trabajador, la ropa y los equipos de protección personal (EPP) necesarios, los mismos que cumplirán con las especificaciones técnicas de uso, mantenimiento y reposición requeridos». La pregunta 8 de la evaluación se ajustó a este artículo.\nD.E. 255, Art. 3, num. 26: definición de EPP.\nAnexo 3 del AM MDT-2024-196: Art. 140: el EPP se usa cuando los riesgos no han podido evitarse con protección colectiva o la jerarquía de controles (num. 1); no exime de la protección colectiva (num. 2); sin costo para el trabajador (num. 3); previo análisis del técnico de seguridad e higiene del trabajo, identificar los puestos que requieren EPP, el riesgo, la parte del cuerpo y el tipo de equipo (num. 4). Art. 141: protección eficaz sin riesgos adicionales, adaptada a la persona, compatible entre sí y conforme a la normativa nacional o internacional de diseño y fabricación. Art. 142: uso, almacenamiento, mantenimiento y sustitución según el fabricante; renovación oportuna; señalizar los puestos de uso obligatorio. Art. 143: instruir y entrenar; informar los riesgos de los que protege; instrucciones claras por escrito; manual del fabricante a disposición.\nMensaje: proveer EPP sin capacitación tiene un impacto preventivo nulo; el EPP guardado en el casillero no protege a nadie.");

  // ============ 34. EPP POR ZONA ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.7.1 – 6.7.3 · Selección"); title(s, "Un EPP para cada riesgo y cada parte del cuerpo");
  const ep = [["FaHardHat", "Cabeza", "Casco", "ANSI Z89.1"], ["FaGlasses", "Ojos y cara", "Lentes, gafas, pantalla, careta de soldar", "ANSI Z87.1 · EN 166"], ["FaHeadphones", "Oídos", "Tapones u orejeras", "ANSI S3.19 · EN 352"], ["FaWind", "Vías respiratorias", "Respirador con filtro; equipo autónomo si falta oxígeno", "NIOSH 42 CFR 84 · EN 149"], ["FaMitten", "Manos", "Guantes según el riesgo: químico, corte, dieléctrico", "EN 388 · EN 374"], ["FaShoePrints", "Pies", "Calzado con puntera, dieléctrico o de caucho", "ASTM F2413 · ISO 20345"], ["FaVest", "Cuerpo", "Alta visibilidad, ignífugo, traje químico", "ISO 20471 · NFPA 2112"], ["FaLink", "Anticaídas", "Arnés, conector con absorbedor, anclaje", "ANSI Z359 · EN 361"]];
  ep.forEach(([k, z, e, nrm], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 4.25, y = 1.7 + row * 1.12;
    card(s, x, y, 4.1, 1.0, col ? P.white : P.bone, 0.06);
    if (col) s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: 4.1, h: 1.0, fill: { color: P.white }, line: { color: "DDDDDD", width: 1 }, rectRadius: 0.06 });
    s.addImage({ data: ic[k], x: x + 0.2, y: y + 0.25, w: 0.5, h: 0.5 });
    s.addText([{ text: z + "  ", options: { bold: true, fontFace: HF, color: P.navy } }, { text: nrm, options: { color: P.orange, fontSize: 9.5, bold: true, breakLine: true } }, { text: e, options: { color: P.coal, fontSize: 11 } }], { x: x + 0.85, y, w: 3.15, h: 1.0, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  card(s, 9.2, 1.7, 3.55, 4.35, P.navy);
  s.addText("VIDA ÚTIL", { x: 9.45, y: 1.85, w: 3.1, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 3, margin: 0 });
  s.addText([{ text: "La fija el fabricante ", options: { bold: true, color: P.white } }, { text: "(Anexo 3, Art. 142).", options: { color: P.gray, breakLine: true } }, { text: " ", options: { breakLine: true } }, { text: "Se retira de inmediato:", options: { bold: true, color: P.white, breakLine: true } }, { text: "el arnés que detuvo una caída · el casco golpeado o agrietado · el lente rayado que impide ver · el guante perforado", options: { color: "D6DCE4" } }], { x: 9.45, y: 2.25, w: 3.1, h: 3.7, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top" });
  source(s, "Normas de referencia de diseño y ensayo: el EPP debe cumplir la normativa nacional o internacional aplicable (Anexo 3, Art. 141, num. 3)");
  footer(s);
  s.addNotes("6.7.1 a 6.7.3 del material, con correcciones.\nSelección en siete pasos (material): identificar el peligro; evaluar el riesgo; verificar que se aplicaron los niveles superiores de la jerarquía; seleccionar según la norma, el nivel de protección y la compatibilidad; verificar la certificación; capacitar; supervisar el uso. Coincide con el Anexo 3, Art. 140, num. 4 (análisis del técnico por puesto: peligros, tiempo de exposición, actividad física, período de protección).\nCORRECCIONES: 1) Se retira la referencia «INEN ISO 3873» para cascos, que no se pudo verificar; la norma de referencia habitual es ANSI/ISEA Z89.1 (la Clase E se ensaya a 20 000 V). 2) Vida útil: el material daba plazos fijos («arnés 10 años desde fabricación, 5 en uso; casco 5 años»). Esos plazos no son normativos: los define cada fabricante en su manual, y el Anexo 3 (Art. 142, num. 1 y 2) remite a sus instrucciones y a la renovación oportuna. Usa los del manual del equipo que tenga la empresa.\nNormas internacionales citadas (referencias de diseño y ensayo): ANSI Z87.1 y EN 166 (ojos); ANSI S3.19 y EN 352 (protectores auditivos; la ISO 4869 es el método de medición de atenuación); NIOSH 42 CFR 84 y EN 149 (respiradores); EN 388 (riesgos mecánicos) y EN 374 (químicos) en guantes; ASTM F2413 e ISO 20345 (calzado); ISO 20471 (alta visibilidad) y NFPA 2112 (ropa ignífuga); ANSI Z359 y EN 361 (arneses).\nDINÁMICA (3 min): ¿qué EPP necesita el soldador del caso que trabaja dentro de un tanque? (careta de soldar, guantes y ropa ignífuga, calzado; respirador según la medición; arnés de recuperación). Recalca que el EPP no reemplaza la ventilación ni el permiso.");

  // ============ 35. TETRAEDRO ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.8.1 · El tetraedro del fuego"); title(s, "Quita un elemento y el fuego se apaga");
  const tt = [["Combustible", "Lo que arde", P.navy, P.white], ["Comburente", "Oxígeno del aire", P.sky, P.white], ["Calor", "Energía de activación", P.orange, P.navy], ["Reacción en cadena", "La que mantiene la llama", "F4A27F", P.navy]];
  tt.forEach(([t, d, f, c], i) => {
    const col = i % 2, row = Math.floor(i / 2), x = 0.6 + col * 2.95, y = 1.75 + row * 2.35;
    card(s, x, y, 2.8, 2.2, f);
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 17, color: c, breakLine: true } }, { text: d, options: { color: c } }], { x: x + 0.25, y, w: 2.35, h: 2.2, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
  });
  sub(s, "Cómo actúa cada agente extintor", 6.7, 1.75, 6.05);
  rows(s, [["Agua", "Enfría: retira el calor"], ["Espuma", "Sofoca: separa el combustible del oxígeno"], ["Polvo químico seco", "Interrumpe la reacción en cadena"], ["CO₂", "Desplaza el oxígeno"], ["Agentes limpios", "Interrumpen la reacción sin dejar residuo"]], 6.7, 2.2, 6.05, 0.75, 2.0, 12.5, 0.1, P.white);
  footer(s);
  s.addNotes("6.8.1 del material. El triángulo del fuego (combustible, oxígeno, calor) se amplió al tetraedro al incluir la reacción química en cadena. Cada agente extintor actúa sobre uno o más elementos: agua (enfriamiento), espuma (sofocación), polvo químico seco (inhibición de la reacción en cadena), CO₂ (desplazamiento del oxígeno), agentes limpios (interrupción de la cadena sin residuo).\nLa prevención combina tres estrategias (material): eliminar elementos del fuego (controlar fuentes de ignición, combustible y comburente), compartimentar (evitar la propagación) y detectar y extinguir temprano.\nConexión con el caso: el taller tiene soldadura y esmerilado (fuentes de ignición) cerca de un tanque; la primera medida es controlar el combustible y la ignición, no el extintor.\nPregunta al grupo: ¿por qué el CO₂ es peligroso en un espacio confinado? (desplaza el oxígeno: puede convertir el espacio en una atmósfera deficiente).");

  // ============ 36. CLASES DE FUEGO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.8.2 · Clases de fuego"); title(s, "Cinco clases de fuego, cinco formas de atacarlo");
  const cf = [["A", "Sólidos comunes", "Madera, papel, viruta, plástico", "Agua, espuma, polvo químico seco", "Triángulo verde", "2E7D32", "tri"], ["B", "Líquidos inflamables", "Gasolina, aceite, solventes", "Polvo, CO₂, espuma · NO chorro de agua", "Cuadrado rojo", "C62828", "sq"], ["C", "Equipos eléctricos energizados", "Tableros, motores", "Polvo, CO₂ · NO agua ni espuma", "Círculo azul", "1F5FA8", "circle"], ["D", "Metales combustibles", "Magnesio, titanio, sodio, aluminio en polvo", "Agentes especiales (cloruro de sodio)", "Estrella verde", "2E7D32", "star"], ["K", "Aceites y grasas de cocina", "Freidoras industriales", "Solución de acetato de potasio", "—", P.coal, "none"]];
  cf.forEach(([l, t, e, ag, sym, col, sh], i) => {
    const y = 1.7 + i * 0.93;
    card(s, 0.6, y, 12.15, 0.82, i % 2 ? P.white : P.bone, 0.06);
    if (sh !== "none") {
      const shp = sh === "circle" ? pres.shapes.OVAL : sh === "tri" ? pres.shapes.ISOSCELES_TRIANGLE : sh === "star" ? pres.shapes.STAR_5_POINT : pres.shapes.RECTANGLE;
      s.addShape(shp, { x: 0.8, y: y + 0.11, w: 0.6, h: 0.6, fill: { color: col } });
      s.addText(l, { x: 0.8, y: y + 0.11 + (sh === "tri" ? 0.12 : 0), w: 0.6, h: 0.6, fontFace: HF, bold: true, fontSize: 16, color: P.white, align: "center", valign: "middle", margin: 0 });
    } else s.addText(l, { x: 0.8, y: y + 0.11, w: 0.6, h: 0.6, fontFace: HF, bold: true, fontSize: 22, color: P.navy, align: "center", valign: "middle", margin: 0 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, color: P.navy, breakLine: true } }, { text: e, options: { color: P.coal, fontSize: 10.5 } }], { x: 1.65, y, w: 4.3, h: 0.82, fontFace: BF, fontSize: 12.5, margin: 0, valign: "middle" });
    s.addText(ag, { x: 6.05, y, w: 4.6, h: 0.82, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "middle" });
    s.addText(sym, { x: 10.7, y, w: 1.9, h: 0.82, fontFace: BF, italic: true, fontSize: 11, color: "6B7686", margin: 0, valign: "middle" });
  });
  source(s, "Anexo 3 del AM MDT-2024-196, Art. 95 (clasificación y control de incendios) · referencia internacional: NFPA 10");
  footer(s);
  s.addNotes("Clasificación verificada en el Anexo 3 del AM MDT-2024-196, Art. 95: Clase A: materiales sólidos o combustibles ordinarios (viruta, papel, madera, basura, plástico); se representa con un triángulo verde; se controla con enfriamiento por agua o soluciones con alto porcentaje de agua (espumas) y polvo químico seco. Clase B: líquidos inflamables (gasolina, aceite, grasas, solventes); cuadrado rojo; polvo químico seco, CO₂, espumas, líquidos vaporizantes; NO usar agua en chorro. Clase C: equipos eléctricos energizados; círculo azul; agentes no conductores (polvo químico seco, CO₂, líquidos vaporizantes); NO usar espumas ni chorros de agua. Clase D: metales combustibles (magnesio, titanio, zirconio, sodio, potasio, litio, aluminio o zinc en polvo); estrella verde; agentes especiales a base de cloruro de sodio con aditivos, o polvos de grafito y coque; NO usar extintores comunes. Clase K: aceites y grasas de cocina; solución acuosa a base de acetato de potasio.\nPRECISIÓN: el material presentaba la clasificación como «NFPA 10». En Ecuador la clasificación de referencia es la del Anexo 3, Art. 95, que coincide en las letras con la NFPA 10. Los símbolos son los del Anexo 3 (en la NFPA la estrella de la Clase D es amarilla).\nPregunta 5 de la evaluación: Clase C, no usar agua ni espuma.");

  // ============ 37. EXTINTORES ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "6.8.3 · Extintores portátiles"); title(s, "El extintor correcto, visible y a mano");
  sub(s, "Anexo 3, Art. 94", 0.6, 1.7, 6.0);
  rows(s, [["Tipo", "Adecuado a la clase de fuego y a las especificaciones del fabricante"], ["Altura", "En soporte, a no más de 1,50 m desde la base del extintor"], ["Ubicación", "Donde es más probable el incendio, cerca de las salidas y junto a equipos de riesgo"], ["Acceso", "Visible, identificable y sin obstáculos"]], 0.6, 2.1, 6.0, 0.82, 1.3, 12, 0.1, P.white);
  sub(s, "Mantenimiento (referencia NFPA 10)", 6.95, 1.7, 5.8);
  const nf = [["Mensual", "Inspección visual: acceso, seguro, manómetro, daños"], ["Anual", "Mantenimiento por personal calificado"], ["5 / 12 años", "Prueba hidrostática: 5 (agua, CO₂) y 12 (polvo químico seco)"], ["Tras usarlo", "Recarga inmediata, aunque se haya usado poco"]];
  nf.forEach(([t, d], i) => {
    const y = 2.1 + i * 0.92;
    card(s, 6.95, y, 5.8, 0.82, i === 0 ? P.navy : P.white, 0.06);
    s.addText(t, { x: 7.15, y, w: 1.5, h: 0.82, fontFace: HF, bold: true, fontSize: 13, color: P.orange, margin: 0, valign: "middle" });
    s.addText(d, { x: 8.7, y, w: 3.95, h: 0.82, fontFace: BF, fontSize: 11.5, color: i === 0 ? P.white : P.coal, margin: 0, valign: "middle" });
  });
  card(s, 0.6, 5.9, 12.15, 0.6, P.orange, 0.08);
  s.addText("La cantidad y la capacidad de los extintores se definen según el riesgo del área y la norma aplicable.", { x: 0.85, y: 5.9, w: 11.7, h: 0.6, fontFace: BF, bold: true, fontSize: 13, color: P.navy, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Anexo 3 del AM MDT-2024-196, Art. 94 (verificado): tipos de extintor según el agente (agua, espuma, polvo, CO₂, hidrocarburos halogenados, específico para metales); etiqueta con composición y eficacia; ubicación según la normativa nacional o, en su ausencia, internacional; tipo adecuado a la clase de fuego; num. 5: «cuando no estén en un gabinete, se suspenderán en soportes o perchas empotradas o adosadas a la mampostería a una altura no superior a 1,50 metros, contados desde la base del extintor», en sitios visibles, identificables y accesibles; num. 6: sin obstáculos; num. 7: en las áreas con mayor probabilidad de incendio, próximos a las salidas y junto a equipos de especial riesgo (transformadores, calderos, motores, tableros).\nPRECISIÓN: el material daba la regla de altura de la NFPA 10 (parte superior a no más de 1,53 m para extintores de hasta 18 kg). En Ecuador rige el Anexo 3: no más de 1,50 m desde la base del extintor. Son criterios distintos; usa el del Anexo 3.\nReferencia NFPA 10 (material): inspección aproximadamente cada 30 días; mantenimiento anual; recarga después de cada uso; prueba hidrostática cada 5 años (agua, espuma, CO₂) y cada 12 años (polvo químico seco). Distancias máximas de recorrido: 75 pies (≈ 23 m) para Clase A y 30 o 50 pies (≈ 9 o 15 m) para Clase B según el riesgo.\nPara el caso: tres extintores ABC instalados hace 18 meses sin registro de inspección → falta de inspección mensual y de mantenimiento anual.\nSIN VERIFICAR: el reglamento de prevención de incendios del Cuerpo de Bomberos aplicable en cada cantón puede fijar requisitos adicionales (cantidad, capacidad); no se revisó en este material.");

  // ============ 38. PASS ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "6.8.4 · Técnica PASS"); title(s, "Cuatro pasos para usar un extintor", { color: P.white });
  const pass = [["P", "Halar", "el pasador de seguridad"], ["A", "Apuntar", "la boquilla a la BASE del fuego, no a las llamas"], ["S", "Apretar", "la palanca de descarga"], ["S", "Barrer", "de lado a lado en la base hasta extinguirlo"]];
  pass.forEach(([l, t, d], i) => {
    const x = 0.6 + i * 3.07;
    card(s, x, 1.75, 2.9, 3.3, i === 1 ? P.orange : P.coal);
    s.addText(l, { x: x + 0.25, y: 1.85, w: 1.2, h: 1.1, fontFace: HF, bold: true, fontSize: 60, color: i === 1 ? P.navy : P.orange, margin: 0 });
    s.addText([{ text: t, options: { bold: true, fontFace: HF, fontSize: 18, color: i === 1 ? P.navy : P.white, breakLine: true } }, { text: d, options: { color: i === 1 ? P.navy : P.gray } }], { x: x + 0.25, y: 3.05, w: 2.45, h: 1.9, fontFace: BF, fontSize: 13, margin: 0, valign: "top" });
  });
  s.addText("Pull · Aim · Squeeze · Sweep", { x: 0.6, y: 5.2, w: 12.15, h: 0.4, fontFace: QF, italic: true, fontSize: 16, color: P.gray, margin: 0, align: "center" });
  card(s, 0.6, 5.75, 12.15, 0.75, P.bone, 0.08);
  s.addText([{ text: "Antes de atacar: ", options: { bold: true, color: P.orange } }, { text: "dar la alarma, tener la salida a la espalda y saber cuándo retirarse. Si el fuego no se controla con el primer extintor, se evacúa.", options: { color: P.navy } }], { x: 0.85, y: 5.75, w: 11.7, h: 0.75, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  footer(s, true);
  s.addNotes("6.8.4 del material. PASS (en inglés: Pull, Aim, Squeeze, Sweep): halar el pasador; apuntar a la base del fuego; apretar la palanca; barrer de lado a lado en la base. Pregunta 9 de la evaluación: se apunta a la base del fuego, no a las llamas.\nPRECISIONES: el material daba «distancia de uso de 1,5 a 3 m», «descarga de 8 a 25 s» y «si no se extingue en 30 segundos, evacuar». Esas cifras dependen del modelo (la etiqueta del extintor indica el alcance y el tiempo de descarga) y la regla de los 30 segundos no tiene una fuente normativa verificada. Por eso la diapositiva da el criterio general: alarma primero, salida a la espalda y retirada si el primer extintor no controla el fuego.\nAnexo 3, Art. 96, num. 6: capacitar y entrenar a los trabajadores en el plan de control de incendios y evacuación.");

  // ============ 39. EVACUACIÓN Y SIMULACROS ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "6.8.6 · Evacuación y simulacros"); title(s, "Salir rápido exige preparar antes");
  card(s, 0.6, 1.7, 4.0, 4.8, P.navy);
  s.addImage({ data: ic.FaDoorOpenW, x: 0.9, y: 1.95, w: 0.6, h: 0.6 });
  s.addText("SALIDAS DE EMERGENCIA · ART. 97", { x: 0.9, y: 2.7, w: 3.5, h: 0.3, fontFace: HF, bold: true, fontSize: 10, color: P.orange, charSpacing: 2, margin: 0 });
  s.addText([{ text: "2,03 m", options: { bold: true, fontFace: HF, fontSize: 22, color: P.white } }, { text: "  de alto, mínimo", options: { color: P.gray, breakLine: true } }, { text: "0,90 m", options: { bold: true, fontFace: HF, fontSize: 22, color: P.white } }, { text: "  de ancho para 100 personas", options: { color: P.gray, breakLine: true } }, { text: "+ 0,60 m", options: { bold: true, fontFace: HF, fontSize: 22, color: P.white } }, { text: "  por cada 100 adicionales", options: { color: P.gray, breakLine: true } }, { text: "Abren hacia el exterior; nunca corredizas ni enrollables.", options: { color: "D6DCE4" } }], { x: 0.9, y: 3.05, w: 3.5, h: 3.3, fontFace: BF, fontSize: 12.5, margin: 0, valign: "top", paraSpaceAfter: 4 });
  sub(s, "Evacuación (Anexo 3, Art. 96)", 4.9, 1.7, 7.85);
  ["Inmediata, ordenada y continua", "Salidas señalizadas y libres de obstáculos", "Todo el personal conoce las salidas", "Ascensores y montacargas no son salidas", "Capacitación y entrenamiento en el plan"].forEach((t, i) => {
    const y = 2.1 + i * 0.45;
    s.addShape(pres.shapes.OVAL, { x: 4.9, y: y + 0.1, w: 0.2, h: 0.2, fill: { color: P.orange } });
    s.addText(t, { x: 5.25, y, w: 7.4, h: 0.4, fontFace: BF, fontSize: 12.5, color: P.coal, margin: 0, valign: "middle" });
  });
  card(s, 4.9, 4.5, 7.85, 2.0, P.orange);
  s.addText("Al menos un simulacro al año", { x: 5.15, y: 4.6, w: 7.4, h: 0.6, fontFace: HF, bold: true, fontSize: 20, color: P.navy, margin: 0, valign: "middle" });
  s.addText("El empleador elabora y ejecuta planes de emergencia y contingencia, con simulacros por lo menos una vez al año (AM MDT-2024-196, Art. 4, num. 8). El técnico de SHT los diseña y ejecuta (D.E. 255, Art. 28, num. 14).", { x: 5.15, y: 5.2, w: 7.4, h: 1.25, fontFace: BF, fontSize: 12, color: P.navy, margin: 0, valign: "top" });
  footer(s);
  s.addNotes("Anexo 3 del AM MDT-2024-196, verificado: Art. 96 (evacuación): inmediata, ordenada y continua; salidas señalizadas, conservadas y libres de obstáculos; todo el personal debe conocer las salidas; ascensores y montacargas no se consideran salidas; capacitar y entrenar en el plan de control de incendios y evacuación. Art. 97 (salidas de emergencia): abren en sentido de evacuación, hacia el exterior, nunca corredizas ni enrollables; altura mínima de 2,03 m y anchura mínima de 0,9 m para 100 personas, con 60 cm adicionales por cada 100 personas más.\nSimulacros: AM MDT-2024-196, Art. 4, num. 8 (verificado): elaborar y ejecutar planes de emergencia y contingencia frente a amenazas naturales y riesgos antrópicos, con simulacros por lo menos una vez al año. D.E. 255, Art. 28, num. 14: el técnico de seguridad e higiene del trabajo diseña y ejecuta los planes de emergencia y la ejecución de simulacros, en coordinación con el servicio de salud. El Anexo 3 repite la frecuencia anual para excavaciones subterráneas (Art. 128) y transporte (Art. 139). Pregunta 10 de la evaluación.\nRETIRADO DE LA DIAPOSITIVA: «rutas de evacuación de mínimo 1,2 m de ancho» (sin fuente verificada en la norma ecuatoriana revisada). Sistemas fijos (6.8.5 del material: detectores de humo, de calor, rociadores, agentes limpios): menciónalos de forma general; su diseño corresponde a normas específicas (NFPA 72, NFPA 13) y al reglamento de bomberos aplicable, que no se verificó aquí.\nDocumentar cada simulacro: tiempo de evacuación, participantes y lecciones aprendidas.");

  // ============ 40. COMPARATIVA ============
  s = pres.addSlide(); bg(s, P.bone);
  kicker(s, "Comparativa normativa"); title(s, "Ecuador frente a OSHA, ISO y NFPA");
  tbl(s, ["Tema", "Ecuador (D.E. 255 · Anexo 3 del AM 196)", "Referentes internacionales"], [
    ["Trabajo en altura", "Más de 1,80 m (Anexo 3, Art. 3); permiso especial (Arts. 113, 118 y 119)", "OSHA: 6 pies en construcción (1926.501) y 4 pies en industria general (1910.28)"],
    ["Espacios confinados", "Tipo I y Tipo II (Art. 120); vigía y plan de rescate (Art. 121)", "OSHA 1910.146: espacio que requiere permiso"],
    ["Control de energías", "Bloqueo y etiquetado (Art. 121 num. 12; Arts. 85, 88 y 132)", "OSHA 1910.147: programa escrito e inspección anual"],
    ["EPP", "Sin costo alguno (D.E. 255, Art. 56); Anexo 3, Arts. 140–143", "OSHA 1910.132: evaluación de peligros para seleccionar EPP"],
    ["Incendios", "Clases y extintores (Arts. 94 y 95); salidas (Art. 97); simulacro anual (AM 196, Art. 4)", "NFPA 10: extintores · NFPA 101: código de seguridad humana"]],
    { y: 1.7, colW: [2.3, 5.25, 4.6], rowH: [0.45, 0.85, 0.7, 0.7, 0.7, 0.85], fs: 11.5 });
  footer(s);
  s.addNotes("Tabla comparativa del material, corregida:\nTrabajo en altura: el material ponía «Art. 15 D.E. 255» y «umbral 1,8 m» en ambas columnas. En Ecuador: Anexo 3, Art. 3, num. 34 (más de 1,80 m) y Arts. 113, 118 y 119. En OSHA: 1926.501(b)(1) para construcción (6 pies) y 1910.28(b)(1) para industria general (4 pies); el material citaba 1926.502 y 1910.23, que no son las que fijan el umbral.\nEspacios confinados: Anexo 3, Arts. 120 y 121 (no «Anexo 3 del D.E. 255»: el Anexo 3 forma parte del AM MDT-2024-196, que desarrolla el D.E. 255).\nLOTO: el material decía «Art. 15 D.E. 255»; la base está en el Anexo 3 (ver diapositiva de LOTO).\nEPP: D.E. 255, Art. 56 y Anexo 3, Arts. 140 a 143 (no el Art. 15). OSHA 1910.132(d): el empleador evalúa los peligros del lugar de trabajo para seleccionar el EPP.\nSeñalización: D.E. 255, Art. 57; lista de verificación del AM 196 con NTE INEN-ISO 3864-1; OSHA 1910.145.\nIncendios: Anexo 3, Arts. 91 a 97; NFPA 10 y NFPA 101 como referencias técnicas.\nCódigo del Trabajo: el material lo mencionaba en la columna de Ecuador sin artículos concretos; no se verificaron artículos del Código del Trabajo para este módulo, por eso no se citan.");

  // ============ 41. CASO ============
  s = pres.addSlide(); bg(s, P.white);
  kicker(s, "Actividad práctica · 40 min"); title(s, "Caso: auditoría del taller de Industrias del Litoral S.A.", { w: 12.15, size: 26 });
  s.addImage({ data: ph.caseImg, x: 0.6, y: 1.6, w: 4.6, h: 3.45 });
  credit(s, AI, 0.6, 4.8, 4.6);
  const ctx = [["40", "trabajadores; línea con partes móviles"], ["2 m", "de profundidad: tanque subterráneo con escotilla"], ["1", "mantenimiento eléctrico y neumático esta semana"], ["3", "extintores ABC de 10 lb, 18 meses sin inspección"]];
  ctx.forEach(([v, t], i) => {
    const y = 5.2 + i * 0.34;
    s.addText([{ text: v + "  ", options: { bold: true, color: P.orange, fontFace: HF } }, { text: t, options: { color: P.coal } }], { x: 0.6, y, w: 4.6, h: 0.32, fontFace: BF, fontSize: 10.5, margin: 0, valign: "middle" });
  });
  const qs = ["¿Qué actividades son trabajos especiales? Para cada una: tipo de permiso, quién lo emite, controles previos y EPP (Anexo 3, Arts. 113 y 121).", "Describe paso a paso el LOTO para el mantenimiento de la línea: energías a controlar, puntos de aislamiento y dispositivos.", "Arma una lista de verificación de 5 puntos para la señalización y 5 para los extintores. ¿Hay que darles mantenimiento? ¿Por qué?", "Completa una tabla de incumplimientos: hallazgo, norma infringida y medida correctiva inmediata."];
  qs.forEach((q, i) => {
    const y = 1.6 + i * 1.13;
    card(s, 5.5, y, 7.25, 1.0, i % 2 ? P.white : P.bone, 0.08);
    badge(s, String(i + 1), 5.7, y + 0.23, 0.55, P.orange, P.navy, 15);
    s.addText(q, { x: 6.45, y, w: 6.15, h: 1.0, fontFace: BF, fontSize: 11.5, color: P.navy, margin: 0, valign: "middle" });
  });
  card(s, 5.5, 6.15, 7.25, 0.5, P.navy, 0.08);
  s.addText([{ text: "Entrega: ", options: { bold: true, color: P.orange } }, { text: "máx. 3 páginas · normativa 40 % · completitud 30 % · aplicabilidad 30 %", options: { color: P.white } }], { x: 5.7, y: 6.15, w: 6.9, h: 0.5, fontFace: BF, fontSize: 11.5, margin: 0, valign: "middle" });
  footer(s);
  s.addNotes("Tiempo en esta sesión: 25 min de trabajo en grupos + 15 min de puesta en común. La entrega escrita (máximo 3 páginas) queda como tarea.\nContexto (actividad práctica del material; la empresa es ficticia: Industrias del Litoral S.A.): eres el técnico de SST de una empresa de manufactura con 40 trabajadores. La planta tiene una línea de producción con maquinaria con partes móviles; un tanque de almacenamiento subterráneo de 2 m de profundidad con acceso por escotilla (vacío actualmente); trabajos de mantenimiento eléctrico programados para esta semana; soldadura y esmerilado en el taller, y 3 extintores ABC de 10 lb instalados hace 18 meses sin registro de inspección.\nPISTAS PARA LA PUESTA EN COMÚN (no las proyectes; guía la discusión): 1) Trabajos especiales: ingreso al tanque (espacio confinado; clasificarlo: si hubo combustibles o puede haber atmósfera peligrosa, Tipo II con plan de rescate escrito); soldadura y esmerilado (trabajo en caliente); mantenimiento eléctrico (trabajo eléctrico). El permiso lo emite el empleador a través del técnico de SHT, con evaluación in situ firmada por todos, y dura como máximo una jornada (Anexo 3, Arts. 113 y 114). Si se suelda dentro del tanque, se combinan permisos: espacio confinado + caliente. 2) LOTO: energía eléctrica (seccionador), neumática (válvula y purga), mecánica y gravitacional (calzos); un candado por trabajador; verificar energía cero. 3) Extintores: 18 meses sin inspección incumple la inspección mensual y el mantenimiento anual de referencia (NFPA 10) y el control de ubicación y acceso del Anexo 3, Art. 94; deben revisarse por personal calificado y recargarse si el manómetro o el peso lo indican. Señalización: D.E. 255, Art. 57; NTE INEN-ISO 3864-1. 4) Tabla: cada hallazgo con su artículo verificado (D.E. 255, Arts. 49, 56, 57, 58; Anexo 3, Arts. 69, 94, 113, 120, 121).");

  // ============ 42. PUNTOS CLAVE ============
  s = pres.addSlide(); bg(s, P.navy);
  kicker(s, "Puntos clave"); title(s, "Lo que te llevas hoy", { color: P.white });
  const keys = ["Los accidentes tienen causas: la raíz suele estar en el sistema de gestión", "Jerarquía del Art. 49: el EPP es el último nivel", "Trabajo especial sin permiso del técnico de SHT no empieza", "Altura: más de 1,80 m; calcula la distancia libre de caída", "Espacio confinado Tipo II: vigía y rescate escrito. Nunca entres a rescatar sin protocolo", "LOTO: un candado por persona y verificación de energía cero"];
  keys.forEach((t, i) => {
    const col = i % 3, row = Math.floor(i / 3), x = 0.6 + col * 4.1, y = 1.85 + row * 2.3;
    card(s, x, y, 3.85, 2.05, i === 3 ? P.bone : P.coal);
    s.addText(String(i + 1).padStart(2, "0"), { x: x + 0.3, y: y + 0.2, w: 1.2, h: 0.55, fontFace: HF, bold: true, fontSize: 22, color: P.orange, margin: 0 });
    s.addText(t, { x: x + 0.3, y: y + 0.8, w: 3.3, h: 1.15, fontFace: HF, bold: true, fontSize: 13.5, color: i === 3 ? P.navy : P.white, margin: 0, valign: "top" });
  });
  footer(s, true);
  s.addNotes("Resumen del material, corregido: 1) Causalidad: los accidentes no son casuales; la causa raíz casi siempre está en el sistema de gestión. 2) Jerarquía de controles (D.E. 255, Art. 49): el EPP (control sobre el trabajador) es el último recurso. 3) Trabajos especiales (D.E. 255, Art. 58; Anexo 3, Arts. 110 a 115): permiso emitido a través del técnico de SHT, evaluación in situ firmada, máximo una jornada. 4) Trabajo en altura: más de 1,80 m (Anexo 3, Art. 3); protección colectiva primero; calcular la distancia libre de caída; el síndrome de suspensión es una emergencia médica. 5) Espacios confinados: Tipo I y II (Art. 120); vigía siempre; plan de rescate escrito en el Tipo II (Art. 121); NIOSH (1986): más del 60 % de las víctimas fueron rescatistas potenciales. 6) LOTO: un candado por trabajador, verificar energía cero. Además: clases de fuego del Anexo 3, Art. 95 (C: no agua ni espuma); EPP sin costo alguno (D.E. 255, Art. 56); simulacro al menos una vez al año (AM MDT-2024-196, Art. 4, num. 8); la señalización complementa, nunca sustituye, a los controles.\nCierre del bloque: pide a cada participante una acción concreta que aplicará en su lugar de trabajo esta semana.");

  // ============ 43. CIERRE ============
  s = pres.addSlide(); bg(s, P.navy);
  s.addImage({ data: img.logo, x: 5.92, y: 0.8, w: 1.5, h: 1.5 });
  s.addText("¡Módulo 6 completado!", { x: 0.6, y: 2.6, w: 12.13, h: 0.9, fontFace: HF, bold: true, fontSize: 40, color: P.white, align: "center", margin: 0 });
  s.addText("Seguridad en el trabajo", { x: 0.6, y: 3.5, w: 12.13, h: 0.5, fontFace: QF, italic: true, fontSize: 20, color: P.gray, align: "center", margin: 0 });
  s.addShape(pres.shapes.RECTANGLE, { x: 6.07, y: 4.25, w: 1.2, h: 0.08, fill: { color: P.orange } });
  const next = [["FaPenFancy", "Evaluación", "10 preguntas · mínimo 7/10"], ["FaFlagCheckered", "Próximo módulo", "Módulo 7"]];
  next.forEach(([k, t, d], i) => {
    const x = 3.2 + i * 3.7;
    card(s, x, 4.65, 3.3, 1.3, P.coal);
    s.addImage({ data: ic[k], x: x + 0.3, y: 4.95, w: 0.65, h: 0.65 });
    s.addText([{ text: t, options: { bold: true, color: P.white, fontFace: HF, breakLine: true } }, { text: d, options: { color: P.gray } }], { x: x + 1.15, y: 4.65, w: 2.05, h: 1.3, fontFace: BF, fontSize: 13, margin: 0, valign: "middle" });
  });
  s.addText("Ing. Héctor Clavijo Ayala  ·  #HablemosClarodeSST", { x: 0.6, y: 6.6, w: 12.13, h: 0.4, fontFace: BF, fontSize: 12, color: P.orange, align: "center", margin: 0 });
  n++;
  s.addNotes("Referencias del módulo. Normativa ecuatoriana: D.E. 255 (2024), Reglamento de Seguridad y Salud en el Trabajo (Arts. 3, 28, 49, 50, 55 a 58); AM MDT-2024-196 (Art. 4) y su Anexo 3, Norma Técnica en Seguridad e Higiene del Trabajo (Arts. 3, 50, 59, 60, 66, 69 a 72, 77, 78, 94 a 97, 110 a 115, 118 a 121, 140 a 143); lista de verificación del AM 196 (NTE INEN-ISO 3864-1); IESS, Resolución CD 513 (Arts. 6, 11, 12, 44 y 45). Normativa internacional: ISO 45001:2018; OSHA 29 CFR 1910.28, 1910.132, 1910.145, 1910.146, 1910.147, 1910.212, 1926.501 y 1926.502; NFPA 10 y NFPA 101. Bibliografía técnica: Heinrich (1931), Industrial Accident Prevention; Bird y Germain (1985), Practical Loss Control Leadership; Reason (1990), Human Error; NIOSH (1986), Preventing Occupational Fatalities in Confined Spaces.\nRecuerda a los participantes: la evaluación se rinde en la plataforma (10 preguntas, mínimo 7/10) y la entrega del caso es de máximo 3 páginas. El certificado del curso es propio y no está avalado por el Ministerio del Trabajo.");

  require("fs").writeFileSync("dividers.json", JSON.stringify(dividers));
  await pres.writeFile({ fileName: "Modulo_06_Seguridad_en_el_trabajo.pptx" });
  console.log("OK", n, "slides");
})().catch((e) => { console.error(e); process.exit(1); });
