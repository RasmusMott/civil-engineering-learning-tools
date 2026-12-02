/*! Civil Engineering Learning Tools · © 2026 Rasmus Mott Frandsen. All rights reserved. Published build; copying, modifying or redistributing this code is not permitted without written permission. Original: https://rasmusmott.github.io/civil-engineering-learning-tools/ */
// Written by tools/pwa.js. Do not edit; rebuild the site instead.
"use strict";
var VERSION = "60902e42f9";
var PREFIX = "celt-";
var CACHE = PREFIX + VERSION;
var FILES = ["icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","index.html","kit/curriculum.js","kit/shell.js","kit/style.css","kit/ui.js","manifest.webmanifest","topics/finite-element-method/app/lesson-beam-element.js","topics/finite-element-method/app/lesson-verification.js","topics/finite-element-method/app/topic.js","topics/finite-element-method/core/beam.js","topics/finite-element-method/core/plane.js","topics/finite-element-method/core/selfcheck.js","topics/finite-element-method/index.html","topics/mechanics-fundamentals/app/lesson-energy.js","topics/mechanics-fundamentals/app/lesson-momentum.js","topics/mechanics-fundamentals/app/lesson-newton-hoist.js","topics/mechanics-fundamentals/app/lesson-vectors-units.js","topics/mechanics-fundamentals/app/topic.js","topics/mechanics-fundamentals/core/energy.js","topics/mechanics-fundamentals/core/impulse.js","topics/mechanics-fundamentals/core/newton.js","topics/mechanics-fundamentals/core/selfcheck.js","topics/mechanics-fundamentals/core/units.js","topics/mechanics-fundamentals/core/vectors.js","topics/mechanics-fundamentals/index.html","topics/reinforced-concrete/app/lesson-shear.js","topics/reinforced-concrete/app/lesson-uls-bending.js","topics/reinforced-concrete/app/topic.js","topics/reinforced-concrete/core/flexure.js","topics/reinforced-concrete/core/selfcheck.js","topics/reinforced-concrete/core/shear.js","topics/reinforced-concrete/index.html","topics/statics/app/lesson-connected.js","topics/statics/app/lesson-distributed.js","topics/statics/app/lesson-frames.js","topics/statics/app/lesson-moment.js","topics/statics/app/lesson-section-forces.js","topics/statics/app/lesson-supports.js","topics/statics/app/lesson-tipping.js","topics/statics/app/lesson-trusses.js","topics/statics/app/topic.js","topics/statics/core/braced.js","topics/statics/core/distributed.js","topics/statics/core/frame.js","topics/statics/core/moments.js","topics/statics/core/reactions.js","topics/statics/core/section.js","topics/statics/core/selfcheck.js","topics/statics/core/tipping.js","topics/statics/core/truss.js","topics/statics/index.html","topics/strength-of-materials/app/lesson-bending-stress.js","topics/strength-of-materials/app/lesson-mohr.js","topics/strength-of-materials/app/lesson-plastic-moment.js","topics/strength-of-materials/app/lesson-section-properties.js","topics/strength-of-materials/app/lesson-shear-stress.js","topics/strength-of-materials/app/lesson-stress-strain.js","topics/strength-of-materials/app/lesson-torsion.js","topics/strength-of-materials/app/topic.js","topics/strength-of-materials/core/axial.js","topics/strength-of-materials/core/bending.js","topics/strength-of-materials/core/mohr.js","topics/strength-of-materials/core/plastic.js","topics/strength-of-materials/core/section.js","topics/strength-of-materials/core/selfcheck.js","topics/strength-of-materials/core/shear.js","topics/strength-of-materials/core/torsion.js","topics/strength-of-materials/index.html","topics/structural-dynamics/app/lesson-beam-tower.js","topics/structural-dynamics/app/lesson-fatigue.js","topics/structural-dynamics/app/lesson-mdof-modes.js","topics/structural-dynamics/app/lesson-morison.js","topics/structural-dynamics/app/lesson-newmark.js","topics/structural-dynamics/app/lesson-sdof-free.js","topics/structural-dynamics/app/lesson-sdof-harmonic.js","topics/structural-dynamics/app/lesson-spectra.js","topics/structural-dynamics/app/topic.js","topics/structural-dynamics/core/beam.js","topics/structural-dynamics/core/beamfe.js","topics/structural-dynamics/core/fatigue.js","topics/structural-dynamics/core/mdof.js","topics/structural-dynamics/core/morison.js","topics/structural-dynamics/core/newmark.js","topics/structural-dynamics/core/sdof.js","topics/structural-dynamics/core/selfcheck.js","topics/structural-dynamics/core/spectra.js","topics/structural-dynamics/index.html"];
var EXTERNAL = ["https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-svg.min.js"];
var FONT_CSS = ["https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap"];
var FONT_SUBSETS = ["latin","latin-ext","greek"];
var EXT_HOSTS = ["fonts.googleapis.com","cdnjs.cloudflare.com","fonts.gstatic.com"];

// One file from another host. A copy from an earlier version is reused when there is one
// (MathJax is 2 MB and its address never changes). Never fails the installation.
function grab(cache, url, fresh) {
  return (fresh ? Promise.resolve(null) : caches.match(url)).then(function (old) {
    if (old) return cache.put(url, old.clone()).then(function () { return old; });
    return fetch(url, { mode: "cors", credentials: "omit" }).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      return cache.put(url, res.clone()).then(function () { return res; });
    });
  }).catch(function () {
    if (!fresh) return null;
    return caches.match(url).then(function (old) { return old ? cache.put(url, old.clone()).then(function () { return old; }) : null; });
  });
}

// The fonts stylesheet names one file per alphabet. Keep the ones the lessons use.
function fontFiles(css) {
  var urls = [], any = [], re = /\/\*\s*([\w-]+)\s*\*\/|url\((https:[^)]+)\)/g, m, subset = null;
  while ((m = re.exec(css))) {
    if (m[1]) { subset = m[1]; continue; }
    any.push(m[2]);
    if (subset && FONT_SUBSETS.indexOf(subset) >= 0) urls.push(m[2]);
  }
  return urls.length ? urls : any;
}

self.addEventListener("install", function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) {
    return cache.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); })).then(function () {
      var jobs = EXTERNAL.map(function (u) { return grab(cache, u, false); });
      FONT_CSS.forEach(function (u) {
        jobs.push(grab(cache, u, true).then(function (res) {
          if (!res) return null;
          return res.clone().text().then(function (css) {
            return Promise.all(fontFiles(css).map(function (f) { return grab(cache, f, false); }));
          });
        }));
      });
      return Promise.all(jobs);
    });
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k.indexOf(PREFIX) === 0 && k !== CACHE ? caches.delete(k) : null;
    }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) {
    if (url.href.indexOf(self.registration.scope) !== 0) return;
    var key = url.origin + url.pathname + (url.pathname.slice(-1) === "/" ? "index.html" : "");
    event.respondWith(caches.open(CACHE).then(function (cache) {
      return cache.match(key, { ignoreVary: true }).then(function (hit) { return hit || fetch(req); });
    }));
  } else if (EXT_HOSTS.indexOf(url.hostname) >= 0) {
    // Served from the copy; a file not seen before is fetched and kept for next time.
    event.respondWith(caches.open(CACHE).then(function (cache) {
      return cache.match(req.url, { ignoreVary: true }).then(function (hit) {
        if (hit) return hit;
        return fetch(req.url, { mode: "cors", credentials: "omit" }).then(function (res) {
          if (res.ok) cache.put(req.url, res.clone());
          return res;
        }).catch(function () { return fetch(req); });
      });
    }));
  }
});
