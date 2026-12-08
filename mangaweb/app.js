// mangaweb/app.js - Enrutamiento, vistas MANGA PULSE conectadas a mangas.json y lector local

(function () {
  const I18N = window.MANGA_I18N || {};

  const STORAGE_KEYS = {
    lang: 'mangapulse_lang',
    favorites: 'mangapulse_favorites',
    history: 'mangapulse_history',
    comments: 'mangapulse_comments'
  };

  function safeReadStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWriteStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  const state = {
    catalog: [],
    catalogLoaded: false,
    lang: safeReadStorage(STORAGE_KEYS.lang, 'es'),
    route: 'updates',
    seriesId: 'one-piece',
    chapterNum: 1134,
    chapterRangeStart: null, // para filtrar rangos en Vista de Serie
    heroIndex: 0,
    updatesTab: 'today',
    listGenre: 'all',
    listSort: 'popular',
    searchQuery: '',
    favorites: safeReadStorage(STORAGE_KEYS.favorites, ['one-piece', 'kagurabachi', 'dandadan']),
    history: safeReadStorage(STORAGE_KEYS.history, {
      'one-piece': 1134,
      'sakamoto-days': 194
    }),
    readerMode: 'rtl', // 'rtl' | 'vertical'
    readerSpread: 'single', // 'single' | 'double'
    readerPage: 0,
    readerBg: 'pure', // 'pure' | 'coal'
    readerScan: {
      route: null,
      status: 'idle', // 'idle' | 'scanning' | 'loading' | 'ready' | 'empty'
      pages: [],
      token: 0
    }
  };

  let heroTimer = null;

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || key;
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function flameIconSvg(cls = 'w-3.5 h-3.5 text-[#E60012] inline-block shrink-0') {
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.9 2.2c.2.9.6 2.2 1.7 3.5 1.2 1.4 3.4 3 3.4 6.5 0 3.7-2.7 6.8-6 6.8s-6-3-6-6.7c0-2 .8-3.8 2.1-5.2.3-.3.8-.1.8.3-.1 1 .2 2 1 2.7.1.1.3 0 .3-.1C10 7.6 10.6 4.7 12.2 2.2c.2-.3.6-.3.7 0zm-.9 14.3c1.6 0 2.8-1.3 2.8-3 0-1.1-.6-2-1.4-2.8-.2-.2-.5 0-.4.2.1.6-.1 1.2-.5 1.6-.2.2-.5 0-.5-.2-.1-.5-.3-.9-.6-1.2-.2-.2-.5-.1-.6.1-.4.7-.7 1.5-.7 2.3 0 1.7 1.2 3 2.8 3z"/></svg>`;
  }

  function coverImgAttr(series) {
    const fallback = window.createMangaFallbackSvg(series.title, series.author, series.heroAccent || '#E60012');
    return `src="${esc(series.cover)}" onerror="this.onerror=null;this.src='${fallback}'"`;
  }

  function getSeriesBadge(series) {
    if (series.badge === 'HOY') return { label: t('badgeToday'), cls: 'bg-[#FFC107] text-[#121212]' };
    if (series.badge === 'NUEVO') return { label: t('badgeNew'), cls: 'bg-[#E60012] text-white' };
    if (series.badge === 'UP') return { label: t('badgeUp'), cls: 'bg-[#E60012] text-white' };
    return { label: state.lang === 'es' ? 'COMPLETO' : 'ENDED', cls: 'bg-zinc-700 text-zinc-200' };
  }

  function renderMangaCard(series, compact = false) {
    const badge = getSeriesBadge(series);
    const chapStr = series.ultimoCapitulo || `#${String(series.latestChapter).padStart(3, '0')}`;
    const isFav = state.favorites.includes(series.id);

    return `
      <article
        data-open-series="${esc(series.id)}"
        tabindex="0"
        role="button"
        aria-label="${esc(series.title)} ${esc(chapStr)}"
        class="manga-card group cursor-pointer bg-[#1E1E1E] border border-[#2C2C2C] rounded-lg overflow-hidden flex flex-col focus:outline-none focus:ring-2 focus:ring-[#E60012]"
      >
        <div class="relative aspect-[2/3] overflow-hidden bg-[#121212]">
          <img
            ${coverImgAttr(series)}
            alt="${esc(series.title)}"
            loading="lazy"
            class="manga-cover-img w-full h-full object-cover"
          >
          <div class="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-transparent pointer-events-none"></div>

          <span class="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-wider shadow ${badge.cls}">
            ${esc(badge.label)}
          </span>

          <span class="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#121212]/90 border border-white/15 text-[#FFC107] font-display text-xs tracking-wider font-bold">
            ${esc(chapStr)}
          </span>

          ${
            isFav
              ? `<span class="absolute top-2 right-2 w-6 h-6 rounded-full bg-[#E60012] text-white flex items-center justify-center shadow" title="Favorito">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </span>`
              : ''
          }
        </div>

        <div class="${compact ? 'p-2.5' : 'p-3'} flex-1 flex flex-col justify-between gap-1.5">
          <div>
            <h3 class="font-heading font-bold text-white text-sm leading-snug line-clamp-2 group-hover:text-[#FFC107] transition-colors">
              ${esc(series.title)}
            </h3>
            <p class="text-[11px] text-[#B3B3B3] truncate mt-0.5">${esc(series.author)}</p>
          </div>
          <div class="flex items-center justify-between pt-1.5 border-t border-white/5 text-[11px] font-semibold">
            <span class="text-[#FFC107] inline-flex items-center gap-1">
              ${flameIconSvg('w-3.5 h-3.5 text-[#E60012]')}
              ${esc(series.viewsLabel)}
            </span>
            <span class="text-[#B3B3B3] group-hover:text-white transition-colors">
              ${esc(chapStr)}
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function renderHottestSidebar() {
    const top10 = [...state.catalog].sort((a, b) => a.rank - b.rank).slice(0, 10);

    return `
      <aside class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl overflow-hidden lg:sticky lg:top-20">
        <div class="px-4 py-3.5 bg-[#181818] border-b border-[#2C2C2C] flex items-center justify-between">
          <div class="flex items-center gap-2">
            ${flameIconSvg('w-5 h-5 text-[#E60012]')}
            <h2 class="font-display text-lg font-bold tracking-wider uppercase text-white">${t('hottestTitle')}</h2>
          </div>
          <span class="px-2 py-0.5 rounded bg-[#FFC107] text-[#121212] text-[10px] font-black tracking-widest uppercase">
            ${t('hottestSubtitle')}
          </span>
        </div>

        <div class="divide-y divide-[#262626]">
          ${top10
            .map((s, idx) => {
              const rank = idx + 1;
              const rankColor =
                rank === 1
                  ? 'text-[#FFC107]'
                  : rank === 2
                    ? 'text-zinc-300'
                    : rank === 3
                      ? 'text-amber-600'
                      : 'text-[#737373]';

              return `
                <button
                  type="button"
                  data-open-series="${esc(s.id)}"
                  class="w-full text-left px-3.5 py-2.5 flex items-center gap-3 hover:bg-[#262626] transition-colors group"
                >
                  <span class="w-5 text-center font-display text-lg font-bold ${rankColor} shrink-0">${rank}</span>
                  <div class="w-11 aspect-[2/3] rounded overflow-hidden bg-[#121212] border border-white/10 shrink-0">
                    <img ${coverImgAttr(s)} alt="${esc(s.title)}" class="w-full h-full object-cover group-hover:scale-105 transition-transform">
                  </div>
                  <div class="min-w-0 flex-1">
                    <p class="font-heading font-bold text-xs sm:text-sm text-white truncate group-hover:text-[#FFC107] transition-colors">
                      ${esc(s.title)}
                    </p>
                    <p class="text-[11px] text-[#B3B3B3] truncate">${esc(s.author)}</p>
                    <div class="flex items-center gap-1 mt-0.5 text-[11px] font-bold text-[#FFC107]">
                      ${flameIconSvg('w-3.5 h-3.5 text-[#E60012]')}
                      <span>${esc(s.viewsLabel)}</span>
                    </div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
      </aside>
    `;
  }

  function renderHeroCarousel() {
    const featured = state.catalog.filter((s) => s.featuredHero);
    const heroSeries = featured.length > 0 ? featured : state.catalog.slice(0, 4);
    if (heroSeries.length === 0) return '';

    const current = heroSeries[state.heroIndex % heroSeries.length] || heroSeries[0];
    const chapStr = current.ultimoCapitulo || `#${String(current.latestChapter).padStart(3, '0')}`;
    const chapTitle = state.lang === 'es' ? current.chapterTitleEs : current.chapterTitleEn;
    const tag = state.lang === 'es' ? current.featuredTagEs : current.featuredTagEn;
    const synopsis = state.lang === 'es' ? current.synopsisEs : current.synopsisEn;

    return `
      <section
        id="hero-carousel"
        class="relative bg-[#121212] border-b border-[#2C2C2C] overflow-hidden"
      >
        <div class="relative min-h-[340px] sm:min-h-[410px] flex items-center">
          <img
            src="${esc(current.banner || current.cover)}"
            onerror="this.onerror=null;this.src='${esc(current.cover)}'"
            alt="${esc(current.title)} Banner"
            class="absolute inset-0 w-full h-full object-cover object-center opacity-35 scale-105 transition-opacity duration-500"
          >
          <div class="absolute inset-0 bg-gradient-to-r from-[#121212] via-[#121212]/85 to-[#121212]/40"></div>
          <div class="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-[#121212]/60"></div>

          <div class="relative max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid md:grid-cols-12 gap-6 items-center">
            <div class="md:col-span-8 space-y-4">
              <div class="inline-flex items-center gap-2">
                <span class="px-3 py-1 bg-[#E60012] text-white text-[11px] font-black uppercase tracking-widest shonen-slash">
                  ${esc(tag)}
                </span>
                <span class="px-2.5 py-0.5 rounded bg-[#FFC107] text-[#121212] text-xs font-extrabold">
                  ${esc(chapStr)}
                </span>
              </div>

              <h1 class="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-white leading-none">
                ${esc(current.title)}
              </h1>

              <p class="text-xs sm:text-sm font-semibold text-[#FFC107] uppercase tracking-wider">
                ${esc(current.author)} &bull; "${esc(chapTitle)}"
              </p>

              <p class="text-sm sm:text-base text-[#B3B3B3] max-w-2xl line-clamp-3 leading-relaxed">
                ${esc(synopsis)}
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  data-open-reader="${esc(current.id)}"
                  data-chapter="${current.latestChapter}"
                  class="px-6 py-3 rounded-lg bg-[#E60012] hover:bg-red-700 text-white font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-red-900/30 transition-all inline-flex items-center gap-2"
                >
                  <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                  ${t('heroReadBtn')} ${esc(chapStr)}
                </button>
                <button
                  type="button"
                  data-open-series="${esc(current.id)}"
                  class="px-5 py-3 rounded-lg bg-[#1E1E1E] hover:bg-[#2A2A2A] border border-white/20 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
                >
                  ${t('heroDetailBtn')}
                </button>
              </div>
            </div>

            <div class="hidden md:flex md:col-span-4 justify-end">
              <div
                data-open-series="${esc(current.id)}"
                class="cursor-pointer group relative w-48 lg:w-56 aspect-[2/3] rounded-xl overflow-hidden border-2 border-[#E60012] shadow-2xl transform rotate-1 hover:rotate-0 transition-transform"
              >
                <img ${coverImgAttr(current)} alt="${esc(current.title)}" class="w-full h-full object-cover">
                <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-[#121212]/90 text-[#FFC107] text-xs font-extrabold">
                  ${flameIconSvg('w-3 h-3 text-[#E60012]')} ${esc(current.viewsLabel)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            id="hero-prev"
            aria-label="Anterior"
            class="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121212]/80 hover:bg-[#E60012] border border-white/15 items-center justify-center text-white transition-colors"
          >
            &#8249;
          </button>
          <button
            type="button"
            id="hero-next"
            aria-label="Siguiente"
            class="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121212]/80 hover:bg-[#E60012] border border-white/15 items-center justify-center text-white transition-colors"
          >
            &#8250;
          </button>
        </div>

        <div class="bg-[#181818] px-4 py-2.5 flex items-center justify-center gap-2 border-t border-[#262626]">
          ${heroSeries
            .map(
              (s, idx) => `
              <button
                type="button"
                data-hero-dot="${idx}"
                aria-label="${esc(s.title)}"
                class="h-1.5 rounded-full transition-all ${idx === state.heroIndex % heroSeries.length ? 'w-8 bg-[#E60012]' : 'w-2.5 bg-zinc-600 hover:bg-zinc-400'}"
              ></button>
            `
            )
            .join('')}
        </div>
      </section>
    `;
  }

  function renderUpdatesView() {
    let filtered = state.catalog;
    if (state.updatesTab === 'today') {
      filtered = state.catalog.filter((s) => s.updateBucket === 'today');
    } else if (state.updatesTab === 'yesterday') {
      filtered = state.catalog.filter((s) => s.updateBucket === 'yesterday');
    }

    return `
      <div class="view-enter">
        ${renderHeroCarousel()}

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div class="grid lg:grid-cols-12 gap-8 items-start">
            <div class="lg:col-span-9">
              <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#2C2C2C]">
                <div>
                  <div class="flex items-center gap-2">
                    <span class="w-1.5 h-6 bg-[#E60012] rounded-full"></span>
                    <h2 class="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white">
                      ${t('updatesTitle')}
                    </h2>
                  </div>
                  <p class="text-xs sm:text-sm text-[#B3B3B3] mt-1">${t('updatesSubtitle')}</p>
                </div>

                <div class="inline-flex bg-[#1E1E1E] p-1 rounded-lg border border-[#2C2C2C]">
                  ${['today', 'yesterday', 'week']
                    .map((tab) => {
                      const label =
                        tab === 'today' ? t('tabToday') : tab === 'yesterday' ? t('tabYesterday') : t('tabWeek');
                      const active = state.updatesTab === tab;
                      return `
                        <button
                          type="button"
                          data-updates-tab="${tab}"
                          class="px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                            active ? 'bg-[#E60012] text-white shadow' : 'text-[#B3B3B3] hover:text-white'
                          }"
                        >
                          ${label}
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
                ${filtered.map((s) => renderMangaCard(s)).join('')}
              </div>
            </div>

            <div class="lg:col-span-3">
              ${renderHottestSidebar()}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderFeaturedView() {
    const simulpubs = state.catalog.filter((s) => s.featuredHero);
    const comedyRomance = state.catalog.filter((s) => s.genres.includes('Comedia') || s.genres.includes('Romance'));
    const completed = state.catalog.filter((s) => s.status === 'completed' || s.genres.includes('Misterio'));

    return `
      <div class="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-6 sm:p-8 bg-halftone-red">
          <span class="px-2.5 py-1 bg-[#FFC107] text-[#121212] text-[10px] font-black uppercase tracking-widest rounded">HOTTEST PICKS</span>
          <h1 class="font-display text-3xl sm:text-4xl font-bold uppercase text-white mt-3">${t('featuredHeroTitle')}</h1>
          <p class="text-sm text-[#B3B3B3] mt-2 max-w-2xl">${t('featuredHeroSub')}</p>
        </div>

        <section>
          <div class="flex items-center gap-2 mb-5">
            <span class="w-1.5 h-6 bg-[#E60012] rounded-full"></span>
            <h2 class="font-display text-2xl font-bold uppercase text-white">Simulpub Top Mundial</h2>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-5">
            ${simulpubs.map((s) => renderMangaCard(s)).join('')}
          </div>
        </section>

        <section>
          <div class="flex items-center gap-2 mb-5">
            <span class="w-1.5 h-6 bg-[#FFC107] rounded-full"></span>
            <h2 class="font-display text-2xl font-bold uppercase text-white">
              ${state.lang === 'es' ? 'Comedia, Romance & Vida Escolar' : 'Comedy, Romance & Slice of Life'}
            </h2>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            ${comedyRomance.map((s) => renderMangaCard(s, true)).join('')}
          </div>
        </section>

        <section>
          <div class="flex items-center gap-2 mb-5">
            <span class="w-1.5 h-6 bg-[#E60012] rounded-full"></span>
            <h2 class="font-display text-2xl font-bold uppercase text-white">
              ${state.lang === 'es' ? 'Clásicos Modernos & Misterio' : 'Modern Classics & Mystery'}
            </h2>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            ${completed.map((s) => renderMangaCard(s, true)).join('')}
          </div>
        </section>
      </div>
    `;
  }

  function renderCatalogListView() {
    const genresList = ['Acción', 'Aventura', 'Comedia', 'Fantasía', 'Ciencia Ficción', 'Romance', 'Sobrenatural', 'Drama', 'Misterio'];

    let items = [...state.catalog];
    if (state.listGenre !== 'all') {
      items = items.filter((s) => s.genres.includes(state.listGenre));
    }

    if (state.listSort === 'popular') {
      items.sort((a, b) => b.views - a.views);
    } else if (state.listSort === 'az') {
      items.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      items.sort((a, b) => b.latestChapter - a.latestChapter);
    }

    return `
      <div class="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h1 class="font-display text-3xl sm:text-4xl font-bold uppercase text-white">${t('listHeroTitle')}</h1>
            <p class="text-sm text-[#B3B3B3] mt-1">${t('listHeroSub')}</p>
          </div>

          <select id="catalog-sort" class="px-3.5 py-2 rounded-lg bg-[#1E1E1E] border border-[#333333] text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#E60012]">
            <option value="popular" ${state.listSort === 'popular' ? 'selected' : ''}>${t('sortPopular')}</option>
            <option value="az" ${state.listSort === 'az' ? 'selected' : ''}>${t('sortAZ')}</option>
            <option value="recent" ${state.listSort === 'recent' ? 'selected' : ''}>${t('sortRecent')}</option>
          </select>
        </div>

        <div class="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-6 border-b border-[#2C2C2C]">
          <button
            type="button"
            data-genre-filter="all"
            class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
              state.listGenre === 'all'
                ? 'bg-[#E60012] text-white'
                : 'bg-[#1E1E1E] text-[#B3B3B3] border border-[#333333] hover:text-white'
            }"
          >
            ${t('allGenres')} (${state.catalog.length})
          </button>
          ${genresList
            .map((g) => {
              const active = state.listGenre === g;
              return `
                <button
                  type="button"
                  data-genre-filter="${esc(g)}"
                  class="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    active ? 'bg-[#E60012] text-white' : 'bg-[#1E1E1E] text-[#B3B3B3] border border-[#333333] hover:text-white'
                  }"
                >
                  ${esc(g)}
                </button>
              `;
            })
            .join('')}
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
          ${items.map((s) => renderMangaCard(s, true)).join('')}
        </div>
      </div>
    `;
  }

  function renderFavoritesView() {
    const favSeries = state.catalog.filter((s) => state.favorites.includes(s.id));
    const historyIds = Object.keys(state.history);
    const historySeries = historyIds
      .map((id) => ({ series: state.catalog.find((s) => s.id === id), chap: state.history[id] }))
      .filter((x) => x.series);

    return `
      <div class="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <div>
          <h1 class="font-display text-3xl sm:text-4xl font-bold uppercase text-white">${t('favoritesHeroTitle')}</h1>
          <p class="text-sm text-[#B3B3B3] mt-1">${t('favoritesHeroSub')}</p>
        </div>

        ${
          historySeries.length > 0
            ? `
          <section class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-5">
            <h2 class="font-display text-xl font-bold uppercase text-[#FFC107] mb-4">${t('continueReading')}</h2>
            <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              ${historySeries
                .map(
                  ({ series, chap }) => `
                  <div class="flex items-center gap-3.5 bg-[#121212] p-3 rounded-lg border border-[#2C2C2C]">
                    <img ${coverImgAttr(series)} alt="${esc(series.title)}" class="w-14 aspect-[2/3] object-cover rounded shrink-0">
                    <div class="min-w-0 flex-1">
                      <p class="font-heading font-bold text-sm text-white truncate">${esc(series.title)}</p>
                      <p class="text-xs text-[#FFC107] font-semibold mt-0.5">#${String(chap).padStart(3, '0')}</p>
                      <button
                        type="button"
                        data-open-reader="${esc(series.id)}"
                        data-chapter="${chap}"
                        class="mt-2 px-3 py-1 rounded bg-[#E60012] hover:bg-red-700 text-white text-[11px] font-bold uppercase"
                      >
                        ${t('heroReadBtn')}
                      </button>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>
          </section>
        `
            : ''
        }

        <section>
          ${
            favSeries.length === 0
              ? `
            <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-10 text-center space-y-4">
              <p class="text-sm text-[#B3B3B3] max-w-lg mx-auto">${t('emptyFavorites')}</p>
              <button type="button" data-nav="list" class="px-5 py-2.5 rounded-lg bg-[#E60012] text-white text-xs font-bold uppercase">
                ${t('exploreCatalog')}
              </button>
            </div>
          `
              : `
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
              ${favSeries.map((s) => renderMangaCard(s, true)).join('')}
            </div>
          `
          }
        </section>
      </div>
    `;
  }

  function renderSearchView() {
    const q = state.searchQuery.trim().toLowerCase();
    const matches = state.catalog.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.author.toLowerCase().includes(q) ||
        (s.carpeta_manga || '').toLowerCase().includes(q)
    );

    return `
      <div class="view-enter max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#2C2C2C]">
          <div>
            <p class="text-xs uppercase tracking-widest text-[#FFC107] font-bold">${t('searchResultsFor')}</p>
            <h1 class="font-display text-3xl font-bold text-white mt-1">“${esc(state.searchQuery)}” (${matches.length})</h1>
          </div>
          <button type="button" id="clear-search-btn" class="px-4 py-2 rounded-lg bg-[#1E1E1E] hover:bg-[#262626] border border-[#333333] text-xs font-bold text-white uppercase">
            ${t('clearSearch')}
          </button>
        </div>

        ${
          matches.length === 0
            ? `<div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-10 text-center text-[#B3B3B3] text-sm">${t('noResults')}</div>`
            : `<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">${matches
                .map((s) => renderMangaCard(s, true))
                .join('')}</div>`
        }
      </div>
    `;
  }

  function getSeriesChapterSlices(series) {
    const caps = series.capitulos || [];
    const total = caps.length;
    if (total === 0) return { ranges: [], visibleChapters: [] };

    // Dividir en bloques de 50 capítulos para navegar cómodamente (del último hacia el 001)
    const blockSize = 50;
    const ranges = [];
    for (let end = total; end >= 1; end -= blockSize) {
      const start = Math.max(1, end - blockSize + 1);
      ranges.push({ start, end });
    }

    const activeRange =
      ranges.find((r) => r.start === state.chapterRangeStart) || ranges[0];

    const visibleChapters = caps
      .filter((c) => c.numero >= activeRange.start && c.numero <= activeRange.end)
      .sort((a, b) => b.numero - a.numero);

    return { ranges, activeRange, visibleChapters };
  }

  function renderSeriesDetailView() {
    const series = window.findSeriesById(state.seriesId);
    if (!series) return '';

    const isFav = state.favorites.includes(series.id);
    const genres = state.lang === 'es' ? series.genres : series.genresEn;
    const schedule = state.lang === 'es' ? series.scheduleEs : series.scheduleEn;
    const synopsis = state.lang === 'es' ? series.synopsisEs : series.synopsisEn;
    const statusLabel = series.status === 'ongoing' ? t('statusOngoing') : t('statusEnded');
    const { ranges, activeRange, visibleChapters } = getSeriesChapterSlices(series);

    const savedComments = safeReadStorage(STORAGE_KEYS.comments, {});
    const defaultComments = [
      {
        user: 'KuroSensei99',
        text:
          state.lang === 'es'
            ? 'El ritmo narrativo y el dibujo en el último capítulo estuvieron a otro nivel.'
            : 'The pacing and linework in this week’s chapter were on another level!',
        spoiler: false
      },
      {
        user: 'NakamaReader',
        text:
          state.lang === 'es'
            ? '¡Genial tener todas las carpetas de capítulos conectadas por número!'
            : 'Awesome having every chapter folder connected directly by number!',
        spoiler: false
      }
    ];
    const commentList = [...(savedComments[series.id] || []), ...defaultComments];

    return `
      <div class="view-enter">
        <div class="relative bg-[#181818] border-b border-[#2C2C2C] overflow-hidden">
          <img
            src="${esc(series.banner || series.cover)}"
            onerror="this.onerror=null;this.src='${esc(series.cover)}'"
            alt=""
            class="absolute inset-0 w-full h-full object-cover opacity-20 blur-[2px]"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/80 to-[#121212]/60"></div>

          <div class="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <button type="button" data-nav="updates" class="mb-6 text-xs font-bold uppercase tracking-wider text-[#B3B3B3] hover:text-[#FFC107] transition-colors">
              ${t('backToList')}
            </button>

            <div class="grid md:grid-cols-12 gap-7 items-start">
              <div class="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start">
                <div class="w-48 sm:w-56 md:w-full aspect-[2/3] rounded-xl overflow-hidden border-2 border-[#E60012] shadow-2xl bg-[#121212]">
                  <img ${coverImgAttr(series)} alt="${esc(series.title)}" class="w-full h-full object-cover">
                </div>
              </div>

              <div class="md:col-span-8 lg:col-span-9 space-y-4">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-2.5 py-0.5 rounded bg-[#FFC107] text-[#121212] text-xs font-black uppercase">
                    TOP #${series.rank} HOTTEST
                  </span>
                  <span class="px-2.5 py-0.5 rounded bg-[#1E1E1E] border border-[#333333] text-xs font-bold text-[#FFC107] inline-flex items-center gap-1">
                    ${flameIconSvg('w-3.5 h-3.5 text-[#E60012]')} ${esc(series.viewsLabel)} ${t('viewsLabel')}
                  </span>
                  <span class="px-2.5 py-0.5 rounded bg-[#1E1E1E] border border-[#333333] text-xs font-semibold text-emerald-400">
                    ${esc(statusLabel)}
                  </span>
                  <span class="px-2.5 py-0.5 rounded bg-[#121212] border border-[#333333] text-[11px] font-mono text-[#B3B3B3]">
                    ${esc(series.carpeta_manga)}
                  </span>
                </div>

                <h1 class="font-display text-3xl sm:text-5xl font-bold uppercase text-white leading-none">
                  ${esc(series.title)}
                </h1>

                <p class="text-sm text-[#B3B3B3] font-semibold">
                  <span class="text-white">${t('seriesAuthor')}:</span> ${esc(series.author)} &bull;
                  <span class="text-white">${t('seriesSchedule')}:</span> <span class="text-[#FFC107]">${esc(schedule)}</span> &bull;
                  <span class="text-white">${series.latestChapter} Caps.</span>
                </p>

                <div class="flex flex-wrap gap-2">
                  ${genres
                    .map(
                      (g) =>
                        `<span class="px-2.5 py-1 rounded bg-[#262626] text-xs font-semibold text-zinc-200 border border-white/10">${esc(g)}</span>`
                    )
                    .join('')}
                </div>

                <div class="pt-1">
                  <h2 class="text-xs font-extrabold uppercase tracking-widest text-[#FFC107] mb-1">${t('seriesSynopsis')}</h2>
                  <p class="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-3xl">
                    ${esc(synopsis)}
                  </p>
                </div>

                <div class="flex flex-wrap gap-3 pt-3">
                  <button
                    type="button"
                    data-open-reader="${esc(series.id)}"
                    data-chapter="${series.latestChapter}"
                    class="px-6 py-3 rounded-lg bg-[#E60012] hover:bg-red-700 text-white font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider shadow-lg transition-all"
                  >
                    ${t('seriesReadLatest')} (${esc(series.ultimoCapitulo)})
                  </button>
                  <button
                    type="button"
                    data-open-reader="${esc(series.id)}"
                    data-chapter="1"
                    class="px-5 py-3 rounded-lg bg-[#262626] hover:bg-[#333333] border border-white/15 text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-wider transition-all"
                  >
                    ${t('seriesReadFirst')}
                  </button>
                  <button
                    type="button"
                    id="toggle-fav-btn"
                    data-fav-id="${esc(series.id)}"
                    class="px-5 py-3 rounded-lg font-heading font-bold text-xs sm:text-sm uppercase tracking-wider border transition-all ${
                      isFav
                        ? 'bg-[#FFC107] text-[#121212] border-[#FFC107]'
                        : 'bg-[#121212] text-white border-[#E60012] hover:bg-[#E60012]/20'
                    }"
                  >
                    ${isFav ? t('seriesAddedFav') : t('seriesAddFav')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid lg:grid-cols-12 gap-8">
          <div class="lg:col-span-7 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <h2 class="font-display text-2xl font-bold uppercase text-white">
                  ${t('seriesChapters')} (${series.latestChapter})
                </h2>
                <p class="text-xs text-[#B3B3B3] mt-0.5">${t('seriesChaptersNote')}</p>
              </div>

              <form id="chapter-jump-form" class="flex items-center gap-2">
                <input
                  id="chapter-jump-input"
                  type="number"
                  min="1"
                  max="${series.latestChapter}"
                  placeholder="${esc(t('seriesJumpPlaceholder'))}"
                  class="w-28 px-3 py-1.5 rounded bg-[#1E1E1E] border border-[#333333] text-xs text-white placeholder-[#737373] focus:outline-none focus:border-[#E60012]"
                >
                <button type="submit" class="px-3 py-1.5 rounded bg-[#E60012] hover:bg-red-700 text-white text-xs font-bold uppercase">
                  ${t('seriesJumpBtn')}
                </button>
              </form>
            </div>

            ${
              ranges.length > 1
                ? `
              <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                ${ranges
                  .map((r) => {
                    const isCur = activeRange && r.start === activeRange.start;
                    return `
                      <button
                        type="button"
                        data-chap-range="${r.start}"
                        class="shrink-0 px-2.5 py-1 rounded text-[11px] font-bold transition-colors ${
                          isCur
                            ? 'bg-[#E60012] text-white'
                            : 'bg-[#1E1E1E] text-[#B3B3B3] border border-[#2C2C2C] hover:text-white'
                        }"
                      >
                        #${String(r.start).padStart(3, '0')} - #${String(r.end).padStart(3, '0')}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            `
                : ''
            }

            <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl divide-y divide-[#2C2C2C] max-h-[620px] overflow-y-auto">
              ${visibleChapters
                .map((cap) => {
                  const isLatest = cap.numero === series.latestChapter;
                  return `
                    <button
                      type="button"
                      data-open-reader="${esc(series.id)}"
                      data-chapter="${cap.numero}"
                      class="w-full px-4 py-3 flex items-center justify-between gap-4 hover:bg-[#262626] transition-colors text-left group"
                    >
                      <div class="flex items-center gap-3.5 min-w-0">
                        <div class="w-10 h-13 rounded overflow-hidden bg-[#121212] border border-white/10 shrink-0">
                          <img ${coverImgAttr(series)} alt="" class="w-full h-full object-cover">
                        </div>
                        <div class="min-w-0">
                          <div class="flex items-center gap-2">
                            <span class="font-display text-lg font-bold text-white group-hover:text-[#FFC107] transition-colors">
                              ${esc(cap.codigo)}
                            </span>
                            ${
                              isLatest
                                ? `<span class="px-2 py-0.5 rounded bg-[#E60012] text-white text-[10px] font-black uppercase">${t('badgeNew')}</span>`
                                : ''
                            }
                          </div>
                          <p class="text-[11px] font-mono text-[#B3B3B3] truncate mt-0.5">${esc(cap.ruta)}</p>
                        </div>
                      </div>
                      <span class="shrink-0 px-3 py-1.5 rounded bg-[#E60012] group-hover:bg-red-700 text-white text-xs font-bold uppercase">
                        ${t('heroReadBtn')}
                      </span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <div class="lg:col-span-5 space-y-4">
            <h2 class="font-display text-2xl font-bold uppercase text-white">${t('seriesComments')}</h2>
            <form id="series-comment-form" class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-4 space-y-3">
              <textarea
                id="series-comment-input"
                rows="3"
                required
                placeholder="${esc(t('seriesCommentPlaceholder'))}"
                class="w-full px-3 py-2 rounded-lg bg-[#121212] border border-[#333333] text-xs sm:text-sm text-white placeholder-[#737373] focus:outline-none focus:ring-2 focus:ring-[#E60012]"
              ></textarea>
              <button type="submit" class="w-full py-2.5 rounded-lg bg-[#E60012] hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider">
                ${t('seriesCommentBtn')}
              </button>
            </form>

            <div class="space-y-2.5">
              ${commentList
                .map(
                  (c) => `
                  <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-lg p-3.5">
                    <div class="flex items-center justify-between text-[11px] mb-1">
                      <span class="font-bold text-[#FFC107]">@${esc(c.user)}</span>
                      <span class="text-[#737373]">MANGA PULSE Fan</span>
                    </div>
                    <p class="text-xs sm:text-sm text-zinc-200 leading-relaxed">${esc(c.text)}</p>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderReaderStageHtml(series, chapInfo) {
    const scan = state.readerScan;
    const totalPages = scan.pages.length;

    if (scan.status === 'idle' || (scan.status === 'scanning' && totalPages === 0)) {
      return `
        <div class="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
          <div class="w-12 h-12 mx-auto rounded-full border-4 border-[#2C2C2C] border-t-[#E60012] animate-spin"></div>
          <p class="text-sm font-semibold text-white">${t('readerLoading')}</p>
          <p class="text-xs font-mono text-[#FFC107] bg-[#1E1E1E] inline-block px-3 py-1.5 rounded border border-[#2C2C2C]">
            ${esc(chapInfo.ruta)}
          </p>
        </div>
      `;
    }

    if (scan.status === 'empty' || totalPages === 0) {
      const chapNum = chapInfo.numero;
      const newerChap = chapNum < series.latestChapter ? chapNum + 1 : null;
      const olderChap = chapNum > 1 ? chapNum - 1 : null;

      return `
        <div class="max-w-2xl mx-auto px-4 py-14 sm:py-20">
          <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-2xl p-7 sm:p-10 text-center space-y-5 shadow-2xl">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-[#121212] border border-[#E60012]/50 flex items-center justify-center text-[#FFC107]">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
            </div>

            <div class="space-y-2">
              <span class="px-2.5 py-0.5 rounded bg-[#FFC107] text-[#121212] text-[10px] font-black uppercase tracking-widest">
                ${esc(chapInfo.codigo)} &bull; ${esc(series.title)}
              </span>
              <h2 class="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                ${t('readerEmptyTitle')}
              </h2>
            </div>

            <div class="bg-[#121212] border border-[#2C2C2C] rounded-xl p-4 space-y-2">
              <p class="text-xs text-[#B3B3B3]">${t('readerEmptyHint')}</p>
              <code class="block text-xs sm:text-sm font-mono text-[#FFC107] break-all">${esc(chapInfo.ruta)}/</code>
              <p class="text-[11px] text-[#737373]">01.jpg &bull; 02.jpg &bull; 03.jpg (.jpg, .png, .webp)</p>
            </div>

            <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                id="reader-reload-btn"
                class="px-5 py-2.5 rounded-lg bg-[#E60012] hover:bg-red-700 text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
              >
                &#8635; ${t('readerReloadBtn')}
              </button>
              <button
                type="button"
                data-open-series="${esc(series.id)}"
                class="px-4 py-2.5 rounded-lg bg-[#262626] hover:bg-[#333333] border border-white/15 text-white text-xs font-bold uppercase"
              >
                ${t('readerBackSeries')}
              </button>
              ${
                olderChap
                  ? `<button type="button" data-open-reader="${esc(series.id)}" data-chapter="${olderChap}" class="px-3.5 py-2.5 rounded-lg bg-[#121212] border border-[#333333] text-[#B3B3B3] hover:text-white text-xs font-bold uppercase">
                      &larr; #${String(olderChap).padStart(3, '0')}
                    </button>`
                  : ''
              }
              ${
                newerChap
                  ? `<button type="button" data-open-reader="${esc(series.id)}" data-chapter="${newerChap}" class="px-3.5 py-2.5 rounded-lg bg-[#121212] border border-[#333333] text-[#B3B3B3] hover:text-white text-xs font-bold uppercase">
                      #${String(newerChap).padStart(3, '0')} &rarr;
                    </button>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    }

    // Hay páginas locales reales encontradas
    if (state.readerMode === 'vertical') {
      return `
        <div class="max-w-3xl mx-auto space-y-3 py-6 px-2 sm:px-4">
          ${scan.pages
            .map(
              (src, idx) => `
              <figure class="rounded overflow-hidden shadow-2xl border border-white/10 bg-[#181818]">
                <img src="${esc(src)}" alt="${esc(series.title)} ${esc(chapInfo.codigo)} - Pág. ${idx + 1}" class="w-full h-auto block">
              </figure>
            `
            )
            .join('')}
          ${
            scan.status === 'loading'
              ? `<div class="py-4 text-center text-xs text-[#B3B3B3]">${t('readerLoading')} (${totalPages})</div>`
              : ''
          }
        </div>
      `;
    }

    // Modo Horizontal Japonés (Derecha -> Izquierda)
    const pageIdx = Math.max(0, Math.min(state.readerPage, totalPages - 1));
    const isDouble = state.readerSpread === 'double' && pageIdx + 1 < totalPages;
    const rightPageSrc = scan.pages[pageIdx];
    const leftPageSrc = isDouble ? scan.pages[pageIdx + 1] : null;

    return `
      <div class="relative max-w-6xl mx-auto py-4 px-2 sm:px-6 flex flex-col items-center">
        <div class="relative w-full flex justify-center reader-page-stage">
          <div class="relative flex justify-center gap-1 max-h-[82vh]">
            ${
              leftPageSrc
                ? `<img src="${esc(leftPageSrc)}" alt="Pág. ${pageIdx + 2}" class="hidden md:block max-h-[80vh] w-auto object-contain rounded shadow-2xl border border-white/15 bg-[#181818]">`
                : ''
            }
            <img src="${esc(rightPageSrc)}" alt="Pág. ${pageIdx + 1}" class="max-h-[80vh] w-auto object-contain rounded shadow-2xl border border-white/15 bg-[#181818]">
          </div>

          <button
            type="button"
            id="reader-zone-next"
            aria-label="${t('readerPrevPage')}"
            class="absolute inset-y-0 left-0 w-1/2 cursor-w-resize group flex items-center justify-start pl-3 focus:outline-none"
          >
            <span class="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded bg-[#121212]/90 border border-[#E60012] text-white text-xs font-bold">
              ${t('readerPrevPage')}
            </span>
          </button>
          <button
            type="button"
            id="reader-zone-prev"
            aria-label="${t('readerNextPage')}"
            class="absolute inset-y-0 right-0 w-1/2 cursor-e-resize group flex items-center justify-end pr-3 focus:outline-none"
          >
            <span class="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded bg-[#121212]/90 border border-white/20 text-white text-xs font-bold">
              ${t('readerNextPage')}
            </span>
          </button>
        </div>

        <div class="w-full max-w-2xl mt-4 px-2 flex items-center gap-4">
          <span class="text-xs font-bold text-[#FFC107] shrink-0">${totalPages}</span>
          <input
            id="reader-slider"
            type="range"
            min="0"
            max="${Math.max(0, totalPages - 1)}"
            value="${pageIdx}"
            dir="rtl"
            aria-label="Progreso de lectura"
            class="w-full accent-[#E60012] cursor-pointer"
          >
          <span class="text-xs font-bold text-white shrink-0">${pageIdx + 1}</span>
        </div>
        <p class="text-[11px] text-[#B3B3B3] mt-1.5">
          ${
            state.lang === 'es'
              ? `Pág. ${pageIdx + 1} / ${totalPages} · Lectura Japonesa Der → Izq (flecha ← o clic izquierdo para avanzar)`
              : `Page ${pageIdx + 1} / ${totalPages} · Japanese Right → Left (press ← or click left edge for next)`
          }
        </p>
      </div>
    `;
  }

  function updateReaderStageDom() {
    const stage = document.getElementById('reader-stage-container');
    if (!stage || state.route !== 'reader') return;
    const series = window.findSeriesById(state.seriesId);
    if (!series) return;
    const chapInfo = window.getChapterInfo(series, state.chapterNum);
    stage.innerHTML = renderReaderStageHtml(series, chapInfo);
  }

  async function ensureChapterPagesLoaded(forceRefresh = false) {
    if (state.route !== 'reader' || !window.MangaLocalReader) return;
    const series = window.findSeriesById(state.seriesId);
    if (!series) return;

    const chapInfo = window.getChapterInfo(series, state.chapterNum);
    const targetRoute = chapInfo.ruta;

    if (!forceRefresh) {
      const cached = window.MangaLocalReader.getCached(targetRoute);
      if (cached && state.readerScan.route === targetRoute && state.readerScan.status === cached.status) {
        return;
      }
      if (cached) {
        state.readerScan = {
          route: targetRoute,
          status: cached.status,
          pages: [...cached.pages],
          token: state.readerScan.token
        };
        updateReaderStageDom();
        return;
      }
    }

    const token = state.readerScan.token + 1;
    state.readerScan = {
      route: targetRoute,
      status: 'scanning',
      pages: [],
      token
    };
    updateReaderStageDom();

    await window.MangaLocalReader.discoverPages(targetRoute, {
      forceRefresh,
      shouldContinue: () => state.route === 'reader' && state.readerScan.token === token,
      onUpdate: (res) => {
        if (state.route !== 'reader' || state.readerScan.token !== token) return;
        state.readerScan = {
          route: targetRoute,
          status: res.status,
          pages: [...res.pages],
          token
        };
        if (state.readerPage >= res.pages.length) {
          state.readerPage = Math.max(0, res.pages.length - 1);
        }
        updateReaderStageDom();
      }
    });
  }

  function renderReaderView() {
    const series = window.findSeriesById(state.seriesId);
    if (!series) return '';

    const chapNum = Number(state.chapterNum) || series.latestChapter;
    const chapInfo = window.getChapterInfo(series, chapNum);
    const newerChap = chapNum < series.latestChapter ? chapNum + 1 : null;
    const olderChap = chapNum > 1 ? chapNum - 1 : null;
    const bgCls = state.readerBg === 'pure' ? 'bg-black' : 'bg-[#121212]';

    // Selector compacto para series largas (>100 caps muestra bloque actual + extremos) o completo
    const caps = series.capitulos || [];
    const chapOptionsHtml = [...caps]
      .reverse()
      .map(
        (c) =>
          `<option value="${c.numero}" ${c.numero === chapNum ? 'selected' : ''}>${esc(c.codigo)} - ${esc(c.carpeta)}</option>`
      )
      .join('');

    return `
      <div class="view-enter min-h-screen ${bgCls}">
        <div class="sticky top-16 z-30 bg-[#181818]/95 backdrop-blur border-b border-[#2C2C2C] px-4 py-2.5">
          <div class="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <button
                type="button"
                data-open-series="${esc(series.id)}"
                class="px-3 py-1.5 rounded bg-[#262626] hover:bg-[#E60012] text-white text-xs font-bold transition-colors shrink-0"
              >
                &larr; ${t('readerBackSeries')}
              </button>
              <div class="min-w-0">
                <div class="flex items-center gap-2">
                  <p class="font-display text-base font-bold uppercase text-white truncate">${esc(series.title)}</p>
                  <span class="px-1.5 py-0.5 rounded bg-[#FFC107] text-[#121212] text-[10px] font-black">${esc(chapInfo.codigo)}</span>
                </div>
                <p class="text-[11px] font-mono text-[#B3B3B3] truncate">${esc(chapInfo.ruta)}</p>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <select id="reader-chap-select" aria-label="Capítulo" class="max-w-[180px] sm:max-w-[230px] px-2.5 py-1.5 rounded bg-[#121212] border border-[#333333] text-xs font-bold text-white">
                ${chapOptionsHtml}
              </select>

              <button
                type="button"
                id="reader-mode-btn"
                class="px-3 py-1.5 rounded bg-[#E60012] text-white text-xs font-bold"
              >
                ${state.readerMode === 'rtl' ? t('readerModeRTL') : t('readerModeVert')}
              </button>

              ${
                state.readerMode === 'rtl'
                  ? `<button type="button" id="reader-spread-btn" class="hidden md:inline-flex px-3 py-1.5 rounded bg-[#262626] border border-white/15 text-white text-xs font-bold">
                      ${state.readerSpread === 'double' ? t('readerSpreadDouble') : t('readerSpreadSingle')}
                    </button>`
                  : ''
              }

              <button type="button" id="reader-bg-btn" class="px-3 py-1.5 rounded bg-[#262626] border border-white/15 text-[#B3B3B3] hover:text-white text-xs font-bold">
                ${state.readerBg === 'pure' ? 'BG: #000' : 'BG: #121212'}
              </button>

              <button type="button" id="reader-reload-btn" title="${esc(t('readerReloadBtn'))}" class="px-2.5 py-1.5 rounded bg-[#262626] border border-white/15 text-[#FFC107] hover:bg-[#333333] text-xs font-bold">
                &#8635;
              </button>
            </div>
          </div>
        </div>

        <div id="reader-stage-container">
          ${renderReaderStageHtml(series, chapInfo)}
        </div>

        <div class="max-w-3xl mx-auto px-4 pb-10">
          <div class="bg-[#1E1E1E] border border-[#2C2C2C] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">
            ${
              olderChap
                ? `<button type="button" data-open-reader="${esc(series.id)}" data-chapter="${olderChap}" class="px-4 py-2 rounded-lg bg-[#262626] hover:bg-[#333333] text-white text-xs font-bold uppercase">
                    &larr; ${t('readerPrevChap')} (#${olderChap})
                  </button>`
                : '<span></span>'
            }
            <button type="button" data-open-series="${esc(series.id)}" class="px-4 py-2 rounded-lg bg-[#121212] hover:bg-[#262626] border border-white/15 text-[#B3B3B3] hover:text-white text-xs font-bold uppercase">
              ${t('readerBackSeries')}
            </button>
            ${
              newerChap
                ? `<button type="button" data-open-reader="${esc(series.id)}" data-chapter="${newerChap}" class="px-5 py-2 rounded-lg bg-[#E60012] hover:bg-red-700 text-white text-xs font-extrabold uppercase">
                    ${t('readerNextChap')} (#${newerChap}) &rarr;
                  </button>`
                : '<span></span>'
            }
          </div>
        </div>
      </div>
    `;
  }

  function updateHeaderUi() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      el.textContent = t(k);
    });

    const searchDesktop = document.getElementById('search-input-desktop');
    const searchMobile = document.getElementById('search-input-mobile');
    if (searchDesktop) searchDesktop.placeholder = t('searchPlaceholder');
    if (searchMobile) searchMobile.placeholder = t('searchPlaceholder');

    document.querySelectorAll('[data-nav]').forEach((link) => {
      const target = link.dataset.nav;
      const isCurrent = state.route === target && !state.searchQuery.trim();
      link.classList.toggle('text-white', isCurrent);
      link.classList.toggle('border-[#E60012]', isCurrent);
      link.classList.toggle('text-[#B3B3B3]', !isCurrent);
      link.classList.toggle('border-transparent', !isCurrent);
    });

    const langEs = document.getElementById('lang-btn-es');
    const langEn = document.getElementById('lang-btn-en');
    if (langEs && langEn) {
      langEs.classList.toggle('bg-[#E60012]', state.lang === 'es');
      langEs.classList.toggle('text-white', state.lang === 'es');
      langEs.classList.toggle('text-[#B3B3B3]', state.lang !== 'es');
      langEn.classList.toggle('bg-[#E60012]', state.lang === 'en');
      langEn.classList.toggle('text-white', state.lang === 'en');
      langEn.classList.toggle('text-[#B3B3B3]', state.lang !== 'en');
    }

    const favBadge = document.getElementById('nav-fav-count');
    if (favBadge) {
      favBadge.textContent = String(state.favorites.length);
    }
  }

  function stepReaderPage(delta) {
    const total = state.readerScan.pages.length;
    if (total === 0) return;
    const step = state.readerSpread === 'double' && state.readerMode === 'rtl' ? 2 : 1;
    const next = state.readerPage + (delta > 0 ? step : -step);
    state.readerPage = Math.max(0, Math.min(total - 1, next));
    updateReaderStageDom();
  }

  function syncUrlHash() {
    let newHash = `#${state.route}`;
    if (state.route === 'series') newHash = `#title/${state.seriesId}`;
    if (state.route === 'reader') newHash = `#read/${state.seriesId}/${state.chapterNum}`;
    if (window.location.hash !== newHash) {
      history.replaceState(null, '', newHash);
    }
  }

  function applyHashFromUrl() {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const parts = hash.split('/');
    if (parts[0] === 'title' && parts[1]) {
      state.route = 'series';
      state.seriesId = parts[1];
      state.chapterRangeStart = null;
    } else if (parts[0] === 'read' && parts[1]) {
      state.route = 'reader';
      state.seriesId = parts[1];
      state.chapterNum = Number(parts[2]) || 1;
      state.readerPage = 0;
    } else if (['updates', 'featured', 'list', 'favorites'].includes(parts[0])) {
      state.route = parts[0];
    }
  }

  function resetHeroAutoPlay() {
    if (heroTimer) clearInterval(heroTimer);
    if (state.route === 'updates' && !state.searchQuery.trim() && state.catalog.length > 0) {
      const heroCount = state.catalog.filter((s) => s.featuredHero).length || Math.min(4, state.catalog.length);
      heroTimer = setInterval(() => {
        const carousel = document.getElementById('hero-carousel');
        if (carousel && carousel.matches(':hover')) return;
        state.heroIndex = (state.heroIndex + 1) % heroCount;
        renderApp(false);
      }, 6500);
    }
  }

  function renderApp(scrollTop = true) {
    const root = document.getElementById('app-root');
    if (!root) return;

    updateHeaderUi();

    if (!state.catalogLoaded) {
      root.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
          <div class="w-10 h-10 mx-auto rounded-full border-4 border-[#2C2C2C] border-t-[#E60012] animate-spin"></div>
          <p class="text-xs font-bold uppercase tracking-widest text-[#B3B3B3]">Cargando catálogo mangas.json...</p>
        </div>
      `;
      return;
    }

    if (state.searchQuery.trim()) {
      root.innerHTML = renderSearchView();
    } else if (state.route === 'featured') {
      root.innerHTML = renderFeaturedView();
    } else if (state.route === 'list') {
      root.innerHTML = renderCatalogListView();
    } else if (state.route === 'favorites') {
      root.innerHTML = renderFavoritesView();
    } else if (state.route === 'series') {
      root.innerHTML = renderSeriesDetailView();
    } else if (state.route === 'reader') {
      root.innerHTML = renderReaderView();
      ensureChapterPagesLoaded(false);
    } else {
      root.innerHTML = renderUpdatesView();
    }

    syncUrlHash();
    resetHeroAutoPlay();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      state.searchQuery = '';
      const dInput = document.getElementById('search-input-desktop');
      const mInput = document.getElementById('search-input-mobile');
      if (dInput) dInput.value = '';
      if (mInput) mInput.value = '';
      state.route = navBtn.dataset.nav;
      const mobileMenu = document.getElementById('mobile-nav-drawer');
      if (mobileMenu) mobileMenu.classList.add('hidden');
      renderApp();
      return;
    }

    const openReaderBtn = e.target.closest('[data-open-reader]');
    if (openReaderBtn) {
      e.preventDefault();
      state.searchQuery = '';
      state.route = 'reader';
      state.seriesId = openReaderBtn.dataset.openReader;
      state.chapterNum = Number(openReaderBtn.dataset.chapter) || 1;
      state.readerPage = 0;
      state.history[state.seriesId] = state.chapterNum;
      safeWriteStorage(STORAGE_KEYS.history, state.history);
      renderApp();
      return;
    }

    const openSeriesBtn = e.target.closest('[data-open-series]');
    if (openSeriesBtn) {
      e.preventDefault();
      state.searchQuery = '';
      state.route = 'series';
      state.seriesId = openSeriesBtn.dataset.openSeries;
      state.chapterRangeStart = null;
      renderApp();
      return;
    }

    const tabBtn = e.target.closest('[data-updates-tab]');
    if (tabBtn) {
      state.updatesTab = tabBtn.dataset.updatesTab;
      renderApp(false);
      return;
    }

    const rangeBtn = e.target.closest('[data-chap-range]');
    if (rangeBtn) {
      state.chapterRangeStart = Number(rangeBtn.dataset.chapRange);
      renderApp(false);
      return;
    }

    const genreBtn = e.target.closest('[data-genre-filter]');
    if (genreBtn) {
      state.listGenre = genreBtn.dataset.genreFilter;
      renderApp(false);
      return;
    }

    const heroDot = e.target.closest('[data-hero-dot]');
    if (heroDot) {
      state.heroIndex = Number(heroDot.dataset.heroDot);
      renderApp(false);
      return;
    }

    if (e.target.closest('#hero-prev')) {
      const heroCount = state.catalog.filter((s) => s.featuredHero).length || Math.min(4, state.catalog.length);
      state.heroIndex = (state.heroIndex - 1 + heroCount) % heroCount;
      renderApp(false);
      return;
    }

    if (e.target.closest('#hero-next')) {
      const heroCount = state.catalog.filter((s) => s.featuredHero).length || Math.min(4, state.catalog.length);
      state.heroIndex = (state.heroIndex + 1) % heroCount;
      renderApp(false);
      return;
    }

    const favToggle = e.target.closest('#toggle-fav-btn');
    if (favToggle) {
      const id = favToggle.dataset.favId;
      const idx = state.favorites.indexOf(id);
      if (idx === -1) state.favorites.push(id);
      else state.favorites.splice(idx, 1);
      safeWriteStorage(STORAGE_KEYS.favorites, state.favorites);
      renderApp(false);
      return;
    }

    if (e.target.closest('#clear-search-btn')) {
      state.searchQuery = '';
      const dInput = document.getElementById('search-input-desktop');
      const mInput = document.getElementById('search-input-mobile');
      if (dInput) dInput.value = '';
      if (mInput) mInput.value = '';
      renderApp();
      return;
    }

    if (e.target.closest('#reader-zone-next')) {
      stepReaderPage(1);
      return;
    }

    if (e.target.closest('#reader-zone-prev')) {
      stepReaderPage(-1);
      return;
    }

    if (e.target.closest('#reader-mode-btn')) {
      state.readerMode = state.readerMode === 'rtl' ? 'vertical' : 'rtl';
      renderApp(false);
      return;
    }

    if (e.target.closest('#reader-spread-btn')) {
      state.readerSpread = state.readerSpread === 'single' ? 'double' : 'single';
      updateReaderStageDom();
      const spreadBtn = document.getElementById('reader-spread-btn');
      if (spreadBtn) {
        spreadBtn.textContent = state.readerSpread === 'double' ? t('readerSpreadDouble') : t('readerSpreadSingle');
      }
      return;
    }

    if (e.target.closest('#reader-bg-btn')) {
      state.readerBg = state.readerBg === 'pure' ? 'coal' : 'pure';
      renderApp(false);
      return;
    }

    if (e.target.closest('#reader-reload-btn')) {
      const series = window.findSeriesById(state.seriesId);
      if (series) {
        const chapInfo = window.getChapterInfo(series, state.chapterNum);
        window.MangaLocalReader.clearCache(chapInfo.ruta);
        ensureChapterPagesLoaded(true);
      }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'catalog-sort') {
      state.listSort = e.target.value;
      renderApp(false);
    } else if (e.target.id === 'reader-chap-select') {
      state.chapterNum = Number(e.target.value);
      state.readerPage = 0;
      state.history[state.seriesId] = state.chapterNum;
      safeWriteStorage(STORAGE_KEYS.history, state.history);
      renderApp();
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'reader-slider') {
      state.readerPage = Number(e.target.value);
      updateReaderStageDom();
    } else if (e.target.id === 'search-input-desktop' || e.target.id === 'search-input-mobile') {
      state.searchQuery = e.target.value;
      renderApp(false);
    }
  });

  document.addEventListener('submit', (e) => {
    if (e.target.id === 'series-comment-form') {
      e.preventDefault();
      const input = document.getElementById('series-comment-input');
      const val = input.value.trim();
      if (!val) return;
      const all = safeReadStorage(STORAGE_KEYS.comments, {});
      all[state.seriesId] = all[state.seriesId] || [];
      all[state.seriesId].unshift({ user: 'LectorPulse', text: val, spoiler: false });
      safeWriteStorage(STORAGE_KEYS.comments, all);
      renderApp(false);
    } else if (e.target.id === 'chapter-jump-form') {
      e.preventDefault();
      const series = window.findSeriesById(state.seriesId);
      const input = document.getElementById('chapter-jump-input');
      const num = Math.max(1, Math.min(series.latestChapter, Number(input?.value) || 1));
      state.route = 'reader';
      state.chapterNum = num;
      state.readerPage = 0;
      state.history[state.seriesId] = num;
      safeWriteStorage(STORAGE_KEYS.history, state.history);
      renderApp();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (state.route === 'reader' && state.readerMode === 'rtl') {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepReaderPage(1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepReaderPage(-1);
      }
    }
    if (e.key === 'Enter' && document.activeElement?.dataset?.openSeries) {
      document.activeElement.click();
    }
  });

  window.addEventListener('DOMContentLoaded', async () => {
    applyHashFromUrl();

    const langEs = document.getElementById('lang-btn-es');
    const langEn = document.getElementById('lang-btn-en');
    if (langEs) {
      langEs.addEventListener('click', () => {
        state.lang = 'es';
        safeWriteStorage(STORAGE_KEYS.lang, 'es');
        renderApp(false);
      });
    }
    if (langEn) {
      langEn.addEventListener('click', () => {
        state.lang = 'en';
        safeWriteStorage(STORAGE_KEYS.lang, 'en');
        renderApp(false);
      });
    }

    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        mobileDrawer.classList.toggle('hidden');
      });
    }

    renderApp(false);

    state.catalog = await window.loadMangaCatalog();
    state.catalogLoaded = true;
    renderApp(false);
  });

  window.addEventListener('hashchange', () => {
    applyHashFromUrl();
    renderApp();
  });
})();
