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
    "revision": "baab8d63abd223eb3fa1ce70b4d1ba3a"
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
    "url": "assets/rolldown-runtime-DRW34idl.js",
    "revision": null
  }, {
    "url": "assets/react-vendor-DmorJw_1.js",
    "revision": null
  }, {
    "url": "assets/quran-data-Bmxg4sf8.js",
    "revision": null
  }, {
    "url": "assets/index-sNnOWUYW.js",
    "revision": null
  }, {
    "url": "assets/index-Bmgy-nEd.css",
    "revision": null
  }, {
    "url": "assets/icons-B8mQkmwJ.js",
    "revision": null
  }, {
    "url": "assets/firebase-Dbe4ONBl.js",
    "revision": null
  }, {
    "url": "assets/firebase-D27MvvDY.js",
    "revision": null
  }, {
    "url": "assets/exams-catalog-CtZ6Q2KL.js",
    "revision": null
  }, {
    "url": "assets/customExamValidation-BnshcN9J.js",
    "revision": null
  }, {
    "url": "assets/VoiceRecorderControl-65vpXwIz.js",
    "revision": null
  }, {
    "url": "assets/VerifiedUpdatesChannelSection-l9L5sTXx.js",
    "revision": null
  }, {
    "url": "assets/SupportModal-C6T618tK.js",
    "revision": null
  }, {
    "url": "assets/SupportAttachmentsView-CKFFBxTL.js",
    "revision": null
  }, {
    "url": "assets/SubjectExamsModal-8Un-tUUW.js",
    "revision": null
  }, {
    "url": "assets/StudyDeckModal-Bw2QbuqT.js",
    "revision": null
  }, {
    "url": "assets/StudentForumSection-Bp7CRnK7.js",
    "revision": null
  }, {
    "url": "assets/StudentAccountModal-COKqphfq.js",
    "revision": null
  }, {
    "url": "assets/SeerahCinemaTheater-Byj0q2Sp.js",
    "revision": null
  }, {
    "url": "assets/ScientificFormulaLab-g3sQVidf.js",
    "revision": null
  }, {
    "url": "assets/ResultsHistorySection-Df8NcwmU.js",
    "revision": null
  }, {
    "url": "assets/QuranHadithSection-BTQ1p2Dg.js",
    "revision": null
  }, {
    "url": "assets/MotivationalSection-CzB33WXp.js",
    "revision": null
  }, {
    "url": "assets/MixedQuizBuilderModal-D2sBIle7.js",
    "revision": null
  }, {
    "url": "assets/LegalPolicyModal-D6Rs_2Dk.js",
    "revision": null
  }, {
    "url": "assets/InstructionVideoPlayer-CeG40tX9.js",
    "revision": null
  }, {
    "url": "assets/HonorLeaderboardModal-DjPg9gIV.js",
    "revision": null
  }, {
    "url": "assets/FaqSection-DZtnG9Ea.js",
    "revision": null
  }, {
    "url": "assets/ExamSetupModal-D_rDjxKz.js",
    "revision": null
  }, {
    "url": "assets/ExamRunner-BMH_3a4S.js",
    "revision": null
  }, {
    "url": "assets/ExamResults-5TvRpVDE.js",
    "revision": null
  }, {
    "url": "assets/CustomExamViewerModal-AxWS8-V0.js",
    "revision": null
  }, {
    "url": "assets/CustomExamLaunchModal-B3O7E3SZ.js",
    "revision": null
  }, {
    "url": "assets/CertificateVerifyModal-Qb4GMxMD.js",
    "revision": null
  }, {
    "url": "assets/AudioMessagePlayer-D3zjSiBK.js",
    "revision": null
  }, {
    "url": "assets/AdminDashboardModal-iS_LA8Tb.js",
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
