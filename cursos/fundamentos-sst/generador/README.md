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
