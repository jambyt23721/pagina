// mangaweb/reader.js - Buscador secuencial de páginas locales (.jpg, .png, .webp) para modo Horizontal/Vertical

(function () {
  const EXTENSIONS = ['.jpg', '.png', '.webp'];
  const MAX_PAGES = 250;
  const routeCache = new Map();

  function probeImage(url) {
    return new Promise((resolve) => {
      const img = new Image();
      let settled = false;

      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          resolve(null);
        }
      }, 4000);

      img.onload = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (img.naturalWidth > 0) {
          resolve(url);
        } else {
          resolve(null);
        }
      };

      img.onerror = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(null);
      };

      img.src = url;
    });
  }

  function formatNum(n, padDigits) {
    if (padDigits <= 1) return String(n);
    return String(n).padStart(padDigits, '0');
  }

  async function findImageForIndex(baseRoute, num, padDigits, preferredExt) {
    const orderedExts = preferredExt
      ? [preferredExt, ...EXTENSIONS.filter((e) => e !== preferredExt)]
      : EXTENSIONS;

    const cleanRoute = String(baseRoute || '').replace(/\/+$/, '');
    const stem = formatNum(num, padDigits);
    const urls = orderedExts.map((ext) => `${cleanRoute}/${stem}${ext}`);

    const results = await Promise.all(urls.map(probeImage));
    for (let i = 0; i < results.length; i++) {
      if (results[i]) {
        return { url: results[i], ext: orderedExts[i], padDigits };
      }
    }
    return null;
  }

  async function detectFirstPage(baseRoute) {
    // Prioridad estándar 01.jpg/.png/.webp; si no existe, prueba 001.* y 1.*
    const twoDigit = await findImageForIndex(baseRoute, 1, 2, null);
    if (twoDigit) return twoDigit;

    const threeDigit = await findImageForIndex(baseRoute, 1, 3, null);
    if (threeDigit) return threeDigit;

    const unpadded = await findImageForIndex(baseRoute, 1, 1, null);
    if (unpadded) return unpadded;

    return null;
  }

  window.MangaLocalReader = {
    clearCache(route) {
      if (route) {
        routeCache.delete(route);
      } else {
        routeCache.clear();
      }
    },

    getCached(route) {
      return routeCache.get(route) || null;
    },

    async discoverPages(baseRoute, options = {}) {
      const { forceRefresh = false, shouldContinue = () => true, onUpdate = () => {} } = options;

      if (!forceRefresh && routeCache.has(baseRoute)) {
        const cached = routeCache.get(baseRoute);
        onUpdate(cached, true);
        return cached;
      }

      const first = await detectFirstPage(baseRoute);
      if (!shouldContinue()) return null;

      if (!first) {
        const emptyResult = { status: 'empty', pages: [] };
        routeCache.set(baseRoute, emptyResult);
        onUpdate(emptyResult, true);
        return emptyResult;
      }

      const pages = [first.url];
      const padDigits = first.padDigits;
      let preferredExt = first.ext;

      onUpdate({ status: 'loading', pages: [...pages] }, false);

      for (let num = 2; num <= MAX_PAGES; num++) {
        if (!shouldContinue()) return null;
        const found = await findImageForIndex(baseRoute, num, padDigits, preferredExt);
        if (!shouldContinue()) return null;

        if (!found) {
          break;
        }
        preferredExt = found.ext;
        pages.push(found.url);
        onUpdate({ status: 'loading', pages: [...pages] }, false);
      }

      const doneResult = { status: 'ready', pages };
      routeCache.set(baseRoute, doneResult);
      onUpdate(doneResult, true);
      return doneResult;
    }
  };
})();
