/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "e4e44326e9d3202f1452e7ee8599a888"
  }, {
    "url": "pwa-512x512.png",
    "revision": "0697ec548bcb933acf84bc6340e6aa78"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0ead4d1cbe597b04a47c16e0fc3bb7fc"
  }, {
    "url": "index.html",
    "revision": "279715824177a63c912b76fa202bbdb2"
  }, {
    "url": "icon.svg",
    "revision": "a8fde74558ff73867711888f568c3871"
  }, {
    "url": "favicon.ico",
    "revision": "ec51bfa485b5c536fe3031f9323400b7"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "765a74a9213a9f499161a2c7ccea6009"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-DN1TCW_I.js",
    "revision": null
  }, {
    "url": "assets/react-vendor-feUE8fck.js",
    "revision": null
  }, {
    "url": "assets/index-NnTkPPzr.js",
    "revision": null
  }, {
    "url": "assets/index-B7BN5dKM.css",
    "revision": null
  }, {
    "url": "assets/icons-FOM959Mt.js",
    "revision": null
  }, {
    "url": "assets/firebase-JTFKTwic.js",
    "revision": null
  }, {
    "url": "assets/SupportModal-BTRm-xdL.js",
    "revision": null
  }, {
    "url": "assets/SupportAttachmentsView-B3wQ8U2Y.js",
    "revision": null
  }, {
    "url": "assets/SubjectExamsModal-C_dSDc7P.js",
    "revision": null
  }, {
    "url": "assets/StudentAccountModal-DEErnSzI.js",
    "revision": null
  }, {
    "url": "assets/QuranHadithSection-DWkxdPJF.js",
    "revision": null
  }, {
    "url": "assets/LegalPolicyModal-6HkGhlr2.js",
    "revision": null
  }, {
    "url": "assets/InstructionVideoPlayer-CkbGrZuJ.js",
    "revision": null
  }, {
    "url": "assets/ExamSetupModal-CSjN-zd8.js",
    "revision": null
  }, {
    "url": "assets/ExamRunner-D9jo0Zz1.js",
    "revision": null
  }, {
    "url": "assets/ExamResults-ey6nr2zf.js",
    "revision": null
  }, {
    "url": "assets/CustomExamViewerModal-VZdzgvs7.js",
    "revision": null
  }, {
    "url": "assets/CustomExamLaunchModal-DoUYB1Qy.js",
    "revision": null
  }, {
    "url": "assets/AdminDashboardModal-C6T7Ow-s.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "765a74a9213a9f499161a2c7ccea6009"
  }, {
    "url": "favicon.ico",
    "revision": "ec51bfa485b5c536fe3031f9323400b7"
  }, {
    "url": "icon.svg",
    "revision": "a8fde74558ff73867711888f568c3871"
  }, {
    "url": "pwa-192x192.png",
    "revision": "0ead4d1cbe597b04a47c16e0fc3bb7fc"
  }, {
    "url": "pwa-512x512.png",
    "revision": "0697ec548bcb933acf84bc6340e6aa78"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e4e44326e9d3202f1452e7ee8599a888"
  }, {
    "url": "manifest.webmanifest",
    "revision": "3bc7dd1dc70b1c51759492f80778810e"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
