# Gerador do mapa de Diamond

Fora do build do site (dependências próprias: `npm i simplex-noise@4 alea d3-contour pngjs playwright` numa pasta à parte).

1. `node gen.mjs src/data/canon.js out diamond-1` → esboço (SVG/PNG), coordenadas (`diamond-diamond-1.json`) e a grade do relevo.
2. `node pintar.mjs out/grade-diamond-1.json out/pintado base` → arte pintada sem nomes de lugar (`base.html`); a captura em 2x vira `public/img/mapa-vivo/diamond.webp`.
3. `node exportar.mjs out/diamond-diamond-1.json <bot>/build src/data/mapa-vivo.js` → junta as coordenadas com o cânone do bot (territórios, clima, estradas, patentes).

Trocar a arte por uma pintada à mão: mantenha 1600×1000 (16:10) e as mesmas posições, e troque só os .webp.
