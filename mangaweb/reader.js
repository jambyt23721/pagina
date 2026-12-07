// mangaweb/reader.js - Lector integrado optimizado para cómic japonés (Der -> Izq / Vertical)

(function () {
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function wrapLines(text, maxChars) {
    const words = String(text || '').split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      if ((current + ' ' + w).trim().length <= maxChars) {
        current = (current + ' ' + w).trim();
      } else {
        if (current) lines.push(current);
        current = w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function renderBubbleText(lines, x, y, lineHeight = 20, size = 15) {
    const startY = y - ((lines.length - 1) * lineHeight) / 2;
    return lines
      .map(
        (l, idx) =>
          `<text x="${x}" y="${startY + idx * lineHeight}" fill="#0a0a0a" font-family="'Inter', sans-serif" font-size="${size}" font-weight="700" text-anchor="middle">${esc(l)}</text>`
      )
      .join('');
  }

  function getChapterDialogue(series, chapterNum, lang) {
    const chapTitle = lang === 'es' ? series.chapterTitleEs : series.chapterTitleEn;
    const isAction = series.genres.includes('Acción');
    const isComedy = series.genres.includes('Comedia');
    const isRomance = series.genres.includes('Romance');

    if (lang === 'es') {
      if (isRomance) {
        return {
          c1: `“¿Recuerdas la promesa que hicimos en el gimnasio al terminar el entrenamiento?”`,
          c2: `“No pienso rendirme antes de los Nacionales... ni tampoco contigo.”`,
          c3: `¡Ese día, el sonido del balón marcó el inicio de todo!`,
          c4: `“Incluso si el camino se vuelve incierto... caminaré a tu lado.”`,
          sfx1: 'ドキドキ...',
          sfx2: 'バッ!!',
          endSub: `Próximo capítulo de ${series.title} · ${series.scheduleEs}`
        };
      }
      if (isComedy && !isAction) {
        return {
          c1: `“¿En serio acaba de ocurrir eso en mitad de la clase? ¡Nadie puede enterarse!”`,
          c2: `“¡Cálmate! Si actuamos con normalidad nadie sospechará nada...”`,
          c3: `¡Un giro inesperado rompe por completo la rutina del día!`,
          c4: `“¡Espera un segundo! ¡Ese no era el plan de hoy!”`,
          sfx1: 'ドタバタ!',
          sfx2: 'ガーン!!',
          endSub: `Próximo capítulo de ${series.title} · ${series.scheduleEs}`
        };
      }
      return {
        c1: `“El enemigo ha cruzado el perímetro en ${chapTitle}. ¡Todos en posición!”`,
        c2: `“No subestimes el poder que hemos heredado en este mundo.”`,
        c3: `¡Una presión abrumadora desgarra la atmósfera en mil pedazos!`,
        c4: `“Capítulo #${String(chapterNum).padStart(3, '0')}: ¡Este golpe decidirá nuestro destino!”`,
        sfx1: 'ゴゴゴゴ...',
        sfx2: 'ドガァァン!!',
        endSub: `Próximo capítulo de ${series.title} · ${series.scheduleEs}`
      };
    } else {
      if (isRomance) {
        return {
          c1: `"Do you still remember the promise we made inside the gym after practice?"`,
          c2: `"I have zero intention of losing before Nationals... or giving up on you."`,
          c3: `That single rally changed the rhythm of everything between us!`,
          c4: `"No matter how steep the court gets, I’ll keep pushing right beside you."`,
          sfx1: 'THUMP...',
          sfx2: 'SWISH!!',
          endSub: `Next chapter of ${series.title} · ${series.scheduleEn}`
        };
      }
      return {
        c1: `"They breached the inner perimeter in ${chapTitle}. Ready your stance!"`,
        c2: `"Do not underestimate the resolve forged through every battle!"`,
        c3: `An overwhelming surge of energy shatters the stillness in a flash!`,
        c4: `"Chapter #${String(chapterNum).padStart(3, '0')}: This single strike seals our fate!"`,
        sfx1: 'RUMBLE...',
        sfx2: 'KRAAAK!!',
        endSub: `Next chapter of ${series.title} · ${series.scheduleEn}`
      };
    }
  }

  window.createMangaPageSvg = function createMangaPageSvg(series, chapterNum, pageIndex, totalPages, lang) {
    const chapNumStr = `#${String(chapterNum).padStart(3, '0')}`;
    const chapTitle = lang === 'es' ? series.chapterTitleEs : series.chapterTitleEn;
    const dialog = getChapterDialogue(series, chapterNum, lang);

    let innerContent = '';

    if (pageIndex === 0) {
      // Página 1: Portadilla estilo Weekly Shonen Jump
      const titleLines = wrapLines(series.title.toUpperCase(), 18);
      innerContent = `
        <rect x="28" y="28" width="744" height="1104" fill="#fafafa" stroke="#111111" stroke-width="6"/>
        <rect x="44" y="44" width="712" height="1072" fill="url(#toneDots)" opacity="0.25"/>
        <!-- Líneas cinéticas convergentes -->
        <g stroke="#111111" stroke-width="2" opacity="0.22">
          ${Array.from({ length: 24 }, (_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x2 = 400 + Math.cos(angle) * 650;
            const y2 = 540 + Math.sin(angle) * 650;
            return `<line x1="400" y1="540" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
          }).join('')}
        </g>
        <!-- Franja editorial superior -->
        <rect x="44" y="44" width="712" height="82" fill="#111111"/>
        <text x="72" y="95" fill="#FFC107" font-family="'Oswald', sans-serif" font-size="28" font-weight="700" letter-spacing="4">MANGA PULSE · SIMULPUB EDITION</text>
        <text x="728" y="95" fill="#FFFFFF" font-family="'Oswald', sans-serif" font-size="28" font-weight="700" text-anchor="end">${chapNumStr}</text>

        <!-- Silueta artística / Impacto central -->
        <polygon points="400,220 490,410 690,430 530,565 575,765 400,660 225,765 270,565 110,430 310,410" fill="#111111" opacity="0.1"/>
        <circle cx="400" cy="520" r="215" fill="none" stroke="#111111" stroke-width="10" stroke-dasharray="18 10"/>
        <circle cx="400" cy="520" r="185" fill="#111111"/>
        <polygon points="270,580 400,320 530,580 400,520" fill="#FFFFFF"/>
        <polygon points="335,610 400,455 465,610" fill="#E60012"/>

        <!-- Etiqueta Capítulo -->
        <rect x="76" y="790" width="648" height="235" fill="#FFFFFF" stroke="#111111" stroke-width="6"/>
        <rect x="76" y="790" width="648" height="44" fill="#E60012"/>
        <text x="400" y="819" fill="#FFFFFF" font-family="'Montserrat', sans-serif" font-size="18" font-weight="900" letter-spacing="4" text-anchor="middle">${lang === 'es' ? 'CAPÍTULO DE ESTRENO' : 'PREMIERE CHAPTER'} · ${chapNumStr}</text>
        ${titleLines
          .slice(0, 2)
          .map(
            (ln, i) =>
              `<text x="400" y="${892 + i * 44}" fill="#111111" font-family="'Oswald', sans-serif" font-size="40" font-weight="800" text-anchor="middle">${esc(ln)}</text>`
          )
          .join('')}
        <text x="400" y="982" fill="#444444" font-family="'Inter', sans-serif" font-size="20" font-weight="700" text-anchor="middle">“${esc(chapTitle)}”</text>
        <text x="400" y="1012" fill="#111111" font-family="'Inter', sans-serif" font-size="14" font-weight="600" text-anchor="middle">${esc(series.author)}</text>
      `;
    } else if (pageIndex === 1) {
      // Página 2: Layout clásico de 3 viñetas asimétricas (Lectura Derecha -> Izquierda)
      const l1 = wrapLines(dialog.c1, 22);
      const l2 = wrapLines(dialog.c2, 24);
      innerContent = `
        <!-- Viñeta 1 (Superior ancho completo) -->
        <rect x="34" y="34" width="732" height="340" fill="#f2f2f2" stroke="#111111" stroke-width="6"/>
        <rect x="34" y="34" width="732" height="340" fill="url(#toneLines)" opacity="0.28"/>
        <path d="M90 374 L240 160 L410 374 Z" fill="#1a1a1a"/>
        <path d="M360 374 L560 110 L730 374 Z" fill="#333333"/>
        <text x="90" y="120" fill="#111111" font-family="'Oswald', sans-serif" font-size="42" font-weight="900" transform="rotate(-6 90 120)">${esc(dialog.sfx1)}</text>
        <!-- Bocadillo arriba derecha (primero en RTL) -->
        <ellipse cx="595" cy="145" rx="140" ry="74" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
        <polygon points="520,210 490,255 560,215" fill="#FFFFFF" stroke="#111111" stroke-width="3"/>
        ${renderBubbleText(l1, 595, 145, 20, 15)}

        <!-- Viñeta 2 (Derecha medio - Primer plano rostro/ojos) -->
        <rect x="392" y="396" width="374" height="360" fill="#111111" stroke="#111111" stroke-width="6"/>
        <polygon points="412,560 746,490 746,660 412,625" fill="#FFFFFF"/>
        <circle cx="515" cy="565" r="32" fill="#111111"/>
        <circle cx="523" cy="555" r="10" fill="#FFFFFF"/>
        <circle cx="645" cy="555" r="32" fill="#111111"/>
        <circle cx="653" cy="545" r="10" fill="#FFFFFF"/>
        <line x1="412" y1="530" x2="746" y2="480" stroke="#111111" stroke-width="10"/>

        <!-- Viñeta 3 (Izquierda medio) -->
        <rect x="34" y="396" width="336" height="360" fill="#ffffff" stroke="#111111" stroke-width="6"/>
        <rect x="34" y="396" width="336" height="360" fill="url(#toneDots)" opacity="0.35"/>
        <ellipse cx="202" cy="520" rx="135" ry="82" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
        ${renderBubbleText(l2, 202, 520, 21, 15)}

        <!-- Viñeta 4 (Inferior panorámica) -->
        <rect x="34" y="778" width="732" height="348" fill="#181818" stroke="#111111" stroke-width="6"/>
        <g stroke="#FFFFFF" stroke-width="3" opacity="0.35">
          <line x1="34" y1="840" x2="766" y2="820"/>
          <line x1="34" y1="920" x2="766" y2="895"/>
          <line x1="34" y1="1010" x2="766" y2="985"/>
          <line x1="34" y1="1080" x2="766" y2="1055"/>
        </g>
        <rect x="210" y="885" width="380" height="125" rx="6" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
        ${renderBubbleText(wrapLines(dialog.c3, 30), 400, 948, 22, 16)}
      `;
    } else if (pageIndex === 2) {
      // Página 3: Corte diagonal dinámico + explosión de velocidad
      innerContent = `
        <rect x="34" y="34" width="732" height="500" fill="#111111" stroke="#111111" stroke-width="6"/>
        <g stroke="#FFFFFF" stroke-width="2" opacity="0.35">
          ${Array.from({ length: 20 }, (_, i) => {
            const x = 60 + i * 38;
            return `<line x1="${x}" y1="34" x2="${x - 160}" y2="534"/>`;
          }).join('')}
        </g>
        <polygon points="80,480 490,85 730,150 280,520" fill="#FFFFFF"/>
        <polygon points="160,440 480,145 560,180 230,475" fill="#E60012" opacity="0.85"/>
        <text x="410" y="310" fill="#FFFFFF" stroke="#111111" stroke-width="6" font-family="'Oswald', sans-serif" font-size="68" font-weight="900" text-anchor="middle">${esc(dialog.sfx2)}</text>

        <!-- Viñeta diagonal inferior -->
        <polygon points="34,558 766,495 766,1126 34,1126" fill="#f7f7f7" stroke="#111111" stroke-width="6"/>
        <polygon points="34,558 766,495 766,1126 34,1126" fill="url(#toneDots)" opacity="0.22"/>
        <circle cx="520" cy="830" r="190" fill="#111111"/>
        <polygon points="410,950 520,690 630,950" fill="#FFFFFF"/>
        <ellipse cx="235" cy="790" rx="165" ry="96" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
        ${renderBubbleText(wrapLines(dialog.c4, 24), 235, 790, 22, 16)}
      `;
    } else if (pageIndex === 3) {
      // Página 4: Tensión y Revelación en 4 paneles
      innerContent = `
        <rect x="34" y="34" width="352" height="530" fill="#ffffff" stroke="#111111" stroke-width="6"/>
        <rect x="34" y="34" width="352" height="530" fill="url(#toneLines)" opacity="0.2"/>
        <rect x="70" y="130" width="280" height="300" fill="#111111"/>
        <text x="210" y="290" fill="#FFFFFF" font-family="'Oswald', sans-serif" font-size="34" font-weight="900" text-anchor="middle">CHAPTER ${chapterNum}</text>

        <rect x="410" y="34" width="356" height="530" fill="#141414" stroke="#111111" stroke-width="6"/>
        <ellipse cx="588" cy="210" rx="140" ry="90" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
        ${renderBubbleText(wrapLines(dialog.c1, 22), 588, 210, 20, 15)}
        <path d="M460 564 C480 410, 696 410, 716 564 Z" fill="#FFFFFF" opacity="0.9"/>

        <rect x="34" y="590" width="732" height="536" fill="#fafafa" stroke="#111111" stroke-width="6"/>
        <rect x="34" y="590" width="732" height="536" fill="url(#toneDots)" opacity="0.3"/>
        <polygon points="400,645 455,775 595,785 485,875 520,1010 400,935 280,1010 315,875 205,785 345,775" fill="#111111"/>
        <ellipse cx="575" cy="950" rx="150" ry="74" fill="#FFFFFF" stroke="#111111" stroke-width="4"/>
        ${renderBubbleText(wrapLines(dialog.c2, 23), 575, 950, 20, 15)}
      `;
    } else if (pageIndex === 4) {
      // Página 5: Clímax de doble impacto B/N
      innerContent = `
        <rect x="34" y="34" width="732" height="1092" fill="#0d0d0d" stroke="#111111" stroke-width="6"/>
        <g stroke="#FFFFFF" stroke-width="2.5" opacity="0.45">
          ${Array.from({ length: 36 }, (_, i) => {
            const angle = (i * 10 * Math.PI) / 180;
            const x1 = 400 + Math.cos(angle) * 140;
            const y1 = 560 + Math.sin(angle) * 140;
            const x2 = 400 + Math.cos(angle) * 620;
            const y2 = 560 + Math.sin(angle) * 620;
            return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
          }).join('')}
        </g>
        <polygon points="400,250 475,440 680,455 510,585 570,795 400,670 230,795 290,585 120,455 325,440" fill="#FFFFFF"/>
        <rect x="95" y="490" width="610" height="145" fill="#111111" stroke="#E60012" stroke-width="6"/>
        <text x="400" y="575" fill="#FFC107" font-family="'Oswald', sans-serif" font-size="52" font-weight="900" letter-spacing="4" text-anchor="middle">${esc(series.title.toUpperCase())}</text>
        <rect x="115" y="885" width="570" height="135" fill="#FFFFFF" stroke="#111111" stroke-width="5"/>
        ${renderBubbleText(wrapLines(dialog.c4, 38), 400, 952, 22, 16)}
      `;
    } else {
      // Última página: Cierre del capítulo estilo MANGA Plus
      innerContent = `
        <rect x="28" y="28" width="744" height="1104" fill="#141414" stroke="#E60012" stroke-width="6"/>
        <rect x="44" y="44" width="712" height="1072" fill="url(#toneDots)" opacity="0.25"/>
        <rect x="120" y="340" width="560" height="390" fill="#1E1E1E" stroke="#FFC107" stroke-width="4"/>
        <text x="400" y="435" fill="#E60012" font-family="'Oswald', sans-serif" font-size="38" font-weight="900" letter-spacing="4" text-anchor="middle">TO BE CONTINUED...</text>
        <text x="400" y="495" fill="#FFFFFF" font-family="'Montserrat', sans-serif" font-size="24" font-weight="800" text-anchor="middle">${esc(series.title)} · ${chapNumStr}</text>
        <line x1="220" y1="535" x2="580" y2="535" stroke="#FFC107" stroke-width="3"/>
        <text x="400" y="585" fill="#B3B3B3" font-family="'Inter', sans-serif" font-size="18" font-weight="600" text-anchor="middle">${esc(dialog.endSub)}</text>
        <rect x="240" y="630" width="320" height="50" rx="6" fill="#E60012"/>
        <text x="400" y="662" fill="#FFFFFF" font-family="'Montserrat', sans-serif" font-size="16" font-weight="800" letter-spacing="2" text-anchor="middle">MANGA PULSE ORIGINAL</text>
      `;
    }

    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1160">
        <defs>
          <pattern id="toneDots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="1.7" fill="#111111"/>
          </pattern>
          <pattern id="toneLines" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#111111" stroke-width="1.8"/>
          </pattern>
        </defs>
        <rect width="800" height="1160" fill="#FFFFFF"/>
        ${innerContent}
        <!-- Pie de página manga -->
        <text x="40" y="1148" fill="#666666" font-family="'Inter', sans-serif" font-size="12" font-weight="700">${esc(series.title)} ${chapNumStr}</text>
        <text x="760" y="1148" fill="#666666" font-family="'Inter', sans-serif" font-size="12" font-weight="700" text-anchor="end">P. ${String(pageIndex + 1).padStart(2, '0')} / ${String(totalPages).padStart(2, '0')}</text>
      </svg>`;

    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  };
})();
