# Generador de presentaciones — Fundamentos de SST

Modelo visual aprobado como prueba en el Módulo 1 (marca #HablemosClarodeSST).

- `art.js`: ilustraciones vectoriales planas (paleta de marca).
- `build_m1.js`: arma el PPTX del Módulo 1 (PptxGenJS). Copiar como `build_mN.js` para cada módulo.
- `transitions.py`: agrega transiciones (fundido; empuje en los divisores de sección).

Requisitos: `npm i pptxgenjs react react-dom react-icons sharp` y las fuentes Montserrat y Playfair Display.

**Tipografía:** títulos y cuerpo en Montserrat; citas en Playfair Display. Se dejó de usar Inter en el cuerpo porque, si no está instalada en el equipo, PowerPoint la sustituye por otra fuente y el texto ajustado se descuadra (palabras repetidas al saltar de línea).

```
node build_m1.js
python3 transitions.py Modulo_01_Fundamentos_SST.pptx M1_final.pptx
```

## Versión 2 (fotos realistas)

- `img/canva/C1…C9.png`: imágenes referenciales generadas con IA en Canva (se rotulan así en cada diapositiva).
- `img/wiki/`: fotos históricas de dominio público (Wikimedia Commons): retrato de Ramazzini (grabado, 1717) y fotos de Lewis W. Hine (1908 y 1910).
- Las ilustraciones vectoriales de `art.js` quedan solo para los diagramas (pirámides, dominó, iceberg).

## Versión 4 (vigente): dinámicas en las notas del orador

- Se mantienen 32 diapositivas. La agenda de 4 h, el rompehielos, las 3 actividades de 10 min y las 2 pausas activas van en las notas del orador (diapositivas 2, 3, 11, 14, 17, 21, 24 y 30), no en pantalla.
- `build_m1.js` guarda `dividers.json` con las diapositivas de sección; `transitions.py` lo lee para aplicar el efecto de empuje.

## Módulo 2 — Marco normativo (5 h)

- `build_m2.js`: 33 diapositivas, mismo modelo del M1 (agenda de 5 h, dinámicas y pausas en las notas del orador).
- `img/canva/N1…N5.png`: imágenes propias del M2 generadas con IA en Canva (portada, divisores 01–03 y caso). `N3_div.png` es el recorte de N3 para el divisor. El divisor 04 usa C5 del M1.

## Módulo 3 — Peligros y riesgos (5 h)

- `build_m3.js`: 31 diapositivas (agenda, dinámicas, ejemplo guiado de la matriz y pausas en las notas del orador).
- v2: imágenes propias R1…R6 generadas con IA en Canva (`R3_div.png` es el recorte de R3 para el divisor 02).
- `transitions.py` ahora se detiene si encuentra medidas negativas (causa del aviso de reparación de PowerPoint en el M2).
- v3 (41 diapositivas): los bloques 3.1 y 3.2 usan la plantilla de concepto del M4 y el M5. Hay una diapositiva para cada concepto (peligro, riesgo, factor de riesgo, daño) y para cada una de las seis categorías del D.E. 255 (Arts. 41–46). Las definiciones son textuales del D.E. 255, Art. 3 (nums. 21, 30, 41 y 51). Se corrigieron: la definición de peligro (la del material era de OHSAS 18001), la lista de agentes físicos (humedad relativa sí, presión atmosférica no) y la equivalencia «de seguridad = mecánicos» (el Art. 44 tiene cuatro clases). Los artículos del Anexo 3 por categoría se verificaron en el texto oficial.

## Módulo 4 — Higiene industrial (3 h)

- `build_m4.js`: 36 diapositivas (v2: en el bloque 01 cada concepto —dB, dB(A), lux, ppm y mg/m³, TWA, TLV/PEL/VLA, tipos de TLV, LEL, WBGT, m/s² A(8) y fracciones— tiene su diapositiva con «¿Qué es?» y «¿Cómo se mide?», más una referencia rápida) (agenda de 180 min, rompehielos, dinámicas y pausa en las notas del orador; caso de 45 min y evaluación en la plataforma).
- `img/canva/H1…H6.png`: imágenes propias generadas con IA en Canva (portada, divisores 01–04 y caso). `H4_div.png` es el recorte de H4 para el divisor 03.

## Módulo 5 — Ergonomía y factores psicosociales

- Generador: `build_m5.js` (42 diapositivas). Imágenes `img/canva/E1.png` a `E6.png` (Canva, referenciales con IA).
- Estructura: portada, ruta + agenda (4 h) en notas, objetivos; 01 Conceptos y escalas (MET, Borg, RULA, REBA, RWL, LI, TME, CoPsoQ, burnout, NTP + referencia rápida); 02 Ergonomía; 03 Factores psicosociales; 04 Intervención; caso Industrias del Litoral S.A. (40 min); puntos clave; cierre.
- Correcciones al material, verificadas en el D.E. 255, su Anexo 3 y la CD 513 (PDF en Drive) y en fuentes del INSST: NTP 703 (CoPsoQ) vs. NTP 926 (F-PSICO); CoPsoQ-istas21 v2 en 6 grupos; Anexo 3 Arts. 20–22 y 28; jerarquía "control sobre el trabajador" (D.E. 255, Art. 49); cifra ×15 acotada a Silverstein y col. (1987); WBGT sin cifras; MET del Compendio 2024; Total Worker Health (NIOSH); ISO 45001 6.1.2.1; CD 513 Primer Anexo 2.3 y 2.4. Detalle en las notas del orador.

## Módulo 6 — Seguridad en el trabajo

- Generador: `build_m6.js` (43 diapositivas). Imágenes `img/canva/S1.png` a `S6.png` (Canva, referenciales con IA).
- Estructura: portada, ruta + agenda (4 h) en notas, objetivos; 01 Accidentes y su prevención (AT, incidente/casi-accidente/evento centinela, EP, Heinrich, Bird, Reason, causas, jerarquía del Art. 49); 02 Señalización y equipos (colores y formas, función de la señal, resguardos, herramientas, escaleras, amoladora); 03 Trabajos especiales (lista y permiso, altura, sistemas anticaídas, distancia libre de caída, síndrome de suspensión, espacios confinados Tipo I/II, atmósfera, medidas, LOTO y su base normativa); 04 EPP e incendios (EPP, selección, tetraedro, clases de fuego, extintores, PASS, evacuación y simulacros); comparativa; caso Industrias del Litoral S.A. (40 min); puntos clave; cierre.
- Correcciones al material, verificadas en el D.E. 255, el Anexo 3 del AM MDT-2024-196, el AM 196 y la CD 513: el Art. 15 no trata EPP, LOTO ni señalización (jerarquía en el Art. 49, EPP «sin costo alguno» en el Art. 56, señalización en el Art. 57, trabajos especiales en el Art. 58); se retiró la cita inexistente «velando por su uso efectivo»; EP «que producen o no incapacidad laboral»; altura «superior a 1,80 m» (Anexo 3, Art. 3); permiso emitido a través del técnico de SHT, máximo una jornada y no renovable (Arts. 113–114); espacios confinados Tipo I/II (Art. 120) en lugar de la clasificación OSHA; LOTO en el Anexo 3 (Art. 121 num. 12, entre otros); clases de fuego y extintores (Arts. 94–95); salidas de emergencia (Art. 97); señalización con NTE INEN-ISO 3864-1 (no ISO 7010); umbrales OSHA corregidos (1926.501 y 1910.28); capacitación LOTO no es anual (la inspección sí); valores de anclaje atribuidos a OSHA, no a ISO 45001; vida útil del EPP según el fabricante; 60 % de rescatistas atribuido a NIOSH (1986); se retiraron L²/2000, purga de 10 min, inspección mensual de señales, regla de 30 s, «INEN ISO 3873», «TRA» y «Norma Técnica Peruana». Detalle en las notas del orador.

## Módulo 7 — Medicina del trabajo

- Generador: `build_m7.js` (44 diapositivas). Imágenes `img/canva/M1.png` a `M6.png` (Canva, referenciales con IA).
- Estructura: portada, ruta + agenda (4 h) en notas, objetivos; 01 Vigilancia de la salud (concepto, cuatro niveles de prevención, medicina del trabajo vs. asistencial, base normativa, cuatro momentos de la evaluación, FEMO, principios, pruebas dirigidas, comparativa con OSHA/ISO, historia clínica, vigilancia epidemiológica); 02 Enfermedad profesional y aptitud (definición literal CD 513 Art. 6, EP vs. EC, listado legal, grandes grupos, calificación ante el IESS, incapacidades y prestaciones, cuatro categorías del FEMO, limitaciones); 03 Primeros auxilios y salud mental (PAS, cadena de supervivencia AHA 2025, BLS, qué sí/qué no, botiquín, estrés, burnout, abordaje); 04 Indicadores (reactivos vs. proactivos, IF, IG con tabla de días de cargo, TR y ejemplo, ausentismo e II, TRIR/DART); comparativa; caso Industrias del Litoral S.A. (45 trabajadores, 90.000 h; 40 min); puntos clave; cierre.
- Correcciones al material, verificadas en el D.E. 255 (Arts. 15 y 70), el AM 196 (Art. 4 num. 12, Art. 6 num. 11, Arts. 19–20) y la CD 513 (Arts. 6, 19–25, 30, 32, 34, 45, 56, 57): EP como «afecciones crónicas» (no «aguda o crónica»); N.º de lesiones del IF incluye enfermedades profesionales con más de una jornada de atención; los días de cargo del IG son obligatorios en Ecuador; se retiró la cifra sin fuente sobre el predominio de los TME; el programa psicosocial se ancla en el AM 196 (Art. 19 lit. e, Art. 20); cadena de supervivencia actualizada a la AHA 2025 (seis eslabones); fila de hemorragia corregida; «IA» pasa a «II» como índice referencial; caso cambiado de AgroSur S.A. a Industrias del Litoral S.A. Sin recotejar en esta edición: texto del AM 00025-2025 (FEMO), valores de RCP de la AHA 2025 y tiempo de enfriamiento de quemaduras. Detalle en las notas del orador.

## Módulo 8 — Investigación de incidentes y accidentes

- Generador: `build_m8.js` (44 diapositivas). Imágenes `img/canva/I1.png` a `I6.png` (Canva, referenciales con IA).
- Estructura: portada, ruta + agenda (4 h) en notas, objetivos; 01 Conceptos y marco legal (incidente/accidente/casi-accidente, pirámide, comparación, AT literal CD 513 Art. 11 y eventos del Art. 12, clasificación, aviso al IESS Arts. 43–46, qué investiga el IESS según el Tercer Anexo, quién debe investigar, lista de verificación del MDT, incapacidades, Ecuador vs. OSHA); 02 Modelo causal (causalidad de pérdidas, equivalencias Bird/IESS, actos y condiciones, factores personales y del trabajo, la trampa de la causa inmediata, fallas activas y latentes, error humano); 03 Metodologías (queso suizo, categorías y pasos de ICAM, PEEPO, evidencia, 5 Por Qué, comparación con ICAM, árbol de causas, Ishikawa 6M, elección de herramienta); 04 Informe y acciones (estructura, errores, entrevista, correctiva vs. preventiva, jerarquía D.E. 255 Art. 49, verificación de eficacia e indicadores); caso Industrias del Litoral S.A. (caída en la zona de descarga; 40 min); puntos clave; cierre.
- Correcciones al material, verificadas en la CD 513 (Arts. 11–13, 43–47 y Tercer Anexo), el D.E. 255 (Art. 15 num. 8, Art. 28 num. 3, Art. 49) y el AM 196 (Art. 4 nums. 2, 7 y 21; Art. 6 num. 4; Arts. 17–19; Anexo 1): se quitó «(hábiles)» del término de aviso; el aviso de accidente va al IESS, no al SUT; los Anexos 1–3 son del AM 196, no del D.E. 255; la jerarquía de controles está en el D.E. 255, Art. 49 (quinto nivel: «control sobre el trabajador»); la obligación de investigar se cita con numeral; la definición del Art. 11 se cita literal (sin «por cuenta ajena»); IF/IG alineados con la CD 513, Art. 57; se añadió la terminología del IESS (causas directas, indirectas y básicas) y su sugerencia del árbol de causas. Sin verificar: texto de la Decisión 584 (solo se cita como referencia).

### Módulo 2 — versión 2

- 43 diapositivas (antes 33). Se añadió la plantilla `concept()` (igual que M3–M5) y 11 diapositivas de concepto: Anexos 1, 2 y 3; responsables de SST (D.E. 255, Arts. 18–21); organismos paritarios (Arts. 30–34, con el caso de 10 trabajadores); AT (CD 513, Art. 11), EP (Art. 6), IT (Arts. 20–25), IPP (Arts. 28–32), IPT (Arts. 33–35) e IPA (Arts. 36–39). La tabla de prestaciones queda como referencia rápida.
- Correcciones verificadas en los textos: EP «que producen o no incapacidad laboral»; tope de la IPP con dos cifras (Art. 32: 100 SBU; Disposición Final Segunda: 50 SBU); derogatoria con la salvedad de las Transitorias Décima Segunda y Décima Tercera; avisos e índices son trámites del IESS, no registros del SUT; se retiraron FEMO y «Sistema de Gestión del IESS» (la CD 513 derogó el SART); los Anexos 1–3 se citan como expedidos con el AM MDT-2024-196 en desarrollo del D.E. 255; caso renombrado a Industrias del Litoral S.A.

## PDF del alumno (desde Notion)

`generador/pdf/` convierte el contenido de cada página de Notion en el PDF del alumno:

1. Guardar el texto devuelto por `notion-fetch` como `mN.md` y el banner como `banner_m0N.png`.
2. `python3 conv.py N` → `mN.html` (quita el bloque del PDF antiguo, las respuestas del instructor y las notas internas de verificación).
3. `node render.js N` → `mN.pdf` (Chromium/Playwright, A4, pie con número de página).

Los PDF generados están en `pdf_alumno/`.
