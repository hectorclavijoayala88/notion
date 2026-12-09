# Generador de presentaciones — Fundamentos de SST

Modelo visual aprobado como prueba en el Módulo 1 (marca #HablemosClarodeSST).

- `art.js`: ilustraciones vectoriales planas (paleta de marca).
- `build_m1.js`: arma el PPTX del Módulo 1 (PptxGenJS). Copiar como `build_mN.js` para cada módulo.
- `transitions.py`: agrega transiciones (fundido; empuje en los divisores de sección).

Requisitos: `npm i pptxgenjs react react-dom react-icons sharp` y las fuentes Montserrat, Inter y Playfair Display.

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
- Por ahora reutiliza imágenes C3–C7 del M1; pendiente reemplazarlas por imágenes propias del tema.
