'use strict';
const prefix = 'noemfold-static-' + self.registration.scope + '-';
const cacheName = prefix + 'a8cdf9ddf44a5267';
const path = file => new URL(file, self.registration.scope).href;
const shell = new URL(self.registration.scope).pathname;
const assets = new Set(["index.html","mark.svg","manifest.webmanifest","icon-192.png","icon-512.png","assets/Figures-B_jZRd67.js","assets/Graph-BTIlrsv5.js","assets/KaTeX_AMS-Regular-BQhdFMY1.woff2","assets/KaTeX_AMS-Regular-DMm9YOAa.woff","assets/KaTeX_AMS-Regular-DRggAlZN.ttf","assets/KaTeX_Caligraphic-Bold-ATXxdsX0.ttf","assets/KaTeX_Caligraphic-Bold-BEiXGLvX.woff","assets/KaTeX_Caligraphic-Bold-Dq_IR9rO.woff2","assets/KaTeX_Caligraphic-Regular-CTRA-rTL.woff","assets/KaTeX_Caligraphic-Regular-Di6jR-x-.woff2","assets/KaTeX_Caligraphic-Regular-wX97UBjC.ttf","assets/KaTeX_Fraktur-Bold-BdnERNNW.ttf","assets/KaTeX_Fraktur-Bold-BsDP51OF.woff","assets/KaTeX_Fraktur-Bold-CL6g_b3V.woff2","assets/KaTeX_Fraktur-Regular-CB_wures.ttf","assets/KaTeX_Fraktur-Regular-CTYiF6lA.woff2","assets/KaTeX_Fraktur-Regular-Dxdc4cR9.woff","assets/KaTeX_Main-Bold-Cx986IdX.woff2","assets/KaTeX_Main-Bold-Jm3AIy58.woff","assets/KaTeX_Main-Bold-waoOVXN0.ttf","assets/KaTeX_Main-BoldItalic-DxDJ3AOS.woff2","assets/KaTeX_Main-BoldItalic-DzxPMmG6.ttf","assets/KaTeX_Main-BoldItalic-SpSLRI95.woff","assets/KaTeX_Main-Italic-3WenGoN9.ttf","assets/KaTeX_Main-Italic-BMLOBm91.woff","assets/KaTeX_Main-Italic-NWA7e6Wa.woff2","assets/KaTeX_Main-Regular-B22Nviop.woff2","assets/KaTeX_Main-Regular-Dr94JaBh.woff","assets/KaTeX_Main-Regular-ypZvNtVU.ttf","assets/KaTeX_Math-BoldItalic-B3XSjfu4.ttf","assets/KaTeX_Math-BoldItalic-CZnvNsCZ.woff2","assets/KaTeX_Math-BoldItalic-iY-2wyZ7.woff","assets/KaTeX_Math-Italic-DA0__PXp.woff","assets/KaTeX_Math-Italic-flOr_0UB.ttf","assets/KaTeX_Math-Italic-t53AETM-.woff2","assets/KaTeX_SansSerif-Bold-CFMepnvq.ttf","assets/KaTeX_SansSerif-Bold-D1sUS0GD.woff2","assets/KaTeX_SansSerif-Bold-DbIhKOiC.woff","assets/KaTeX_SansSerif-Italic-C3H0VqGB.woff2","assets/KaTeX_SansSerif-Italic-DN2j7dab.woff","assets/KaTeX_SansSerif-Italic-YYjJ1zSn.ttf","assets/KaTeX_SansSerif-Regular-BNo7hRIc.ttf","assets/KaTeX_SansSerif-Regular-CS6fqUqJ.woff","assets/KaTeX_SansSerif-Regular-DDBCnlJ7.woff2","assets/KaTeX_Script-Regular-C5JkGWo-.ttf","assets/KaTeX_Script-Regular-D3wIWfF6.woff2","assets/KaTeX_Script-Regular-D5yQViql.woff","assets/KaTeX_Size1-Regular-C195tn64.woff","assets/KaTeX_Size1-Regular-Dbsnue_I.ttf","assets/KaTeX_Size1-Regular-mCD8mA8B.woff2","assets/KaTeX_Size2-Regular-B7gKUWhC.ttf","assets/KaTeX_Size2-Regular-Dy4dx90m.woff2","assets/KaTeX_Size2-Regular-oD1tc_U0.woff","assets/KaTeX_Size3-Regular-CTq5MqoE.woff","assets/KaTeX_Size3-Regular-DgpXs0kz.ttf","assets/KaTeX_Size3-Regular-gV2CO0n9.woff2","assets/KaTeX_Size4-Regular-BF-4gkZK.woff","assets/KaTeX_Size4-Regular-DWFBv043.ttf","assets/KaTeX_Size4-Regular-Dl5lxZxV.woff2","assets/KaTeX_Typewriter-Regular-C0xS9mPB.woff","assets/KaTeX_Typewriter-Regular-CO6r4hn1.woff2","assets/KaTeX_Typewriter-Regular-D3Ib7_Hf.ttf","assets/Settings-DlXKjzza.js","assets/Workspace-Cyek9kGW.js","assets/_commonjsHelpers-Cpj98o6Y.js","assets/download-D05Uq2xl.js","assets/index-BGP7w4tM.js","assets/index-CQBzTElU.css","assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","assets/inter-greek-wght-normal-CkhJZR-_.woff2","assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","assets/inter-latin-wght-normal-Dx4kXJAl.woff2","assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","assets/math-CRQ1u42C.js","assets/math-DkY1ss7a.css","assets/math-MhaQSNpR.js","assets/syntax-C1kIY5fp.js"].map(path));
// Prefer WOFF2 for offline use. Legacy font alternatives are cached when needed.
const core = [...assets].filter(url => !/[.](?:woff|ttf)$/.test(url));
async function install() {
  const cache = await caches.open(cacheName);
  try {
    for (let i = 0; i < core.length; i += 6) {
      await cache.addAll(core.slice(i, i + 6).map(url => new Request(url, { cache: 'reload' })));
    }
  } catch (error) {
    await caches.delete(cacheName);
    throw error;
  }
}
self.addEventListener('install', event => event.waitUntil(install()));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName)
    .map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('Authorization')) return;
  const url = new URL(request.url);
  if (url.search || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate' && (url.pathname === shell || url.pathname === shell + 'index.html')) {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match(path('index.html')))));
    return;
  }
  if (assets.has(url.href)) {
    const cache = caches.open(cacheName);
    event.respondWith(cache.then(async store => {
      const cached = await store.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && /[.](?:woff|ttf)$/.test(url.pathname)) {
        await store.put(request, response.clone()).catch(() => {});
      }
      return response;
    }));
  }
});
