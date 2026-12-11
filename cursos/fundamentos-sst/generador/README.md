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

## Módulo 4 — Higiene industrial (3 h)

- `build_m4.js`: 36 diapositivas (v2: en el bloque 01 cada concepto —dB, dB(A), lux, ppm y mg/m³, TWA, TLV/PEL/VLA, tipos de TLV, LEL, WBGT, m/s² A(8) y fracciones— tiene su diapositiva con «¿Qué es?» y «¿Cómo se mide?», más una referencia rápida) (agenda de 180 min, rompehielos, dinámicas y pausa en las notas del orador; caso de 45 min y evaluación en la plataforma).
- `img/canva/H1…H6.png`: imágenes propias generadas con IA en Canva (portada, divisores 01–04 y caso). `H4_div.png` es el recorte de H4 para el divisor 03.
