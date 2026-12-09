const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./AdminDashboardModal-DqBhCr9C.js","./icons-BD1LnNaI.js","./rolldown-runtime-B8NLbhFH.js","./firebase-Ca9r56rI.js","./react-vendor-DLuzIZ53.js","./SupportAttachmentsView-NqYPAUrh.js","./CustomExamLaunchModal-CGK_kRtD.js","./CustomExamViewerModal-1TegGXIo.js","./ExamResults-B2T9unkI.js","./ExamRunner-kzNOzYiU.js","./ExamSetupModal-CuQtedgr.js","./LegalPolicyModal-DJbhulIl.js","./StudentAccountModal-BugD8yRl.js","./SubjectExamsModal-Df9UoZ-u.js","./SupportModal-DVNiezg_.js"])))=>i.map(i=>d[i]);
import { n as require_client, t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
import { $ as Megaphone, $t as Calculator, A as RotateCw, At as Eye, Bt as ClipboardList, Ct as FlaskConical, D as Search, Dt as FileCode2, E as Send, Et as FileSpreadsheet, F as Plus, Ft as Coins, G as Monitor, Gt as CircleAlert, H as Pause, Ht as CircleX, I as Play, J as MessagesSquare, Jt as Check, Kt as ChevronUp, L as Pin, Lt as CloudUpload, Mt as ExternalLink, Nt as Download, Ot as FileCheck2, Pt as Copy, Q as Menu, Qt as CalendarClock, Rt as CloudCheck, S as ShieldCheck, St as FolderOpen, T as Share2, Tt as FileText, U as Paperclip, Ut as CircleQuestionMark, W as Moon, Wt as CircleCheck, X as MessageSquarePlus, Xt as Camera, Y as MessageSquareText, Yt as ChartColumn, Z as MessageCircle, _ as Square, _t as ImageOff, a as Volume2, an as AtSign, at as LogIn, ct as LoaderCircle, d as Upload, en as BookOpen, fn as require_react, ft as Layers, g as Sun, gt as ImagePlus, h as Trash2, i as WifiOff, in as Atom, j as RotateCcw, jt as EyeOff, kt as FileArchive, ln as ArrowLeft, lt as Link2, mt as KeyRound, n as Youtube, nn as Award, o as Video, on as ArrowUp, ot as Lock, p as TriangleAlert, pt as Landmark, q as Mic, qt as ChevronDown, r as X, rn as AudioLines, sn as ArrowUpLeft, st as LockOpen, t as ZoomIn, tn as Ban, u as UserCheck, v as Sparkles, vt as Headphones, w as Share, y as Smartphone, yt as Globe, z as Phone, zt as Clock } from "./icons-BD1LnNaI.js";
import { C as onAuthStateChanged, M as initializeApp, S as getAuth, _ as initializeFirestore, a as limit, b as GoogleAuthProvider, c as persistentMultipleTabManager, d as updateDoc, f as where, g as getFirestore, h as doc, i as getDocs, l as query, m as collection, n as getDoc, o as onSnapshot, p as writeBatch, r as getDocFromServer, s as persistentLocalCache, t as deleteDoc, u as setDoc, v as serverTimestamp } from "./firebase-Ca9r56rI.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// \0vite/preload-helper.js
var import_client = require_client();
var scriptRel = "modulepreload";
var assetsURL = function(dep, importerUrl) {
	return new URL(dep, importerUrl).href;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// ../../@vite-plugin-pwa/virtual:pwa-register
var autoUpdateMode = "true";
var selfDestroying = "false";
var auto = autoUpdateMode === "true";
var autoDestroy = selfDestroying === "true";
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	let sendSkipWaitingMessage;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
		if (!auto) sendSkipWaitingMessage?.();
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./workbox-window.prod.es5-CzJxx9q2.js");
				return { Workbox };
			}, [], import.meta.url).then(({ Workbox }) => {
				return new Workbox("./sw.js", {
					scope: "./",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			sendSkipWaitingMessage = () => {
				wb?.messageSkipWaiting();
			};
			if (!autoDestroy) {
				if (auto) {
					wb.addEventListener("activated", (event) => {
						if (event.isUpdate || event.isExternal) {
							if (onNeedReload) onNeedReload();
							else window.location.reload();
						}
					});
					wb.addEventListener("installed", (event) => {
						if (!event.isUpdate) onOfflineReady?.();
					});
				} else {
					let onNeedRefreshCalled = false;
					const showSkipWaitingPrompt = () => {
						onNeedRefreshCalled = true;
						wb?.addEventListener("controlling", (event) => {
							if (event.isUpdate) {
								if (onNeedReload) onNeedReload();
								else window.location.reload();
							}
						});
						onNeedRefresh?.();
					};
					wb.addEventListener("installed", (event) => {
						if (typeof event.isUpdate === "undefined") {
							if (typeof event.isExternal !== "undefined") {
								if (event.isExternal) showSkipWaitingPrompt();
								else !onNeedRefreshCalled && onOfflineReady?.();
							} else !onNeedRefreshCalled && onOfflineReady?.();
						} else if (!event.isUpdate) onOfflineReady?.();
					});
					wb.addEventListener("waiting", showSkipWaitingPrompt);
				}
			}
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("./sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/components/ContactFooter.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function toWhatsAppDigits(phone) {
	const digits = phone.replace(/[^0-9]/g, "");
	if (!digits) return "201500492203";
	if (digits.startsWith("01") && digits.length === 11) return `2${digits}`;
	return digits;
}
function extractDisplayDomain(rawUrl) {
	try {
		return new URL(rawUrl).hostname.replace(/^www\./, "");
	} catch {
		return rawUrl;
	}
}
function getPlatformPresentation(platform) {
	switch (platform) {
		case "youtube": return {
			label: "يوتيوب",
			icon: Youtube,
			badgeClass: "border-rose-500/25 bg-rose-500/10 text-rose-600 dark:border-rose-400/25 dark:bg-rose-500/15 dark:text-rose-400"
		};
		case "telegram": return {
			label: "تليجرام",
			icon: Send,
			badgeClass: "border-sky-500/25 bg-sky-500/10 text-sky-600 dark:border-sky-400/25 dark:bg-sky-500/15 dark:text-sky-400"
		};
		case "whatsapp": return {
			label: "واتساب",
			icon: MessageCircle,
			badgeClass: "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:border-emerald-400/25 dark:bg-emerald-500/15 dark:text-emerald-400"
		};
		case "facebook": return {
			label: "فيسبوك",
			icon: Share2,
			badgeClass: "border-blue-500/25 bg-blue-500/10 text-[#1D4ED8] dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-[#60A5FA]"
		};
		case "instagram": return {
			label: "إنستجرام",
			icon: Camera,
			badgeClass: "border-pink-500/25 bg-pink-500/10 text-pink-600 dark:border-pink-400/25 dark:bg-pink-500/15 dark:text-pink-400"
		};
		case "x": return {
			label: "إكس",
			icon: AtSign,
			badgeClass: "border-slate-400/30 bg-slate-100 text-slate-800 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200"
		};
		case "tiktok": return {
			label: "تيك توك",
			icon: Video,
			badgeClass: "border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:border-indigo-400/25 dark:bg-indigo-500/15 dark:text-indigo-300"
		};
		case "linkedin": return {
			label: "لينكدإن",
			icon: ExternalLink,
			badgeClass: "border-blue-600/25 bg-blue-600/10 text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-blue-300"
		};
		default: return {
			label: "رابط مباشر",
			icon: Globe,
			badgeClass: "border-blue-500/25 bg-blue-500/10 text-[#1D4ED8] dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-[#60A5FA]"
		};
	}
}
function ContactFooter({ siteTitle, supportPhone, footerAttribution, personalLinks = [], isStaff = false, onOpenSupport, onOpenPolicy, onManagePersonalLinks }) {
	const [copied, setCopied] = (0, import_react.useState)(false);
	const displayPhone = supportPhone.trim() || "01500492203";
	const handleCopyPhone = async () => {
		try {
			await navigator.clipboard.writeText(displayPhone);
			setCopied(true);
			window.setTimeout(() => setCopied(false), 2e3);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "scroll-mt-20 bg-[#F4F6FA] py-14 dark:bg-[#060A14]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-8 dark:border-white/[0.08] dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -bottom-10 -left-10 opacity-[0.045] dark:opacity-[0.06]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
						viewBox: "0 0 120 120",
						className: "h-44 w-44 text-[#1D4ED8] dark:text-[#60A5FA]",
						fill: "none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "60",
								cy: "60",
								r: "54",
								stroke: "currentColor",
								strokeWidth: "1.5",
								strokeDasharray: "4 4"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
								cx: "60",
								cy: "60",
								r: "40",
								stroke: "currentColor",
								strokeWidth: "1"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M60 22L72 44H48L60 22Z",
								stroke: "currentColor",
								strokeWidth: "1.5"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								d: "M35 66C35 50 46 38 60 38C74 38 85 50 85 66V74C85 78 82 81 78 81H75V63H45V81H42C38 81 35 78 35 74V66Z",
								stroke: "currentColor",
								strokeWidth: "1.5"
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-right",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex max-w-xl flex-col items-center gap-4 sm:flex-row sm:items-start",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-300/50 bg-gradient-to-br from-[#1D4ED8] via-[#1E3A8A] to-[#0B1324] text-amber-200 shadow-[0_12px_32px_-6px_rgba(29,78,216,0.6),0_0_20px_rgba(251,191,36,0.28),inset_0_1px_1px_rgba(255,255,255,0.45)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute -inset-1 rounded-2xl border border-amber-300/45 opacity-55 motion-safe:animate-ping",
									style: { animationDuration: "2.8s" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
									className: "relative h-6 w-6",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"aria-hidden": "true",
									className: "absolute -top-1 -left-1 flex h-3 w-3 items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full border border-[#0B1324] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-extrabold tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]",
								children: "الدعم الفني المباشر والاستفسارات"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-1 text-2xl font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "تواصل مع فريق الدعم لحظياً"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
								children: "دردشة فورية مباشرة تتيح للطلاب إرسال الصور والملفات فوراً بدون تسجيل دخول مسبق لحل أي مشكلة أو طلب فتح محاولات."
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenSupport,
								className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_28px_-8px_rgba(29,78,216,0.6)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative inline-flex h-2 w-2 items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بدء محادثة دعم فني مباشر" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `https://wa.me/${toWhatsAppDigits(displayPhone)}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F6FA] px-5 py-2.5 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
									className: "h-4 w-4 text-emerald-600 dark:text-emerald-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "واتساب مباشر" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${displayPhone}`,
								className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-mono text-sm font-semibold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
								dir: "ltr",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayPhone })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: handleCopyPhone,
								className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300 dark:hover:bg-[#111B33]",
								children: copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم النسخ" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسخ" })] })
							})
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "my-links",
				className: "rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs sm:p-6 dark:border-white/[0.08] dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50 text-[#1D4ED8] dark:border-blue-500/25 dark:bg-blue-950/60 dark:text-[#60A5FA]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-extrabold text-[#0B1324] sm:text-lg dark:text-[#F1F5F9]",
							children: "الروابط الخاصة بي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "القنوات والروابط الرسمية ومواقع التواصل المباشرة للمنصة وصاحبها"
						})] })]
					}), isStaff && onManagePersonalLinks && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onManagePersonalLinks,
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-blue-300/80 bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-blue-100 dark:border-blue-500/35 dark:bg-blue-950/50 dark:text-[#60A5FA] dark:hover:bg-blue-900/50",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: personalLinks.length > 0 ? "تعديل أو إضافة رابط" : "إضافة رابط الآن" })]
					})]
				}), personalLinks.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: personalLinks.map((item) => {
						const meta = getPlatformPresentation(item.platform);
						const IconComponent = meta.icon;
						const domain = extractDisplayDomain(item.url);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: item.url,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "group flex items-center justify-between gap-3 rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-3.5 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1D4ED8]/45 hover:bg-white hover:shadow-sm dark:border-white/[0.08] dark:bg-[#060A14] dark:hover:border-blue-500/40 dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.badgeClass}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComponent, {
										className: "h-4.5 w-4.5",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-bold text-[#0B1324] group-hover:text-[#1D4ED8] dark:text-[#F1F5F9] dark:group-hover:text-[#60A5FA]",
										children: item.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 truncate font-mono text-[11px] text-slate-500 dark:text-slate-400",
										dir: "ltr",
										children: [
											meta.label,
											" · ",
											domain
										]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpLeft, {
								className: "h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8] dark:text-slate-500 dark:group-hover:text-[#60A5FA]",
								"aria-hidden": "true"
							})]
						}, item.id);
					})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-slate-300/90 bg-[#F4F6FA] px-4 py-3 text-xs text-slate-600 dark:border-white/[0.12] dark:bg-[#060A14] dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "لم يتم إضافة روابط خارجية بعد. يمكنك إضافة رابط قناتك أو صفحاتك أو موقعك الشخصي من لوحة التحكم." }), isStaff && onManagePersonalLinks && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onManagePersonalLinks,
						className: "cursor-pointer font-bold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
						children: "الانتقال لإضافة رابط"
					})]
				})]
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-slate-200/80 bg-white py-7 pb-24 sm:pb-7 dark:border-white/[0.08] dark:bg-[#0C1324]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center text-xs text-slate-600 sm:flex-row sm:px-6 sm:text-right dark:text-slate-400",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "./pwa-192x192.png",
						alt: "",
						"aria-hidden": "true",
						className: "h-7 w-7 rounded-lg border border-amber-400/40 object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "font-semibold text-[#0B1324] dark:text-[#F1F5F9]",
						children: footerAttribution
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "الروابط القانونية والدعم",
					className: "flex flex-wrap items-center justify-center gap-3 font-semibold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onOpenPolicy("privacy"),
							className: "cursor-pointer text-slate-600 transition-colors hover:text-[#1D4ED8] hover:underline dark:text-slate-300 dark:hover:text-[#60A5FA]",
							children: "سياسة الخصوصية"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300 dark:text-slate-600",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onOpenPolicy("terms"),
							className: "cursor-pointer text-slate-600 transition-colors hover:text-[#1D4ED8] hover:underline dark:text-slate-300 dark:hover:text-[#60A5FA]",
							children: "شروط الاستخدام"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-slate-300 dark:text-slate-600",
							children: "·"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onOpenSupport,
							className: "cursor-pointer text-slate-600 transition-colors hover:text-[#1D4ED8] hover:underline dark:text-slate-300 dark:hover:text-[#60A5FA]",
							children: "الدعم المباشر"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["© جميع الحقوق محفوظة — ", siteTitle] })
			]
		})
	})] });
}
// src/components/FaqSection.tsx
var DEFAULT_STARTER_FAQS = [
	{
		id: "starter-1",
		category: "الحساب والتسجيل",
		question: "كيف أنشئ حساب طالب جديد على المنصة؟",
		answer: "اضغط على زر \"حسابي\" في الشريط العلوي، واختر \"إنشاء حساب جديد\"، ثم أدخل الاسم الكامل ورقم الهاتف والمحافظة والسنة الدراسية والبريد الإلكتروني وكلمة المرور، أو استخدم الدخول السريع بحساب Google."
	},
	{
		id: "starter-2",
		category: "الامتحانات التفاعلية",
		question: "هل تدعم الامتحانات أسئلة الاختيار من متعدد والمقالي بالصور؟",
		answer: "نعم، توفر المنصة نظام امتحانات متكاملاً يدعم الأسئلة الاختيارية والصح والخطأ والمقالية مع إمكانية عرض صور توضيحية داخل السؤال وإرفاق صورة إجابة في الأسئلة المقالية."
	},
	{
		id: "starter-3",
		category: "الأمان والمحاولات",
		question: "ماذا يحدث عند تفعيل كود الدخول أو انتهاء عدد المحاولات المسموحة؟",
		answer: "الامتحانات المحمية بكود تتطلب إدخال الكود السري قبل البدء، وفي حال استنفاد المحاولات المحددة يمكنك التواصل مع المشرف عبر الدعم الفني المباشر وإرفاق صور أو مستندات لفتح محاولة إضافية لحسابك."
	},
	{
		id: "starter-4",
		category: "النتائج والتقارير",
		question: "أين تُحفظ درجاتي بعد انتهاء الامتحان؟",
		answer: "عند تسجيل دخولك، يتم حفظ درجاتك وتفاصيل أدائك في الوحدات تلقائياً في سجل النتائج السحابي حتى تتمكن من مراجعتها من أي جهاز في أي وقت."
	},
	{
		id: "starter-5",
		category: "الدعم الفني والمرفقات",
		question: "هل يمكنني مراسلة الدعم الفني وإرفاق صور أو ملفات بدون تسجيل دخول؟",
		answer: "نعم، يتيح الدعم الفني المباشر للطلاب والزوار فتح محادثة فورية أو إرسال تذكرة مدعومة بالصور وملفات PDF والمستندات مباشرة دون اشتراط تسجيل الدخول المسبق وبأي حجم للملف الآمن عبر الرفع المجزأ، مع متابعة الردود لحظياً."
	},
	{
		id: "starter-6",
		category: "تطبيق الهاتف والتثبيت",
		question: "كيف أثبّت المنصة كتطبيق مستقل على الهاتف أو الكمبيوتر؟",
		answer: "اضغط على زر \"تثبيت التطبيق\" في الشريط العلوي أو الواجهة الرئيسية؛ على Android و Chrome سيتم التثبيت بضغطة واحدة، وعلى أجهزة iPhone و iPad اختر \"مشاركة\" من Safari ثم \"إضافة إلى الشاشة الرئيسية\"."
	},
	{
		id: "starter-7",
		category: "الامتحانات التفاعلية",
		question: "كيف يتم تصحيح الأسئلة المقالية والمصوّرة؟",
		answer: "تُصحَّح أسئلة الاختيار من متعدد والصح والخطأ تلقائياً فور تسليم الامتحان، بينما تظهر درجة المبدئي وتُراجَع إجاباتك المقالية والصور المرفقة يدوياً من المعلم لتُعتمد درجتك النهائية في سجل النتائج."
	},
	{
		id: "starter-8",
		category: "الأمان والمحاولات",
		question: "ماذا يحدث إذا أعدت تحميل الصفحة أو انقطع الاتصال أثناء الامتحان؟",
		answer: "تحفظ المنصة جلستك وإجاباتك الجارية ومؤقت الامتحان الرسمي؛ وعند العودة قبل انتهاء الوقت يمكنك استئناف نفس المحاولة فوراً دون خسارة محاولة إضافية."
	},
	{
		id: "starter-9",
		category: "تطبيق الهاتف والتثبيت",
		question: "هل تعمل المنصة عند ضعف أو انقطاع الإنترنت المؤقت؟",
		answer: "نعم، بعد التثبيت أو الزيارة الأولى يتم تخزين ملفات المنصة الأساسية محلياً لعرض المواد المهيأة وتنبيهك فوراً بحالة الاتصال، كما يمكنك استكمال تصفح سجل النتائج المحلي حتى عودة الشبكة."
	},
	{
		id: "starter-10",
		category: "الأمان والمحاولات",
		question: "لماذا يتم تنبيهي عند تبديل التبويب أو الخروج من صفحة الاختبار؟",
		answer: "تُفعّل الإدارة نظام النزاهة ومنع النسخ لحماية عدالة التقييم؛ حيث يُحتسَب الخروج المتكرر من نافذة الامتحان ويؤدي تجاوز الحد المسموح به إلى التسليم التلقائي للإجابات المسجلة."
	}
];
function FaqSection({ faqs, useCustomFaqsOnly = false }) {
	const published = (0, import_react.useMemo)(() => {
		const active = faqs.filter((f) => f.isPublished);
		if (active.length > 0) {
			const sortedActive = [...active].sort((a, b) => a.orderIndex - b.orderIndex);
			if (useCustomFaqsOnly) return sortedActive;
			const existingQuestions = new Set(sortedActive.map((item) => item.question.trim()));
			const complementaryStarters = DEFAULT_STARTER_FAQS.filter((starter) => !existingQuestions.has(starter.question.trim()));
			return [...sortedActive, ...complementaryStarters];
		}
		return DEFAULT_STARTER_FAQS;
	}, [faqs, useCustomFaqsOnly]);
	const categories = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set(["الكل"]);
		for (const item of published) if (item.category) set.add(item.category);
		return [...set];
	}, [published]);
	const [selectedCategory, setSelectedCategory] = (0, import_react.useState)("الكل");
	const [faqQuery, setFaqQuery] = (0, import_react.useState)("");
	const [openIds, setOpenIds] = (0, import_react.useState)(() => DEFAULT_STARTER_FAQS[0]?.id ? [DEFAULT_STARTER_FAQS[0].id] : []);
	const effectiveCategory = categories.includes(selectedCategory) ? selectedCategory : "الكل";
	const visibleItems = (0, import_react.useMemo)(() => {
		const q = faqQuery.trim().toLowerCase();
		return published.filter((item) => {
			if (effectiveCategory !== "الكل" && item.category !== effectiveCategory) return false;
			if (!q) return true;
			return `${item.question} ${item.answer} ${item.category}`.toLowerCase().includes(q);
		});
	}, [
		published,
		effectiveCategory,
		faqQuery
	]);
	if (published.length === 0) return null;
	const allVisibleOpen = visibleItems.length > 0 && visibleItems.every((item) => openIds.includes(item.id));
	const handleToggleItem = (id) => {
		setOpenIds((prev) => prev.includes(id) ? prev.filter((openId) => openId !== id) : [...prev, id]);
	};
	const handleToggleAllVisible = () => {
		const visibleIdSet = new Set(visibleItems.map((item) => item.id));
		if (allVisibleOpen) setOpenIds((prev) => prev.filter((id) => !visibleIdSet.has(id)));
		else setOpenIds((prev) => [.../* @__PURE__ */ new Set([...prev, ...visibleIdSet])]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "faq",
		"aria-labelledby": "faq-heading",
		className: "scroll-mt-20 border-b border-slate-200/80 bg-[#EAEFF6]/60 py-12 sm:py-14 dark:border-white/[0.08] dark:bg-[#060A14]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-1.5 inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "دليل الإجابات السريعة" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "faq-heading",
					className: "text-2xl font-extrabold tracking-tight text-[#0B1324] sm:text-3xl dark:text-[#F1F5F9]",
					children: "الأسئلة الشائعة"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative min-w-[210px] flex-1 sm:flex-initial",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									value: faqQuery,
									onChange: (e) => setFaqQuery(e.target.value),
									placeholder: "ابحث في الأسئلة...",
									className: "h-[38px] w-full rounded-lg border border-slate-200 bg-white pr-8 pl-8 text-xs text-[#0B1324] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none sm:w-52 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								}),
								faqQuery && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setFaqQuery(""),
									"aria-label": "مسح بحث الأسئلة",
									className: "absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-700 dark:hover:text-white",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
								})
							]
						}),
						categories.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "group",
							"aria-label": "تصفية الأسئلة الشائعة حسب التصنيف",
							className: "flex flex-wrap gap-2",
							children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setSelectedCategory(cat),
								className: `min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${effectiveCategory === cat ? "border-[#1D4ED8] bg-[#1D4ED8] text-white shadow-xs dark:border-[#2563EB] dark:bg-[#2563EB]" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-300 dark:hover:bg-[#111B33]"}`,
								children: cat
							}, cat))
						}),
						visibleItems.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleToggleAllVisible,
							className: "min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border border-slate-300/90 bg-white px-3.5 py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#F4F6FA] dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#60A5FA] dark:hover:bg-[#111B33]",
							children: allVisibleOpen ? "إغلاق جميع الأسئلة" : "فتح جميع الأسئلة"
						})
					]
				})]
			}), visibleItems.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-white/[0.12] dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-slate-600 dark:text-slate-300",
					children: "لا توجد أسئلة مطابقة لعبارة البحث الحالية."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setFaqQuery("");
						setSelectedCategory("الكل");
					},
					className: "mt-3 cursor-pointer text-xs font-bold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
					children: "عرض جميع الأسئلة الشائعة"
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 items-start gap-3.5 md:grid-cols-2 md:gap-4",
				children: visibleItems.map((item) => {
					const isOpen = openIds.includes(item.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `overflow-hidden rounded-2xl border bg-white shadow-xs transition-colors dark:bg-[#0C1324] ${isOpen ? "border-[#1D4ED8]/45 dark:border-blue-500/40" : "border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-white/[0.16]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleToggleItem(item.id),
							"aria-expanded": isOpen,
							className: "flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-right focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563EB] sm:px-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
									children: item.category
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm font-bold leading-snug text-[#0B1324] dark:text-[#F1F5F9]",
									children: item.question
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								className: `h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#1D4ED8] dark:text-[#60A5FA]" : ""}`,
								"aria-hidden": "true"
							})]
						}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "border-t border-slate-100 bg-[#F4F6FA] px-4 py-4 text-sm leading-relaxed text-slate-700 sm:px-5 dark:border-white/[0.08] dark:bg-[#111B33] dark:text-slate-300",
							children: item.answer
						})]
					}, item.id);
				})
			})]
		})
	});
}
// src/hooks/usePWAInstall.ts
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	const [isAndroid, setIsAndroid] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const mediaQuery = window.matchMedia("(display-mode: standalone)");
		const checkStandalone = () => mediaQuery.matches || window.navigator.standalone === true;
		setIsInstalled(checkStandalone());
		const userAgent = window.navigator.userAgent.toLowerCase();
		const isIOSDevice = /iphone|ipad|ipod/.test(userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
		const isAndroidDevice = /android/.test(userAgent);
		setIsIOS(isIOSDevice);
		setIsAndroid(isAndroidDevice);
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		const handleDisplayChange = () => {
			setIsInstalled(checkStandalone());
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		mediaQuery.addEventListener?.("change", handleDisplayChange);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
			mediaQuery.removeEventListener?.("change", handleDisplayChange);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: Boolean(deferredPrompt),
		isInstalled,
		isIOS,
		isAndroid,
		install
	};
}
// src/components/PWAInstallButton.tsx
function PWAInstallButton({ variant = "header" }) {
	const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
	const [showGuide, setShowGuide] = (0, import_react.useState)(false);
	const [copiedUrl, setCopiedUrl] = (0, import_react.useState)(false);
	if (isInstalled) {
		if (variant === "hero") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex h-11 items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-50 px-4 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-300",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التطبيق مثبّت على جهازك" })]
		});
		return null;
	}
	const handleClick = async () => {
		if (isInstallable) {
			if (!await install()) setShowGuide(true);
			return;
		}
		setShowGuide(true);
	};
	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(window.location.href);
			setCopiedUrl(true);
			window.setTimeout(() => setCopiedUrl(false), 2200);
		} catch {}
	};
	const buttonClass = variant === "hero" ? "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-500/45 bg-gradient-to-l from-amber-50 to-white px-5 text-sm font-extrabold text-[#0B1324] shadow-xs transition-all hover:-translate-y-0.5 hover:border-amber-500 hover:shadow-md dark:border-amber-400/35 dark:from-[#161D35] dark:to-[#0C1324] dark:text-[#F8FAFC] dark:hover:border-amber-400/70" : variant === "mobile" ? "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-amber-500/40 bg-amber-50/90 px-4 py-2.5 text-xs font-extrabold text-[#0B1324] transition-colors hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-950/30 dark:text-amber-200 dark:hover:bg-amber-900/40" : "inline-flex h-9 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-500/45 bg-amber-50/95 px-2.5 text-xs font-extrabold text-amber-950 shadow-2xs transition-all hover:border-amber-500 hover:bg-amber-100 sm:px-3 dark:border-amber-400/35 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20";
	const label = variant === "hero" ? "تثبيت المنصة كتطبيق" : variant === "mobile" ? "تثبيت المنصة كتطبيق على جهازك" : "تثبيت التطبيق";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void handleClick(),
		"aria-label": label,
		title: label,
		className: buttonClass,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
			className: variant === "hero" ? "h-4 w-4 text-amber-600 dark:text-amber-400" : "h-3.5 w-3.5 text-amber-600 dark:text-amber-400",
			"aria-hidden": "true"
		}), variant === "header" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden md:inline",
			children: "تثبيت التطبيق"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline md:hidden",
			children: "تثبيت"
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	}), showGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "pwa-guide-title",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/75 p-4 backdrop-blur-sm",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-amber-400/45 bg-[#081236] shadow-sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "./pwa-192x192.png",
								alt: "أيقونة البوابة الملكية",
								className: "h-full w-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "pwa-guide-title",
							className: "text-base font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "تثبيت البوابة الملكية كتطبيق"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-slate-500 dark:text-slate-400",
							children: "أيقونة مستقلة، تشغيل أسرع، ودعم وضع عدم الاتصال"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowGuide(false),
						"aria-label": "إغلاق نافذة التثبيت",
						className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-300 dark:hover:bg-[#111B33]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				isInstallable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-4 rounded-xl border border-blue-500/30 bg-blue-50/90 p-3.5 dark:border-blue-400/25 dark:bg-blue-950/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-2.5 text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
						children: "متصفحك يدعم التثبيت الفوري بنقرة واحدة:"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: async () => {
							if (await install()) setShowGuide(false);
						},
						className: "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 text-xs font-extrabold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تثبيت التطبيق الآن" })]
					})]
				}),
				isIOS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 text-xs leading-relaxed text-slate-700 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-bold text-[#0B1324] dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "خطوات التثبيت على iPhone و iPad (Safari):" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-inside list-decimal space-y-2 pr-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"تأكد من فتح رابط المنصة داخل متصفح",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324] dark:text-white",
									children: "Safari"
								}),
								" ",
								"(وليس داخل واتساب أو تليجرام)."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"اضغط على زر المشاركة",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded border border-slate-300 bg-white px-1.5 py-0.5 text-[11px] font-bold text-[#1D4ED8] dark:border-white/[0.15] dark:bg-[#111B33] dark:text-[#60A5FA]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share, { className: "h-3 w-3" }), "مشاركة"]
								}),
								" ",
								"في الشريط السفلي."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"اختر",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324] dark:text-white",
									children: "إضافة إلى الشاشة الرئيسية (Add to Home Screen)"
								}),
								" ",
								"ثم اضغط ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "إضافة" }),
								"."
							] })
						]
					})]
				}) : isAndroid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 text-xs leading-relaxed text-slate-700 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-bold text-[#0B1324] dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "خطوات التثبيت على هواتف Android (Chrome / Edge):" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-inside list-decimal space-y-2 pr-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"إذا فتحت الرابط من تطبيق محادثة، افتحه في",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324] dark:text-white",
									children: "Google Chrome"
								}),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"اضغط على قائمة النقاط الثلاث (",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮" }),
								") أعلى يمين أو يسار المتصفح."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"اختر",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324] dark:text-white",
									children: "تثبيت التطبيق (Install App)"
								}),
								" ",
								"أو ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "الإضافة إلى الشاشة الرئيسية" }),
								"."
							] })
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 text-xs leading-relaxed text-slate-700 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 font-bold text-[#0B1324] dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "خطوات التثبيت على الكمبيوتر (Chrome / Edge):" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-inside list-decimal space-y-2 pr-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"انظر إلى شريط العنوان في المتصفح واضغط على أيقونة التثبيت",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "(Install / +)" }),
							" يمين الشريط."
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							"أو افتح قائمة المتصفح (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮" }),
							") واختر",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-[#0B1324] dark:text-white",
								children: "تثبيت البوابة الملكية للامتحانات"
							}),
							"."
						] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void handleCopyLink(),
						className: "inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 text-xs font-bold text-[#0B1324] transition-colors hover:bg-slate-200/70 dark:border-white/[0.1] dark:bg-[#111B33] dark:text-[#F1F5F9] dark:hover:bg-[#182544]",
						children: copiedUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم نسخ الرابط!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسخ رابط المنصة" })] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowGuide(false),
						className: "inline-flex h-10 flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
						children: "حسناً، فهمت"
					})]
				})
			]
		})
	})] });
}
// src/components/Header.tsx
function Header({ siteTitle, showFaqSection, showHistorySection, showForumSection = true, theme, isSignedIn, studentLabel, isStaff, supportBadgeCount = 0, onToggleTheme, onQuickStart, onOpenAccount, onOpenSupport, onOpenAdmin }) {
	const [mobileMenuOpen, setMobileMenuOpen] = (0, import_react.useState)(false);
	const [activeHash, setActiveHash] = (0, import_react.useState)("#top");
	(0, import_react.useEffect)(() => {
		const sectionIds = [
			"top",
			"exams",
			"forum",
			"faq",
			"history",
			"policies"
		];
		const observedElements = sectionIds.map((id) => document.getElementById(id)).filter((el) => el !== null);
		if (observedElements.length === 0) return;
		if (typeof IntersectionObserver === "undefined") return;
		const visibleRatios = /* @__PURE__ */ new Map();
		const observer = new IntersectionObserver((entries) => {
			for (const entry of entries) visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
			if (window.scrollY < 80) {
				setActiveHash("#top");
				return;
			}
			let bestId = "";
			let bestRatio = 0;
			for (const id of sectionIds) {
				const ratio = visibleRatios.get(id) ?? 0;
				if (ratio > bestRatio) {
					bestRatio = ratio;
					bestId = id;
				}
			}
			if (bestId) setActiveHash(`#${bestId}`);
		}, {
			rootMargin: "-20% 0px -55% 0px",
			threshold: [
				0,
				.15,
				.4,
				.7
			]
		});
		for (const el of observedElements) observer.observe(el);
		return () => observer.disconnect();
	}, [
		showFaqSection,
		showHistorySection,
		showForumSection
	]);
	const navLinkClass = (hash) => `relative shrink-0 whitespace-nowrap py-1 text-sm font-bold transition-colors ${activeHash === hash ? "text-[#1D4ED8] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#1D4ED8] dark:text-[#60A5FA] dark:after:bg-[#60A5FA]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-300 dark:hover:text-white"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 border-b border-slate-200/85 bg-white/90 shadow-[0_2px_20px_-10px_rgba(11,19,36,0.14)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-[#060A14]/90 dark:shadow-[0_2px_24px_-8px_rgba(0,0,0,0.75)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[2px] w-full bg-gradient-to-l from-[#1D4ED8] via-amber-400 to-[#1D4ED8] opacity-85" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex h-[64px] max-w-6xl items-center justify-between gap-2 px-3 sm:gap-5 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						onClick: () => setActiveHash("#top"),
						className: "group flex min-w-0 shrink-0 items-center gap-2.5 text-[#0B1324] transition-colors hover:text-[#1D4ED8] dark:text-[#F1F5F9] dark:hover:text-[#60A5FA]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/55 bg-[#081236] shadow-sm transition-transform duration-200 group-hover:scale-[1.03]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "./pwa-192x192.png",
								alt: "شعار البوابة الملكية",
								className: "h-full w-full object-cover"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block max-w-[125px] truncate text-sm font-extrabold tracking-tight sm:max-w-[200px] sm:text-[15px]",
								children: siteTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden text-[10px] font-semibold text-slate-500 xl:block dark:text-slate-400",
								children: "منظومة التقييم والاختبارات الذكية"
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "التنقل الرئيسي",
						className: "hidden items-center gap-5 lg:flex",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#top",
								onClick: () => setActiveHash("#top"),
								className: navLinkClass("#top"),
								children: "الرئيسية"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#exams",
								onClick: () => setActiveHash("#exams"),
								className: navLinkClass("#exams"),
								children: "الاختبارات"
							}),
							showForumSection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#forum",
								onClick: () => setActiveHash("#forum"),
								className: navLinkClass("#forum"),
								children: "المنتدى"
							}),
							showFaqSection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#faq",
								onClick: () => setActiveHash("#faq"),
								className: navLinkClass("#faq"),
								children: "الأسئلة الشائعة"
							}),
							showHistorySection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#history",
								onClick: () => setActiveHash("#history"),
								className: navLinkClass("#history"),
								children: "سجل النتائج"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#policies",
								onClick: () => setActiveHash("#policies"),
								className: navLinkClass("#policies"),
								children: "السياسات"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 items-center gap-1.5 sm:gap-2",
						children: [
							isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAdmin,
								"aria-label": "فتح لوحة التحكم",
								className: "hidden h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-emerald-500/40 bg-emerald-50 px-2.5 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100 sm:inline-flex dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden xl:inline",
										children: "لوحة الإدارة"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "xl:hidden",
										children: "الإدارة"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "header" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenSupport,
								"aria-label": "فتح الدعم الفني المباشر",
								title: "الدعم الفني المباشر",
								className: "group relative inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-blue-200/90 bg-gradient-to-l from-blue-50/90 to-[#F4F6FA] px-2.5 text-xs font-semibold text-[#0B1324] shadow-[0_0_16px_-6px_rgba(29,78,216,0.35)] transition-all hover:border-blue-400/70 hover:bg-[#EAEFF6] hover:shadow-[0_0_20px_-4px_rgba(37,99,235,0.45)] dark:border-blue-500/30 dark:from-blue-950/40 dark:to-[#0C1324] dark:text-[#F1F5F9] dark:hover:border-blue-400/50 dark:hover:bg-[#111B33]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "relative inline-flex items-center justify-center",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
											className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											"aria-hidden": "true",
											className: "absolute -top-1 -left-1 flex h-2 w-2 items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.9)]" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden xl:inline",
										children: "الدعم المباشر"
									}),
									supportBadgeCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex h-5 min-w-[20px] items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/15 px-1.5 font-mono text-[10px] font-bold text-emerald-700 tabular-nums dark:bg-emerald-500/20 dark:text-emerald-300",
										children: supportBadgeCount
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAccount,
								"aria-label": isSignedIn ? `حسابي: ${studentLabel}` : "حساب الطالب",
								className: "inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-200/90 bg-[#F4F6FA] px-2.5 text-xs font-semibold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] sm:px-3 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
								children: [isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
									className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
									className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "max-w-[68px] truncate sm:max-w-[110px]",
									children: isSignedIn ? studentLabel : "حسابي"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onToggleTheme,
								"aria-label": theme === "dark" ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي",
								className: "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-[#F4F6FA] text-slate-700 transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-200 dark:hover:bg-[#111B33]",
								children: theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
									className: "h-4 w-4 text-amber-400",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
									className: "h-4 w-4 text-[#1D4ED8]",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onQuickStart,
								className: "hidden h-9 shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] md:inline-flex md:items-center dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: "ابدأ الاختبار"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMobileMenuOpen((v) => !v),
								"aria-label": mobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة",
								"aria-expanded": mobileMenuOpen,
								className: "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/90 bg-[#F4F6FA] text-slate-700 lg:hidden dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-200",
								children: mobileMenuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-4 w-4" })
							})
						]
					})
				]
			}),
			mobileMenuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-t border-slate-200/80 bg-white px-4 py-3.5 lg:hidden dark:border-white/[0.08] dark:bg-[#0C1324]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-col gap-1 text-sm font-semibold text-slate-700 dark:text-slate-200",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#top",
							onClick: () => {
								setActiveHash("#top");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "الرئيسية"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#exams",
							onClick: () => {
								setActiveHash("#exams");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "المكتبة والامتحانات"
						}),
						showForumSection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#forum",
							onClick: () => {
								setActiveHash("#forum");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "المنتدى الطلابي"
						}),
						showFaqSection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#faq",
							onClick: () => {
								setActiveHash("#faq");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "الأسئلة الشائعة"
						}),
						showHistorySection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#history",
							onClick: () => {
								setActiveHash("#history");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "سجل النتائج"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#policies",
							onClick: () => {
								setActiveHash("#policies");
								setMobileMenuOpen(false);
							},
							className: "flex min-h-[44px] items-center rounded-lg px-3 py-2 hover:bg-[#EAEFF6] dark:hover:bg-[#111B33]",
							children: "السياسات والشروط"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2 space-y-2 border-t border-slate-200/80 pt-3 dark:border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "mobile" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMobileMenuOpen(false);
											onOpenAccount();
										},
										className: "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F6FA] px-3 py-2 text-xs font-semibold text-[#0B1324] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]",
										children: [isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: isSignedIn ? studentLabel : "حسابي"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMobileMenuOpen(false);
											onOpenSupport();
										},
										className: "inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-semibold text-[#0B1324] dark:border-blue-500/30 dark:bg-blue-950/30 dark:text-[#F1F5F9]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative inline-flex items-center justify-center",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												"aria-hidden": "true",
												className: "absolute -top-1 -left-1 flex h-2 w-2 items-center justify-center",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" })]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الدعم المباشر" })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											setMobileMenuOpen(false);
											onOpenAdmin();
										},
										className: "inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "لوحة الإدارة" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setMobileMenuOpen(false);
											onQuickStart();
										},
										className: "min-h-[44px] flex-1 cursor-pointer rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white dark:bg-[#2563EB]",
										children: "ابدأ الاختبار الآن"
									})]
								})
							]
						})
					]
				})
			})
		]
	});
}
// src/components/HeroSection.tsx
function HeroSection({ portalSettings, totalSubjects, totalQuestions, physicsCount, financeCount, isSignedIn, studentLabel, onStartPhysics, onOpenAccount }) {
	const scrollToExams = () => {
		document.getElementById("exams")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative overflow-hidden border-b border-slate-200/80 bg-[#F4F6FA] py-10 sm:py-16 lg:py-20 dark:border-white/[0.08] dark:bg-[#060A14]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 opacity-[0.38] dark:opacity-[0.18]",
			style: { backgroundImage: "radial-gradient(circle at 18% 20%, rgba(29,78,216,0.13), transparent 46%), radial-gradient(circle at 82% 80%, rgba(217,119,6,0.10), transparent 42%)" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6 lg:col-span-7",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 border-s-2 border-amber-500 bg-white/85 px-3 py-1.5 text-xs font-extrabold text-[#1D4ED8] shadow-2xs backdrop-blur-sm dark:border-amber-400 dark:bg-[#0C1324]/90 dark:text-[#60A5FA]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
							className: "h-3.5 w-3.5 text-amber-500 dark:text-amber-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: portalSettings.heroKicker })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-3xl font-black tracking-tight text-[#0B1324] sm:text-5xl sm:leading-[1.15] lg:text-[3.1rem] dark:text-[#F8FAFC]",
							children: portalSettings.heroTitle
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base sm:leading-8 dark:text-slate-300",
							children: portalSettings.heroSubtitle
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 pt-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onStartPhysics,
								className: "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 text-sm font-extrabold text-white shadow-sm transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#1E40AF] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ابدأ الاختبار السريع" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: scrollToExams,
								className: "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-bold text-[#0B1324] shadow-2xs transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
									className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصفح المكتبة والامتحانات" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, { variant: "hero" }),
							!isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAccount,
								className: "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300/90 bg-white/80 px-4 text-xs font-bold text-slate-700 transition-colors hover:bg-white dark:border-white/[0.12] dark:bg-[#0C1324]/80 dark:text-slate-200 dark:hover:bg-[#111B33]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تسجيل دخول الطالب" })]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: onOpenAccount,
								className: "inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-50/90 px-4 text-xs font-bold text-emerald-800 transition-colors hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "max-w-[140px] truncate",
									children: studentLabel
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-2.5 border-t border-slate-200/80 pt-5 sm:grid-cols-3 dark:border-white/[0.08]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصحيح تلقائي ومراجعة مقالية" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudCheck, {
									className: "h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حفظ سحابي فوري لكل محاولة" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رفع مرفقات بدون حد 10 ميجا" })]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative lg:col-span-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute -inset-1.5 rounded-3xl bg-gradient-to-br from-[#1D4ED8]/20 via-amber-400/15 to-emerald-400/10 opacity-75 blur-xl dark:opacity-55"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-2xl border border-slate-200/95 bg-white shadow-[0_22px_54px_-22px_rgba(11,19,36,0.28)] dark:border-white/[0.12] dark:bg-[#0C1324] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.82)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#060E2C] via-[#0E205B] to-[#1A3998]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(251,191,36,0.22),transparent_44%),radial-gradient(circle_at_15%_85%,rgba(59,130,246,0.28),transparent_48%)]"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								"aria-hidden": "true",
								viewBox: "0 0 640 360",
								className: "pointer-events-none absolute inset-0 h-full w-full opacity-30",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
										id: "royal-hero-grid",
										width: "32",
										height: "32",
										patternUnits: "userSpaceOnUse",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M 32 0 L 0 0 0 32",
											fill: "none",
											stroke: "#93C5FD",
											strokeWidth: "0.6"
										})
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
										width: "640",
										height: "360",
										fill: "url(#royal-hero-grid)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "515",
										cy: "76",
										r: "136",
										fill: "none",
										stroke: "#FBBF24",
										strokeWidth: "1.2",
										strokeDasharray: "6 6"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "515",
										cy: "76",
										r: "86",
										fill: "none",
										stroke: "#60A5FA",
										strokeWidth: "1"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: "515",
										cy: "76",
										r: "42",
										fill: "none",
										stroke: "#FDE68A",
										strokeOpacity: "0.45",
										strokeWidth: "0.9"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 16 268 Q 168 148 320 236 T 624 182",
										fill: "none",
										stroke: "#FBBF24",
										strokeWidth: "2",
										strokeOpacity: "0.65"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: "M 16 292 Q 180 185 330 258 T 624 214",
										fill: "none",
										stroke: "#60A5FA",
										strokeWidth: "1.1",
										strokeOpacity: "0.45"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex h-full w-full flex-col justify-between p-4 sm:p-5 text-white",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-amber-400/70 bg-[#081236] shadow-[0_0_24px_rgba(251,191,36,0.32)]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: "./pwa-512x512.png",
												alt: "شعار البوابة الملكية",
												className: "h-full w-full object-cover"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-black tracking-tight text-white drop-shadow-2xs",
											children: portalSettings.siteTitle
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-[11px] font-medium text-blue-100/90",
											children: "اختبارات تفاعلية ومراقبة ذكية متكاملة"
										})] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-amber-400/50 bg-[#060A14]/75 px-2.5 py-1 text-[11px] font-bold text-amber-300 shadow-sm backdrop-blur-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "relative flex h-2 w-2",
											"aria-hidden": "true",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full bg-emerald-400" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "متاح الآن" })]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-3 gap-2 sm:gap-2.5 pt-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-white/15 bg-white/[0.1] px-2.5 sm:px-3 py-2.5 backdrop-blur-md transition-colors hover:bg-white/[0.15]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-semibold text-blue-100/85",
												children: "مزامنة النتائج"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-xs font-extrabold text-white",
												children: "لحظية وسحابية"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-white/15 bg-white/[0.1] px-2.5 sm:px-3 py-2.5 backdrop-blur-md transition-colors hover:bg-white/[0.15]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-semibold text-blue-100/85",
												children: "الفيزياء / المحاسبة"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 font-mono text-xs font-extrabold text-white tabular-nums",
												children: [
													physicsCount,
													" + ",
													financeCount,
													" سؤال"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "rounded-xl border border-amber-300/25 bg-amber-500/[0.12] px-2.5 sm:px-3 py-2.5 backdrop-blur-md transition-colors hover:bg-amber-500/[0.18]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[10px] font-semibold text-amber-100/90",
												children: "تثبيت التطبيق"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-xs font-extrabold text-amber-300",
												children: "تطبيق ويب PWA"
											})]
										})
									]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 divide-x divide-y divide-slate-200/80 rtl:divide-x-reverse dark:divide-white/[0.08]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 transition-colors duration-200 hover:bg-slate-50/90 dark:hover:bg-white/[0.03]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, {
										className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الامتحانات والمواد" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 font-mono text-2xl font-black text-[#0B1324] tabular-nums dark:text-[#F8FAFC]",
									children: totalSubjects
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 transition-colors hover:bg-slate-50/70 dark:hover:bg-white/[0.02]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, {
										className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بنك الأسئلة" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 font-mono text-2xl font-black text-[#0B1324] tabular-nums dark:text-[#F8FAFC]",
									children: totalQuestions > 0 ? totalQuestions : "مفتوح"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 transition-colors hover:bg-slate-50/70 dark:hover:bg-white/[0.02]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, {
										className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أنظمة التقييم" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 text-sm font-extrabold text-[#0B1324] dark:text-[#F8FAFC]",
									children: "موضوعي + مقالي"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-4 transition-colors hover:bg-slate-50/70 dark:hover:bg-white/[0.02]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudCheck, {
										className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رفع الملفات" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1.5 text-sm font-extrabold text-[#1D4ED8] dark:text-[#60A5FA]",
									children: "مباشر بلا حد حجم"
								})]
							})
						]
					})]
				})]
			})]
		})]
	});
}
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/OfflineIndicator.tsx
function OfflineIndicator() {
	if (useOnlineStatus()) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: "fixed top-20 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-center gap-2 rounded-xl border border-amber-400/50 bg-[#0B1324]/95 px-4 py-2.5 text-xs font-bold text-amber-200 shadow-xl backdrop-blur-md dark:border-amber-400/35 dark:bg-[#0C1324]/95",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
			className: "h-3.5 w-3.5 shrink-0 text-amber-400",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أنت غير متصل بالإنترنت — يتم عرض البيانات المحفوظة مؤقتاً" })]
	});
}
// src/components/PoliciesSection.tsx
function PoliciesSection({ siteTitle, onOpenPolicy }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "policies",
		"aria-labelledby": "policies-heading",
		className: "border-t border-slate-200/80 bg-white px-4 py-14 sm:px-6 dark:border-white/[0.06] dark:bg-[#090E1A]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الشفافية والالتزام القانوني" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "policies-heading",
							className: "text-2xl font-extrabold tracking-tight text-[#0B1324] sm:text-3xl dark:text-[#F1F5F9]",
							children: "سياسة الخصوصية وشروط الاستخدام"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400",
							children: [
								"تلتزم منصة «",
								siteTitle,
								"» بحماية بيانات الطلاب ونتائجهم الأكاديمية وتوضيح ضوابط أداء الاختبارات والمراجعة داخل البوابة."
							]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-5 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F4F6FA] p-6 transition-colors hover:border-[#1D4ED8]/40 dark:border-white/[0.08] dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-11 w-11 items-center justify-center rounded-xl border border-[#1D4ED8]/20 bg-white text-[#1D4ED8] dark:border-[#60A5FA]/20 dark:bg-[#060A14] dark:text-[#60A5FA]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "h-5 w-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "سياسة الخصوصية وحماية البيانات"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400",
								children: "توضح كيف نجمع اسم الطالب وبيانات التواصل ونتائج الاختبارات وإجابات الأسئلة المقالية، وكيف تُعزل ملفات الطلاب وتُحفظ بأمان دون بيعها أو مشاركتها مع أي طرف ثالث."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1.5 pt-1 text-xs text-slate-600 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• وصول النتائج وإجابات التصحيح يقتصر على الطالب والإدارة المختصة فقط." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• إمكانية طلب تعديل أو حذف البيانات عبر الدعم الفني في أي وقت." })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenPolicy("privacy"),
							className: "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قراءة سياسة الخصوصية كاملة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F4F6FA] p-6 transition-colors hover:border-[#1D4ED8]/40 dark:border-white/[0.08] dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-11 w-11 items-center justify-center rounded-xl border border-[#1D4ED8]/20 bg-white text-[#1D4ED8] dark:border-[#60A5FA]/20 dark:bg-[#060A14] dark:text-[#60A5FA]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									className: "h-5 w-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "شروط الاستخدام ونظام الامتحانات"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400",
								children: "تنظم ضوابط دخول الاختبارات المحمية بالأكواد السرية، وحدود المحاولات، وإجراءات مراقبة الجلسة وعدم الغش، واعتماد درجات الأسئلة المقالية وحقوق الملكية الفكرية."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "space-y-1.5 pt-1 text-xs text-slate-600 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• الالتزام بالوقت المحدد والانضباط الأكاديمي ومنع تسريب أو مشاركة الأكواد." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "• اعتماد الدرجات النهائية بعد مراجعة المعلم للأسئلة المقالية." })]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onOpenPolicy("terms"),
							className: "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0B1324] transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قراءة شروط الاستخدام كاملة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})
					})]
				})]
			})]
		})
	});
}
var firebase_applet_config_default = {
	projectId: "gen-lang-client-0635958501",
	appId: "1:671036846609:web:ae038bbaa0d69dcf0e37b0",
	apiKey: "AIzaSyAw_tDmseduk1mVU2Z_Xm894B-Lr0GKiUs",
	authDomain: "gen-lang-client-0635958501.firebaseapp.com",
	firestoreDatabaseId: "ai-studio-githubrepoenhanc-703d6abd-a1d0-4431-8cdb-021e68a265c7",
	storageBucket: "gen-lang-client-0635958501.firebasestorage.app",
	messagingSenderId: "671036846609",
	measurementId: "",
	oAuthClientId: "671036846609-nqfhia5h4l0dl8gckt72l9kq8bsaaoru.apps.googleusercontent.com",
	recaptchaSiteKey: ""
};
// src/firebase.ts
var app = initializeApp(firebase_applet_config_default);
function createFirestoreInstance() {
	if (typeof window !== "undefined" && typeof indexedDB !== "undefined") try {
		return initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) }, firebase_applet_config_default.firestoreDatabaseId);
	} catch {}
	return getFirestore(app, firebase_applet_config_default.firestoreDatabaseId);
}
var db = createFirestoreInstance();
var auth = getAuth(app);
var googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });
function isOwnerUser(user) {
	if (!user) return false;
	return user.emailVerified === true && (user.email ?? "").trim().toLowerCase() === "mohamedalherbawy677@gmail.com";
}
async function testConnection() {
	try {
		await getDocFromServer(doc(db, "test", "connection"));
	} catch (error) {
		if (error instanceof Error && error.message.includes("the client is offline")) console.error("يرجى التحقق من إعدادات الاتصال بقاعدة البيانات.");
	}
}
testConnection();
// src/types/exam.ts
var DEFAULT_PORTAL_SETTINGS = {
	announcementText: "",
	announcementActive: false,
	siteTitle: "البوابة الملكية للامتحانات",
	heroKicker: "المنصة التعليمية الموحدة · جميع المواد والمراحل",
	heroTitle: "الاستعداد الأكاديمي بثقة نحو التميز.",
	heroSubtitle: "بنوك أسئلة شاملة، امتحانات تفاعلية بالصور والاختياري والمقالي، واختبارات محكمة الأمان برعاية محمد رمضان الحرباوي.",
	footerAttribution: "المنصة برعاية وتطوير محمد رمضان الحرباوي",
	supportPhone: "01500492203",
	showFaqSection: true,
	useCustomFaqsOnly: false,
	showHistorySection: true,
	showForumSection: true,
	forumOpen: true,
	forumRequireApproval: false,
	forumLockReason: "",
	allowRegistration: true,
	maintenanceMode: false,
	maintenanceMessage: "المنصة في وضع الصيانة المؤقت الآن. سيتم استئناف الامتحانات قريباً.",
	defaultAntiCopy: true,
	defaultTabSwitchLimit: 3,
	personalLinks: []
};
// src/utils/customExamValidation.ts
var BLUEPRINT_LIMITS = {
	title: {
		min: 2,
		max: 160
	},
	subtitle: {
		min: 2,
		max: 500
	},
	subjectDescription: {
		min: 2,
		max: 1e3
	},
	grade: {
		min: 2,
		max: 100
	},
	scopeLabel: {
		min: 1,
		max: 120
	},
	subjectId: {
		max: 128,
		pattern: /^[a-zA-Z0-9_-]*$/
	},
	externalUrl: {
		min: 10,
		max: 2048,
		pattern: /^https?:\/\/.+/
	},
	inlineHtmlThreshold: 4e5,
	htmlChunkMaxChars: 25e4,
	htmlChunkMaxBytes: 75e4,
	questionChunkMaxChars: 24e4,
	mediaChunkMaxChars: 3e5,
	htmlContentMin: 15,
	durationMinutes: {
		min: 1,
		max: 360
	},
	totalMarks: {
		min: 1,
		max: 1e3
	},
	announcementText: { max: 500 },
	email: {
		min: 5,
		max: 160
	},
	displayName: {
		min: 2,
		max: 100
	},
	phone: {
		min: 7,
		max: 25
	},
	governorate: {
		min: 2,
		max: 80
	},
	statusReason: { max: 280 },
	maxUnits: 60
};
var ALLOWED_SUBJECT_ICON_KEYS = [
	"book",
	"atom",
	"coins",
	"landmark",
	"globe",
	"flask",
	"calculator",
	"sparkles"
];
var EGYPT_GOVERNORATES = [
	"القاهرة",
	"الجيزة",
	"الإسكندرية",
	"القليوبية",
	"الشرقية",
	"الدقهلية",
	"الغربية",
	"المنوفية",
	"البحيرة",
	"كفر الشيخ",
	"دمياط",
	"بورسعيد",
	"الإسماعيلية",
	"السويس",
	"الفيوم",
	"بني سويف",
	"المنيا",
	"أسيوط",
	"سوهاج",
	"قنا",
	"الأقصر",
	"أسوان",
	"البحر الأحمر",
	"الوادي الجديد",
	"مطروح",
	"شمال سيناء",
	"جنوب سيناء"
];
var STUDENT_GRADES = [
	"الأول الثانوي",
	"الثاني الثانوي (علمي)",
	"الثاني الثانوي (أدبي)",
	"الثالث الثانوي (علمي علوم)",
	"الثالث الثانوي (علمي رياضة)",
	"الثالث الثانوي (أدبي)",
	"المرحلة الإعدادية",
	"أخرى"
];
var SAFE_RASTER_DATA_IMAGE_REGEX = /^data:image\/(png|jpe?g|webp|gif|avif|bmp)(?:;[a-z0-9=+-]+)*;base64,/i;
function normalizeExternalImageUrl(rawUrl) {
	const trimmed = rawUrl.trim();
	if (!trimmed) return "";
	if (/^asset:\/\/[a-zA-Z0-9_-]+$/.test(trimmed)) return trimmed;
	if (SAFE_RASTER_DATA_IMAGE_REGEX.test(trimmed)) return trimmed;
	if (trimmed.startsWith("data:")) return "";
	if (trimmed.startsWith("blob:")) return trimmed;
	if (trimmed.startsWith("/assets/") || trimmed.startsWith("./assets/") || trimmed.startsWith("/src/assets/")) return trimmed;
	try {
		const parsed = new URL(trimmed);
		if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
		const host = parsed.hostname.toLowerCase();
		if (host === "drive.google.com" || host === "docs.google.com") {
			const fileMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
			const idParam = parsed.searchParams.get("id");
			const driveId = fileMatch?.[1] || idParam || "";
			if (driveId) return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`;
		}
		return parsed.toString();
	} catch {
		return "";
	}
}
function sanitizeExternalUrl(rawUrl) {
	const trimmed = rawUrl.trim();
	if (!trimmed) return null;
	if (trimmed.length < BLUEPRINT_LIMITS.externalUrl.min || trimmed.length > BLUEPRINT_LIMITS.externalUrl.max) return null;
	if (!BLUEPRINT_LIMITS.externalUrl.pattern.test(trimmed)) return null;
	try {
		const parsed = new URL(trimmed);
		if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
		return parsed.toString();
	} catch {
		return null;
	}
}
function sanitizeImageReference(rawUrl) {
	const trimmed = (rawUrl ?? "").trim();
	if (!trimmed) return "";
	if (/^asset:\/\/[a-zA-Z0-9_-]+$/.test(trimmed)) return trimmed;
	const external = sanitizeExternalUrl(trimmed);
	if (!external) return "";
	return normalizeExternalImageUrl(external) || external;
}
function generateValidExamId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `exam_${Date.now()}_${rand}`;
}
function generateValidCustomSubjectId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `subj_${Date.now()}_${rand}`;
}
function generateValidAttemptId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `att_${Date.now()}_${rand}`;
}
function generateValidMediaAssetId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `img_${Date.now()}_${rand}`;
}
function generateValidFaqId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `faq_${Date.now()}_${rand}`;
}
function emailToDocId(email) {
	return email.trim().toLowerCase().replace(/\./g, "_dot_").replace(/@/g, "_at_").replace(/\+/g, "_plus_");
}
function sha256FallbackHex(input) {
	const bytes = new TextEncoder().encode(input);
	const K = new Uint32Array([
		0x428a2f98,
		0x71374491,
		0xb5c0fbcf,
		0xe9b5dba5,
		961987163,
		0x59f111f1,
		0x923f82a4,
		0xab1c5ed5,
		0xd807aa98,
		310598401,
		607225278,
		0x550c7dc3,
		0x72be5d74,
		0x80deb1fe,
		0x9bdc06a7,
		0xc19bf174,
		0xe49b69c1,
		0xefbe4786,
		0xfc19dc6,
		604807628,
		770255983,
		0x4a7484aa,
		0x5cb0a9dc,
		0x76f988da,
		0x983e5152,
		0xa831c66d,
		0xb00327c8,
		0xbf597fc7,
		0xc6e00bf3,
		0xd5a79147,
		0x6ca6351,
		338241895,
		666307205,
		773529912,
		0x4d2c6dfc,
		0x53380d13,
		0x650a7354,
		0x766a0abb,
		0x81c2c92e,
		0x92722c85,
		0xa2bfe8a1,
		0xa81a664b,
		0xc24b8b70,
		0xc76c51a3,
		0xd192e819,
		0xd6990624,
		0xf40e3585,
		275423344,
		430227734,
		506948616,
		659060556,
		883997877,
		958139571,
		0x4ed8aa4a,
		0x5b9cca4f,
		0x682e6ff3,
		0x748f82ee,
		0x78a5636f,
		0x84c87814,
		0x8cc70208,
		0x90befffa,
		0xa4506ceb,
		0xbef9a3f7,
		0xc67178f2
	]);
	const H = new Uint32Array([
		0x6a09e667,
		0xbb67ae85,
		0x3c6ef372,
		0xa54ff53a,
		0x510e527f,
		0x9b05688c,
		528734635,
		0x5be0cd19
	]);
	const bitLen = bytes.length * 8;
	const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
	const padded = new Uint8Array(paddedLen);
	padded.set(bytes);
	padded[bytes.length] = 128;
	const view = new DataView(padded.buffer);
	view.setUint32(paddedLen - 4, bitLen >>> 0, false);
	view.setUint32(paddedLen - 8, Math.floor(bitLen / 4294967296) >>> 0, false);
	const W = /* @__PURE__ */ new Uint32Array(64);
	const rotr = (x, n) => x >>> n | x << 32 - n;
	for (let offset = 0; offset < paddedLen; offset += 64) {
		for (let i = 0; i < 16; i++) W[i] = view.getUint32(offset + i * 4, false);
		for (let i = 16; i < 64; i++) {
			const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ W[i - 15] >>> 3;
			const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ W[i - 2] >>> 10;
			W[i] = W[i - 16] + s0 + W[i - 7] + s1 >>> 0;
		}
		let [a, b, c, d, e, f, g, h] = H;
		for (let i = 0; i < 64; i++) {
			const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
			const ch = e & f ^ ~e & g;
			const temp1 = h + S1 + ch + K[i] + W[i] >>> 0;
			const temp2 = (rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + (a & b ^ a & c ^ b & c) >>> 0;
			h = g;
			g = f;
			f = e;
			e = d + temp1 >>> 0;
			d = c;
			c = b;
			b = a;
			a = temp1 + temp2 >>> 0;
		}
		H[0] = H[0] + a >>> 0;
		H[1] = H[1] + b >>> 0;
		H[2] = H[2] + c >>> 0;
		H[3] = H[3] + d >>> 0;
		H[4] = H[4] + e >>> 0;
		H[5] = H[5] + f >>> 0;
		H[6] = H[6] + g >>> 0;
		H[7] = H[7] + h >>> 0;
	}
	return Array.from(H).map((n) => n.toString(16).padStart(8, "0")).join("");
}
async function hashExamAccessCode(examId, rawCode) {
	const normalized = rawCode.trim();
	if (!normalized) return "";
	const payload = `${examId}:${normalized}`;
	if (typeof globalThis.crypto !== "undefined" && globalThis.crypto.subtle) try {
		const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
		return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
	} catch {
		return sha256FallbackHex(payload);
	}
	return sha256FallbackHex(payload);
}
function splitHtmlIntoSafeChunks(html, maxChars = BLUEPRINT_LIMITS.htmlChunkMaxChars, maxUtf8Bytes = BLUEPRINT_LIMITS.htmlChunkMaxBytes) {
	if (!html) return [];
	const encoder = new TextEncoder();
	const chunks = [];
	let start = 0;
	while (start < html.length) {
		let end = Math.min(html.length, start + maxChars);
		if (end < html.length) {
			const code = html.charCodeAt(end - 1);
			if (code >= 55296 && code <= 56319) end -= 1;
		}
		let slice = html.slice(start, end);
		let byteLen = encoder.encode(slice).length;
		while (byteLen > maxUtf8Bytes && end > start + 1) {
			const ratio = maxUtf8Bytes / byteLen;
			const nextLen = Math.max(1, Math.floor((end - start) * ratio * .95));
			end = start + nextLen;
			if (end < html.length) {
				const code = html.charCodeAt(end - 1);
				if (code >= 55296 && code <= 56319 && end > start + 1) end -= 1;
			}
			slice = html.slice(start, end);
			byteLen = encoder.encode(slice).length;
		}
		chunks.push(slice);
		start = end;
	}
	return chunks;
}
function splitQuestionsIntoSafeChunks(questions) {
	if (questions.length === 0) return [];
	const encoder = new TextEncoder();
	const chunks = [];
	let current = [];
	for (const q of questions) {
		const candidate = [...current, q];
		const json = JSON.stringify(candidate);
		if (current.length > 0 && (json.length > BLUEPRINT_LIMITS.questionChunkMaxChars || encoder.encode(json).length > BLUEPRINT_LIMITS.htmlChunkMaxBytes)) {
			chunks.push(JSON.stringify(current));
			current = [q];
		} else current = candidate;
	}
	if (current.length > 0) chunks.push(JSON.stringify(current));
	return chunks;
}
function sanitizeQuestionsList(rawQuestions, idPrefix, units = []) {
	return rawQuestions.map((q, idx) => {
		const unitIndex = Math.min(60, Math.max(1, Number(q.unitIndex) || 1));
		const hint = (q.hint ?? "").trim().slice(0, 400);
		const baseQuestion = {
			id: (q.id ?? "").trim() || `${idPrefix}-q-${idx + 1}`,
			unitIndex,
			unitLabel: (q.unitLabel ?? "").trim().slice(0, 160) || units[unitIndex - 1] || `القسم ${unitIndex}`,
			type: q.type === "tf" || q.type === "essay" ? q.type : "mcq",
			prompt: (q.prompt ?? "").trim(),
			promptImageUrl: sanitizeImageReference(q.promptImageUrl),
			explanation: (q.explanation ?? "").trim() || "راجع الملاحظات والشرح المرفق.",
			explanationImageUrl: sanitizeImageReference(q.explanationImageUrl),
			...hint ? { hint } : {},
			points: Math.min(100, Math.max(.5, Number(q.points) || 1))
		};
		if (baseQuestion.type === "tf") {
			const sanitizedOptions = (q.options ?? []).map((o) => o.trim()).filter((o) => o.length > 0);
			const safeOptions = sanitizedOptions.length >= 2 ? sanitizedOptions.slice(0, 2) : ["صح", "خطأ"];
			const rawIdx = Number(q.correctIndex ?? 0);
			const safeIdx = safeOptions.length > 0 && Number.isFinite(rawIdx) && rawIdx >= 0 && rawIdx < safeOptions.length ? Math.floor(rawIdx) : 0;
			baseQuestion.options = safeOptions;
			baseQuestion.correctIndex = safeIdx;
		} else if (baseQuestion.type === "mcq") {
			const rawOpts = q.options ?? [];
			const rawImgs = q.optionImageUrls ?? [];
			const maxSlots = Math.max(rawOpts.length, rawImgs.length);
			const keptOptions = [];
			const keptImages = [];
			const indexMap = /* @__PURE__ */ new Map();
			for (let i = 0; i < maxSlots; i++) {
				const text = (rawOpts[i] ?? "").trim();
				const img = sanitizeImageReference(rawImgs[i]);
				if (text.length > 0 || img.length > 0) {
					indexMap.set(i, keptOptions.length);
					keptOptions.push(text || (img ? `خيار مصور ${keptOptions.length + 1}` : ""));
					keptImages.push(img);
				}
			}
			const rawIdx = Number(q.correctIndex ?? 0);
			const mappedIdx = indexMap.get(Math.floor(rawIdx));
			const safeIdx = mappedIdx !== void 0 && mappedIdx >= 0 && mappedIdx < keptOptions.length ? mappedIdx : 0;
			baseQuestion.options = keptOptions;
			if (keptImages.some(Boolean)) baseQuestion.optionImageUrls = keptImages;
			baseQuestion.correctIndex = safeIdx;
		}
		return baseQuestion;
	});
}
function validateCustomSubjectInput(input) {
	const errors = [];
	const title = input.title.trim().slice(0, BLUEPRINT_LIMITS.title.max);
	const description = input.description.trim().slice(0, BLUEPRINT_LIMITS.subjectDescription.max);
	const grade = input.grade.trim().slice(0, BLUEPRINT_LIMITS.grade.max);
	const scopeLabel = input.scopeLabel.trim().slice(0, BLUEPRINT_LIMITS.scopeLabel.max);
	const iconKey = ALLOWED_SUBJECT_ICON_KEYS.includes(input.iconKey) ? input.iconKey : "book";
	const coverImageUrl = sanitizeImageReference(input.coverImageUrl);
	if (title.length < BLUEPRINT_LIMITS.title.min) errors.push("اسم المادة يجب أن لا يقل عن حرفين.");
	if (description.length < BLUEPRINT_LIMITS.subjectDescription.min) errors.push("وصف المادة يجب أن لا يقل عن حرفين.");
	if (grade.length < BLUEPRINT_LIMITS.grade.min) errors.push("الصف الدراسي مطلوب (حرفان على الأقل).");
	if (scopeLabel.length < BLUEPRINT_LIMITS.scopeLabel.min) errors.push("نطاق المنهج مطلوب.");
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			title,
			description,
			grade,
			scopeLabel,
			track: input.track === "literary" ? "literary" : "scientific",
			iconKey,
			coverImageUrl,
			isPublished: Boolean(input.isPublished)
		}
	};
}
function validateCustomExamInput(input, options) {
	const errors = [];
	const title = input.title.trim().slice(0, BLUEPRINT_LIMITS.title.max);
	const subtitle = input.subtitle.trim().slice(0, BLUEPRINT_LIMITS.subtitle.max);
	const grade = input.grade.trim().slice(0, BLUEPRINT_LIMITS.grade.max);
	const scopeLabel = input.scopeLabel.trim().slice(0, BLUEPRINT_LIMITS.scopeLabel.max);
	const rawSubjectId = (input.subjectId ?? "").trim().slice(0, BLUEPRINT_LIMITS.subjectId.max);
	const subjectId = BLUEPRINT_LIMITS.subjectId.pattern.test(rawSubjectId) ? rawSubjectId : "";
	const durationMinutes = Number(input.durationMinutes);
	const totalMarks = Number(input.totalMarks);
	const coverImageUrl = sanitizeImageReference(input.coverImageUrl);
	const requiresAccessCode = Boolean(input.requiresAccessCode);
	const accessCode = (input.accessCode ?? "").trim().slice(0, 64);
	const isLocked = Boolean(input.isLocked);
	const lockReason = (input.lockReason ?? "").trim().slice(0, 280);
	const maxAttempts = Math.max(0, Math.floor(Number(input.maxAttempts) || 0));
	const antiCopyEnabled = Boolean(input.antiCopyEnabled);
	const tabSwitchLimit = Math.max(0, Math.min(50, Math.floor(Number(input.tabSwitchLimit) || 0)));
	const shuffleQuestions = Boolean(input.shuffleQuestions);
	const shuffleOptions = Boolean(input.shuffleOptions);
	const rawPassing = input.passingPercentage === void 0 ? 50 : Number(input.passingPercentage);
	const passingPercentage = Number.isFinite(rawPassing) ? Math.max(0, Math.min(100, Math.round(rawPassing))) : 50;
	const availableFromMs = Math.max(0, Math.floor(Number(input.availableFromMs) || 0));
	const availableUntilMs = Math.max(0, Math.floor(Number(input.availableUntilMs) || 0));
	const showResultsImmediately = input.showResultsImmediately ?? true;
	if (availableFromMs > 0 && availableUntilMs > 0 && availableUntilMs <= availableFromMs) errors.push("موعد إغلاق الامتحان المجدول يجب أن يكون بعد موعد الفتح.");
	if (title.length < BLUEPRINT_LIMITS.title.min) errors.push("عنوان الامتحان يجب أن لا يقل عن حرفين.");
	if (subtitle.length < BLUEPRINT_LIMITS.subtitle.min) errors.push("وصف الامتحان يجب أن لا يقل عن حرفين.");
	if (grade.length < BLUEPRINT_LIMITS.grade.min) errors.push("يرجى تحديد الصف الدراسي (حرفان على الأقل).");
	if (scopeLabel.length < BLUEPRINT_LIMITS.scopeLabel.min) errors.push("يرجى كتابة نطاق المنهج أو الوحدات.");
	if (!Number.isFinite(durationMinutes) || durationMinutes < BLUEPRINT_LIMITS.durationMinutes.min || durationMinutes > BLUEPRINT_LIMITS.durationMinutes.max) errors.push("المدة يجب أن تكون بين 1 و 360 دقيقة.");
	if (!Number.isFinite(totalMarks) || totalMarks < BLUEPRINT_LIMITS.totalMarks.min || totalMarks > BLUEPRINT_LIMITS.totalMarks.max) errors.push("الدرجة الكلية يجب أن تكون بين 1 و 1000.");
	if (requiresAccessCode && accessCode.length < 2 && !(input.accessCodeHash ?? "").trim()) errors.push("عند تفعيل كود الدخول، يرجى كتابة كود سري لا يقل عن حرفين.");
	let safeUrl = "";
	let safeHtml = "";
	let chunks = [];
	let chunkCount = 0;
	let sanitizedQuestions = [];
	let questionChunks = [];
	let questionCount = 0;
	let questionChunkCount = 0;
	if (input.sourceType === "link") {
		const validatedUrl = sanitizeExternalUrl(input.externalUrl);
		if (!validatedUrl) errors.push("يرجى إدخال رابط صحيح يبدأ بـ https:// أو http://.");
		else safeUrl = validatedUrl;
	} else if (input.sourceType === "html") {
		const trimmedHtml = input.htmlContent.trim();
		const existingChunks = Number(input.chunkCount ?? 0);
		if (options?.keepExistingChunks && trimmedHtml.length === 0 && existingChunks >= 1) {
			safeHtml = "";
			chunkCount = existingChunks;
		} else if (trimmedHtml.length < BLUEPRINT_LIMITS.htmlContentMin) errors.push("محتوى ملف HTML قصير جداً أو غير مكتمل.");
		else if (trimmedHtml.length <= BLUEPRINT_LIMITS.inlineHtmlThreshold) {
			if (new TextEncoder().encode(trimmedHtml).length <= 68e4) {
				safeHtml = trimmedHtml;
				chunkCount = 0;
			} else {
				chunks = splitHtmlIntoSafeChunks(trimmedHtml);
				chunkCount = chunks.length;
			}
		} else {
			chunks = splitHtmlIntoSafeChunks(trimmedHtml);
			chunkCount = chunks.length;
		}
	} else {
		const rawQuestions = input.questions ?? [];
		const existingQChunks = Number(input.questionChunkCount ?? 0);
		if (options?.keepExistingQuestionChunks && rawQuestions.length === 0 && existingQChunks >= 1 && Number(input.questionCount ?? 0) >= 1) {
			questionCount = Number(input.questionCount ?? 0);
			questionChunkCount = existingQChunks;
		} else if (rawQuestions.length === 0) errors.push("يرجى إضافة سؤال واحد على الأقل للامتحان التفاعلي.");
		else {
			sanitizedQuestions = sanitizeQuestionsList(rawQuestions, "custom");
			if (sanitizedQuestions.some((q) => q.prompt.length < 2 && !(q.promptImageUrl ?? "").trim())) errors.push("كل سؤال يجب أن يحتوي على نص أو صورة توضيحية على الأقل.");
			if (sanitizedQuestions.some((q) => q.type === "mcq" && (q.options?.length ?? 0) < 2)) errors.push("كل سؤال اختيار من متعدد يجب أن يحتوي على خيارين مكتوبين أو مصورين على الأقل.");
			questionChunks = splitQuestionsIntoSafeChunks(sanitizedQuestions);
			questionCount = sanitizedQuestions.length;
			questionChunkCount = questionChunks.length;
		}
	}
	return {
		valid: errors.length === 0,
		errors,
		chunks,
		questionChunks,
		sanitized: {
			title,
			subtitle,
			grade,
			scopeLabel,
			track: input.track === "literary" ? "literary" : "scientific",
			subjectId,
			sourceType: input.sourceType === "html" ? "html" : input.sourceType === "interactive" ? "interactive" : "link",
			externalUrl: safeUrl,
			htmlContent: safeHtml,
			chunkCount,
			questions: sanitizedQuestions,
			questionCount,
			questionChunkCount,
			coverImageUrl,
			requiresAccessCode,
			accessCode,
			accessCodeHash: (input.accessCodeHash ?? "").trim(),
			isLocked,
			lockReason,
			maxAttempts,
			antiCopyEnabled,
			tabSwitchLimit,
			shuffleQuestions,
			shuffleOptions,
			passingPercentage,
			availableFromMs,
			availableUntilMs,
			showResultsImmediately,
			durationMinutes: Math.round(durationMinutes),
			totalMarks: Math.round(totalMarks),
			isPublished: Boolean(input.isPublished)
		}
	};
}
function checkExamScheduleWindow(params, nowMs = Date.now()) {
	const fromMs = Number(params.availableFromMs ?? 0);
	const untilMs = Number(params.availableUntilMs ?? 0);
	if (fromMs > 0 && nowMs < fromMs) return {
		open: false,
		state: "scheduled_upcoming",
		message: `الامتحان مجدول ليفتح للطلاب في: ${new Date(fromMs).toLocaleString("ar-EG", {
			dateStyle: "medium",
			timeStyle: "short"
		})}.`
	};
	if (untilMs > 0 && nowMs > untilMs) return {
		open: false,
		state: "scheduled_closed",
		message: `انتهى الموعد المحدد لدخول هذا الامتحان في: ${new Date(untilMs).toLocaleString("ar-EG", {
			dateStyle: "medium",
			timeStyle: "short"
		})}.`
	};
	return {
		open: true,
		state: "open"
	};
}
function parseBulkQuestionsText(rawText, defaultUnitLabel = "القسم 1") {
	const trimmed = rawText.trim();
	if (!trimmed) return {
		questions: [],
		errors: ["يرجى لصق نص الأسئلة أو مصفوفة JSON أولاً."]
	};
	if (trimmed.startsWith("[")) try {
		const parsed = JSON.parse(trimmed);
		if (!Array.isArray(parsed)) return {
			questions: [],
			errors: ["صيغة JSON يجب أن تكون مصفوفة أسئلة."]
		};
		return {
			questions: sanitizeQuestionsList(parsed.map((item, idx) => ({
				id: String(item.id || `bulk_${Date.now()}_${idx}`),
				unitIndex: Number(item.unitIndex) || 1,
				unitLabel: String(item.unitLabel || defaultUnitLabel),
				type: item.type === "tf" || item.type === "essay" ? item.type : "mcq",
				prompt: String(item.prompt || ""),
				promptImageUrl: String(item.promptImageUrl || ""),
				options: Array.isArray(item.options) ? item.options.map((o) => String(o ?? "")) : void 0,
				optionImageUrls: Array.isArray(item.optionImageUrls) ? item.optionImageUrls.map((o) => String(o ?? "")) : void 0,
				correctIndex: Number(item.correctIndex) || 0,
				explanation: String(item.explanation || ""),
				explanationImageUrl: String(item.explanationImageUrl || ""),
				hint: String(item.hint || ""),
				points: Number(item.points) || 1
			})), `bulk_${Date.now()}`, [defaultUnitLabel]),
			errors: []
		};
	} catch {
		return {
			questions: [],
			errors: ["تعذر قراءة صيغة JSON؛ تحقق من الأقواس وعلامات التنصيص."]
		};
	}
	const blocks = trimmed.split(/\n\s*---+\s*\n|\n{2,}/).map((b) => b.trim()).filter(Boolean);
	const questions = [];
	const errors = [];
	blocks.forEach((block, blockIdx) => {
		const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
		if (lines.length === 0) return;
		let type = "mcq";
		let prompt = "";
		const options = [];
		let correctIndex = 0;
		let explanation = "";
		let hint = "";
		let points = 1;
		let unitLabel = defaultUnitLabel;
		let explicitCorrectToken = "";
		for (const line of lines) {
			if (/^(?:نوع|Type)\s*:/i.test(line)) {
				const val = line.replace(/^(?:نوع|Type)\s*:/i, "").trim().toLowerCase();
				if (val.includes("مقالي") || val.includes("essay")) type = "essay";
				else if (val.includes("صح") || val.includes("tf")) type = "tf";
				else type = "mcq";
				continue;
			}
			if (/^(?:الشرح|التفسير|Explanation)\s*:/i.test(line)) {
				explanation = line.replace(/^(?:الشرح|التفسير|Explanation)\s*:/i, "").trim();
				continue;
			}
			if (/^(?:تلميح|Hint)\s*:/i.test(line)) {
				hint = line.replace(/^(?:تلميح|Hint)\s*:/i, "").trim();
				continue;
			}
			if (/^(?:الدرجة|Points)\s*:/i.test(line)) {
				const num = Number(line.replace(/^(?:الدرجة|Points)\s*:/i, "").trim());
				if (Number.isFinite(num) && num > 0) points = num;
				continue;
			}
			if (/^(?:القسم|الوحدة|Unit)\s*:/i.test(line)) {
				unitLabel = line.replace(/^(?:القسم|الوحدة|Unit)\s*:/i, "").trim() || defaultUnitLabel;
				continue;
			}
			if (/^(?:الإجابة الصحيحة|الصحيحة|الإجابة|Answer)\s*:/i.test(line)) {
				explicitCorrectToken = line.replace(/^(?:الإجابة الصحيحة|الصحيحة|الإجابة|Answer)\s*:/i, "").trim();
				continue;
			}
			const optMatch = line.match(/^(?:[أابجدهـ]|[1-6]|[a-fA-F])[\)\.\-:]\s*(.+)$/);
			if (optMatch) {
				let optText = optMatch[1].trim();
				if (optText.endsWith("*") || optText.includes("✓") || optText.includes("[صحيح]")) {
					optText = optText.replace(/(?:\s*\*|\s*✓|\s*\[صحيح\])+$/g, "").trim();
					correctIndex = options.length;
				}
				options.push(optText);
				continue;
			}
			const cleanPromptLine = line.replace(/^(?:س\d*|سؤال\s*\d*|Q\d*)\s*[:\)\-\.]\s*/i, "").trim();
			prompt = prompt ? `${prompt}\n${cleanPromptLine}` : cleanPromptLine;
		}
		if (!prompt) {
			errors.push(`الكتلة رقم ${blockIdx + 1}: لم يُعثر على نص السؤال.`);
			return;
		}
		if (options.length === 0 && type === "mcq") {
			if (explicitCorrectToken === "صح" || explicitCorrectToken === "خطأ") type = "tf";
			else type = "essay";
		}
		if (type === "tf") {
			const tfCorrect = explicitCorrectToken.includes("خطأ") ? 1 : 0;
			questions.push({
				id: `bulk_${Date.now()}_${blockIdx}`,
				unitIndex: 1,
				unitLabel,
				type: "tf",
				prompt,
				options: ["صح", "خطأ"],
				correctIndex: tfCorrect,
				explanation,
				...hint ? { hint } : {},
				points
			});
			return;
		}
		if (type === "essay") {
			questions.push({
				id: `bulk_${Date.now()}_${blockIdx}`,
				unitIndex: 1,
				unitLabel,
				type: "essay",
				prompt,
				explanation,
				...hint ? { hint } : {},
				points
			});
			return;
		}
		if (explicitCorrectToken) {
			const letterMap = {
				أ: 0,
				ا: 0,
				a: 0,
				A: 0,
				"1": 0,
				ب: 1,
				b: 1,
				B: 1,
				"2": 1,
				ج: 2,
				c: 2,
				C: 2,
				"3": 2,
				د: 3,
				d: 3,
				D: 3,
				"4": 3
			};
			if (explicitCorrectToken in letterMap && letterMap[explicitCorrectToken] < options.length) correctIndex = letterMap[explicitCorrectToken];
			else {
				const matchedIdx = options.findIndex((o) => o === explicitCorrectToken);
				if (matchedIdx >= 0) correctIndex = matchedIdx;
			}
		}
		questions.push({
			id: `bulk_${Date.now()}_${blockIdx}`,
			unitIndex: 1,
			unitLabel,
			type: "mcq",
			prompt,
			options,
			correctIndex,
			explanation,
			...hint ? { hint } : {},
			points
		});
	});
	return {
		questions: sanitizeQuestionsList(questions, `bulk_${Date.now()}`, [defaultUnitLabel]),
		errors
	};
}
function validateCoAdminInput(rawEmail, rawDisplayName) {
	const errors = [];
	const email = rawEmail.trim().toLowerCase();
	const displayName = rawDisplayName.trim().slice(0, BLUEPRINT_LIMITS.displayName.max);
	if (email.length < BLUEPRINT_LIMITS.email.min || email.length > BLUEPRINT_LIMITS.email.max || !/^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) errors.push("يرجى إدخال بريد إلكتروني صحيح (Google Email).");
	else if (email === "mohamedalherbawy677@gmail.com") errors.push("حساب المالك يمتلك كافة الصلاحيات بالفعل ولا يحتاج لإضافة كمشرف مساعد.");
	if (displayName.length < BLUEPRINT_LIMITS.displayName.min) errors.push("اسم المشرف المساعد يجب أن يتكون من حرفين على الأقل.");
	const docId = emailToDocId(email);
	if (!/^[a-zA-Z0-9_-]+$/.test(docId) || docId.length > 128) errors.push("تنسيق البريد الإلكتروني غير متوافق مع معرف قاعدة البيانات.");
	return {
		valid: errors.length === 0,
		errors,
		email,
		displayName,
		docId
	};
}
function validateStudentProfileInput(rawName, rawGrade, rawPhone = "", rawGovernorate = "", requireExtendedFields = false) {
	const errors = [];
	const displayName = rawName.trim().slice(0, BLUEPRINT_LIMITS.displayName.max);
	const grade = rawGrade.trim().slice(0, BLUEPRINT_LIMITS.grade.max);
	const phone = rawPhone.replace(/\s+/g, "").trim().slice(0, BLUEPRINT_LIMITS.phone.max);
	const governorate = rawGovernorate.trim().slice(0, BLUEPRINT_LIMITS.governorate.max);
	if (displayName.length < BLUEPRINT_LIMITS.displayName.min) errors.push("اسم الطالب يجب أن يتكون من حرفين على الأقل.");
	if (grade.length < BLUEPRINT_LIMITS.grade.min) errors.push("يرجى اختيار السنة الدراسية.");
	if (requireExtendedFields || phone.length > 0) {
		const cleanDigits = phone.replace(/[^0-9+]/g, "");
		if (cleanDigits.length < 8 || cleanDigits.length > 20) errors.push("يرجى إدخال رقم هاتف صحيح (8 أرقام على الأقل).");
	}
	if (requireExtendedFields || governorate.length > 0) {
		if (governorate.length < 2) errors.push("يرجى اختيار المحافظة.");
	}
	return {
		valid: errors.length === 0,
		errors,
		displayName,
		grade,
		phone,
		governorate
	};
}
function validateFaqInput(input) {
	const errors = [];
	const question = input.question.trim().slice(0, 300);
	const answer = input.answer.trim().slice(0, 2500);
	const category = input.category.trim().slice(0, 80) || "عام";
	const orderIndex = Math.max(0, Math.min(1e4, Math.floor(Number(input.orderIndex) || 0)));
	if (question.length < 2) errors.push("نص السؤال الشائع يجب أن لا يقل عن حرفين.");
	if (answer.length < 2) errors.push("إجابة السؤال يجب أن لا تقل عن حرفين.");
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			question,
			answer,
			category,
			orderIndex,
			isPublished: Boolean(input.isPublished)
		}
	};
}
var ALLOWED_PORTAL_LINK_PLATFORMS = [
	"website",
	"youtube",
	"telegram",
	"whatsapp",
	"facebook",
	"instagram",
	"x",
	"tiktok",
	"linkedin",
	"other"
];
function generateValidPortalLinkId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `lnk_${Date.now()}_${rand}`;
}
function detectPortalLinkPlatform(rawUrl) {
	try {
		const host = new URL(rawUrl).hostname.toLowerCase();
		if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube";
		if (host === "t.me" || host.includes("telegram.")) return "telegram";
		if (host.includes("wa.me") || host.includes("whatsapp.com")) return "whatsapp";
		if (host.includes("facebook.com") || host.includes("fb.com") || host.includes("fb.me")) return "facebook";
		if (host.includes("instagram.com") || host.includes("instagr.am")) return "instagram";
		if (host === "x.com" || host.endsWith(".x.com") || host.includes("twitter.com")) return "x";
		if (host.includes("tiktok.com")) return "tiktok";
		if (host.includes("linkedin.com")) return "linkedin";
		return "website";
	} catch {
		return "website";
	}
}
function sanitizePortalPersonalLinks(raw) {
	if (!Array.isArray(raw)) return [];
	const cleaned = [];
	const seenIds = /* @__PURE__ */ new Set();
	for (const item of raw.slice(0, 16)) {
		if (!item || typeof item !== "object") continue;
		const obj = item;
		const safeUrl = sanitizeExternalUrl(String(obj.url ?? ""));
		const label = String(obj.label ?? "").trim().slice(0, 80);
		if (!safeUrl || label.length < 1) continue;
		let id = String(obj.id ?? "").trim().replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64);
		if (!id || seenIds.has(id)) id = `lnk_${cleaned.length + 1}_${Date.now().toString(36)}`;
		seenIds.add(id);
		const rawPlatform = String(obj.platform ?? "");
		const platform = ALLOWED_PORTAL_LINK_PLATFORMS.includes(rawPlatform) ? rawPlatform : detectPortalLinkPlatform(safeUrl);
		cleaned.push({
			id,
			label,
			url: safeUrl,
			platform
		});
	}
	return cleaned;
}
function validatePortalSettingsInput(input) {
	const errors = [];
	const announcementText = (input.announcementText ?? "").trim().slice(0, 500);
	const siteTitle = (input.siteTitle ?? DEFAULT_PORTAL_SETTINGS.siteTitle).trim().slice(0, 120) || DEFAULT_PORTAL_SETTINGS.siteTitle;
	const heroKicker = (input.heroKicker ?? DEFAULT_PORTAL_SETTINGS.heroKicker).trim().slice(0, 160) || DEFAULT_PORTAL_SETTINGS.heroKicker;
	const heroTitle = (input.heroTitle ?? DEFAULT_PORTAL_SETTINGS.heroTitle).trim().slice(0, 200) || DEFAULT_PORTAL_SETTINGS.heroTitle;
	const heroSubtitle = (input.heroSubtitle ?? DEFAULT_PORTAL_SETTINGS.heroSubtitle).trim().slice(0, 600) || DEFAULT_PORTAL_SETTINGS.heroSubtitle;
	const footerAttribution = (input.footerAttribution ?? DEFAULT_PORTAL_SETTINGS.footerAttribution).trim().slice(0, 240) || DEFAULT_PORTAL_SETTINGS.footerAttribution;
	const supportPhone = (input.supportPhone ?? DEFAULT_PORTAL_SETTINGS.supportPhone).trim().slice(0, 40);
	const maintenanceMessage = (input.maintenanceMessage ?? DEFAULT_PORTAL_SETTINGS.maintenanceMessage).trim().slice(0, 400) || DEFAULT_PORTAL_SETTINGS.maintenanceMessage;
	const defaultTabSwitchLimit = Math.max(0, Math.min(50, Math.floor(Number(input.defaultTabSwitchLimit ?? 3) || 0)));
	const forumLockReason = (input.forumLockReason ?? "").trim().slice(0, 280);
	const personalLinks = sanitizePortalPersonalLinks(input.personalLinks);
	if (siteTitle.length < 2) errors.push("اسم المنصة مطلوب.");
	if (heroTitle.length < 2) errors.push("العنوان الرئيسي في الواجهة مطلوب.");
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			announcementText,
			announcementActive: Boolean(input.announcementActive),
			siteTitle,
			heroKicker,
			heroTitle,
			heroSubtitle,
			footerAttribution,
			supportPhone,
			showFaqSection: input.showFaqSection ?? true,
			useCustomFaqsOnly: Boolean(input.useCustomFaqsOnly),
			showHistorySection: input.showHistorySection ?? true,
			showForumSection: input.showForumSection ?? true,
			forumOpen: input.forumOpen ?? true,
			forumRequireApproval: Boolean(input.forumRequireApproval),
			forumLockReason,
			allowRegistration: input.allowRegistration ?? true,
			maintenanceMode: Boolean(input.maintenanceMode),
			maintenanceMessage,
			defaultAntiCopy: input.defaultAntiCopy ?? true,
			defaultTabSwitchLimit,
			personalLinks
		}
	};
}
function validateSubjectOverrideInput(input) {
	const errors = [];
	const title = input.title.trim().slice(0, BLUEPRINT_LIMITS.title.max);
	const subtitle = input.subtitle.trim().slice(0, BLUEPRINT_LIMITS.subjectDescription.max);
	const grade = input.grade.trim().slice(0, BLUEPRINT_LIMITS.grade.max);
	const scopeLabel = input.scopeLabel.trim().slice(0, BLUEPRINT_LIMITS.scopeLabel.max);
	const imageUrl = sanitizeImageReference(input.imageUrl);
	const durationMinutes = Number(input.durationMinutes);
	const totalMarks = Number(input.totalMarks);
	const isLocked = Boolean(input.isLocked);
	const lockReason = (input.lockReason ?? "").trim().slice(0, 280);
	const requiresAccessCode = Boolean(input.requiresAccessCode);
	const accessCode = (input.accessCode ?? "").trim().slice(0, 64);
	const existingHash = (input.accessCodeHash ?? "").trim().slice(0, 128);
	const maxAttempts = Math.max(0, Math.floor(Number(input.maxAttempts ?? 0) || 0));
	const antiCopyEnabled = input.antiCopyEnabled ?? true;
	const tabSwitchLimit = Math.max(0, Math.min(50, Math.floor(Number(input.tabSwitchLimit ?? 3) || 0)));
	const shuffleQuestions = Boolean(input.shuffleQuestions);
	const shuffleOptions = Boolean(input.shuffleOptions);
	const rawPassing = input.passingPercentage === void 0 ? 50 : Number(input.passingPercentage);
	const passingPercentage = Number.isFinite(rawPassing) ? Math.max(0, Math.min(100, Math.round(rawPassing))) : 50;
	const showResultsImmediately = input.showResultsImmediately ?? true;
	if (title.length < BLUEPRINT_LIMITS.title.min) errors.push("اسم المادة يجب أن لا يقل عن حرفين.");
	if (subtitle.length < BLUEPRINT_LIMITS.subtitle.min) errors.push("وصف المادة يجب أن لا يقل عن حرفين.");
	if (grade.length < BLUEPRINT_LIMITS.grade.min) errors.push("الصف الدراسي مطلوب (حرفان على الأقل).");
	if (scopeLabel.length < BLUEPRINT_LIMITS.scopeLabel.min) errors.push("نطاق المنهج مطلوب.");
	if (!Number.isFinite(durationMinutes) || durationMinutes < BLUEPRINT_LIMITS.durationMinutes.min || durationMinutes > BLUEPRINT_LIMITS.durationMinutes.max) errors.push("مدة المادة يجب أن تكون بين 1 و 360 دقيقة.");
	if (!Number.isFinite(totalMarks) || totalMarks < BLUEPRINT_LIMITS.totalMarks.min || totalMarks > BLUEPRINT_LIMITS.totalMarks.max) errors.push("الدرجة الكلية يجب أن تكون بين 1 و 1000.");
	if (requiresAccessCode && accessCode.length < 2 && !existingHash) errors.push("عند تفعيل كود الدخول، يرجى كتابة كود سري لا يقل عن حرفين.");
	const units = input.units.map((u) => u.trim().slice(0, 160)).filter((u) => u.length > 0).slice(0, BLUEPRINT_LIMITS.maxUnits);
	const questions = sanitizeQuestionsList(input.questions, input.subjectId, units);
	if (questions.some((q) => q.prompt.length < 2 && !(q.promptImageUrl ?? "").trim())) errors.push("يوجد سؤال فارغ؛ يرجى إدخال نص السؤال أو إرفاق صورة على الأقل.");
	if (questions.some((q) => q.type === "mcq" && (q.options?.length ?? 0) < 2)) errors.push("كل سؤال اختيار من متعدد يجب أن يحتوي على خيارين مكتوبين أو مصورين على الأقل.");
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			subjectId: input.subjectId,
			title,
			subtitle,
			grade,
			scopeLabel,
			imageUrl,
			durationMinutes: Math.round(durationMinutes),
			totalMarks: Math.round(totalMarks),
			isHidden: Boolean(input.isHidden),
			isLocked,
			lockReason,
			requiresAccessCode,
			accessCodeHash: requiresAccessCode ? existingHash : "",
			maxAttempts,
			antiCopyEnabled,
			tabSwitchLimit,
			shuffleQuestions,
			shuffleOptions,
			passingPercentage,
			showResultsImmediately,
			units,
			questions
		}
	};
}
function mergeCatalogWithOverrides(baseCatalog, overrides, includeHidden = false) {
	const merged = [];
	for (const subject of baseCatalog) {
		const ov = overrides[subject.id];
		if (!ov) {
			merged.push(subject);
			continue;
		}
		if (ov.isHidden && !includeHidden) continue;
		merged.push({
			...subject,
			title: ov.title,
			subtitle: ov.subtitle,
			grade: ov.grade,
			scopeLabel: ov.scopeLabel,
			imageUrl: ov.imageUrl ? ov.imageUrl : subject.imageUrl,
			durationMinutes: ov.durationMinutes,
			totalMarks: ov.totalMarks,
			isLocked: Boolean(ov.isLocked),
			lockReason: ov.lockReason ?? "",
			requiresAccessCode: Boolean(ov.requiresAccessCode),
			accessCodeHash: ov.accessCodeHash ?? "",
			maxAttempts: Math.max(0, Number(ov.maxAttempts ?? 0)),
			antiCopyEnabled: ov.antiCopyEnabled ?? true,
			tabSwitchLimit: Math.max(0, Number(ov.tabSwitchLimit ?? 3)),
			shuffleQuestions: Boolean(ov.shuffleQuestions),
			shuffleOptions: Boolean(ov.shuffleOptions),
			passingPercentage: ov.passingPercentage ?? 50,
			showResultsImmediately: ov.showResultsImmediately ?? true,
			units: ov.units.length > 0 ? ov.units : subject.units,
			questions: ov.questions
		});
	}
	return merged;
}
function computeRemainingAttempts(params) {
	if (params.isBlocked) return {
		allowed: false,
		remaining: 0,
		effectiveLimit: 0,
		reason: "تم تقييد وصولك إلى هذا الامتحان من قِبل الإدارة."
	};
	if (params.maxAttempts <= 0) return {
		allowed: true,
		remaining: null,
		effectiveLimit: null
	};
	const effectiveLimit = params.maxAttempts + Math.max(0, params.extraAttempts ?? 0);
	const remaining = Math.max(0, effectiveLimit - params.usedAttempts);
	if (remaining <= 0) return {
		allowed: false,
		remaining: 0,
		effectiveLimit,
		reason: "استنفدت جميع المحاولات المسموح بها لهذا الامتحان. يمكنك طلب فتح محاولة إضافية من المشرف."
	};
	return {
		allowed: true,
		remaining,
		effectiveLimit
	};
}
function isolateAttemptTrackingHistory(params) {
	if (params.isSignedIn) return params.cloudHistory;
	return params.localHistory.filter((item) => !item.studentUid);
}
function findActiveInProgressAttempt(attempts, targetExamId, nowMs = Date.now()) {
	return attempts.find((a) => (a.customExamId === targetExamId || a.subjectId === targetExamId) && a.status === "in_progress" && typeof a.endsAtMs === "number" && a.endsAtMs > nowMs) ?? null;
}
function countConsumedAttempts(attempts, targetExamId, excludeAttemptId) {
	return attempts.filter((a) => (a.customExamId === targetExamId || a.subjectId === targetExamId) && (!excludeAttemptId || a.id !== excludeAttemptId)).length;
}
var ALLOWED_SUPPORT_CATEGORIES = [
	"login_issue",
	"exam_issue",
	"attempts_request",
	"suggestion",
	"other"
];
function generateValidSupportTicketId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `sup_${Date.now().toString(36)}_${rand}`;
}
function generateValidSupportMessageId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `msg_${Date.now().toString(36)}_${rand}`;
}
var SUPPORT_ATTACHMENT_LIMITS = {
	maxFilesPerMessage: 5,
	maxFileNameLength: 180
};
var SAFE_SUPPORT_IMAGE_MIMES = /* @__PURE__ */ new Set([
	"image/png",
	"image/jpeg",
	"image/jpg",
	"image/pjpeg",
	"image/webp",
	"image/gif",
	"image/avif",
	"image/bmp",
	"image/tiff",
	"image/heic",
	"image/heif"
]);
var SAFE_SUPPORT_EXTENSION_MAP = {
	png: {
		mime: "image/png",
		isImage: true
	},
	jpg: {
		mime: "image/jpeg",
		isImage: true
	},
	jpeg: {
		mime: "image/jpeg",
		isImage: true
	},
	jpe: {
		mime: "image/jpeg",
		isImage: true
	},
	jfif: {
		mime: "image/jpeg",
		isImage: true
	},
	pjpeg: {
		mime: "image/jpeg",
		isImage: true
	},
	pjp: {
		mime: "image/jpeg",
		isImage: true
	},
	webp: {
		mime: "image/webp",
		isImage: true
	},
	gif: {
		mime: "image/gif",
		isImage: true
	},
	avif: {
		mime: "image/avif",
		isImage: true
	},
	bmp: {
		mime: "image/bmp",
		isImage: true
	},
	tif: {
		mime: "image/tiff",
		isImage: true
	},
	tiff: {
		mime: "image/tiff",
		isImage: true
	},
	heic: {
		mime: "image/heic",
		isImage: true
	},
	heif: {
		mime: "image/heif",
		isImage: true
	},
	pdf: {
		mime: "application/pdf",
		isImage: false
	},
	txt: {
		mime: "text/plain",
		isImage: false
	},
	csv: {
		mime: "text/csv",
		isImage: false
	},
	doc: {
		mime: "application/msword",
		isImage: false
	},
	docx: {
		mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
		isImage: false
	},
	xls: {
		mime: "application/vnd.ms-excel",
		isImage: false
	},
	xlsx: {
		mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
		isImage: false
	},
	ppt: {
		mime: "application/vnd.ms-powerpoint",
		isImage: false
	},
	pptx: {
		mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
		isImage: false
	},
	zip: {
		mime: "application/zip",
		isImage: false
	},
	rar: {
		mime: "application/vnd.rar",
		isImage: false
	}
};
var MIME_TO_DEFAULT_EXTENSION = {
	"image/png": "png",
	"image/jpeg": "jpg",
	"image/jpg": "jpg",
	"image/pjpeg": "jpg",
	"image/webp": "webp",
	"image/gif": "gif",
	"image/avif": "avif",
	"image/bmp": "bmp",
	"image/tiff": "tiff",
	"image/heic": "heic",
	"image/heif": "heif",
	"application/pdf": "pdf",
	"text/plain": "txt",
	"text/csv": "csv",
	"application/msword": "doc",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
	"application/vnd.ms-excel": "xls",
	"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "xlsx",
	"application/vnd.ms-powerpoint": "ppt",
	"application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
	"application/zip": "zip",
	"application/x-zip-compressed": "zip",
	"application/vnd.rar": "rar",
	"application/x-rar-compressed": "rar",
	"audio/wav": "wav",
	"audio/x-wav": "wav",
	"audio/mpeg": "mp3",
	"audio/mp4": "m4a",
	"audio/ogg": "ogg",
	"audio/webm": "webm"
};
var ALLOWED_STAFF_AUDIO_MIME_TYPES = [
	"audio/wav",
	"audio/x-wav",
	"audio/webm",
	"audio/mpeg",
	"audio/mp4",
	"audio/ogg"
];
var SAFE_STAFF_AUDIO_MIMES = new Set(ALLOWED_STAFF_AUDIO_MIME_TYPES);
var SAFE_STAFF_AUDIO_EXTENSION_MAP = {
	wav: "audio/wav",
	mp3: "audio/mpeg",
	m4a: "audio/mp4",
	ogg: "audio/ogg",
	webm: "audio/webm"
};
var SAFE_SUPPORT_DATA_IMAGE_REGEX = /^data:image\/(png|jpe?g|webp|gif|avif)(?:;[a-z0-9=+-]+)*;base64,[A-Za-z0-9+/=]+$/i;
var SAFE_SUPPORT_DATA_AUDIO_REGEX = /^data:audio\/(wav|x-wav|webm|mpeg|mp3|mp4|ogg)(?:;[a-z0-9=+-]+)*;base64,[A-Za-z0-9+/=]+$/i;
var SAFE_SUPPORT_DOWNLOAD_MIMES = /* @__PURE__ */ new Set([
	...SAFE_SUPPORT_IMAGE_MIMES,
	...SAFE_STAFF_AUDIO_MIMES,
	...Object.values(SAFE_SUPPORT_EXTENSION_MAP).map((entry) => entry.mime)
]);
function sanitizeSupportDownloadMime(mimeType) {
	const normalized = (mimeType ?? "").trim().toLowerCase();
	if (SAFE_SUPPORT_DOWNLOAD_MIMES.has(normalized)) return normalized;
	return "application/octet-stream";
}
function isSupportAudioMime(mimeType) {
	return Boolean(mimeType && SAFE_STAFF_AUDIO_MIMES.has(mimeType.trim().toLowerCase()));
}
var BLOCKED_SUPPORT_EXTENSIONS = /* @__PURE__ */ new Set([
	"html",
	"htm",
	"xhtml",
	"svg",
	"js",
	"mjs",
	"cjs",
	"ts",
	"jsx",
	"tsx",
	"exe",
	"bat",
	"cmd",
	"sh",
	"ps1",
	"msi",
	"dll",
	"vbs",
	"php",
	"scr",
	"jar"
]);
function validateSupportFileCandidate(params, options) {
	const rawMime = (params.mimeType ?? "").trim().toLowerCase().split(";")[0].trim();
	if (rawMime === "image/svg+xml" || rawMime === "text/html") return {
		valid: false,
		error: "ملفات HTML و SVG غير مسموح برفعها عبر الدعم الفني.",
		sanitizedFileName: (params.fileName || "attachment").slice(0, SUPPORT_ATTACHMENT_LIMITS.maxFileNameLength),
		normalizedMime: "",
		isImage: false
	};
	let safeName = params.fileName.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, "_").trim().slice(0, SUPPORT_ATTACHMENT_LIMITS.maxFileNameLength) || "attachment";
	let extMatch = safeName.toLowerCase().match(/\.([a-z0-9]+)$/);
	let ext = extMatch ? extMatch[1] : "";
	if (!ext && rawMime && MIME_TO_DEFAULT_EXTENSION[rawMime]) {
		ext = MIME_TO_DEFAULT_EXTENSION[rawMime];
		safeName = `${safeName.slice(0, SUPPORT_ATTACHMENT_LIMITS.maxFileNameLength - ext.length - 1)}.${ext}`;
		extMatch = safeName.toLowerCase().match(/\.([a-z0-9]+)$/);
	}
	if (!ext || BLOCKED_SUPPORT_EXTENSIONS.has(ext)) return {
		valid: false,
		error: `امتداد الملف (.${ext || "غير معروف"}) غير مسموح به لأسباب أمنية.`,
		sanitizedFileName: safeName,
		normalizedMime: "",
		isImage: false
	};
	const audioExtMime = SAFE_STAFF_AUDIO_EXTENSION_MAP[ext];
	if (audioExtMime || rawMime.startsWith("audio/")) {
		if (!options?.allowStaffAudio) return {
			valid: false,
			error: "إرسال الرسائل أو الملفات الصوتية متاح للإدارة والمشرفين فقط.",
			sanitizedFileName: safeName,
			normalizedMime: "",
			isImage: false
		};
		const resolvedAudioMime = rawMime && SAFE_STAFF_AUDIO_MIMES.has(rawMime) ? rawMime : audioExtMime;
		if (!resolvedAudioMime) return {
			valid: false,
			error: "صيغة الملف الصوتي غير مدعومة (المتاح: WAV, MP3, M4A, OGG, WEBM).",
			sanitizedFileName: safeName,
			normalizedMime: "",
			isImage: false
		};
		if (!Number.isFinite(params.byteSize) || params.byteSize <= 0) return {
			valid: false,
			error: "الملف الصوتي فارغ أو غير صالح.",
			sanitizedFileName: safeName,
			normalizedMime: "",
			isImage: false
		};
		return {
			valid: true,
			sanitizedFileName: safeName,
			normalizedMime: resolvedAudioMime,
			isImage: false,
			isAudio: true
		};
	}
	const extInfo = SAFE_SUPPORT_EXTENSION_MAP[ext];
	if (!extInfo) return {
		valid: false,
		error: "الصيغ المسموحة: الصور (PNG, JPG, WEBP, GIF, AVIF, BMP) والمستندات (PDF, DOC, DOCX, XLS, XLSX, PPT, PPTX, TXT, CSV, ZIP, RAR).",
		sanitizedFileName: safeName,
		normalizedMime: "",
		isImage: false
	};
	if (!Number.isFinite(params.byteSize) || params.byteSize <= 0) return {
		valid: false,
		error: "الملف المحدد فارغ أو غير صالح.",
		sanitizedFileName: safeName,
		normalizedMime: "",
		isImage: false
	};
	const normalizedImageMime = rawMime === "image/pjpeg" || rawMime === "image/jpg" ? "image/jpeg" : rawMime;
	const normalizedMime = extInfo.isImage ? SAFE_SUPPORT_IMAGE_MIMES.has(normalizedImageMime) ? normalizedImageMime : extInfo.mime : extInfo.mime;
	return {
		valid: true,
		sanitizedFileName: safeName,
		normalizedMime,
		isImage: extInfo.isImage
	};
}
function sanitizeSupportAttachmentRefs(raw) {
	if (!Array.isArray(raw)) return [];
	return raw.slice(0, SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage).filter((item) => Boolean(item && typeof item === "object")).map((item) => ({
		attachmentId: String(item.attachmentId ?? "").trim().slice(0, 128),
		fileName: String(item.fileName ?? "").trim().slice(0, 180),
		mimeType: String(item.mimeType ?? "").trim().slice(0, 120),
		byteSize: Math.max(0, Number(item.byteSize ?? 0) || 0),
		isImage: Boolean(item.isImage)
	})).filter((att) => /^[a-zA-Z0-9_-]+$/.test(att.attachmentId) && att.fileName.length >= 1 && att.mimeType.length >= 3);
}
function validateSupportMessageInput(rawText, attachments = []) {
	const text = rawText.trim().slice(0, 2e3);
	if (text.length < 1 && attachments.length === 0) return {
		valid: false,
		error: "يرجى كتابة نص الرسالة أو إرفاق ملف/صورة أولاً.",
		sanitizedText: ""
	};
	return {
		valid: true,
		sanitizedText: text
	};
}
function validateSupportTicketInput(input, options) {
	const errors = [];
	const senderName = input.senderName.trim().slice(0, 100);
	const contactPhone = input.contactPhone.replace(/\s+/g, "").slice(0, 25);
	const senderEmail = (input.senderEmail ?? "").trim().slice(0, 160);
	const category = ALLOWED_SUPPORT_CATEGORIES.includes(input.category) ? input.category : "other";
	const subject = input.subject.trim().slice(0, 160);
	const rawMessage = input.message.trim().slice(0, 2e3);
	const hasAttachments = Boolean(options?.hasAttachments);
	const message = rawMessage || (hasAttachments ? "مرفق صور / ملفات توضيحية للدعم الفني" : "");
	if (senderName.length < 2) errors.push("يرجى كتابة اسمك (حرفان على الأقل).");
	if (contactPhone.length < 7 || !/^[+0-9()-]{7,25}$/.test(contactPhone)) errors.push("يرجى إدخال رقم هاتف أو واتساب صحيح للتواصل معك.");
	if (senderEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) errors.push("صيغة البريد الإلكتروني غير صحيحة.");
	if (subject.length < 3) errors.push("يرجى كتابة عنوان مختصر للمشكلة أو الاستفسار (3 أحرف على الأقل).");
	if (!hasAttachments && message.length < 10) errors.push("يرجى كتابة تفاصيل المشكلة بوضوح (10 أحرف على الأقل).");
	else if (hasAttachments && message.length < 2) errors.push("يرجى كتابة وصف مختصر للمرفقات أو المشكلة.");
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			senderName,
			contactPhone,
			...senderEmail ? { senderEmail } : {},
			category,
			subject,
			message
		}
	};
}
function redactQuestionsForStorage(questions) {
	return questions.map((q) => {
		const { correctIndex: _ci, explanation: _exp, explanationImageUrl: _expImg, ...safeRest } = q;
		return {
			...safeRest,
			explanation: ""
		};
	});
}
function rehydrateQuestionsFromCanonical(sessionQuestions, canonicalQuestions) {
	if (canonicalQuestions.length === 0) return sessionQuestions;
	const byId = new Map(canonicalQuestions.map((q) => [q.id, q]));
	return sessionQuestions.map((sq) => {
		const canonical = byId.get(sq.id);
		if (!canonical) return sq;
		if (sq.type === "essay") return {
			...sq,
			explanation: canonical.explanation ?? sq.explanation ?? "",
			...canonical.explanationImageUrl ? { explanationImageUrl: canonical.explanationImageUrl } : {}
		};
		let resolvedCorrectIndex = typeof sq.correctIndex === "number" ? sq.correctIndex : typeof canonical.correctIndex === "number" ? canonical.correctIndex : 0;
		if (typeof sq.correctIndex !== "number" && sq.type === "mcq" && Array.isArray(sq.options) && Array.isArray(canonical.options) && typeof canonical.correctIndex === "number") {
			const targetText = canonical.options[canonical.correctIndex] ?? "";
			const targetImg = canonical.optionImageUrls?.[canonical.correctIndex] ?? "";
			const exactIdx = sq.options.findIndex((opt, i) => opt === targetText && (sq.optionImageUrls?.[i] ?? "") === targetImg);
			if (exactIdx !== -1) resolvedCorrectIndex = exactIdx;
			else {
				const textOnlyIdx = sq.options.findIndex((opt) => opt === targetText);
				if (textOnlyIdx !== -1) resolvedCorrectIndex = textOnlyIdx;
			}
		}
		return {
			...sq,
			correctIndex: resolvedCorrectIndex,
			explanation: canonical.explanation ?? sq.explanation ?? "",
			...canonical.explanationImageUrl ? { explanationImageUrl: canonical.explanationImageUrl } : {}
		};
	});
}
var accessThrottleFallback = /* @__PURE__ */ new Map();
var ACCESS_CODE_MAX_FAILURES = 5;
var ACCESS_CODE_LOCKOUT_MS = 3e4;
function readThrottleRecord(examId) {
	const key = `royal_code_throttle_${examId}`;
	try {
		if (typeof sessionStorage !== "undefined") {
			const raw = sessionStorage.getItem(key);
			if (raw) {
				const parsed = JSON.parse(raw);
				return {
					failures: Number(parsed.failures ?? 0),
					lockedUntilMs: Number(parsed.lockedUntilMs ?? 0)
				};
			}
		}
	} catch {}
	return accessThrottleFallback.get(examId) ?? {
		failures: 0,
		lockedUntilMs: 0
	};
}
function writeThrottleRecord(examId, record) {
	accessThrottleFallback.set(examId, record);
	const key = `royal_code_throttle_${examId}`;
	try {
		if (typeof sessionStorage !== "undefined") sessionStorage.setItem(key, JSON.stringify(record));
	} catch {}
}
function checkAccessCodeThrottle(examId, nowMs = Date.now()) {
	const rec = readThrottleRecord(examId);
	if (rec.lockedUntilMs > nowMs) return {
		locked: true,
		remainingSeconds: Math.max(1, Math.ceil((rec.lockedUntilMs - nowMs) / 1e3))
	};
	return {
		locked: false,
		remainingSeconds: 0
	};
}
function recordAccessCodeFailure(examId, nowMs = Date.now()) {
	const prev = readThrottleRecord(examId);
	const failures = (prev.lockedUntilMs > 0 && prev.lockedUntilMs <= nowMs ? 0 : prev.failures) + 1;
	const lockedUntilMs = failures >= ACCESS_CODE_MAX_FAILURES ? nowMs + ACCESS_CODE_LOCKOUT_MS : 0;
	writeThrottleRecord(examId, {
		failures,
		lockedUntilMs
	});
	return {
		locked: lockedUntilMs > nowMs,
		remainingSeconds: lockedUntilMs > nowMs ? Math.ceil(ACCESS_CODE_LOCKOUT_MS / 1e3) : 0,
		failures
	};
}
function clearAccessCodeThrottle(examId) {
	accessThrottleFallback.delete(examId);
	const key = `royal_code_throttle_${examId}`;
	try {
		if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(key);
	} catch {}
}
var verifiedExamAccessFallback = /* @__PURE__ */ new Map();
var VERIFIED_CODE_KEY_PREFIX = "royal_verified_exam_code_";
function markExamAccessVerified(examId, accessCodeHash) {
	const cleanHash = (accessCodeHash ?? "").trim();
	if (!examId || !cleanHash) return;
	verifiedExamAccessFallback.set(examId, cleanHash);
	try {
		if (typeof sessionStorage !== "undefined") sessionStorage.setItem(`${VERIFIED_CODE_KEY_PREFIX}${examId}`, cleanHash);
	} catch {}
}
function isExamAccessVerified(examId, accessCodeHash) {
	const cleanHash = (accessCodeHash ?? "").trim();
	if (!examId || !cleanHash) return false;
	try {
		if (typeof sessionStorage !== "undefined") {
			const stored = sessionStorage.getItem(`${VERIFIED_CODE_KEY_PREFIX}${examId}`);
			if (stored && stored === cleanHash) return true;
		}
	} catch {}
	return verifiedExamAccessFallback.get(examId) === cleanHash;
}
function clearExamAccessVerified(examId) {
	verifiedExamAccessFallback.delete(examId);
	try {
		if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(`${VERIFIED_CODE_KEY_PREFIX}${examId}`);
	} catch {}
}
var ALLOWED_STUDENT_ACCOUNT_STATUSES = [
	"active",
	"suspended",
	"banned"
];
function evaluateStudentAccountRestriction(profile, bypassRestriction = false, nowMs = Date.now()) {
	if (bypassRestriction || !profile) return {
		restricted: false,
		status: "active"
	};
	const status = profile.accountStatus === "banned" ? "banned" : profile.accountStatus === "suspended" ? "suspended" : "active";
	if (status === "active") return {
		restricted: false,
		status: "active"
	};
	const reason = (profile.statusReason ?? "").trim().slice(0, BLUEPRINT_LIMITS.statusReason.max);
	if (status === "banned") return {
		restricted: true,
		status: "banned",
		...reason ? { reason } : {},
		message: reason ? `تم حظر حسابك نهائياً من قِبل الإدارة. السبب: ${reason}` : "تم حظر حسابك نهائياً من قِبل الإدارة ولا يمكنك الدخول للامتحانات."
	};
	const rawUntil = Math.max(0, Math.floor(Number(profile.suspendedUntilMs ?? 0) || 0));
	if (rawUntil > 0 && rawUntil <= nowMs) return {
		restricted: false,
		status: "active"
	};
	const untilLabel = rawUntil > 0 ? new Date(rawUntil).toLocaleString("ar-EG", {
		dateStyle: "medium",
		timeStyle: "short"
	}) : "";
	const timePart = untilLabel ? ` حتى ${untilLabel}` : " لحين إشعار آخر";
	return {
		restricted: true,
		status: "suspended",
		...reason ? { reason } : {},
		...rawUntil > 0 ? { untilMs: rawUntil } : {},
		message: reason ? `حسابك موقوف مؤقتاً${timePart}. السبب: ${reason}` : `حسابك موقوف مؤقتاً من قِبل الإدارة${timePart}.`
	};
}
function validateAccountModerationInput(input, nowMs = Date.now()) {
	const errors = [];
	const accountStatus = ALLOWED_STUDENT_ACCOUNT_STATUSES.includes(input.accountStatus) ? input.accountStatus : "active";
	const rawReason = (input.statusReason ?? "").trim().slice(0, BLUEPRINT_LIMITS.statusReason.max);
	const statusReason = accountStatus === "active" ? "" : rawReason;
	let suspendedUntilMs = 0;
	if (accountStatus === "suspended") {
		const rawUntil = Math.floor(Number(input.suspendedUntilMs ?? 0) || 0);
		if (rawUntil < 0 || !Number.isFinite(rawUntil)) errors.push("قيمة مدة الإيقاف المؤقت غير صالحة.");
		else if (rawUntil > 0 && rawUntil <= nowMs) errors.push("موعد انتهاء الإيقاف المؤقت يجب أن يكون في المستقبل.");
		else suspendedUntilMs = rawUntil;
	}
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			accountStatus,
			statusReason,
			suspendedUntilMs
		}
	};
}
function evaluateExamLaunchAccess(params) {
	if (Boolean(params.isStaff && params.staffBypassLock)) return { allowed: true };
	if (!params.isStaff && params.accountRestricted) return {
		allowed: false,
		reason: params.accountRestrictionReason || "حسابك مقيد حالياً (موقوف أو محظور) من قِبل الإدارة."
	};
	if (params.maintenanceMode && !params.isStaff) return {
		allowed: false,
		reason: params.maintenanceMessage || "المنصة في وضع الصيانة المؤقت الآن."
	};
	if (params.isPublished === false) return {
		allowed: false,
		reason: "هذا الامتحان غير منشور حالياً."
	};
	if (params.isLocked) return {
		allowed: false,
		reason: params.lockReason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة."
	};
	const schedule = checkExamScheduleWindow({
		availableFromMs: params.availableFromMs,
		availableUntilMs: params.availableUntilMs
	});
	if (!schedule.open) return {
		allowed: false,
		reason: schedule.message || "هذا الامتحان خارج نافذة الموعد المحدد."
	};
	if (!params.isStaff && params.perStudentBlocked) return {
		allowed: false,
		reason: "تم تقييد وصولك إلى هذا الامتحان من قِبل الإدارة."
	};
	if (params.requiresAccessCode) {
		const cleanHash = (params.accessCodeHash ?? "").trim();
		if (!cleanHash) return {
			allowed: false,
			reason: "تم تفعيل حماية الكود لهذا الامتحان، لكن الكود السري قيد التحديث من الإدارة."
		};
		if (!isExamAccessVerified(params.examId, cleanHash)) return {
			allowed: false,
			reason: "هذا الامتحان محمي بكود دخول؛ يرجى التحقق من الكود السري أولاً."
		};
	}
	return { allowed: true };
}
var RANDOM_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function generateRandomAccessCode(prefix = "ROY", length = 6) {
	const cleanPrefix = (prefix ?? "ROY").trim().toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6) || "ROY";
	const safeLen = Math.max(4, Math.min(12, Math.floor(length) || 6));
	const bytes = new Uint32Array(safeLen);
	if (typeof globalThis.crypto !== "undefined" && typeof globalThis.crypto.getRandomValues === "function") globalThis.crypto.getRandomValues(bytes);
	else for (let i = 0; i < safeLen; i += 1) bytes[i] = Math.floor(Math.random() * 32);
	let suffix = "";
	for (let i = 0; i < safeLen; i += 1) suffix += RANDOM_CODE_ALPHABET[bytes[i] % 32];
	return `${cleanPrefix}-${suffix}`;
}
var ALLOWED_FORUM_POST_TYPES = [
	"discussion",
	"mcq",
	"tf",
	"essay"
];
function generateValidForumPostId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `fpost_${Date.now()}_${rand}`;
}
function generateValidForumReplyId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `frep_${Date.now()}_${rand}`;
}
function sanitizeAudioReference(rawUrl) {
	const trimmed = (rawUrl ?? "").trim();
	if (!trimmed) return "";
	if (/^asset:\/\/[a-zA-Z0-9_-]+$/.test(trimmed)) return trimmed;
	if (/^https?:\/\/.+/i.test(trimmed)) try {
		const parsed = new URL(trimmed);
		if (parsed.protocol === "https:" || parsed.protocol === "http:") return trimmed.slice(0, BLUEPRINT_LIMITS.externalUrl.max);
	} catch {
		return "";
	}
	return "";
}
function sanitizeAudioDurationSec(raw) {
	const n = Math.round(Number(raw ?? 0));
	if (!Number.isFinite(n) || n <= 0) return void 0;
	return Math.min(1800, Math.max(1, n));
}
function validateForumPostInput(input, options) {
	const errors = [];
	const postType = ALLOWED_FORUM_POST_TYPES.includes(input.postType) ? input.postType : "discussion";
	const subjectTag = (input.subjectTag ?? "").trim().slice(0, 100) || "مناقشة عامة";
	const title = (input.title ?? "").trim().slice(0, 160);
	const body = (input.body ?? "").trim().slice(0, 3e3);
	const imageUrl = sanitizeImageReference(input.imageUrl);
	const allowAudio = Boolean(options?.allowAudio);
	const audioUrl = allowAudio ? sanitizeAudioReference(input.audioUrl) : "";
	const audioDurationSec = allowAudio && audioUrl ? sanitizeAudioDurationSec(input.audioDurationSec) : void 0;
	const attachments = sanitizeSupportAttachmentRefs(input.attachments);
	const modelAnswer = (input.modelAnswer ?? "").trim().slice(0, 2e3);
	if (title.length < 3) errors.push("عنوان السؤال أو الموضوع يجب أن يكون 3 أحرف على الأقل.");
	if (body.length < 3) errors.push("نص السؤال أو المناقشة يجب أن يكون 3 أحرف على الأقل.");
	if (!allowAudio && sanitizeAudioReference(input.audioUrl)) errors.push("إرسال الرسائل الصوتية متاح للإدارة والمشرفين فقط.");
	let postOptions;
	let correctIndex;
	if (postType === "mcq") {
		const cleaned = Array.isArray(input.options) ? input.options.map((opt) => String(opt ?? "").trim().slice(0, 300)).filter(Boolean) : [];
		if (cleaned.length < 2 || cleaned.length > 6) errors.push("سؤال الاختيار من متعدد يجب أن يحتوي على خيارين إلى 6 خيارات غير فارغة.");
		postOptions = cleaned.slice(0, 6);
		const rawIdx = typeof input.correctIndex === "number" ? Math.floor(input.correctIndex) : -1;
		correctIndex = rawIdx >= 0 && rawIdx < postOptions.length ? rawIdx : -1;
	} else if (postType === "tf") {
		postOptions = ["صح", "خطأ"];
		const rawIdx = typeof input.correctIndex === "number" ? Math.floor(input.correctIndex) : -1;
		correctIndex = rawIdx === 0 || rawIdx === 1 ? rawIdx : -1;
	}
	return {
		valid: errors.length === 0,
		errors,
		sanitized: {
			postType,
			subjectTag,
			title,
			body,
			...imageUrl ? { imageUrl } : {},
			...audioUrl ? { audioUrl } : {},
			...typeof audioDurationSec === "number" ? { audioDurationSec } : {},
			...attachments.length > 0 ? { attachments } : {},
			...postOptions ? { options: postOptions } : {},
			...typeof correctIndex === "number" ? { correctIndex } : {},
			...modelAnswer ? { modelAnswer } : {}
		}
	};
}
function validateForumReplyInput(params, options) {
	const sanitizedBody = (params.body ?? "").trim().slice(0, 2500);
	const sanitizedImageUrl = sanitizeImageReference(params.imageUrl);
	const allowAudio = Boolean(options?.allowAudio);
	const rawAudioRef = sanitizeAudioReference(params.audioUrl);
	const sanitizedAttachments = sanitizeSupportAttachmentRefs(params.attachments);
	if (!allowAudio && rawAudioRef) return {
		valid: false,
		error: "إرسال التسجيلات الصوتية متاح للإدارة والمشرفين فقط.",
		sanitizedBody: "",
		sanitizedImageUrl: "",
		sanitizedAudioUrl: "",
		sanitizedAttachments: []
	};
	const sanitizedAudioUrl = allowAudio ? rawAudioRef : "";
	const sanitizedAudioDurationSec = allowAudio && sanitizedAudioUrl ? sanitizeAudioDurationSec(params.audioDurationSec) : void 0;
	if (sanitizedBody.length < 1 && !sanitizedImageUrl && !sanitizedAudioUrl && sanitizedAttachments.length === 0) return {
		valid: false,
		error: "يرجى كتابة ردك أو إرفاق صورة أو ملف أولاً.",
		sanitizedBody: "",
		sanitizedImageUrl: "",
		sanitizedAudioUrl: "",
		sanitizedAttachments: []
	};
	return {
		valid: true,
		sanitizedBody,
		sanitizedImageUrl,
		sanitizedAudioUrl,
		...typeof sanitizedAudioDurationSec === "number" ? { sanitizedAudioDurationSec } : {},
		sanitizedAttachments
	};
}
// src/utils/supportAttachmentStorage.ts
var RAW_BYTES_PER_CHUNK = 135e3;
var ATTACHMENT_BATCH_SIZE = 2;
var MAX_RETRIES = 3;
var MAX_PREVIEW_CACHE_BYTES = 18874368;
var attachmentDataUrlCache = /* @__PURE__ */ new Map();
var inflightAttachmentReads = /* @__PURE__ */ new Map();
var attachmentAudioBlobUrlCache = /* @__PURE__ */ new Map();
var inflightAudioBlobReads = /* @__PURE__ */ new Map();
var SUPPORT_ATTACHMENT_ACCEPT = "image/*,.png,.jpg,.jpeg,.jfif,.webp,.gif,.avif,.bmp,.heic,.heif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.rar,image/png,image/jpeg,image/webp,image/gif,image/avif,application/pdf,text/plain,text/csv";
var STAFF_SUPPORT_ATTACHMENT_ACCEPT = `${SUPPORT_ATTACHMENT_ACCEPT},.wav,.mp3,.m4a,.ogg,.webm,audio/wav,audio/mpeg,audio/mp4,audio/ogg,audio/webm`;
function sleep$1(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
function generateValidSupportAttachmentId() {
	const rand = Math.random().toString(36).slice(2, 8);
	return `attf_${Date.now().toString(36)}_${rand}`;
}
function formatSupportFileSize(bytes) {
	if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
	if (bytes < 0x40000000) return `${(bytes / 1048576).toFixed(2)} MB`;
	return `${(bytes / 0x40000000).toFixed(2)} GB`;
}
function uint8ToBase64(bytes) {
	let binary = "";
	const step = 16384;
	for (let i = 0; i < bytes.length; i += step) {
		const slice = bytes.subarray(i, Math.min(bytes.length, i + step));
		binary += String.fromCharCode(...slice);
	}
	return btoa(binary);
}
function base64ToUint8Array(base64) {
	const binaryString = atob(base64);
	const len = binaryString.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
	return bytes;
}
function isSafeBinaryImageMagicBytes(bytes) {
	if (bytes.length >= 4 && bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) return true;
	if (bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return true;
	if (bytes.length >= 4 && bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 56) return true;
	if (bytes.length >= 12 && bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) return true;
	if (bytes.length >= 2 && bytes[0] === 66 && bytes[1] === 77) return true;
	return false;
}
async function detectUnsafeActivePayload(file) {
	try {
		const snippetBytes = new Uint8Array(await file.slice(0, 4096).arrayBuffer());
		const isZipContainer = snippetBytes.length >= 2 && snippetBytes[0] === 80 && snippetBytes[1] === 75;
		const isPdfContainer = snippetBytes.length >= 4 && snippetBytes[0] === 37 && snippetBytes[1] === 80 && snippetBytes[2] === 68 && snippetBytes[3] === 70;
		if (isZipContainer || isPdfContainer || isSafeBinaryImageMagicBytes(snippetBytes)) return false;
		const textSnippet = new TextDecoder().decode(snippetBytes).trim().toLowerCase();
		if (textSnippet.includes("<svg") || textSnippet.includes("<!doctype html") || textSnippet.includes("<html") || textSnippet.includes("<script") || textSnippet.includes("<iframe") || textSnippet.includes("<object")) return true;
	} catch {}
	return false;
}
var FIRESTORE_NATIVE_IMAGE_MIMES = /* @__PURE__ */ new Set([
	"image/png",
	"image/jpeg",
	"image/jpg",
	"image/webp",
	"image/gif",
	"image/avif"
]);
async function convertNonNativeImageFileToPng(file, baseName) {
	if (typeof document === "undefined") throw new Error("صيغة الصورة غير مدعومة؛ يرجى استخدام PNG أو JPG أو WEBP.");
	let bitmap = null;
	try {
		if (typeof createImageBitmap === "function") bitmap = await createImageBitmap(file);
	} catch {
		bitmap = null;
	}
	if (bitmap) try {
		const canvas = document.createElement("canvas");
		canvas.width = bitmap.width || 800;
		canvas.height = bitmap.height || 600;
		const ctx = canvas.getContext("2d");
		if (ctx) {
			ctx.drawImage(bitmap, 0, 0);
			const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
			if (pngBlob && pngBlob.size > 0) {
				const cleanBase = baseName.replace(/\.[^.]+$/, "") || "image";
				return new File([pngBlob], `${cleanBase}.png`, { type: "image/png" });
			}
		}
	} finally {
		bitmap.close();
	}
	const objectUrl = URL.createObjectURL(file);
	try {
		const img = await new Promise((resolve) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => resolve(null);
			el.src = objectUrl;
		});
		if (img) {
			const canvas = document.createElement("canvas");
			canvas.width = img.naturalWidth || img.width || 800;
			canvas.height = img.naturalHeight || img.height || 600;
			const ctx = canvas.getContext("2d");
			if (ctx) {
				ctx.drawImage(img, 0, 0);
				const pngBlob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
				if (pngBlob && pngBlob.size > 0) {
					const cleanBase = baseName.replace(/\.[^.]+$/, "") || "image";
					return new File([pngBlob], `${cleanBase}.png`, { type: "image/png" });
				}
			}
		}
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
	throw new Error("هذه الصورة بصيغة HEIC/TIFF لم يدعم المتصفح تحويلها تلقائياً؛ يرجى حفظها بصيغة JPG أو PNG أو أخذ لقطة شاشة لها.");
}
async function prepareSupportAttachment(file, options) {
	let activeFile = file;
	let check = validateSupportFileCandidate({
		fileName: activeFile.name,
		mimeType: activeFile.type,
		byteSize: activeFile.size
	}, { allowStaffAudio: Boolean(options?.allowStaffAudio) });
	if (!check.valid) throw new Error(check.error || "صيغة الملف أو حجمه غير مسموح به.");
	if (await detectUnsafeActivePayload(activeFile)) throw new Error("لا يُسمح برفع ملفات HTML أو SVG أو السكربتات عبر الدعم الفني.");
	if (check.isImage && !FIRESTORE_NATIVE_IMAGE_MIMES.has(check.normalizedMime.toLowerCase())) {
		activeFile = await convertNonNativeImageFileToPng(activeFile, check.sanitizedFileName);
		check = validateSupportFileCandidate({
			fileName: activeFile.name,
			mimeType: activeFile.type,
			byteSize: activeFile.size
		}, { allowStaffAudio: Boolean(options?.allowStaffAudio) });
		if (!check.valid) throw new Error(check.error || "تعذر تحويل الصورة إلى صيغة آمنة.");
	}
	const chunkCount = Math.max(1, Math.ceil(activeFile.size / RAW_BYTES_PER_CHUNK));
	return {
		ref: {
			attachmentId: generateValidSupportAttachmentId(),
			fileName: check.sanitizedFileName,
			mimeType: check.normalizedMime,
			byteSize: activeFile.size,
			isImage: check.isImage
		},
		file: activeFile,
		chunkCount
	};
}
async function uploadPreparedSupportAttachment(params) {
	const { ticketId, prepared, uploaderUid, onProgress } = params;
	const safeUploaderUid = uploaderUid || "guest";
	const { ref, file, chunkCount } = prepared;
	const attachmentId = ref.attachmentId;
	const attachmentRef = doc(db, "support_tickets", ticketId, "attachments", attachmentId);
	let headerAttempt = 0;
	while (true) try {
		await setDoc(attachmentRef, {
			ticketId,
			uploaderUid: safeUploaderUid,
			fileName: ref.fileName,
			mimeType: ref.mimeType,
			byteSize: ref.byteSize,
			chunkCount,
			isImage: ref.isImage,
			createdAt: serverTimestamp()
		});
		break;
	} catch (err) {
		headerAttempt += 1;
		if (headerAttempt >= MAX_RETRIES) {
			const msg = err instanceof Error ? err.message : String(err);
			throw new Error(`تعذر حفظ بيانات المرفق (${msg})`);
		}
		await sleep$1(300 * headerAttempt);
	}
	const dataUrlParts = [];
	const shouldCacheLocally = ref.byteSize <= MAX_PREVIEW_CACHE_BYTES;
	for (let offset = 0; offset < chunkCount; offset += ATTACHMENT_BATCH_SIZE) {
		const batchEnd = Math.min(chunkCount, offset + ATTACHMENT_BATCH_SIZE);
		const sliceContents = [];
		for (let index = offset; index < batchEnd; index++) {
			const byteStart = index * RAW_BYTES_PER_CHUNK;
			const byteEnd = Math.min(file.size, byteStart + RAW_BYTES_PER_CHUNK);
			const buffer = await file.slice(byteStart, byteEnd).arrayBuffer();
			const base64Body = uint8ToBase64(new Uint8Array(buffer));
			const content = index === 0 ? `data:${ref.mimeType};base64,${base64Body}` : base64Body;
			sliceContents.push({
				index,
				content
			});
			if (shouldCacheLocally) dataUrlParts.push(content);
		}
		let batchAttempt = 0;
		while (true) try {
			const batch = writeBatch(db);
			for (const item of sliceContents) {
				const chunkRef = doc(db, "support_tickets", ticketId, "attachments", attachmentId, "chunks", `chunk_${item.index}`);
				batch.set(chunkRef, {
					attachmentId,
					index: item.index,
					content: item.content,
					uploaderUid: safeUploaderUid,
					createdAt: serverTimestamp()
				});
			}
			await batch.commit();
			break;
		} catch (err) {
			batchAttempt += 1;
			if (batchAttempt >= MAX_RETRIES) {
				const msg = err instanceof Error ? err.message : String(err);
				throw new Error(`تعذر رفع أجزاء المرفق (${msg})`);
			}
			await sleep$1(350 * batchAttempt);
		}
		onProgress?.(batchEnd, chunkCount);
	}
	if (shouldCacheLocally && dataUrlParts.length > 0) attachmentDataUrlCache.set(`${ticketId}:${attachmentId}`, dataUrlParts.join(""));
	return ref;
}
async function uploadSupportAttachment(params) {
	const prepared = await prepareSupportAttachment(params.file, { allowStaffAudio: Boolean(params.allowStaffAudio) });
	return uploadPreparedSupportAttachment({
		ticketId: params.ticketId,
		prepared,
		uploaderUid: params.uploaderUid || "guest",
		onProgress: params.onProgress
	});
}
async function fetchAttachmentChunkContents(ticketId, attachmentId, onProgress) {
	const headerSnap = await getDoc(doc(db, "support_tickets", ticketId, "attachments", attachmentId));
	if (!headerSnap.exists()) throw new Error("المرفق غير موجود أو تم حذفه.");
	const headerData = headerSnap.data();
	const chunkCount = Math.max(0, Number(headerData.chunkCount ?? 0));
	if (chunkCount === 0) throw new Error("بيانات المرفق غير مكتملة.");
	const parts = [];
	for (let offset = 0; offset < chunkCount; offset += 10) {
		const end = Math.min(chunkCount, offset + 10);
		const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDoc(doc(db, "support_tickets", ticketId, "attachments", attachmentId, "chunks", `chunk_${offset + i}`))));
		for (const snap of snaps) {
			if (!snap.exists()) throw new Error("جزء من المرفق مفقود.");
			parts.push(String(snap.data().content ?? ""));
		}
		onProgress?.(end, chunkCount);
	}
	return parts;
}
async function resolveSupportAttachmentDataUrl(ticketId, attachmentId) {
	const cacheKey = `${ticketId}:${attachmentId}`;
	const cached = attachmentDataUrlCache.get(cacheKey);
	if (cached) return cached;
	const inflight = inflightAttachmentReads.get(cacheKey);
	if (inflight) return inflight;
	const task = (async () => {
		const joined = (await fetchAttachmentChunkContents(ticketId, attachmentId)).join("");
		if (!joined || !SAFE_SUPPORT_DATA_IMAGE_REGEX.test(joined)) throw new Error("تعذر التحقق من سلامة صيغة الصورة المرفقة.");
		if (joined.length <= MAX_PREVIEW_CACHE_BYTES * 1.4) attachmentDataUrlCache.set(cacheKey, joined);
		return joined;
	})();
	inflightAttachmentReads.set(cacheKey, task);
	try {
		return await task;
	} finally {
		inflightAttachmentReads.delete(cacheKey);
	}
}
async function resolveSupportAttachmentAudioUrl(ticketId, attachmentId, mimeType) {
	const cacheKey = `${ticketId}:${attachmentId}`;
	const cachedBlobUrl = attachmentAudioBlobUrlCache.get(cacheKey);
	if (cachedBlobUrl) return cachedBlobUrl;
	const inflight = inflightAudioBlobReads.get(cacheKey);
	if (inflight) return inflight;
	const task = (async () => {
		const safeMime = sanitizeSupportDownloadMime(mimeType);
		const cachedData = attachmentDataUrlCache.get(cacheKey);
		let blob;
		if (cachedData && SAFE_SUPPORT_DATA_AUDIO_REGEX.test(cachedData)) {
			const commaIdx = cachedData.indexOf(",");
			const bytes = base64ToUint8Array(cachedData.slice(commaIdx + 1));
			blob = new Blob([bytes.buffer], { type: safeMime });
		} else {
			const joined = (await fetchAttachmentChunkContents(ticketId, attachmentId)).join("");
			if (!joined || !SAFE_SUPPORT_DATA_AUDIO_REGEX.test(joined)) throw new Error("تعذر التحقق من صيغة الملف الصوتي المرفق.");
			if (joined.length <= MAX_PREVIEW_CACHE_BYTES * 1.4) attachmentDataUrlCache.set(cacheKey, joined);
			const commaIdx = joined.indexOf(",");
			const bytes = base64ToUint8Array(joined.slice(commaIdx + 1));
			blob = new Blob([bytes.buffer], { type: safeMime });
		}
		const blobUrl = URL.createObjectURL(blob);
		attachmentAudioBlobUrlCache.set(cacheKey, blobUrl);
		return blobUrl;
	})();
	inflightAudioBlobReads.set(cacheKey, task);
	try {
		return await task;
	} finally {
		inflightAudioBlobReads.delete(cacheKey);
	}
}
async function downloadSupportAttachment(ticketId, attachment) {
	const cacheKey = `${ticketId}:${attachment.attachmentId}`;
	const cached = attachmentDataUrlCache.get(cacheKey);
	const safeDownloadMime = sanitizeSupportDownloadMime(attachment.mimeType);
	let blob;
	if (cached) {
		const commaIdx = cached.indexOf(",");
		if (commaIdx === -1) throw new Error("تعذر تحضير الملف للتحميل.");
		const bytes = base64ToUint8Array(cached.slice(commaIdx + 1));
		blob = new Blob([bytes.buffer], { type: safeDownloadMime });
	} else {
		const parts = await fetchAttachmentChunkContents(ticketId, attachment.attachmentId);
		const byteParts = [];
		let carry = "";
		for (let i = 0; i < parts.length; i++) {
			let segment = parts[i];
			if (i === 0) {
				const commaIdx = segment.indexOf(",");
				segment = commaIdx >= 0 ? segment.slice(commaIdx + 1) : segment;
			}
			const combined = carry + segment;
			const isLast = i === parts.length - 1;
			const decodableLen = isLast ? combined.length : Math.floor(combined.length / 4) * 4;
			if (decodableLen > 0) {
				const bytes = base64ToUint8Array(combined.slice(0, decodableLen));
				byteParts.push(bytes.buffer);
			}
			carry = isLast ? "" : combined.slice(decodableLen);
		}
		blob = new Blob(byteParts, { type: safeDownloadMime });
	}
	const blobUrl = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = blobUrl;
	link.download = attachment.fileName || "attachment";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5e3);
}
async function deleteTicketAttachmentsCascade(ticketId) {
	try {
		const attSnap = await getDocs(collection(db, "support_tickets", ticketId, "attachments"));
		for (const attDoc of attSnap.docs) {
			const chunksSnap = await getDocs(collection(db, "support_tickets", ticketId, "attachments", attDoc.id, "chunks"));
			if (!chunksSnap.empty) for (let i = 0; i < chunksSnap.docs.length; i += 200) {
				const batch = writeBatch(db);
				chunksSnap.docs.slice(i, i + 200).forEach((c) => batch.delete(c.ref));
				await batch.commit();
			}
			await deleteDoc(attDoc.ref);
		}
	} catch {}
}
// src/utils/chunkedMediaStorage.ts
var MEDIA_BATCH_SIZE = 2;
var MAX_WRITE_RETRIES = 3;
var MAX_READ_RETRIES = 2;
var FORUM_FILE_RAW_BYTES_PER_CHUNK = 135e3;
var resolvedAssetCache = /* @__PURE__ */ new Map();
var inflightResolutions = /* @__PURE__ */ new Map();
var resolvedAudioBlobUrlCache = /* @__PURE__ */ new Map();
var inflightAudioResolutions = /* @__PURE__ */ new Map();
var IDB_DB_NAME = "royal_portal_media_v1";
var IDB_STORE_NAME = "assets";
var EXTENSION_MIME_MAP = {
	png: "image/png",
	jpg: "image/jpeg",
	jpeg: "image/jpeg",
	jpe: "image/jpeg",
	jfif: "image/jpeg",
	pjpeg: "image/jpeg",
	pjp: "image/jpeg",
	webp: "image/webp",
	gif: "image/gif",
	svg: "image/svg+xml",
	bmp: "image/bmp",
	tif: "image/tiff",
	tiff: "image/tiff",
	avif: "image/avif",
	ico: "image/x-icon",
	heic: "image/heic",
	heif: "image/heif"
};
function extractMediaAssetId(src) {
	if (!src) return null;
	const match = src.trim().match(/^asset:\/\/([a-zA-Z0-9_-]+)$/);
	return match ? match[1] : null;
}
function invalidateMediaAssetCache(src) {
	const trimmed = (src ?? "").trim();
	if (!trimmed) return;
	resolvedAssetCache.delete(trimmed);
	inflightResolutions.delete(trimmed);
	const audioUrl = resolvedAudioBlobUrlCache.get(trimmed);
	if (audioUrl) {
		URL.revokeObjectURL(audioUrl);
		resolvedAudioBlobUrlCache.delete(trimmed);
	}
	inflightAudioResolutions.delete(trimmed);
}
function sleep(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}
function openMediaIdb() {
	if (typeof indexedDB === "undefined") return Promise.resolve(null);
	return new Promise((resolve) => {
		try {
			const req = indexedDB.open(IDB_DB_NAME, 1);
			req.onupgradeneeded = () => {
				const database = req.result;
				if (!database.objectStoreNames.contains(IDB_STORE_NAME)) database.createObjectStore(IDB_STORE_NAME);
			};
			req.onsuccess = () => resolve(req.result);
			req.onerror = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
}
async function readIdbAsset(key) {
	const database = await openMediaIdb();
	if (!database) return null;
	return new Promise((resolve) => {
		try {
			const req = database.transaction(IDB_STORE_NAME, "readonly").objectStore(IDB_STORE_NAME).get(key);
			req.onsuccess = () => resolve(typeof req.result === "string" ? req.result : null);
			req.onerror = () => resolve(null);
		} catch {
			resolve(null);
		}
	});
}
async function writeIdbAsset(key, value) {
	const database = await openMediaIdb();
	if (!database) return;
	await new Promise((resolve) => {
		try {
			const tx = database.transaction(IDB_STORE_NAME, "readwrite");
			tx.objectStore(IDB_STORE_NAME).put(value, key);
			tx.oncomplete = () => resolve();
			tx.onerror = () => resolve();
		} catch {
			resolve();
		}
	});
}
function inferImageMimeType(blob, fileName) {
	const rawType = (blob.type ?? "").trim().toLowerCase().split(";")[0].trim();
	if (rawType === "image/pjpeg" || rawType === "image/jpg") return "image/jpeg";
	if (rawType.startsWith("image/")) return rawType;
	const extMatch = fileName.toLowerCase().match(/\.([a-z0-9]+)$/);
	if (extMatch && EXTENSION_MIME_MAP[extMatch[1]]) return EXTENSION_MIME_MAP[extMatch[1]];
	return "";
}
async function detectImageMimeFromBytes(blob) {
	try {
		const header = new Uint8Array(await blob.slice(0, 32).arrayBuffer());
		if (header.length >= 4 && header[0] === 137 && header[1] === 80 && header[2] === 78 && header[3] === 71) return "image/png";
		if (header.length >= 3 && header[0] === 255 && header[1] === 216 && header[2] === 255) return "image/jpeg";
		if (header.length >= 4 && header[0] === 71 && header[1] === 73 && header[2] === 70 && header[3] === 56) return "image/gif";
		if (header.length >= 12 && header[0] === 82 && header[1] === 73 && header[2] === 70 && header[3] === 70 && header[8] === 87 && header[9] === 69 && header[10] === 66 && header[11] === 80) return "image/webp";
		if (header.length >= 2 && header[0] === 66 && header[1] === 77) return "image/bmp";
		const textSnippet = new TextDecoder().decode(header).trim().toLowerCase();
		if (textSnippet.includes("<svg") || textSnippet.startsWith("<?xml")) return "image/svg+xml";
	} catch {}
	return "";
}
function readBlobAsDataUrl(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(String(reader.result ?? ""));
		reader.onerror = () => reject(/* @__PURE__ */ new Error("تعذر قراءة ملف الصورة المحدد."));
		reader.readAsDataURL(blob);
	});
}
function normalizeDataUrlMime(dataUrl, verifiedMime) {
	const base64Idx = dataUrl.indexOf(";base64,");
	if (base64Idx !== -1 && verifiedMime.startsWith("image/")) return `data:${verifiedMime};base64,${dataUrl.slice(base64Idx + 8)}`;
	return dataUrl;
}
var SAFE_RASTER_MIME_TYPES = [
	"image/png",
	"image/jpeg",
	"image/jpg",
	"image/webp",
	"image/gif",
	"image/avif"
];
var SAFE_RASTER_DATA_URL_REGEX = /^data:image\/(png|jpe?g|webp|gif|avif|bmp)(?:;[a-z0-9=+-]+)*;base64,/i;
var SAFE_AUDIO_DATA_URL_REGEX = /^data:audio\/(wav|x-wav|webm|mpeg|mp3|mp4|ogg)(?:;[a-z0-9=+-]+)*;base64,/i;
async function convertDataUrlToPngIfNeeded(dataUrl, mimeType, sourceBlob) {
	const lower = mimeType.toLowerCase();
	if (SAFE_RASTER_MIME_TYPES.includes(lower)) return {
		dataUrl: normalizeDataUrlMime(dataUrl, lower),
		mimeType: lower
	};
	if (typeof document === "undefined") {
		if (lower === "image/svg+xml") throw new Error("لا يُسمح برفع ملفات SVG مباشرة؛ يرجى رفع صورة PNG أو JPG أو WEBP.");
		return {
			dataUrl,
			mimeType
		};
	}
	if (sourceBlob && typeof createImageBitmap === "function") try {
		const bitmap = await createImageBitmap(sourceBlob);
		try {
			const canvas = document.createElement("canvas");
			canvas.width = bitmap.width || 800;
			canvas.height = bitmap.height || 600;
			const ctx = canvas.getContext("2d");
			if (ctx) {
				ctx.drawImage(bitmap, 0, 0);
				const png = canvas.toDataURL("image/png");
				if (png.startsWith("data:image/png;base64,")) return {
					dataUrl: png,
					mimeType: "image/png"
				};
			}
		} finally {
			bitmap.close();
		}
	} catch {}
	if (typeof Image !== "undefined") try {
		const converted = await new Promise((resolve) => {
			const img = new Image();
			img.onload = () => {
				try {
					const canvas = document.createElement("canvas");
					canvas.width = img.naturalWidth || img.width || 800;
					canvas.height = img.naturalHeight || img.height || 600;
					const ctx = canvas.getContext("2d");
					if (!ctx) {
						resolve(null);
						return;
					}
					ctx.drawImage(img, 0, 0);
					resolve(canvas.toDataURL("image/png"));
				} catch {
					resolve(null);
				}
			};
			img.onerror = () => resolve(null);
			img.src = dataUrl;
		});
		if (converted && converted.startsWith("data:image/png;base64,")) return {
			dataUrl: converted,
			mimeType: "image/png"
		};
	} catch {}
	if (lower === "image/svg+xml") throw new Error("تعذّر تحويل ملف SVG إلى صورة آمنة؛ يرجى رفع صورة PNG أو JPG أو WEBP.");
	if (lower === "image/heic" || lower === "image/heif") throw new Error("صيغة HEIC من الهاتف لم يقرأها المتصفح مباشرة؛ يرجى اختيار صورة JPG/PNG أو أخذ لقطة شاشة لها.");
	return {
		dataUrl,
		mimeType
	};
}
async function getDocWithRetry(ref) {
	let lastError;
	for (let attempt = 0; attempt <= MAX_READ_RETRIES; attempt++) try {
		return await getDoc(ref);
	} catch (err) {
		lastError = err;
		if (attempt < MAX_READ_RETRIES) await sleep(300 * (attempt + 1));
	}
	throw lastError;
}
async function cleanupPartialMediaAsset(assetId, writtenChunks) {
	try {
		for (let i = 0; i < writtenChunks; i++) await deleteDoc(doc(db, "media_assets", assetId, "chunks", `chunk_${i}`));
		await deleteDoc(doc(db, "media_assets", assetId));
	} catch {}
}
async function uploadImageAssetUnlimited(params) {
	const { file, ownerUid, visibility, onProgress } = params;
	const resolvedName = params.fileName || ("name" in file && typeof file.name === "string" && file.name ? file.name : "image.png");
	let mimeType = inferImageMimeType(file, resolvedName);
	if (!mimeType) mimeType = await detectImageMimeFromBytes(file);
	if (!mimeType || !mimeType.startsWith("image/")) throw new Error("يرجى اختيار ملف صورة صالح (PNG, JPG, WEBP, GIF).");
	const normalizedDataUrl = normalizeDataUrlMime(await readBlobAsDataUrl(file), mimeType);
	if (!normalizedDataUrl.startsWith("data:image/")) throw new Error("تعذر قراءة صيغة الصورة المحددة.");
	const finalAsset = await convertDataUrlToPngIfNeeded(normalizedDataUrl, mimeType, file);
	const dataUrl = normalizeDataUrlMime(finalAsset.dataUrl, finalAsset.mimeType);
	const finalMime = finalAsset.mimeType;
	if (!SAFE_RASTER_MIME_TYPES.includes(finalMime.toLowerCase())) throw new Error("صيغة الصورة غير مدعومة لأسباب أمنية؛ يرجى استخدام PNG أو JPG أو WEBP.");
	const assetId = generateValidMediaAssetId();
	const chunks = splitHtmlIntoSafeChunks(dataUrl, BLUEPRINT_LIMITS.mediaChunkMaxChars, BLUEPRINT_LIMITS.htmlChunkMaxBytes);
	if (chunks.length === 0) throw new Error("ملف الصورة فارغ أو تالف.");
	const headerRef = doc(db, "media_assets", assetId);
	await setDoc(headerRef, {
		ownerUid,
		mimeType: finalMime.slice(0, 80),
		fileName: resolvedName.slice(0, 160),
		byteSize: file.size,
		chunkCount: chunks.length,
		visibility,
		createdAt: serverTimestamp()
	});
	let committedCount = 0;
	try {
		for (let offset = 0; offset < chunks.length; offset += MEDIA_BATCH_SIZE) {
			const slice = chunks.slice(offset, offset + MEDIA_BATCH_SIZE);
			let batchCommitted = false;
			let lastBatchErr;
			for (let attempt = 1; attempt <= MAX_WRITE_RETRIES; attempt++) try {
				const batch = writeBatch(db);
				slice.forEach((content, localIdx) => {
					const idx = offset + localIdx;
					const chunkRef = doc(db, "media_assets", assetId, "chunks", `chunk_${idx}`);
					batch.set(chunkRef, {
						assetId,
						index: idx,
						content,
						ownerUid,
						createdAt: serverTimestamp()
					});
				});
				await batch.commit();
				batchCommitted = true;
				break;
			} catch (err) {
				lastBatchErr = err;
				if (attempt < MAX_WRITE_RETRIES) await sleep(400 * attempt);
			}
			if (!batchCommitted) throw lastBatchErr instanceof Error ? lastBatchErr : /* @__PURE__ */ new Error("فشل رفع أحد أجزاء الصورة.");
			committedCount = Math.min(chunks.length, offset + slice.length);
			onProgress?.(committedCount, chunks.length);
		}
	} catch (err) {
		await cleanupPartialMediaAsset(assetId, committedCount);
		throw err;
	}
	const refUrl = `asset://${assetId}`;
	resolvedAssetCache.set(refUrl, dataUrl);
	writeIdbAsset(refUrl, dataUrl);
	return refUrl;
}
async function resolveMediaAssetUrl(src) {
	const trimmed = (src ?? "").trim();
	if (!trimmed) return "";
	const assetId = extractMediaAssetId(trimmed);
	if (!assetId) return trimmed;
	const cached = resolvedAssetCache.get(trimmed);
	if (cached) return cached;
	const existingPromise = inflightResolutions.get(trimmed);
	if (existingPromise) return existingPromise;
	const loadPromise = (async () => {
		const idbHit = await readIdbAsset(trimmed);
		if (idbHit && SAFE_RASTER_DATA_URL_REGEX.test(idbHit)) {
			resolvedAssetCache.set(trimmed, idbHit);
			return idbHit;
		}
		const metaSnap = await getDocWithRetry(doc(db, "media_assets", assetId));
		if (!metaSnap.exists()) throw new Error("ملف الصورة غير موجود أو تم حذفه.");
		const chunkCount = Math.max(0, Number(metaSnap.data().chunkCount ?? 0));
		if (chunkCount === 0) return "";
		const parts = [];
		for (let offset = 0; offset < chunkCount; offset += 8) {
			const end = Math.min(chunkCount, offset + 8);
			const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDocWithRetry(doc(db, "media_assets", assetId, "chunks", `chunk_${offset + i}`))));
			for (const s of snaps) {
				if (!s.exists()) throw new Error("أحد أجزاء الصورة مفقود.");
				parts.push(String(s.data().content ?? ""));
			}
		}
		const assembled = parts.join("");
		if (!SAFE_RASTER_DATA_URL_REGEX.test(assembled)) throw new Error("محتوى الصورة غير صالح أو غير آمن للعرض.");
		resolvedAssetCache.set(trimmed, assembled);
		writeIdbAsset(trimmed, assembled);
		return assembled;
	})();
	inflightResolutions.set(trimmed, loadPromise);
	try {
		return await loadPromise;
	} finally {
		inflightResolutions.delete(trimmed);
	}
}
function inferAudioMimeType(blob, fileName) {
	const raw = (blob.type ?? "").trim().toLowerCase().split(";")[0];
	if (ALLOWED_STAFF_AUDIO_MIME_TYPES.includes(raw)) return raw;
	switch (fileName.toLowerCase().match(/\.([a-z0-9]+)$/)?.[1]) {
		case "wav": return "audio/wav";
		case "mp3": return "audio/mpeg";
		case "m4a": return "audio/mp4";
		case "ogg": return "audio/ogg";
		case "webm": return "audio/webm";
		default: return "";
	}
}
function dataUrlToBlob(dataUrl) {
	const commaIdx = dataUrl.indexOf(",");
	if (commaIdx === -1) throw new Error("تعذّر قراءة بيانات الصوت.");
	const mime = dataUrl.slice(5, commaIdx).split(";")[0] || "audio/wav";
	const base64 = dataUrl.slice(commaIdx + 1);
	const bin = atob(base64);
	const bytes = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
	return new Blob([bytes.buffer], { type: mime });
}
async function uploadAudioAssetUnlimited(params) {
	const { file, ownerUid, onProgress } = params;
	const visibility = params.visibility ?? "forum";
	const resolvedName = params.fileName || ("name" in file && typeof file.name === "string" && file.name ? file.name : "voice_note.wav");
	const mimeType = inferAudioMimeType(file, resolvedName);
	if (!mimeType) throw new Error("صيغة الملف الصوتي غير مدعومة (WAV, MP3, M4A, OGG, WEBM).");
	const rawDataUrl = await readBlobAsDataUrl(file);
	const base64Idx = rawDataUrl.indexOf(";base64,");
	const normalizedDataUrl = base64Idx !== -1 && rawDataUrl.startsWith("data:") ? `data:${mimeType}${rawDataUrl.slice(base64Idx)}` : rawDataUrl;
	if (!SAFE_AUDIO_DATA_URL_REGEX.test(normalizedDataUrl)) throw new Error("تعذر قراءة بيانات الملف الصوتي بشكل آمن.");
	const assetId = generateValidMediaAssetId();
	const chunks = splitHtmlIntoSafeChunks(normalizedDataUrl, BLUEPRINT_LIMITS.mediaChunkMaxChars, BLUEPRINT_LIMITS.htmlChunkMaxBytes);
	if (chunks.length === 0) throw new Error("التسجيل الصوتي فارغ.");
	await setDoc(doc(db, "media_assets", assetId), {
		ownerUid,
		mimeType: mimeType.slice(0, 80),
		fileName: resolvedName.slice(0, 160),
		byteSize: file.size,
		chunkCount: chunks.length,
		visibility,
		createdAt: serverTimestamp()
	});
	let committedCount = 0;
	try {
		for (let offset = 0; offset < chunks.length; offset += MEDIA_BATCH_SIZE) {
			const slice = chunks.slice(offset, offset + MEDIA_BATCH_SIZE);
			let batchCommitted = false;
			let lastErr;
			for (let attempt = 1; attempt <= MAX_WRITE_RETRIES; attempt++) try {
				const batch = writeBatch(db);
				slice.forEach((content, localIdx) => {
					const idx = offset + localIdx;
					batch.set(doc(db, "media_assets", assetId, "chunks", `chunk_${idx}`), {
						assetId,
						index: idx,
						content,
						ownerUid,
						createdAt: serverTimestamp()
					});
				});
				await batch.commit();
				batchCommitted = true;
				break;
			} catch (err) {
				lastErr = err;
				if (attempt < MAX_WRITE_RETRIES) await sleep(400 * attempt);
			}
			if (!batchCommitted) throw lastErr instanceof Error ? lastErr : /* @__PURE__ */ new Error("فشل رفع أحد أجزاء التسجيل الصوتي.");
			committedCount = Math.min(chunks.length, offset + slice.length);
			onProgress?.(committedCount, chunks.length);
		}
	} catch (err) {
		await cleanupPartialMediaAsset(assetId, committedCount);
		throw err;
	}
	const refUrl = `asset://${assetId}`;
	writeIdbAsset(refUrl, normalizedDataUrl);
	const blobUrl = URL.createObjectURL(dataUrlToBlob(normalizedDataUrl));
	resolvedAudioBlobUrlCache.set(refUrl, blobUrl);
	return refUrl;
}
async function resolveAudioAssetUrl(src) {
	const trimmed = (src ?? "").trim();
	if (!trimmed) return "";
	const assetId = extractMediaAssetId(trimmed);
	if (!assetId) return trimmed;
	const cachedUrl = resolvedAudioBlobUrlCache.get(trimmed);
	if (cachedUrl) return cachedUrl;
	const inflight = inflightAudioResolutions.get(trimmed);
	if (inflight) return inflight;
	const task = (async () => {
		const idbHit = await readIdbAsset(trimmed);
		if (idbHit && SAFE_AUDIO_DATA_URL_REGEX.test(idbHit)) {
			const blobUrl = URL.createObjectURL(dataUrlToBlob(idbHit));
			resolvedAudioBlobUrlCache.set(trimmed, blobUrl);
			return blobUrl;
		}
		const metaSnap = await getDocWithRetry(doc(db, "media_assets", assetId));
		if (!metaSnap.exists()) throw new Error("التسجيل الصوتي غير موجود أو تم حذفه.");
		const chunkCount = Math.max(0, Number(metaSnap.data().chunkCount ?? 0));
		if (chunkCount === 0) return "";
		const parts = [];
		for (let offset = 0; offset < chunkCount; offset += 8) {
			const end = Math.min(chunkCount, offset + 8);
			const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDocWithRetry(doc(db, "media_assets", assetId, "chunks", `chunk_${offset + i}`))));
			for (const s of snaps) {
				if (!s.exists()) throw new Error("أحد أجزاء التسجيل الصوتي مفقود.");
				parts.push(String(s.data().content ?? ""));
			}
		}
		const assembled = parts.join("");
		if (!SAFE_AUDIO_DATA_URL_REGEX.test(assembled)) throw new Error("صيغة التسجيل الصوتي غير صالحة أو غير آمنة.");
		writeIdbAsset(trimmed, assembled);
		const blobUrl = URL.createObjectURL(dataUrlToBlob(assembled));
		resolvedAudioBlobUrlCache.set(trimmed, blobUrl);
		return blobUrl;
	})();
	inflightAudioResolutions.set(trimmed, task);
	try {
		return await task;
	} finally {
		inflightAudioResolutions.delete(trimmed);
	}
}
async function compressImageToSafeDataUrl(file, maxBytes = 2e5) {
	if (!file || file.size === 0) throw new Error("ملف الصورة فارغ.");
	const mime = (file.type || "").toLowerCase();
	if (mime && ![
		"image/png",
		"image/jpeg",
		"image/jpg",
		"image/webp",
		"image/gif"
	].includes(mime)) throw new Error("صيغة الصورة غير مدعومة. استخدم PNG أو JPG أو WEBP أو GIF.");
	const rawDataUrl = await readBlobAsDataUrl(file);
	if (rawDataUrl.length <= maxBytes && SAFE_RASTER_DATA_URL_REGEX.test(rawDataUrl)) return rawDataUrl;
	const objectUrl = URL.createObjectURL(file);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("تعذّر قراءة أبعاد الصورة."));
			el.src = objectUrl;
		});
		const maxDim = 1280;
		let width = img.naturalWidth || img.width || 800;
		let height = img.naturalHeight || img.height || 600;
		if (width > maxDim || height > maxDim) {
			const ratio = Math.min(maxDim / width, maxDim / height);
			width = Math.max(1, Math.round(width * ratio));
			height = Math.max(1, Math.round(height * ratio));
		}
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("تعذّر ضغط الصورة في المتصفح.");
		ctx.drawImage(img, 0, 0, width, height);
		for (const quality of [
			.78,
			.62,
			.48,
			.35
		]) {
			const out = canvas.toDataURL("image/jpeg", quality);
			if (out.length <= maxBytes && SAFE_RASTER_DATA_URL_REGEX.test(out)) return out;
		}
		canvas.width = Math.max(1, Math.round(width * .65));
		canvas.height = Math.max(1, Math.round(height * .65));
		ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
		const smallest = canvas.toDataURL("image/jpeg", .45);
		if (smallest.length <= maxBytes && SAFE_RASTER_DATA_URL_REGEX.test(smallest)) return smallest;
		throw new Error("حجم الصورة كبير جداً، يرجى اختيار صورة أصغر أو تسجيل الدخول لرفع الصور بدون حد.");
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
function uint8ToBase64Forum(bytes) {
	let binary = "";
	const step = 16384;
	for (let i = 0; i < bytes.length; i += step) {
		const slice = bytes.subarray(i, Math.min(bytes.length, i + step));
		binary += String.fromCharCode(...slice);
	}
	return btoa(binary);
}
function base64ToUint8Forum(base64) {
	const binaryString = atob(base64);
	const len = binaryString.length;
	const bytes = new Uint8Array(len);
	for (let i = 0; i < len; i++) bytes[i] = binaryString.charCodeAt(i);
	return bytes;
}
async function uploadForumAttachmentAsset(params) {
	const { file, ownerUid, onProgress } = params;
	const prepared = await prepareSupportAttachment(file, { allowStaffAudio: false });
	const assetId = generateValidMediaAssetId();
	const activeFile = prepared.file;
	const { mimeType, fileName, byteSize, isImage } = prepared.ref;
	const chunkCount = Math.max(1, Math.ceil(activeFile.size / FORUM_FILE_RAW_BYTES_PER_CHUNK));
	await setDoc(doc(db, "media_assets", assetId), {
		ownerUid,
		mimeType: mimeType.slice(0, 120),
		fileName: fileName.slice(0, 180),
		byteSize,
		chunkCount,
		visibility: "forum",
		createdAt: serverTimestamp()
	});
	const dataUrlParts = [];
	const shouldCacheImage = isImage && byteSize <= 0xc00000;
	let committedCount = 0;
	try {
		for (let offset = 0; offset < chunkCount; offset += MEDIA_BATCH_SIZE) {
			const batchEnd = Math.min(chunkCount, offset + MEDIA_BATCH_SIZE);
			const sliceItems = [];
			for (let idx = offset; idx < batchEnd; idx++) {
				const start = idx * FORUM_FILE_RAW_BYTES_PER_CHUNK;
				const end = Math.min(activeFile.size, start + FORUM_FILE_RAW_BYTES_PER_CHUNK);
				const buf = await activeFile.slice(start, end).arrayBuffer();
				const b64 = uint8ToBase64Forum(new Uint8Array(buf));
				const content = idx === 0 ? `data:${mimeType};base64,${b64}` : b64;
				sliceItems.push({
					index: idx,
					content
				});
				if (shouldCacheImage) dataUrlParts.push(content);
			}
			let batchCommitted = false;
			let lastErr;
			for (let attempt = 1; attempt <= MAX_WRITE_RETRIES; attempt++) try {
				const batch = writeBatch(db);
				for (const item of sliceItems) batch.set(doc(db, "media_assets", assetId, "chunks", `chunk_${item.index}`), {
					assetId,
					index: item.index,
					content: item.content,
					ownerUid,
					createdAt: serverTimestamp()
				});
				await batch.commit();
				batchCommitted = true;
				break;
			} catch (err) {
				lastErr = err;
				if (attempt < MAX_WRITE_RETRIES) await sleep(400 * attempt);
			}
			if (!batchCommitted) throw lastErr instanceof Error ? lastErr : /* @__PURE__ */ new Error("تعذر رفع أحد أجزاء الملف المرفق.");
			committedCount = batchEnd;
			onProgress?.(committedCount, chunkCount);
		}
	} catch (err) {
		await cleanupPartialMediaAsset(assetId, committedCount);
		throw err;
	}
	if (shouldCacheImage && dataUrlParts.length > 0) {
		const refUrl = `asset://${assetId}`;
		const fullDataUrl = dataUrlParts.join("");
		resolvedAssetCache.set(refUrl, fullDataUrl);
		writeIdbAsset(refUrl, fullDataUrl);
	}
	return {
		attachmentId: assetId,
		fileName,
		mimeType,
		byteSize,
		isImage
	};
}
async function downloadForumMediaAttachment(attachment) {
	const safeMime = sanitizeSupportDownloadMime(attachment.mimeType);
	const assetKey = `asset://${attachment.attachmentId}`;
	const cached = resolvedAssetCache.get(assetKey) || await readIdbAsset(assetKey);
	let blob;
	if (cached && cached.includes(",")) {
		const commaIdx = cached.indexOf(",");
		const bytes = base64ToUint8Forum(cached.slice(commaIdx + 1));
		blob = new Blob([bytes.buffer], { type: safeMime });
	} else {
		const metaSnap = await getDocWithRetry(doc(db, "media_assets", attachment.attachmentId));
		if (!metaSnap.exists()) throw new Error("الملف المرفق غير موجود أو تم حذفه.");
		const chunkCount = Math.max(0, Number(metaSnap.data().chunkCount ?? 0));
		if (chunkCount === 0) throw new Error("بيانات الملف غير مكتملة.");
		const byteParts = [];
		let carry = "";
		for (let offset = 0; offset < chunkCount; offset += 8) {
			const end = Math.min(chunkCount, offset + 8);
			const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDocWithRetry(doc(db, "media_assets", attachment.attachmentId, "chunks", `chunk_${offset + i}`))));
			for (let i = 0; i < snaps.length; i++) {
				const snap = snaps[i];
				if (!snap.exists()) throw new Error("أحد أجزاء الملف مفقود.");
				let segment = String(snap.data().content ?? "");
				const globalIdx = offset + i;
				if (globalIdx === 0) {
					const commaIdx = segment.indexOf(",");
					segment = commaIdx >= 0 ? segment.slice(commaIdx + 1) : segment;
				}
				const combined = carry + segment;
				const isLast = globalIdx === chunkCount - 1;
				const decodableLen = isLast ? combined.length : Math.floor(combined.length / 4) * 4;
				if (decodableLen > 0) {
					const bytes = base64ToUint8Forum(combined.slice(0, decodableLen));
					byteParts.push(bytes.buffer);
				}
				carry = isLast ? "" : combined.slice(decodableLen);
			}
		}
		blob = new Blob(byteParts, { type: safeMime });
	}
	const blobUrl = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = blobUrl;
	link.download = attachment.fileName || "attachment";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5e3);
}
// src/components/ResultsHistorySection.tsx
function ResolvedAttemptImage({ src, alt, onZoom }) {
	const isAsset = extractMediaAssetId(src) !== null;
	const [resolved, setResolved] = (0, import_react.useState)(() => isAsset ? "" : src);
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (!isAsset) {
			setResolved(src);
			return;
		}
		resolveMediaAssetUrl(src).then((url) => {
			if (active) setResolved(url);
		}).catch(() => {
			if (active) setFailed(true);
		});
		return () => {
			active = false;
		};
	}, [src, isAsset]);
	if (failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-block text-xs text-rose-600 dark:text-rose-400",
		children: "تعذر تحميل صورة الإجابة"
	});
	if (!resolved) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-block text-xs text-slate-400",
		children: "جارٍ تحميل صورة الإجابة..."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick: () => onZoom(resolved),
		className: "group relative mt-2 inline-block cursor-pointer overflow-hidden rounded-lg border border-slate-200 dark:border-white/[0.1]",
		title: "اضغط للتكبير",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: resolved,
			alt,
			className: "max-h-36 w-auto object-contain transition-transform group-hover:scale-[1.02]"
		})
	});
}
function formatSeconds(sec) {
	const m = Math.floor(sec / 60);
	const s = sec % 60;
	return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function formatAttemptDate(record) {
	const ts = Date.parse(record.completedAt);
	if (!Number.isFinite(ts) || ts <= 0) return "—";
	try {
		return new Intl.DateTimeFormat("ar-EG", {
			dateStyle: "medium",
			timeStyle: "short"
		}).format(new Date(ts));
	} catch {
		return new Date(ts).toLocaleString();
	}
}
function modeLabel(mode) {
	return mode === "official" ? "امتحان رسمي" : "تدريب ذكي";
}
function reviewBadge(record) {
	if (record.reviewStatus === "pending") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:border-amber-500/30 dark:bg-amber-950/35 dark:text-amber-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), "قيد المراجعة"]
	});
	if (record.reviewStatus === "reviewed") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-300",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), "تم التصحيح"]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 dark:border-white/[0.1] dark:bg-[#111B33] dark:text-slate-300",
		children: "معتمد تلقائياً"
	});
}
function ResultsHistorySection({ history, customExams, isSignedIn, onOpenAccount }) {
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	const [zoomImg, setZoomImg] = (0, import_react.useState)(null);
	const [searchTerm, setSearchTerm] = (0, import_react.useState)("");
	const [activeFilter, setActiveFilter] = (0, import_react.useState)("all");
	const passingThresholdByExamId = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const exam of customExams) map.set(exam.id, exam.passingPercentage ?? 50);
		return map;
	}, [customExams]);
	const getPassThreshold = (record) => {
		if (record.customExamId) return passingThresholdByExamId.get(record.customExamId) ?? 50;
		return 50;
	};
	const summary = (0, import_react.useMemo)(() => {
		if (history.length === 0) return {
			best: 0,
			average: 0,
			passedCount: 0,
			pendingCount: 0
		};
		return {
			best: Math.max(...history.map((a) => a.percentage)),
			average: Math.round(history.reduce((sum, a) => sum + a.percentage, 0) / history.length),
			passedCount: history.filter((a) => a.percentage >= getPassThreshold(a)).length,
			pendingCount: history.filter((a) => a.reviewStatus === "pending").length
		};
	}, [history, passingThresholdByExamId]);
	const filteredAttempts = (0, import_react.useMemo)(() => {
		const query = searchTerm.trim().toLowerCase();
		return history.filter((record) => {
			if (activeFilter === "pending" && record.reviewStatus !== "pending") return false;
			if (activeFilter === "approved" && record.reviewStatus === "pending") return false;
			if (activeFilter === "passed" && record.percentage < getPassThreshold(record)) return false;
			if (!query) return true;
			return record.subjectTitle.toLowerCase().includes(query) || record.studentName.toLowerCase().includes(query) || modeLabel(record.mode).toLowerCase().includes(query);
		});
	}, [
		history,
		searchTerm,
		activeFilter,
		passingThresholdByExamId
	]);
	const handleExportCsv = () => {
		if (filteredAttempts.length === 0) return;
		const headers = [
			"الامتحان",
			"الطالب",
			"النمط",
			"الدرجة",
			"الإجمالي",
			"النسبة المئوية",
			"الزمن المستغرق",
			"حالة المراجعة",
			"التاريخ"
		];
		const escapeCell = (val) => `"${String(val).replaceAll("\"", "\"\"")}"`;
		const csv = "﻿" + [headers, ...filteredAttempts.map((a) => [
			a.subjectTitle,
			a.studentName,
			modeLabel(a.mode),
			a.score,
			a.maxScore,
			`${a.percentage}%`,
			formatSeconds(a.durationSeconds),
			a.reviewStatus === "pending" ? "قيد المراجعة" : a.reviewStatus === "reviewed" ? "تم التصحيح" : "معتمد تلقائياً",
			formatAttemptDate(a)
		])].map((row) => row.map(escapeCell).join(",")).join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `royal-exam-results-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		window.setTimeout(() => URL.revokeObjectURL(url), 5e3);
	};
	const renderAttemptDetailPanel = (record) => {
		const hasEssays = Boolean(record.essaySubmissions) && record.essaySubmissions.length > 0;
		const hasReviews = Boolean(record.questionReviews) && record.questionReviews.length > 0;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatAttemptDate(record) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["الطالب: ", record.studentName] }),
							typeof record.tabSwitches === "number" && record.tabSwitches > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-amber-600 dark:text-amber-400",
								children: ["تنبيهات تبديل النافذة: ", record.tabSwitches]
							})] })
						]
					})
				}),
				hasReviews && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "text-xs font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
						children: [
							"تفصيل أسئلة الاختبار الموضوعية (",
							record.questionReviews.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-2.5 md:grid-cols-2",
						children: record.questionReviews.map((qr, idx) => {
							const isRight = qr.isCorrect === true;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `rounded-xl border p-3.5 ${isRight ? "border-emerald-500/25 bg-emerald-50/50 dark:border-emerald-500/20 dark:bg-emerald-950/15" : "border-rose-500/25 bg-rose-50/50 dark:border-rose-500/20 dark:bg-rose-950/15"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mb-1.5 flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-bold text-slate-500 dark:text-slate-400",
											children: [
												"سؤال ",
												idx + 1,
												" · ",
												qr.unitLabel
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums ${isRight ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`,
											children: [
												isRight ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3 w-3" }),
												qr.earnedPoints,
												"/",
												qr.maxPoints
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold leading-relaxed text-[#0B1324] dark:text-[#F1F5F9]",
										children: qr.prompt
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 space-y-1 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-slate-600 dark:text-slate-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: "إجابتك: "
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: isRight ? "font-bold text-emerald-700 dark:text-emerald-300" : "font-bold text-rose-700 dark:text-rose-300",
												children: qr.selectedText || "لم تُجب"
											})]
										}), !isRight && qr.correctText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-emerald-700 dark:text-emerald-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-semibold",
												children: "الإجابة الصحيحة: "
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold",
												children: qr.correctText
											})]
										})]
									})
								]
							}, `${record.id}_qr_${qr.questionId}_${idx}`);
						})
					})]
				}),
				hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "text-xs font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
						children: [
							"مراجعة الأسئلة المقالية وتقدير المعلم (",
							record.essaySubmissions.length,
							")"
						]
					}), record.essaySubmissions.map((sub, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#0C1324]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
									children: [
										"سؤال مقالي ",
										idx + 1,
										" · ",
										sub.unitLabel
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
									children: typeof sub.awardedPoints === "number" ? `الدرجة: ${sub.awardedPoints} / ${sub.maxPoints}` : `الدرجة العظمى: ${sub.maxPoints} (بانتظار التصحيح)`
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-[#0B1324] dark:text-[#F1F5F9]",
								children: sub.prompt
							}),
							sub.promptImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedAttemptImage, {
								src: sub.promptImageUrl,
								alt: "صورة السؤال",
								onZoom: setZoomImg
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 rounded-lg border border-slate-200/80 bg-[#F4F6FA] p-3 dark:border-white/[0.08] dark:bg-[#060A14]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mb-1 text-[11px] font-bold text-slate-500 dark:text-slate-400",
										children: "إجابتك:"
									}),
									sub.answerText ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "whitespace-pre-wrap text-xs leading-relaxed text-[#0B1324] dark:text-[#F1F5F9]",
										children: sub.answerText
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-400",
										children: "(لم تُكتب إجابة نصية)"
									}),
									sub.answerImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedAttemptImage, {
											src: sub.answerImageUrl,
											alt: "صورة إجابة الطالب",
											onZoom: setZoomImg
										})
									})
								]
							}),
							sub.teacherNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-50/70 p-2.5 text-xs text-emerald-900 dark:border-emerald-500/25 dark:bg-emerald-950/30 dark:text-emerald-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, { className: "mt-0.5 h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-bold",
									children: "ملاحظة المعلم: "
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sub.teacherNote })] })]
							})
						]
					}, `${record.id}_${sub.questionId}_${idx}`))]
				})
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "history",
		className: "border-t border-slate-200/80 bg-[#F4F6FA] py-16 sm:py-20 dark:border-white/[0.08] dark:bg-[#060A14]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-8 flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-bold tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]",
								children: "لوحة التتبع والمراجعة الأكاديمية"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-extrabold tracking-tight text-[#0B1324] sm:text-3xl dark:text-[#F1F5F9]",
								children: "سجل النتائج والاختبارات"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: "راجع درجاتك وتفاصيل إجاباتك الموضوعية والمقالية وملاحظات التصحيح في أي وقت."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleExportCsv,
							disabled: filteredAttempts.length === 0,
							className: "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1324] shadow-2xs transition-colors hover:bg-[#EAEFF6] disabled:opacity-50 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصدير CSV" })]
						}), !isSignedIn ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAccount,
							className: "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مزامنة السجل بحسابك" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex h-9 items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-emerald-50 px-3 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/35 dark:text-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مرتبط سحابياً بحسابك" })]
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المحاولات المسجلة" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-1.5 font-mono text-2xl font-extrabold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
								children: history.length
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أعلى نسبة محققة" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 font-mono text-2xl font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400",
								children: [summary.best, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المتوسط العام" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 font-mono text-2xl font-extrabold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
								children: [summary.average, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محاولات ناجحة" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex items-baseline gap-2 font-mono text-2xl font-extrabold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: summary.passedCount }), summary.pendingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[11px] font-bold text-amber-600 dark:text-amber-400",
									children: [
										"(",
										summary.pendingCount,
										" بانتظار التصحيح)"
									]
								})]
							})]
						})
					]
				}),
				history.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-5 flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchTerm,
							onChange: (e) => setSearchTerm(e.target.value),
							placeholder: "ابحث باسم الامتحان أو المادة أو اسم الطالب...",
							className: "h-10 w-full rounded-lg border border-slate-200 bg-[#F4F6FA] pr-9 pl-3 text-xs text-[#0B1324] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap items-center gap-1.5",
						children: [
							["all", "الكل"],
							["approved", "المعتمدة والمصححة"],
							["pending", "قيد التصحيح"],
							["passed", "الناجحة"]
						].map(([tabKey, tabLabel]) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setActiveFilter(tabKey),
								className: `h-9 cursor-pointer rounded-lg px-3 text-xs font-bold transition-colors ${activeFilter === tabKey ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "border border-slate-200 bg-[#F4F6FA] text-slate-600 hover:bg-[#EAEFF6] dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300 dark:hover:bg-[#111B33]"}`,
								children: tabLabel
							}, tabKey);
						})
					})]
				}),
				history.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-white/[0.12] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-semibold text-slate-600 dark:text-slate-300",
						children: "لم تقم بإجراء أي اختبارات بعد."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
						children: "اختر مادة من المكتبة أعلاه وابدأ اختبارك الأول ليظهر سجل نتائجك ومراجعة إجاباتك هنا."
					})]
				}) : filteredAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-white/[0.12] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm font-bold text-slate-600 dark:text-slate-300",
						children: "لا توجد نتائج مطابقة لبحثك أو الفلتر المحدد."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setSearchTerm("");
							setActiveFilter("all");
						},
						className: "mt-3 cursor-pointer text-xs font-bold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
						children: "إعادة عرض جميع النتائج"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-2xs md:block dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-right text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "border-b border-slate-200/80 bg-[#F4F6FA] text-xs font-bold text-slate-500 dark:border-white/[0.08] dark:bg-[#111B33] dark:text-slate-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "الامتحان / التاريخ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "الطالب"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "النمط"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "النتيجة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "النسبة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "الزمن"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "التصحيح"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-4 py-3.5",
									children: "الورقة"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-200/70 dark:divide-white/[0.06]",
							children: filteredAttempts.map((record) => {
								const hasDetail = record.essaySubmissions && record.essaySubmissions.length > 0 || record.questionReviews && record.questionReviews.length > 0;
								const isOpen = expandedId === record.id;
								const passed = record.percentage >= getPassThreshold(record);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "transition-colors hover:bg-[#EAEFF6]/60 dark:hover:bg-[#111B33]/60",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-4 py-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
												children: record.subjectTitle
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
												children: formatAttemptDate(record)
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-xs font-semibold text-slate-600 dark:text-slate-300",
											children: record.studentName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 text-xs text-slate-600 dark:text-slate-300",
											children: modeLabel(record.mode)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-4 py-3.5 font-mono text-xs font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
											children: [
												record.score,
												" / ",
												record.maxScore
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `inline-flex rounded-md px-2 py-0.5 font-mono text-xs font-bold tabular-nums ${passed ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/10 text-rose-700 dark:text-rose-300"}`,
												children: [record.percentage, "%"]
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5 font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400",
											children: formatSeconds(record.durationSeconds)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5",
											children: reviewBadge(record)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-4 py-3.5",
											children: hasDetail ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setExpandedId(isOpen ? null : record.id),
												className: "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-[#F4F6FA] px-2.5 py-1.5 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-blue-50 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#60A5FA]",
												children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "عرض الإجابات" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })] })
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-slate-400",
												children: "—"
											})
										})
									]
								}), isOpen && hasDetail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									colSpan: 8,
									className: "bg-[#F4F6FA]/85 px-5 py-5 dark:bg-[#060A14]/75",
									children: renderAttemptDetailPanel(record)
								}) })] }, record.id);
							})
						})]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-3 md:hidden",
					children: filteredAttempts.map((record) => {
						const hasDetail = record.essaySubmissions && record.essaySubmissions.length > 0 || record.questionReviews && record.questionReviews.length > 0;
						const isOpen = expandedId === record.id;
						const passed = record.percentage >= getPassThreshold(record);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-white p-4 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm font-bold text-[#0B1324] dark:text-[#F1F5F9]",
										children: record.subjectTitle
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: [
											modeLabel(record.mode),
											" · ",
											formatAttemptDate(record)
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: `rounded-md px-2 py-0.5 font-mono text-sm font-extrabold tabular-nums ${passed ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-rose-500/10 text-rose-700 dark:text-rose-300"}`,
										children: [record.percentage, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 text-xs dark:border-white/[0.06]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono font-semibold text-slate-700 tabular-nums dark:text-slate-200",
											children: [
												record.score,
												" / ",
												record.maxScore
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono text-slate-500 tabular-nums dark:text-slate-400",
											children: formatSeconds(record.durationSeconds)
										}),
										reviewBadge(record)
									]
								}),
								hasDetail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setExpandedId(isOpen ? null : record.id),
									className: "mt-3 flex w-full cursor-pointer items-center justify-center gap-1 rounded-lg border border-slate-200 bg-[#F4F6FA] py-2 text-xs font-bold text-[#1D4ED8] dark:border-white/[0.08] dark:bg-[#060A14] dark:text-[#60A5FA]",
									children: isOpen ? "إخفاء تفاصيل الورقة" : "مراجعة الإجابات وتفاصيل الدرجات"
								}),
								isOpen && hasDetail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 border-t border-slate-200/80 pt-3 dark:border-white/[0.08]",
									children: renderAttemptDetailPanel(record)
								})
							]
						}, record.id);
					})
				})] })
			]
		}), zoomImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			onClick: () => setZoomImg(null),
			className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative max-h-[90vh] max-w-4xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setZoomImg(null),
					"aria-label": "إغلاق الصورة",
					className: "absolute -top-3 -left-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#0B1324] shadow-lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: zoomImg,
					alt: "تكبير صورة الإجابة",
					className: "max-h-[85vh] max-w-full rounded-xl object-contain"
				})]
			})
		})]
	});
}
// src/utils/firestoreHelpers.ts
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid ?? null,
			email: auth.currentUser?.email ?? null,
			emailVerified: auth.currentUser?.emailVerified ?? null,
			isAnonymous: auth.currentUser?.isAnonymous ?? null,
			tenantId: auth.currentUser?.tenantId ?? null,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
// src/utils/voiceAudioProcessor.ts
var TARGET_SAMPLE_RATE = 22050;
var SILENCE_THRESHOLD = .008;
var TARGET_PEAK_LINEAR = .84;
function formatAudioDuration(totalSeconds) {
	if (typeof totalSeconds !== "number" || !Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
	const rounded = Math.floor(totalSeconds);
	return `${Math.floor(rounded / 60)}:${(rounded % 60).toString().padStart(2, "0")}`;
}
function getSupportedRecorderMimeType() {
	if (typeof MediaRecorder === "undefined" || typeof MediaRecorder.isTypeSupported !== "function") return "";
	for (const candidate of [
		"audio/webm;codecs=opus",
		"audio/webm",
		"audio/mp4",
		"audio/ogg;codecs=opus",
		"audio/ogg"
	]) try {
		if (MediaRecorder.isTypeSupported(candidate)) return candidate;
	} catch {}
	return "";
}
function extractWaveformPeaksFromSamples(samples, barCount = 44) {
	const safeCount = Math.max(8, Math.min(80, Math.floor(barCount)));
	if (!samples || samples.length === 0) return Array.from({ length: safeCount }, () => .16);
	const step = Math.max(1, Math.floor(samples.length / safeCount));
	const peaks = [];
	let maxPeak = 0;
	for (let i = 0; i < safeCount; i++) {
		const start = i * step;
		const end = i === safeCount - 1 ? samples.length : Math.min(samples.length, start + step);
		let localPeak = 0;
		for (let j = start; j < end; j++) {
			const abs = Math.abs(samples[j]);
			if (abs > localPeak) localPeak = abs;
		}
		if (localPeak > maxPeak) maxPeak = localPeak;
		peaks.push(localPeak);
	}
	const divisor = maxPeak > .01 ? maxPeak : 1;
	return peaks.map((p) => {
		const normalized = p / divisor;
		return Math.round(Math.max(.1, Math.min(1, normalized)) * 100) / 100;
	});
}
function buildFallbackPeaks(barCount = 44) {
	return Array.from({ length: barCount }, (_, i) => {
		const curve = Math.abs(Math.sin((i + 1) * .45)) * .6 + .22;
		return Math.round(curve * 100) / 100;
	});
}
function trimSilenceMono(samples, sampleRate) {
	if (samples.length === 0) return samples;
	let firstLoud = -1;
	let lastLoud = -1;
	for (let i = 0; i < samples.length; i++) if (Math.abs(samples[i]) >= SILENCE_THRESHOLD) {
		firstLoud = i;
		break;
	}
	if (firstLoud === -1) return samples;
	for (let i = samples.length - 1; i >= firstLoud; i--) if (Math.abs(samples[i]) >= SILENCE_THRESHOLD) {
		lastLoud = i;
		break;
	}
	const padSamples = Math.floor(sampleRate * .12);
	const start = Math.max(0, firstLoud - padSamples);
	const end = Math.min(samples.length, lastLoud + padSamples + 1);
	if (end - start < Math.floor(sampleRate * .25)) return samples;
	return samples.subarray(start, end);
}
function normalizeAndFadeMono(samples, sampleRate) {
	const out = new Float32Array(samples.length);
	let maxAbs = 0;
	for (let i = 0; i < samples.length; i++) {
		const abs = Math.abs(samples[i]);
		if (abs > maxAbs) maxAbs = abs;
	}
	const gain = maxAbs > .002 ? Math.min(12, TARGET_PEAK_LINEAR / maxAbs) : 1;
	const fadeInLen = Math.min(out.length, Math.floor(sampleRate * .008));
	const fadeOutLen = Math.min(out.length, Math.floor(sampleRate * .015));
	for (let i = 0; i < samples.length; i++) {
		let val = samples[i] * gain;
		if (i < fadeInLen && fadeInLen > 0) val *= i / fadeInLen;
		if (i >= samples.length - fadeOutLen && fadeOutLen > 0) val *= (samples.length - 1 - i) / fadeOutLen;
		if (val > .99) val = .99;
		if (val < -.99) val = -.99;
		out[i] = val;
	}
	return out;
}
function writeAsciiString(view, offset, text) {
	for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
}
function encodeMonoWav16(samples, sampleRate) {
	const numSamples = samples.length;
	const dataByteLength = numSamples * 2;
	const buffer = new ArrayBuffer(44 + dataByteLength);
	const view = new DataView(buffer);
	writeAsciiString(view, 0, "RIFF");
	view.setUint32(4, 36 + dataByteLength, true);
	writeAsciiString(view, 8, "WAVE");
	writeAsciiString(view, 12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, 1, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * 2, true);
	view.setUint16(32, 2, true);
	view.setUint16(34, 16, true);
	writeAsciiString(view, 36, "data");
	view.setUint32(40, dataByteLength, true);
	let offset = 44;
	for (let i = 0; i < numSamples; i++) {
		const clamped = Math.max(-1, Math.min(1, samples[i]));
		view.setInt16(offset, clamped < 0 ? Math.round(clamped * 32768) : Math.round(clamped * 32767), true);
		offset += 2;
	}
	return buffer;
}
function getAudioContextCtor() {
	if (typeof window === "undefined") return null;
	const win = window;
	return win.AudioContext ?? win.webkitAudioContext ?? null;
}
function getOfflineAudioContextCtor() {
	if (typeof window === "undefined") return null;
	const win = window;
	return win.OfflineAudioContext ?? win.webkitOfflineAudioContext ?? null;
}
function inferSafeFallbackAudioMime(blob, fileName) {
	const raw = (blob.type || "").toLowerCase().split(";")[0].trim();
	if (raw === "audio/wav" || raw === "audio/x-wav") return {
		mime: "audio/wav",
		ext: "wav"
	};
	if (raw === "audio/mpeg" || raw === "audio/mp3") return {
		mime: "audio/mpeg",
		ext: "mp3"
	};
	if (raw === "audio/mp4" || raw === "audio/x-m4a") return {
		mime: "audio/mp4",
		ext: "m4a"
	};
	if (raw === "audio/ogg") return {
		mime: "audio/ogg",
		ext: "ogg"
	};
	if (raw === "audio/webm") return {
		mime: "audio/webm",
		ext: "webm"
	};
	switch ((fileName || "").toLowerCase().match(/\.([a-z0-9]+)$/)?.[1]) {
		case "wav": return {
			mime: "audio/wav",
			ext: "wav"
		};
		case "mp3": return {
			mime: "audio/mpeg",
			ext: "mp3"
		};
		case "m4a": return {
			mime: "audio/mp4",
			ext: "m4a"
		};
		case "ogg": return {
			mime: "audio/ogg",
			ext: "ogg"
		};
		default: return {
			mime: "audio/webm",
			ext: "webm"
		};
	}
}
async function readAudioElementDurationFallback(blob) {
	if (typeof document === "undefined" || typeof URL === "undefined") return 1;
	const url = URL.createObjectURL(blob);
	try {
		const duration = await new Promise((resolve) => {
			const audio = new Audio();
			const timer = window.setTimeout(() => resolve(1), 2500);
			audio.onloadedmetadata = () => {
				window.clearTimeout(timer);
				resolve(Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : 1);
			};
			audio.onerror = () => {
				window.clearTimeout(timer);
				resolve(1);
			};
			audio.src = url;
		});
		return Math.max(1, Math.min(1800, Math.round(duration)));
	} finally {
		URL.revokeObjectURL(url);
	}
}
/**
* Applies studio DSP chain to recorded or uploaded staff voice audio:
* 1) High-pass filter @ 85 Hz (removes desk rumble & AC hum)
* 2) Presence boost +3 dB @ 2.8 kHz (crisp vocal intelligibility)
* 3) Low-pass hiss cut @ 9.5 kHz
* 4) DynamicsCompressorNode (even speaking volume)
* 5) Mono downmix @ 22,050 Hz, smart silence trim, -1.5 dBFS normalization, 16-bit PCM WAV export
*/
async function processVoiceAudioBlob(inputBlob, options) {
	if (!inputBlob || inputBlob.size === 0) throw new Error("التسجيل الصوتي فارغ؛ يرجى المحاولة مرة أخرى.");
	const safeBaseName = (options?.baseName ?? "voice_note").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40) || "voice_note";
	const AudioCtx = getAudioContextCtor();
	const OfflineCtx = getOfflineAudioContextCtor();
	if (AudioCtx && OfflineCtx) {
		let decodeCtx = null;
		try {
			const arrayBuf = await inputBlob.arrayBuffer();
			decodeCtx = new AudioCtx();
			const decoded = await decodeCtx.decodeAudioData(arrayBuf.slice(0));
			const rawDuration = decoded.duration;
			if (!Number.isFinite(rawDuration) || rawDuration <= .05) throw new Error("مدة الصوت قصيرة جداً.");
			const offline = new OfflineCtx(1, Math.max(1, Math.ceil(Math.min(rawDuration, 600) * TARGET_SAMPLE_RATE)), TARGET_SAMPLE_RATE);
			const source = offline.createBufferSource();
			source.buffer = decoded;
			const highpass = offline.createBiquadFilter();
			highpass.type = "highpass";
			highpass.frequency.value = 85;
			highpass.Q.value = .7;
			const presence = offline.createBiquadFilter();
			presence.type = "peaking";
			presence.frequency.value = 2800;
			presence.Q.value = 1.1;
			presence.gain.value = 3;
			const lowpass = offline.createBiquadFilter();
			lowpass.type = "lowpass";
			lowpass.frequency.value = 9500;
			lowpass.Q.value = .7;
			const compressor = offline.createDynamicsCompressor();
			compressor.threshold.value = -20;
			compressor.knee.value = 12;
			compressor.ratio.value = 4;
			compressor.attack.value = .004;
			compressor.release.value = .18;
			source.connect(highpass);
			highpass.connect(presence);
			presence.connect(lowpass);
			lowpass.connect(compressor);
			compressor.connect(offline.destination);
			source.start(0);
			const normalized = normalizeAndFadeMono(trimSilenceMono((await offline.startRendering()).getChannelData(0), TARGET_SAMPLE_RATE), TARGET_SAMPLE_RATE);
			const wavBuffer = encodeMonoWav16(normalized, TARGET_SAMPLE_RATE);
			const wavBlob = new Blob([wavBuffer], { type: "audio/wav" });
			return {
				blob: wavBlob,
				file: new File([wavBlob], `${safeBaseName}_${Date.now()}.wav`, { type: "audio/wav" }),
				mimeType: "audio/wav",
				durationSec: Math.max(1, Math.min(1800, Math.round(normalized.length / TARGET_SAMPLE_RATE))),
				waveformPeaks: extractWaveformPeaksFromSamples(normalized, 44),
				processedWithStudioDsp: true
			};
		} catch {} finally {
			if (decodeCtx && typeof decodeCtx.close === "function") decodeCtx.close().catch(() => {});
		}
	}
	const fallback = inferSafeFallbackAudioMime(inputBlob, inputBlob instanceof File ? inputBlob.name : void 0);
	const measuredDuration = options?.fallbackDurationSec && options.fallbackDurationSec > 0 ? Math.round(options.fallbackDurationSec) : await readAudioElementDurationFallback(inputBlob);
	const fallbackFile = new File([inputBlob], `${safeBaseName}_${Date.now()}.${fallback.ext}`, { type: fallback.mime });
	return {
		blob: fallbackFile,
		file: fallbackFile,
		mimeType: fallback.mime,
		durationSec: Math.max(1, Math.min(1800, measuredDuration)),
		waveformPeaks: buildFallbackPeaks(44),
		processedWithStudioDsp: false
	};
}
// src/components/AudioMessagePlayer.tsx
var DEFAULT_BARS = [
	.3,
	.55,
	.8,
	.45,
	.9,
	.65,
	.4,
	.72,
	.95,
	.5,
	.62,
	.85,
	.38,
	.75,
	.92,
	.58,
	.42,
	.82,
	.68,
	.48,
	.88,
	.56,
	.74,
	.4,
	.84,
	.6,
	.5,
	.78,
	.9,
	.46,
	.66,
	.36
];
var SPEEDS = [
	1,
	1.25,
	1.5,
	2
];
function AudioMessagePlayer({ src, supportAttachment, durationSec, label, waveformPeaks, compact = false, onDarkBubble = false }) {
	const [resolvedUrl, setResolvedUrl] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const [retryCount, setRetryCount] = (0, import_react.useState)(0);
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(false);
	const [currentTime, setCurrentTime] = (0, import_react.useState)(0);
	const [totalDuration, setTotalDuration] = (0, import_react.useState)(durationSec && durationSec > 0 ? durationSec : 0);
	const [speedIdx, setSpeedIdx] = (0, import_react.useState)(0);
	const audioRef = (0, import_react.useRef)(null);
	const bars = (0, import_react.useMemo)(() => {
		if (waveformPeaks && waveformPeaks.length >= 8) return waveformPeaks.slice(0, 44);
		return DEFAULT_BARS;
	}, [waveformPeaks]);
	(0, import_react.useEffect)(() => {
		if (durationSec && durationSec > 0 && totalDuration === 0) setTotalDuration(durationSec);
	}, [durationSec, totalDuration]);
	(0, import_react.useEffect)(() => {
		let active = true;
		setIsPlaying(false);
		setCurrentTime(0);
		const resolveSource = async () => {
			if (supportAttachment) {
				setLoading(true);
				setLoadError(null);
				try {
					const url = await resolveSupportAttachmentAudioUrl(supportAttachment.ticketId, supportAttachment.attachmentId, supportAttachment.mimeType);
					if (active) setResolvedUrl(url);
				} catch (err) {
					if (active) setLoadError(err instanceof Error ? err.message : "تعذّر تحميل الرسالة الصوتية.");
				} finally {
					if (active) setLoading(false);
				}
				return;
			}
			const cleanSrc = (src ?? "").trim();
			if (!cleanSrc) {
				setResolvedUrl("");
				return;
			}
			if (!cleanSrc.startsWith("asset://")) {
				setResolvedUrl(cleanSrc);
				setLoadError(null);
				return;
			}
			setLoading(true);
			setLoadError(null);
			try {
				const url = await resolveAudioAssetUrl(cleanSrc);
				if (active) setResolvedUrl(url);
			} catch (err) {
				if (active) setLoadError(err instanceof Error ? err.message : "تعذّر تحميل الصوت المرفق.");
			} finally {
				if (active) setLoading(false);
			}
		};
		resolveSource();
		return () => {
			active = false;
		};
	}, [
		src,
		supportAttachment?.ticketId,
		supportAttachment?.attachmentId,
		supportAttachment?.mimeType,
		retryCount
	]);
	(0, import_react.useEffect)(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.playbackRate = SPEEDS[speedIdx];
	}, [speedIdx, resolvedUrl]);
	const togglePlay = async () => {
		const audio = audioRef.current;
		if (!audio || !resolvedUrl) return;
		if (isPlaying) {
			audio.pause();
			setIsPlaying(false);
			return;
		}
		try {
			audio.playbackRate = SPEEDS[speedIdx];
			await audio.play();
			setIsPlaying(true);
		} catch {
			setLoadError("تعذّر تشغيل المقطع الصوتي في المتصفح.");
			setIsPlaying(false);
		}
	};
	const handleSeek = (ratio) => {
		const audio = audioRef.current;
		const dur = audio && Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : totalDuration;
		if (!audio || !dur || dur <= 0) return;
		const nextTime = Math.max(0, Math.min(dur, ratio * dur));
		audio.currentTime = nextTime;
		setCurrentTime(nextTime);
	};
	const progressRatio = totalDuration > 0 ? Math.max(0, Math.min(1, currentTime / totalDuration)) : 0;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${onDarkBubble ? "border-white/25 bg-white/10 text-white" : "border-slate-200 bg-[#F4F6FA] text-slate-600 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 shrink-0 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحضير الصوت المعالج..." })]
	});
	if (loadError) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs font-semibold ${onDarkBubble ? "border-white/25 bg-white/10 text-white" : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex items-center gap-1.5 truncate",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate",
				children: loadError
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setRetryCount((c) => c + 1),
			className: "inline-flex shrink-0 cursor-pointer items-center gap-1 underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعادة" })]
		})]
	});
	if (!resolvedUrl) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border transition-colors ${compact ? "px-2.5 py-2" : "px-3 py-2.5"} ${onDarkBubble ? "border-white/25 bg-white/15 text-white" : "border-slate-200/90 bg-[#F4F6FA] text-[#0B1324] dark:border-white/[0.12] dark:bg-[#090E1A] dark:text-[#F1F5F9]"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("audio", {
			ref: audioRef,
			src: resolvedUrl,
			preload: "metadata",
			onLoadedMetadata: (e) => {
				const d = e.currentTarget.duration;
				if (Number.isFinite(d) && d > 0) setTotalDuration(d);
			},
			onTimeUpdate: (e) => {
				setCurrentTime(e.currentTarget.currentTime);
			},
			onEnded: () => {
				setIsPlaying(false);
				setCurrentTime(0);
			},
			onPause: () => setIsPlaying(false),
			onPlay: () => setIsPlaying(true)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void togglePlay(),
				"aria-label": isPlaying ? "إيقاف الصوت مؤقتاً" : "تشغيل الرسالة الصوتية",
				className: `inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full shadow-2xs transition-colors ${onDarkBubble ? "bg-white text-[#1D4ED8] hover:bg-blue-50" : "bg-[#1D4ED8] text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"}`,
				children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-4 w-4 fill-current" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-4 w-4 translate-x-[-1px] fill-current" })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1 space-y-1",
				children: [
					label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-1.5 text-[10px] font-bold opacity-85",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
							className: "h-3 w-3 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: label
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						role: "slider",
						tabIndex: 0,
						"aria-label": "شريط تقديم الصوت",
						"aria-valuemin": 0,
						"aria-valuemax": Math.round(totalDuration),
						"aria-valuenow": Math.round(currentTime),
						onClick: (e) => {
							const rect = e.currentTarget.getBoundingClientRect();
							const ratio = (e.clientX - rect.left) / Math.max(1, rect.width);
							handleSeek(ratio);
						},
						dir: "ltr",
						className: "flex h-7 cursor-pointer items-center gap-[2px]",
						children: bars.map((peak, idx) => {
							const filled = (idx + .5) / bars.length <= progressRatio;
							const heightPct = Math.max(18, Math.round(peak * 100));
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { height: `${heightPct}%` },
								className: `flex-1 rounded-full transition-colors ${filled ? onDarkBubble ? "bg-white" : "bg-[#1D4ED8] dark:bg-[#60A5FA]" : onDarkBubble ? "bg-white/35" : "bg-slate-300 dark:bg-slate-700"}`
							}, idx);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2 text-[10px] font-semibold opacity-80",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono tabular-nums",
							dir: "ltr",
							children: [
								formatAudioDuration(currentTime),
								" / ",
								formatAudioDuration(totalDuration)
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSpeedIdx((i) => (i + 1) % SPEEDS.length),
							title: "تغيير سرعة التشغيل",
							className: `cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${onDarkBubble ? "bg-white/20 text-white hover:bg-white/30" : "bg-slate-200/80 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200"}`,
							children: [SPEEDS[speedIdx], "x"]
						})]
					})
				]
			})]
		})]
	});
}
// src/components/ResolvedImage.tsx
var BUNDLED_LOCAL_COVERS = {
	"/src/assets/images/subject_physics_cover_1796503389628.jpg": new URL("subject_physics_cover_1796503389628-BPrVL6uL.jpg", import.meta.url).href,
	"/src/assets/images/subject_finance_cover_1796503389794.jpg": new URL("subject_finance_cover_1796503389794-CuuIOX1L.jpg", import.meta.url).href,
	"/src/assets/images/subject_arabic_cover_1796503390032.jpg": new URL("subject_arabic_cover_1796503390032-C_ZdjbFI.jpg", import.meta.url).href,
	"/src/assets/images/subject_history_cover_1796503390630.jpg": new URL("subject_history_cover_1796503390630-D3j8ALEC.jpg", import.meta.url).href,
	"/src/assets/images/subject_english_cover_1796503390154.jpg": new URL("subject_english_cover_1796503390154-BThmEsL7.jpg", import.meta.url).href
};
function ResolvedImage({ src, alt, className = "", variant = "cover", onClick }) {
	const rawTrimmed = (src ?? "").trim();
	const bundledLocal = BUNDLED_LOCAL_COVERS[rawTrimmed] ?? "";
	const isAsset = !bundledLocal && Boolean(extractMediaAssetId(rawTrimmed));
	const normalizedSrc = bundledLocal ? bundledLocal : isAsset ? rawTrimmed : normalizeExternalImageUrl(rawTrimmed);
	const [resolvedUrl, setResolvedUrl] = (0, import_react.useState)(isAsset ? "" : normalizedSrc);
	const [loading, setLoading] = (0, import_react.useState)(isAsset);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [retryNonce, setRetryNonce] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let active = true;
		if (!normalizedSrc) {
			setResolvedUrl("");
			setLoading(false);
			setFailed(false);
			return;
		}
		if (!extractMediaAssetId(normalizedSrc)) {
			setResolvedUrl(normalizedSrc);
			setLoading(false);
			setFailed(false);
			return;
		}
		setResolvedUrl("");
		setLoading(true);
		setFailed(false);
		resolveMediaAssetUrl(normalizedSrc).then((url) => {
			if (!active) return;
			if (!url) setFailed(true);
			else setResolvedUrl(url);
			setLoading(false);
		}).catch(() => {
			if (!active) return;
			setFailed(true);
			setLoading(false);
		});
		return () => {
			active = false;
		};
	}, [normalizedSrc, retryNonce]);
	if (!normalizedSrc) return null;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `flex min-h-[120px] items-center justify-center rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-100 to-slate-200/70 dark:border-white/[0.08] dark:from-[#0B1120] dark:to-[#111827] ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-2 text-xs text-slate-500 dark:text-slate-400",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل الصورة..." })]
		})
	});
	if (failed || !resolvedUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex min-h-[110px] flex-col items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-100 to-slate-200/60 px-4 py-5 text-center text-xs text-slate-600 dark:border-white/[0.08] dark:from-[#0B1120] dark:to-[#111827] dark:text-slate-400 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageOff, {
				className: "h-5 w-5 text-slate-400 dark:text-slate-500",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعذر عرض هذه الصورة حالياً" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: (e) => {
					e.stopPropagation();
					if (isAsset) invalidateMediaAssetCache(normalizedSrc);
					setRetryNonce((n) => n + 1);
				},
				className: "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:bg-[#1E293B]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCw, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعادة المحاولة" })]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: resolvedUrl,
		alt,
		referrerPolicy: "no-referrer",
		onClick,
		onError: () => setFailed(true),
		className: `${variant === "diagram" ? "bg-white p-1.5 shadow-xs" : ""} ${className}`.trim(),
		loading: "lazy",
		decoding: "async"
	}, `${normalizedSrc}-${retryNonce}`);
}
// src/components/ForumAttachmentsView.tsx
function ForumDocumentTile({ attachment }) {
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const ext = attachment.fileName.split(".").pop()?.toLowerCase() ?? "";
	const isSheet = ext === "xls" || ext === "xlsx" || ext === "csv";
	const isArchive = ext === "zip" || ext === "rar";
	const handleDownload = async () => {
		if (downloading) return;
		setDownloading(true);
		setFailed(false);
		try {
			await downloadForumMediaAttachment(attachment);
		} catch {
			setFailed(true);
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void handleDownload(),
		disabled: downloading,
		className: "flex w-full max-w-md cursor-pointer items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 py-2 text-right text-xs text-[#0B1324] transition-colors hover:bg-[#EAEFF6] disabled:opacity-60 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-[#1D4ED8] dark:bg-blue-500/15 dark:text-[#60A5FA]",
				children: isArchive ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileArchive, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}) : isSheet ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileSpreadsheet, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-semibold",
					dir: "auto",
					children: attachment.fileName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-mono text-[10px] text-slate-500 tabular-nums dark:text-slate-400",
					children: failed ? "تعذر التحميل، اضغط للمحاولة مرة أخرى" : formatSupportFileSize(attachment.byteSize)
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
			children: [downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تحميل" })]
		})]
	});
}
function ForumAttachmentsView({ attachments, onZoomImage }) {
	if (!attachments || attachments.length === 0) return null;
	const images = attachments.filter((att) => att.isImage);
	const documents = attachments.filter((att) => !att.isImage);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-3 space-y-2.5",
		children: [images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2.5",
			children: images.map((att) => {
				const assetSrc = `asset://${att.attachmentId}`;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "group relative overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FA] dark:border-white/[0.1] dark:bg-[#060A14]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onZoomImage(assetSrc),
						className: "block cursor-zoom-in",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
							src: assetSrc,
							alt: att.fileName,
							className: "max-h-64 w-auto object-contain"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onZoomImage(assetSrc),
						"aria-label": `تكبير ${att.fileName}`,
						className: "absolute bottom-2 left-2 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-950/75 px-2 py-1 text-[10px] font-bold text-white opacity-90 backdrop-blur-xs hover:opacity-100",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تكبير" })]
					})]
				}, att.attachmentId);
			})
		}), documents.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-2",
			children: documents.map((att) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumDocumentTile, { attachment: att }, att.attachmentId))
		})]
	});
}
// src/components/VoiceRecorderControl.tsx
function VoiceRecorderControl({ value, onChange, disabled = false, compact = false, maxSeconds = 300, title = "تسجيل رسالة صوتية (الإدارة والمشرفون فقط)" }) {
	const [isRecording, setIsRecording] = (0, import_react.useState)(false);
	const [processing, setProcessing] = (0, import_react.useState)(false);
	const [elapsedSec, setElapsedSec] = (0, import_react.useState)(0);
	const [meterBars, setMeterBars] = (0, import_react.useState)([
		.2,
		.25,
		.3,
		.22,
		.35,
		.28,
		.24,
		.3,
		.22,
		.25,
		.2,
		.26
	]);
	const [error, setError] = (0, import_react.useState)(null);
	const [previewObjectUrl, setPreviewObjectUrl] = (0, import_react.useState)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const mediaStreamRef = (0, import_react.useRef)(null);
	const chunksRef = (0, import_react.useRef)([]);
	const elapsedRef = (0, import_react.useRef)(0);
	const timerRef = (0, import_react.useRef)(null);
	const rafRef = (0, import_react.useRef)(null);
	const audioCtxRef = (0, import_react.useRef)(null);
	const cancelledRef = (0, import_react.useRef)(false);
	const fileInputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!value) {
			setPreviewObjectUrl((prev) => {
				if (prev) URL.revokeObjectURL(prev);
				return null;
			});
			return;
		}
		const nextUrl = URL.createObjectURL(value.blob);
		setPreviewObjectUrl((prev) => {
			if (prev) URL.revokeObjectURL(prev);
			return nextUrl;
		});
		return () => {
			URL.revokeObjectURL(nextUrl);
		};
	}, [value]);
	const stopHardwareAndMeters = () => {
		if (timerRef.current !== null) {
			window.clearInterval(timerRef.current);
			timerRef.current = null;
		}
		if (rafRef.current !== null) {
			window.cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
		}
		if (audioCtxRef.current) {
			audioCtxRef.current.close().catch(() => {});
			audioCtxRef.current = null;
		}
		if (mediaStreamRef.current) {
			mediaStreamRef.current.getTracks().forEach((t) => t.stop());
			mediaStreamRef.current = null;
		}
	};
	(0, import_react.useEffect)(() => {
		return () => {
			cancelledRef.current = true;
			try {
				if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
			} catch {}
			stopHardwareAndMeters();
		};
	}, []);
	const finishRecordingAndProcess = async (rawBlob, measuredDurationSec) => {
		setProcessing(true);
		setError(null);
		try {
			onChange(await processVoiceAudioBlob(rawBlob, {
				baseName: "staff_voice",
				fallbackDurationSec: measuredDurationSec
			}));
		} catch (err) {
			setError(err instanceof Error ? err.message : "تعذرت معالجة المقطع الصوتي؛ حاول مرة أخرى.");
		} finally {
			setProcessing(false);
		}
	};
	const handleStartRecording = async () => {
		if (disabled || isRecording || processing) return;
		setError(null);
		if (typeof navigator === "undefined" || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function" || typeof MediaRecorder === "undefined") {
			setError("متصفحك الحالي لا يدعم التسجيل المباشر من الميكروفون؛ يمكنك رفع ملف صوتي جاهز.");
			return;
		}
		try {
			const stream = await navigator.mediaDevices.getUserMedia({ audio: {
				echoCancellation: true,
				noiseSuppression: true,
				autoGainControl: true
			} });
			mediaStreamRef.current = stream;
			chunksRef.current = [];
			cancelledRef.current = false;
			elapsedRef.current = 0;
			setElapsedSec(0);
			const mimeType = getSupportedRecorderMimeType();
			const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
			mediaRecorderRef.current = recorder;
			recorder.ondataavailable = (ev) => {
				if (ev.data && ev.data.size > 0) chunksRef.current.push(ev.data);
			};
			recorder.onstop = () => {
				stopHardwareAndMeters();
				setIsRecording(false);
				if (cancelledRef.current) {
					chunksRef.current = [];
					return;
				}
				const blobType = recorder.mimeType || mimeType || "audio/webm";
				const rawBlob = new Blob(chunksRef.current, { type: blobType });
				chunksRef.current = [];
				finishRecordingAndProcess(rawBlob, Math.max(1, elapsedRef.current));
			};
			const WinCtx = window;
			const AudioCtx = WinCtx.AudioContext ?? WinCtx.webkitAudioContext;
			if (AudioCtx) try {
				const ctx = new AudioCtx();
				audioCtxRef.current = ctx;
				const srcNode = ctx.createMediaStreamSource(stream);
				const analyser = ctx.createAnalyser();
				analyser.fftSize = 64;
				srcNode.connect(analyser);
				const bins = new Uint8Array(analyser.frequencyBinCount);
				const tickMeter = () => {
					if (!audioCtxRef.current) return;
					analyser.getByteFrequencyData(bins);
					const nextBars = [];
					for (let i = 0; i < 12; i++) {
						const val = bins[i % bins.length] ?? 0;
						nextBars.push(Math.max(.14, Math.min(1, val / 210)));
					}
					setMeterBars(nextBars);
					rafRef.current = window.requestAnimationFrame(tickMeter);
				};
				rafRef.current = window.requestAnimationFrame(tickMeter);
			} catch {}
			recorder.start(250);
			setIsRecording(true);
			timerRef.current = window.setInterval(() => {
				elapsedRef.current += 1;
				setElapsedSec(elapsedRef.current);
				if (elapsedRef.current >= maxSeconds) handleStopRecording();
			}, 1e3);
		} catch {
			stopHardwareAndMeters();
			setIsRecording(false);
			setError("تعذّر الوصول للميكروفون. تأكد من السماح بإذن الميكروفون في المتصفح.");
		}
	};
	const handleStopRecording = () => {
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
			cancelledRef.current = false;
			mediaRecorderRef.current.stop();
		}
	};
	const handleCancelRecording = () => {
		cancelledRef.current = true;
		if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
		else {
			stopHardwareAndMeters();
			setIsRecording(false);
		}
		setElapsedSec(0);
	};
	const handlePickAudioFile = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		setError(null);
		await finishRecordingAndProcess(file, 1);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `rounded-xl border border-slate-200/90 bg-[#F4F6FA] dark:border-white/[0.1] dark:bg-[#060A14] ${compact ? "p-2.5" : "p-3.5"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: fileInputRef,
				type: "file",
				accept: ".wav,.mp3,.m4a,.ogg,.webm,audio/wav,audio/mpeg,audio/mp4,audio/ogg,audio/webm",
				onChange: (e) => void handlePickAudioFile(e),
				className: "sr-only"
			}),
			!isRecording && !processing && !value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioLines, {
						className: "h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled,
						onClick: () => void handleStartRecording(),
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بدء تسجيل صوتي" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled,
						onClick: () => fileInputRef.current?.click(),
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-200 dark:hover:bg-[#111B33]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رفع ومعالجة ملف صوت" })]
					})]
				})]
			}),
			isRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "inline-flex h-3 w-3 rounded-full bg-rose-500 motion-safe:animate-ping" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs font-extrabold text-rose-600 tabular-nums dark:text-rose-400",
							children: [
								formatAudioDuration(elapsedSec),
								" / ",
								formatAudioDuration(maxSeconds)
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-6 items-center gap-1",
							"aria-hidden": "true",
							children: meterBars.map((level, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								style: { height: `${Math.round(level * 22)}px` },
								className: "w-1 rounded-full bg-[#1D4ED8] transition-all duration-75 dark:bg-[#60A5FA]"
							}, idx))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCancelRecording,
						className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-300",
						children: "إلغاء"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleStopRecording,
						className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 text-xs font-bold text-white hover:bg-rose-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "h-3.5 w-3.5 fill-current" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إيقاف ومعالجة الصوت" })]
					})]
				})]
			}),
			processing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-center gap-2 py-2 text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تصفية الضوضاء وتحسين نقاء الصوت وضبط المستوى..." })]
			}),
			!isRecording && !processing && value && previewObjectUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-400",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: value.processedWithStudioDsp ? "رسالة صوتية جاهزة بعد المعالجة وتنقية الضوضاء" : "رسالة صوتية جاهزة للإرسال" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[10px] opacity-75 tabular-nums",
								children: [
									"(",
									Math.max(1, Math.round(value.blob.size / 1024)),
									" KB)"
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled,
						onClick: () => onChange(null),
						className: "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/30 px-2.5 py-1 text-[11px] font-bold text-rose-600 hover:bg-rose-500/10 disabled:opacity-50 dark:text-rose-400",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف الصوت" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
					src: previewObjectUrl,
					durationSec: value.durationSec,
					waveformPeaks: value.waveformPeaks,
					compact: true,
					label: "معاينة التسجيل الصوتي المعالج"
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-2 text-xs font-bold text-rose-600 dark:text-rose-400",
				children: error
			})
		]
	});
}
// src/components/StudentForumSection.tsx
var POST_TYPE_META = {
	discussion: {
		label: "مناقشة عامة",
		shortLabel: "مناقشة",
		hint: "طرح فكرة أو استفسار مفتوح للنقاش بين الطلبة"
	},
	mcq: {
		label: "سؤال اختيار من متعدد",
		shortLabel: "اختيار من متعدد",
		hint: "أضف من 2 إلى 6 خيارات وتفاعل مع تصويت وإجابات زملائك"
	},
	tf: {
		label: "سؤال صح أم خطأ",
		shortLabel: "صح أم خطأ",
		hint: "عبارة علمية يختبر فيها الطلبة صحتها مع التفسير"
	},
	essay: {
		label: "سؤال مقالي / مسألة",
		shortLabel: "مقالي ومسائل",
		hint: "مسألة بالخطوات أو سؤال مقالي مع إمكانية إرفاق نموذج حل مخفي"
	}
};
var ARABIC_OPTION_LETTERS = [
	"أ",
	"ب",
	"ج",
	"د",
	"هـ",
	"و"
];
function formatForumTime(ms) {
	if (!ms) return "الآن";
	try {
		return new Date(ms).toLocaleString("ar-EG", {
			dateStyle: "medium",
			timeStyle: "short"
		});
	} catch {
		return "الآن";
	}
}
function StudentForumSection({ posts, forumOpen, forumRequireApproval = false, forumLockReason = "", subjectOptions, user, studentProfile, isStaff, accountRestriction, onOpenAccount, onOpenAdminForum }) {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [subjectFilter, setSubjectFilter] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [composerOpen, setComposerOpen] = (0, import_react.useState)(false);
	const [postType, setPostType] = (0, import_react.useState)("discussion");
	const [subjectTag, setSubjectTag] = (0, import_react.useState)("مناقشة عامة");
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [postAttachments, setPostAttachments] = (0, import_react.useState)([]);
	const [postAudio, setPostAudio] = (0, import_react.useState)(null);
	const [imageUrlMode, setImageUrlMode] = (0, import_react.useState)(false);
	const [imageUrlDraft, setImageUrlDraft] = (0, import_react.useState)("");
	const [uploadingPostImg, setUploadingPostImg] = (0, import_react.useState)(false);
	const [draggingPostUpload, setDraggingPostUpload] = (0, import_react.useState)(false);
	const [mcqOptions, setMcqOptions] = (0, import_react.useState)([
		"",
		"",
		"",
		""
	]);
	const [correctIndex, setCorrectIndex] = (0, import_react.useState)(-1);
	const [modelAnswer, setModelAnswer] = (0, import_react.useState)("");
	const [postErrors, setPostErrors] = (0, import_react.useState)([]);
	const [postNotice, setPostNotice] = (0, import_react.useState)(null);
	const [submittingPost, setSubmittingPost] = (0, import_react.useState)(false);
	const [expandedPostId, setExpandedPostId] = (0, import_react.useState)(null);
	const [replies, setReplies] = (0, import_react.useState)([]);
	const [repliesLoading, setRepliesLoading] = (0, import_react.useState)(false);
	const [pollVotes, setPollVotes] = (0, import_react.useState)([]);
	const [localPollAnswers, setLocalPollAnswers] = (0, import_react.useState)({});
	const [revealedModels, setRevealedModels] = (0, import_react.useState)({});
	const [votingPostId, setVotingPostId] = (0, import_react.useState)(null);
	const [replyBody, setReplyBody] = (0, import_react.useState)("");
	const [replyImageUrl, setReplyImageUrl] = (0, import_react.useState)("");
	const [replyAttachments, setReplyAttachments] = (0, import_react.useState)([]);
	const [replyAudio, setReplyAudio] = (0, import_react.useState)(null);
	const [uploadingReplyImg, setUploadingReplyImg] = (0, import_react.useState)(false);
	const [draggingReplyUpload, setDraggingReplyUpload] = (0, import_react.useState)(false);
	const [sendingReply, setSendingReply] = (0, import_react.useState)(false);
	const [replyError, setReplyError] = (0, import_react.useState)(null);
	const [busyPostId, setBusyPostId] = (0, import_react.useState)(null);
	const [busyReplyId, setBusyReplyId] = (0, import_react.useState)(null);
	const [zoomedSrc, setZoomedSrc] = (0, import_react.useState)(null);
	const hasAutoExpandedRef = (0, import_react.useRef)(false);
	const canParticipate = Boolean(user && (isStaff || forumOpen && !accountRestriction.restricted));
	const visiblePosts = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return posts.filter((post) => {
			const isOwnPost = Boolean(user && post.authorUid === user.uid);
			if (post.isHidden && !isStaff && !isOwnPost) return false;
			if (typeFilter !== "all" && post.postType !== typeFilter) return false;
			if (subjectFilter !== "all" && post.subjectTag !== subjectFilter) return false;
			if (statusFilter === "pinned" && !post.isPinned) return false;
			if (statusFilter === "resolved" && !post.isResolved) return false;
			if (statusFilter === "unanswered" && post.replyCount > 0) return false;
			if (q) {
				if (![
					post.title,
					post.body,
					post.subjectTag,
					post.authorName,
					post.lastReplyText ?? ""
				].join(" ").toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		posts,
		isStaff,
		user,
		typeFilter,
		subjectFilter,
		statusFilter,
		searchQuery
	]);
	(0, import_react.useEffect)(() => {
		if (expandedPostId && !posts.some((p) => p.id === expandedPostId)) {
			setExpandedPostId(null);
			return;
		}
		if (!hasAutoExpandedRef.current && !expandedPostId && visiblePosts.length > 0) {
			const preferred = visiblePosts.find((p) => p.isPinned) ?? visiblePosts.find((p) => p.replyCount > 0) ?? visiblePosts[0];
			if (preferred) {
				hasAutoExpandedRef.current = true;
				setExpandedPostId(preferred.id);
			}
		}
	}, [
		visiblePosts,
		expandedPostId,
		posts
	]);
	(0, import_react.useEffect)(() => {
		if (!expandedPostId) {
			setReplies([]);
			setPollVotes([]);
			setRepliesLoading(false);
			return;
		}
		setRepliesLoading(true);
		setReplyError(null);
		const repliesPath = `forum_posts/${expandedPostId}/replies`;
		const repliesQuery = isStaff ? query(collection(db, "forum_posts", expandedPostId, "replies"), limit(200)) : query(collection(db, "forum_posts", expandedPostId, "replies"), where("isHidden", "==", false), limit(200));
		const unsubReplies = onSnapshot(repliesQuery, (snap) => {
			const rows = snap.docs.map((d) => {
				const data = d.data();
				return {
					id: d.id,
					postId: String(data.postId ?? expandedPostId),
					authorUid: String(data.authorUid ?? ""),
					authorName: String(data.authorName ?? "مستخدم"),
					authorRole: data.authorRole === "staff" ? "staff" : "student",
					authorGrade: typeof data.authorGrade === "string" ? data.authorGrade : "",
					body: String(data.body ?? ""),
					imageUrl: typeof data.imageUrl === "string" && data.imageUrl ? data.imageUrl : void 0,
					audioUrl: typeof data.audioUrl === "string" && data.audioUrl ? data.audioUrl : void 0,
					audioDurationSec: typeof data.audioDurationSec === "number" && data.audioDurationSec > 0 ? data.audioDurationSec : void 0,
					attachments: sanitizeSupportAttachmentRefs(data.attachments),
					isHidden: Boolean(data.isHidden),
					createdAtMs: typeof data.createdAt?.toMillis === "function" ? data.createdAt.toMillis() : void 0
				};
			}).filter((r) => isStaff || !r.isHidden);
			rows.sort((a, b) => (a.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (b.createdAtMs ?? Number.MAX_SAFE_INTEGER));
			setReplies(rows);
			setRepliesLoading(false);
		}, (error) => {
			setRepliesLoading(false);
			handleFirestoreError(error, OperationType.LIST, repliesPath);
		});
		const votesPath = `forum_posts/${expandedPostId}/poll_votes`;
		const unsubVotes = onSnapshot(query(collection(db, "forum_posts", expandedPostId, "poll_votes"), limit(300)), (snap) => {
			const rows = snap.docs.map((d) => {
				const data = d.data();
				return {
					uid: String(data.uid ?? d.id),
					postId: String(data.postId ?? expandedPostId),
					optionIndex: Number(data.optionIndex ?? 0),
					createdAtMs: typeof data.createdAt?.toMillis === "function" ? data.createdAt.toMillis() : void 0
				};
			});
			setPollVotes(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, votesPath);
		});
		return () => {
			unsubReplies();
			unsubVotes();
		};
	}, [expandedPostId, isStaff]);
	const effectiveAuthorName = studentProfile?.displayName?.trim() || user?.displayName?.trim() || (isStaff ? "إدارة المنصة" : "طالب");
	const effectiveAuthorGrade = isStaff ? "إدارة المنصة" : studentProfile?.grade?.trim() || "طالب بالمنصة";
	const uploadForumFilesBatch = async (files, target) => {
		if (files.length === 0) return;
		if (!user) {
			onOpenAccount();
			return;
		}
		const current = target === "post" ? postAttachments : replyAttachments;
		const remainingSlots = SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage - current.length;
		if (remainingSlots <= 0) {
			const msg = `الحد الأقصى للمرفقات هو ${SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage} صور أو ملفات.`;
			if (target === "post") setPostErrors([msg]);
			else setReplyError(msg);
			return;
		}
		const candidates = files.slice(0, remainingSlots);
		if (target === "post") {
			setUploadingPostImg(true);
			setPostErrors([]);
		} else {
			setUploadingReplyImg(true);
			setReplyError(null);
		}
		const newlyUploaded = [];
		const errs = [];
		for (const file of candidates) {
			const check = validateSupportFileCandidate({
				fileName: file.name,
				mimeType: file.type,
				byteSize: file.size
			}, { allowStaffAudio: false });
			if (!check.valid) {
				errs.push(`${file.name}: ${check.error}`);
				continue;
			}
			try {
				const ref = await uploadForumAttachmentAsset({
					file,
					ownerUid: user.uid
				});
				newlyUploaded.push(ref);
			} catch (err) {
				errs.push(`${file.name}: ${err instanceof Error ? err.message : "تعذّر رفع الملف المرفق."}`);
			}
		}
		if (target === "post") {
			if (newlyUploaded.length > 0) setPostAttachments((prev) => [...prev, ...newlyUploaded]);
			if (errs.length > 0) setPostErrors(errs);
			setUploadingPostImg(false);
		} else {
			if (newlyUploaded.length > 0) setReplyAttachments((prev) => [...prev, ...newlyUploaded]);
			if (errs.length > 0) setReplyError(errs.join(" · "));
			setUploadingReplyImg(false);
		}
	};
	const handleUploadPostFiles = async (e) => {
		const picked = Array.from(e.target.files ?? []);
		e.target.value = "";
		await uploadForumFilesBatch(picked, "post");
	};
	const handleApplyPostImageUrl = () => {
		const normalized = normalizeExternalImageUrl(imageUrlDraft);
		if (!normalized) {
			setPostErrors(["يرجى إدخال رابط صورة آمن يبدأ بـ https:// أو رابط Google Drive صالح."]);
			return;
		}
		setPostErrors([]);
		setImageUrl(normalized);
		setImageUrlDraft("");
		setImageUrlMode(false);
	};
	const handleUploadReplyFiles = async (e) => {
		const picked = Array.from(e.target.files ?? []);
		e.target.value = "";
		await uploadForumFilesBatch(picked, "reply");
	};
	const handlePasteForumFiles = (e, target) => {
		const items = Array.from(e.clipboardData?.items ?? []);
		const pasted = [];
		for (const item of items) if (item.kind === "file") {
			const blob = item.getAsFile();
			if (blob) {
				const ext = blob.type.split("/")[1]?.replace("jpeg", "jpg") || "png";
				pasted.push(blob.name ? blob : new File([blob], `forum_clip_${Date.now()}.${ext}`, { type: blob.type || "image/png" }));
			}
		}
		if (pasted.length > 0) {
			e.preventDefault();
			uploadForumFilesBatch(pasted, target);
		}
	};
	const handleDropForumFiles = (e, target) => {
		e.preventDefault();
		e.stopPropagation();
		if (target === "post") setDraggingPostUpload(false);
		else setDraggingReplyUpload(false);
		const dropped = Array.from(e.dataTransfer?.files ?? []);
		if (dropped.length > 0) uploadForumFilesBatch(dropped, target);
	};
	const handleCreatePost = async (e) => {
		e.preventDefault();
		setPostErrors([]);
		setPostNotice(null);
		if (!user) {
			onOpenAccount();
			return;
		}
		if (!isStaff && !forumOpen) {
			setPostErrors(["المنتدى مغلق حالياً من قِبل الإدارة ولا يمكن نشر مشاركات جديدة."]);
			return;
		}
		if (!isStaff && accountRestriction.restricted) {
			setPostErrors([accountRestriction.message || "حسابك مقيد ولا يمكنه النشر في المنتدى حالياً."]);
			return;
		}
		const preValidation = validateForumPostInput({
			postType,
			subjectTag,
			title,
			body,
			imageUrl,
			...postAttachments.length > 0 ? { attachments: postAttachments } : {},
			...postType === "mcq" ? {
				options: mcqOptions,
				correctIndex
			} : postType === "tf" ? {
				options: ["صح", "خطأ"],
				correctIndex
			} : {},
			...modelAnswer.trim() ? { modelAnswer } : {}
		}, { allowAudio: isStaff });
		if (!preValidation.valid) {
			setPostErrors(preValidation.errors);
			return;
		}
		setSubmittingPost(true);
		const postId = generateValidForumPostId();
		try {
			let uploadedAudioUrl = "";
			if (isStaff && postAudio) uploadedAudioUrl = await uploadAudioAssetUnlimited({
				file: postAudio.file,
				fileName: postAudio.file.name,
				ownerUid: user.uid,
				visibility: "forum"
			});
			const validation = validateForumPostInput({
				...preValidation.sanitized,
				...uploadedAudioUrl ? { audioUrl: uploadedAudioUrl } : {},
				...isStaff && postAudio ? { audioDurationSec: postAudio.durationSec } : {}
			}, { allowAudio: isStaff });
			if (!validation.valid) {
				setPostErrors(validation.errors);
				return;
			}
			const requiresReview = !isStaff && forumRequireApproval;
			await setDoc(doc(db, "forum_posts", postId), {
				...validation.sanitized,
				authorUid: user.uid,
				authorName: effectiveAuthorName.slice(0, 100),
				authorRole: isStaff ? "staff" : "student",
				authorGrade: effectiveAuthorGrade.slice(0, 100),
				moderationStatus: requiresReview ? "pending" : "approved",
				isPinned: false,
				isLocked: false,
				isHidden: requiresReview,
				isResolved: false,
				replyCount: 0,
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			setTitle("");
			setBody("");
			setImageUrl("");
			setPostAttachments([]);
			setPostAudio(null);
			setMcqOptions([
				"",
				"",
				"",
				""
			]);
			setCorrectIndex(-1);
			setModelAnswer("");
			setComposerOpen(false);
			hasAutoExpandedRef.current = true;
			setExpandedPostId(postId);
			setPostNotice(requiresReview ? "تم استلام سؤالك بنجاح وهو بانتظار مراجعة الإدارة والمشرفين؛ سيظهر لجميع الطلبة للإجابة عليه فور الاعتماد." : "تم نشر مشاركتك في المنتدى وظهر الآن لجميع الطلبة.");
		} catch (err) {
			setPostErrors([err instanceof Error ? `تعذّر نشر المشاركة: ${err.message}` : "تعذّر نشر المشاركة في المنتدى."]);
		} finally {
			setSubmittingPost(false);
		}
	};
	const handleSelectOption = async (post, optionIdx) => {
		if (!(!post.isHidden && (!post.moderationStatus || post.moderationStatus === "approved")) && !isStaff) return;
		setLocalPollAnswers((prev) => ({
			...prev,
			[post.id]: optionIdx
		}));
		if (!user) return;
		if (!isStaff && (!forumOpen || post.isLocked || accountRestriction.restricted)) return;
		setVotingPostId(post.id);
		try {
			await setDoc(doc(db, "forum_posts", post.id, "poll_votes", user.uid), {
				postId: post.id,
				uid: user.uid,
				optionIndex: optionIdx,
				createdAt: serverTimestamp()
			});
		} catch {} finally {
			setVotingPostId(null);
		}
	};
	const handleSubmitReply = async (e, post) => {
		e.preventDefault();
		setReplyError(null);
		if (!user) {
			onOpenAccount();
			return;
		}
		if (!isStaff && !forumOpen) {
			setReplyError("المنتدى مغلق حالياً من قِبل الإدارة.");
			return;
		}
		const isApprovedPublic = !post.isHidden && (!post.moderationStatus || post.moderationStatus === "approved");
		if (!isStaff && !isApprovedPublic) {
			setReplyError("هذا السؤال بانتظار اعتماد المشرفين ولا يمكن الرد عليه قبل النشر.");
			return;
		}
		if (!isStaff && post.isLocked) {
			setReplyError("تم قفل الردود على هذا الموضوع من الإدارة.");
			return;
		}
		if (!isStaff && accountRestriction.restricted) {
			setReplyError(accountRestriction.message || "حسابك مقيد حالياً ولا يمكنه إرسال ردود.");
			return;
		}
		if (!replyBody.trim() && !replyImageUrl && replyAttachments.length === 0 && !(isStaff && replyAudio)) {
			setReplyError("يرجى كتابة ردك أو إرفاق صورة أو ملف أولاً.");
			return;
		}
		setSendingReply(true);
		const replyId = generateValidForumReplyId();
		try {
			let uploadedAudioUrl = "";
			if (isStaff && replyAudio) uploadedAudioUrl = await uploadAudioAssetUnlimited({
				file: replyAudio.file,
				fileName: replyAudio.file.name,
				ownerUid: user.uid,
				visibility: "forum"
			});
			const check = validateForumReplyInput({
				body: replyBody,
				imageUrl: replyImageUrl,
				...replyAttachments.length > 0 ? { attachments: replyAttachments } : {},
				...uploadedAudioUrl ? { audioUrl: uploadedAudioUrl } : {},
				...isStaff && replyAudio ? { audioDurationSec: replyAudio.durationSec } : {}
			}, { allowAudio: isStaff });
			if (!check.valid) {
				setReplyError(check.error || "يرجى كتابة الرد أولاً.");
				return;
			}
			const previewText = (check.sanitizedBody || (check.sanitizedAudioUrl ? "رسالة صوتية من الإدارة" : check.sanitizedAttachments.length > 0 ? `مرفق: ${check.sanitizedAttachments[0].fileName}` : "مرفق صورة توضيحية")).slice(0, 300);
			const batch = writeBatch(db);
			batch.set(doc(db, "forum_posts", post.id, "replies", replyId), {
				postId: post.id,
				authorUid: user.uid,
				authorName: effectiveAuthorName.slice(0, 100),
				authorRole: isStaff ? "staff" : "student",
				authorGrade: effectiveAuthorGrade.slice(0, 100),
				body: check.sanitizedBody,
				...check.sanitizedImageUrl ? { imageUrl: check.sanitizedImageUrl } : {},
				...check.sanitizedAttachments.length > 0 ? { attachments: check.sanitizedAttachments } : {},
				...check.sanitizedAudioUrl ? { audioUrl: check.sanitizedAudioUrl } : {},
				...typeof check.sanitizedAudioDurationSec === "number" ? { audioDurationSec: check.sanitizedAudioDurationSec } : {},
				isHidden: false,
				createdAt: serverTimestamp()
			});
			batch.update(doc(db, "forum_posts", post.id), {
				replyCount: (post.replyCount ?? 0) + 1,
				lastReplyText: previewText,
				lastReplyAuthor: effectiveAuthorName.slice(0, 100),
				updatedAt: serverTimestamp()
			});
			await batch.commit();
			setReplyBody("");
			setReplyImageUrl("");
			setReplyAttachments([]);
			setReplyAudio(null);
			hasAutoExpandedRef.current = true;
			setExpandedPostId(post.id);
		} catch (err) {
			setReplyError(err instanceof Error ? `تعذّر إرسال الرد: ${err.message}` : "تعذّر إرسال الرد الآن.");
		} finally {
			setSendingReply(false);
		}
	};
	const handleToggleAcceptReply = async (post, replyId) => {
		if (!user) return;
		const isAuthor = post.authorUid === user.uid;
		if (!isStaff && !isAuthor) return;
		setBusyPostId(post.id);
		try {
			const nextAccepted = post.acceptedReplyId === replyId ? "" : replyId;
			await updateDoc(doc(db, "forum_posts", post.id), {
				acceptedReplyId: nextAccepted,
				isResolved: Boolean(nextAccepted),
				updatedAt: serverTimestamp()
			});
		} catch (err) {
			setReplyError(err instanceof Error ? err.message : "تعذّر تحديث اعتماد الحل.");
		} finally {
			setBusyPostId(null);
		}
	};
	const handleStaffToggleField = async (post, patch) => {
		if (!isStaff) return;
		setBusyPostId(post.id);
		setPostErrors([]);
		try {
			await updateDoc(doc(db, "forum_posts", post.id), {
				...patch,
				updatedAt: serverTimestamp()
			});
			if (typeof patch.isHidden === "boolean") setPostNotice(patch.isHidden ? `تم إخفاء "${post.title}" عن الطلبة.` : `تم إظهار "${post.title}" لجميع الطلبة.`);
		} catch (err) {
			setPostErrors([err instanceof Error ? `تعذّر تحديث المشاركة: ${err.message}` : "تعذّر تنفيذ الإجراء."]);
		} finally {
			setBusyPostId(null);
		}
	};
	const handleToggleReplyHidden = async (post, reply) => {
		if (!isStaff) return;
		setBusyReplyId(reply.id);
		setReplyError(null);
		try {
			await updateDoc(doc(db, "forum_posts", post.id, "replies", reply.id), { isHidden: !reply.isHidden });
		} catch (err) {
			setReplyError(err instanceof Error ? `تعذّر تحديث ظهور الرسالة: ${err.message}` : "تعذّر إخفاء أو إظهار الرد.");
		} finally {
			setBusyReplyId(null);
		}
	};
	const handleDeletePost = async (post) => {
		if (!user) return;
		if (!isStaff && (post.authorUid !== user.uid || post.replyCount > 0)) return;
		setBusyPostId(post.id);
		try {
			await deleteDoc(doc(db, "forum_posts", post.id));
			if (expandedPostId === post.id) setExpandedPostId(null);
		} catch (err) {
			setPostErrors([err instanceof Error ? `تعذّر حذف الموضوع: ${err.message}` : "تعذّر حذف الموضوع."]);
		} finally {
			setBusyPostId(null);
		}
	};
	const handleDeleteReply = async (post, reply) => {
		if (!isStaff) return;
		setBusyPostId(post.id);
		try {
			const batch = writeBatch(db);
			batch.delete(doc(db, "forum_posts", post.id, "replies", reply.id));
			batch.update(doc(db, "forum_posts", post.id), {
				replyCount: Math.max(0, (post.replyCount ?? 1) - 1),
				updatedAt: serverTimestamp()
			});
			await batch.commit();
		} catch (err) {
			setReplyError(err instanceof Error ? err.message : "تعذّر حذف الرد.");
		} finally {
			setBusyPostId(null);
		}
	};
	const totalRepliesCount = (0, import_react.useMemo)(() => posts.reduce((acc, p) => acc + (p.isHidden && !isStaff ? 0 : p.replyCount || 0), 0), [posts, isStaff]);
	const uniqueSubjects = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set(["مناقشة عامة", ...subjectOptions]);
		for (const p of posts) if (p.subjectTag) set.add(p.subjectTag);
		return [...set];
	}, [subjectOptions, posts]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "forum",
		"aria-labelledby": "forum-section-title",
		className: "border-t border-slate-200/80 bg-[#F4F6FA] py-12 sm:py-16 dark:border-white/[0.08] dark:bg-[#060A14]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl space-y-6 px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5 text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مساحة الحوار وتبادل الأسئلة" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: forumOpen ? "inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400" : "inline-flex items-center gap-1 text-rose-700 dark:text-rose-400",
										children: forumOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مفتوح للمشاركة" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مغلق من الإدارة" })] })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "forum-section-title",
								className: "text-2xl font-black tracking-tight text-[#0B1324] sm:text-3xl dark:text-[#F8FAFC]",
								children: "منتدى الطلبة والمناقشات العلمية"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300",
								children: "اطرح أسئلتك في كل المواد بجميع الأنظمة (مناقشة عامة، اختيار من متعدد، صح أم خطأ، أو مسائل مقالية)، وتابع إجابات زملائك وشرح الإدارة لحظياً."
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2.5",
						children: [isStaff && onOpenAdminForum && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAdminForum,
							className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 text-xs font-bold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إدارة وقفل المنتدى" })]
						}), user ? canParticipate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setPostErrors([]);
								setPostNotice(null);
								setComposerOpen((prev) => !prev);
							},
							className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: composerOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إغلاق نموذج النشر" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "طرح سؤال أو مناقشة" })] })
						}) : null : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenAccount,
							className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-5 text-xs font-extrabold text-white shadow-sm transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سجّل الدخول للمشاركة" })]
						})]
					})]
				}),
				!forumOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs font-semibold text-amber-900 dark:text-amber-200",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-extrabold",
								children: isStaff ? "المنتدى مغلق أمام الطلاب حالياً (وضع الإدارة نشط لك)." : "المنتدى مغلق حالياً من قِبل الإدارة — تصفح المناقشات والردود السابقة متاح للقراءة فقط."
							}), forumLockReason.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] opacity-90",
								children: forumLockReason
							})]
						})]
					}), isStaff && onOpenAdminForum && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onOpenAdminForum,
						className: "cursor-pointer rounded-lg border border-amber-600/35 bg-white/80 px-3 py-1.5 text-[11px] font-bold text-amber-900 hover:bg-white dark:bg-[#0C1324] dark:text-amber-200",
						children: "فتح المنتدى الآن"
					})]
				}),
				user && !isStaff && accountRestriction.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "alert",
					className: "rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-800 dark:text-rose-200",
					children: accountRestriction.message || "حسابك مقيد حالياً من الإدارة ولا يمكنه إضافة منشورات أو ردود."
				}),
				postNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "flex items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-800 dark:text-emerald-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: postNotice })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setPostNotice(null),
						className: "cursor-pointer underline",
						children: "إخفاء"
					})]
				}),
				composerOpen && canParticipate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleCreatePost,
					className: "space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-white/[0.1] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-3 dark:border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-base font-extrabold text-[#0B1324] dark:text-[#F8FAFC]",
								children: "إضافة موضوع أو سؤال جديد للطلبة"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: POST_TYPE_META[postType].hint
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: ["باسم: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324] dark:text-white",
									children: effectiveAuthorName
								})]
							})]
						}),
						forumRequireApproval && !isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs font-semibold text-amber-900 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نظام المراجعة المسبقة مفعّل: سيُرسل سؤالك إلى الإدارة والمشرفين للمراجعة أولاً ثم يظهر لجميع الطلبة فور الموافقة عليه." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 sm:grid-cols-4",
							children: [
								"discussion",
								"mcq",
								"tf",
								"essay"
							].map((typeKey) => {
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										setPostType(typeKey);
										setCorrectIndex(-1);
										setPostErrors([]);
									},
									className: `min-h-[42px] cursor-pointer rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${postType === typeKey ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]" : "border-slate-200 bg-[#F4F6FA] text-slate-700 hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300 dark:hover:bg-[#111B33]"}`,
									children: POST_TYPE_META[typeKey].label
								}, typeKey);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-4 sm:grid-cols-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1.5 block text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "عنوان السؤال أو المناقشة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 160,
									value: title,
									onChange: (e) => setTitle(e.target.value),
									placeholder: "مثال: استفسار حول توصيل المقاومات على التوازي أو مسألة ميزانية...",
									className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-[#F4F6FA] px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1.5 block text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "المادة أو القسم"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: subjectTag,
								onChange: (e) => setSubjectTag(e.target.value),
								className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-[#F4F6FA] px-3 text-sm font-semibold text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
								children: uniqueSubjects.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sub,
									children: sub
								}, sub))
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-1.5 flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: postType === "discussion" ? "تفاصيل الموضوع أو الاستفسار" : "نص السؤال بالكامل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-mono text-[11px] text-slate-400 tabular-nums",
								children: [body.length, "/3000"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 4,
							maxLength: 3e3,
							value: body,
							onChange: (e) => setBody(e.target.value),
							onPaste: (e) => handlePasteForumFiles(e, "post"),
							placeholder: "اكتب سؤالك أو نص المسألة بوضوح — يمكنك أيضاً لصق صورة مباشرة (Ctrl+V)...",
							className: "w-full rounded-xl border border-slate-300 bg-[#F4F6FA] p-3.5 text-sm leading-relaxed text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						postType === "mcq" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 rounded-xl border border-slate-200 bg-[#F4F6FA] p-4 dark:border-white/[0.1] dark:bg-[#060A14]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
										children: "خيارات الإجابة (2 إلى 6 اختيارات)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCorrectIndex(-1),
										className: `cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors ${correctIndex === -1 ? "border-amber-500/45 bg-amber-500/15 text-amber-800 dark:text-amber-300" : "border-slate-300 bg-white text-slate-600 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-300"}`,
										children: "تصويت مفتوح (لم أحدد الإجابة الصحيحة بعد)"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: mcqOptions.map((opt, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setCorrectIndex((prev) => prev === idx ? -1 : idx),
												title: "تحديد هذا الخيار كإجابة صحيحة",
												className: `inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border text-xs font-black transition-colors ${correctIndex === idx ? "border-emerald-500 bg-emerald-600 text-white" : "border-slate-300 bg-white text-slate-600 hover:border-[#1D4ED8] dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-300"}`,
												children: correctIndex === idx ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : ARABIC_OPTION_LETTERS[idx] ?? idx + 1
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: 300,
												value: opt,
												onChange: (e) => setMcqOptions((prev) => prev.map((item, i) => i === idx ? e.target.value : item)),
												placeholder: `الاختيار ${ARABIC_OPTION_LETTERS[idx] ?? idx + 1}`,
												className: "min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
											}),
											mcqOptions.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setMcqOptions((prev) => prev.filter((_, i) => i !== idx));
													setCorrectIndex((prev) => prev === idx ? -1 : prev > idx ? prev - 1 : prev);
												},
												"aria-label": "حذف هذا الخيار",
												className: "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rose-500/25 text-rose-600 hover:bg-rose-500/10 dark:text-rose-400",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
											})
										]
									}, idx))
								}),
								mcqOptions.length < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setMcqOptions((prev) => [...prev, ""]),
									className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#1D4ED8] hover:bg-blue-50 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#60A5FA]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إضافة اختيار جديد" })]
								})
							]
						}),
						postType === "tf" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-slate-200 bg-[#F4F6FA] p-4 dark:border-white/[0.1] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block text-xs font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "تحديد الإجابة الصحيحة (اختياري)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: [
									{
										idx: -1,
										label: "نقاش وتصويت مفتوح"
									},
									{
										idx: 0,
										label: "الإجابة الصحيحة: صح"
									},
									{
										idx: 1,
										label: "الإجابة الصحيحة: خطأ"
									}
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setCorrectIndex(item.idx),
									className: `min-h-[38px] cursor-pointer rounded-lg border px-3.5 text-xs font-bold transition-colors ${correctIndex === item.idx ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-300"}`,
									children: item.label
								}, item.idx))
							})]
						}),
						postType !== "discussion" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: postType === "essay" ? "نموذج الحل أو التلميح (يظهر مخفياً تحت زر إظهار الحل — اختياري)" : "الشرح أو سبب الإجابة الصحيحة (اختياري)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							rows: 2,
							maxLength: 2e3,
							value: modelAnswer,
							onChange: (e) => setModelAnswer(e.target.value),
							placeholder: "اكتب خطوات الحل أو التعليل العلمي ليظهر للطلبة بعد المحاولة...",
							className: "w-full rounded-xl border border-slate-300 bg-[#F4F6FA] p-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onDragOver: (e) => {
								e.preventDefault();
								e.stopPropagation();
								if (!draggingPostUpload) setDraggingPostUpload(true);
							},
							onDragLeave: (e) => {
								e.preventDefault();
								e.stopPropagation();
								setDraggingPostUpload(false);
							},
							onDrop: (e) => handleDropForumFiles(e, "post"),
							className: `space-y-2.5 rounded-xl border border-dashed p-3.5 transition-colors ${draggingPostUpload ? "border-[#1D4ED8] bg-blue-50/90 dark:border-[#60A5FA] dark:bg-blue-950/35" : "border-slate-300 bg-[#F4F6FA] dark:border-white/[0.12] dark:bg-[#060A14]"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, { className: "h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: draggingPostUpload ? "أفلت الصور أو الملفات هنا..." : "إرفاق صور أو ملفات (PNG, JPG, PDF, Word, Excel, ZIP — حتى 5 مرفقات)" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: `relative inline-flex min-h-[38px] items-center gap-1.5 overflow-hidden rounded-lg border border-slate-300 bg-white px-3 text-xs font-bold text-[#0B1324] transition-colors dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] ${uploadingPostImg || postAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-60" : "cursor-pointer hover:bg-slate-100 dark:hover:bg-[#111B33]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "file",
													multiple: true,
													disabled: uploadingPostImg || postAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
													accept: "image/*,.png,.jpg,.jpeg,.jfif,.webp,.gif,.avif,.bmp,.heic,.heif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.rar,image/png,image/jpeg,image/webp,image/gif,image/avif,application/pdf,text/plain,text/csv",
													onChange: handleUploadPostFiles,
													className: "sr-only"
												}),
												uploadingPostImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin text-[#1D4ED8]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingPostImg ? "جارٍ رفع المرفقات..." : "رفع صور أو ملفات (بلا حد حجم)" })
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setImageUrlMode((v) => !v),
											className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إرفاق رابط صورة" })]
										})]
									})]
								}),
								imageUrlMode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap gap-2 pt-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										dir: "ltr",
										value: imageUrlDraft,
										onChange: (e) => setImageUrlDraft(e.target.value),
										placeholder: "https://...",
										className: "min-h-[38px] flex-1 rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: handleApplyPostImageUrl,
										className: "min-h-[38px] cursor-pointer rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-bold text-white",
										children: "إضافة"
									})]
								}),
								postAttachments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-2 pt-1",
									children: postAttachments.map((att, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex max-w-[230px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs dark:border-white/[0.1] dark:bg-[#0C1324]",
										children: [
											att.isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate font-medium text-[#0B1324] dark:text-[#F1F5F9]",
												children: att.fileName
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 font-mono text-[10px] text-slate-400",
												children: formatSupportFileSize(att.byteSize)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setPostAttachments((prev) => prev.filter((_, i) => i !== idx)),
												"aria-label": `إزالة ${att.fileName}`,
												className: "cursor-pointer text-slate-400 hover:text-rose-500",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
											})
										]
									}, att.attachmentId))
								}),
								imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-2 inline-block overflow-hidden rounded-xl border border-slate-200 dark:border-white/[0.1]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
										src: imageUrl,
										alt: "معاينة الصورة المرفقة",
										className: "max-h-48 w-auto object-contain"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setImageUrl(""),
										"aria-label": "إزالة الصورة",
										className: "absolute top-2 left-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-rose-600",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
									})]
								})
							]
						}),
						isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderControl, {
							value: postAudio,
							onChange: setPostAudio,
							disabled: submittingPost,
							title: "إرفاق شرح صوتي معالج مع السؤال (للإدارة والمشرفين فقط)"
						}),
						postErrors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "alert",
							className: "space-y-1 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
							children: postErrors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setComposerOpen(false),
								className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.05]",
								children: "إلغاء"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: submittingPost || uploadingPostImg,
								className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 text-xs font-extrabold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: [submittingPost ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submittingPost ? "جارٍ النشر..." : "نشر في المنتدى" })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-white/[0.09] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
								className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: searchQuery,
								onChange: (e) => setSearchQuery(e.target.value),
								placeholder: "ابحث في أسئلة ومناقشات الطلبة أو الردود...",
								className: "min-h-[42px] w-full rounded-xl border border-slate-200 bg-[#F4F6FA] pr-9 pl-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "تصفية حسب المادة",
								value: subjectFilter,
								onChange: (e) => setSubjectFilter(e.target.value),
								className: "min-h-[42px] rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 text-xs font-bold text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "جميع المواد"
								}), uniqueSubjects.map((sub) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: sub,
									children: sub
								}, sub))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "تصفية حسب الحالة",
								value: statusFilter,
								onChange: (e) => setStatusFilter(e.target.value),
								className: "min-h-[42px] rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 text-xs font-bold text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "all",
										children: "كل الحالات"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "pinned",
										children: "المثبّتة فقط"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "resolved",
										children: "تم حلها"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "unanswered",
										children: "تحتاج إجابة"
									})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3 dark:border-white/[0.08]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap items-center gap-1 rounded-xl bg-[#F4F6FA] p-1 dark:bg-[#060A14]",
							children: [
								{
									id: "all",
									label: "الكل"
								},
								{
									id: "discussion",
									label: "مناقشة عامة"
								},
								{
									id: "mcq",
									label: "اختيار من متعدد"
								},
								{
									id: "tf",
									label: "صح أم خطأ"
								},
								{
									id: "essay",
									label: "مقالي ومسائل"
								}
							].map((tab) => {
								const active = typeFilter === tab.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setTypeFilter(tab.id),
									className: `cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${active ? "bg-white text-[#1D4ED8] shadow-2xs dark:bg-[#111B33] dark:text-[#60A5FA]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-white"}`,
									children: tab.label
								}, tab.id);
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [visiblePosts.length, " موضوع"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [totalRepliesCount, " رسالة ورد"] })
							]
						})]
					})]
				}),
				visiblePosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-white/[0.12] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, {
							className: "mx-auto h-9 w-9 text-slate-400",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "لا توجد مناقشات مطابقة لخيارات البحث الحالية"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
							children: "ابدأ بطرح أول سؤال أو غيّر المرشحات لعرض كافة المواضيع."
						}),
						canParticipate && !composerOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setComposerOpen(true),
							className: "mt-4 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أضف أول سؤال أو مناقشة" })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: visiblePosts.map((post) => {
						const isExpanded = expandedPostId === post.id;
						const isAuthor = Boolean(user && post.authorUid === user.uid);
						const myVote = isExpanded ? pollVotes.find((v) => user && v.uid === user.uid)?.optionIndex ?? localPollAnswers[post.id] : localPollAnswers[post.id];
						const hasAnswered = typeof myVote === "number" && myVote >= 0;
						const hasKey = typeof post.correctIndex === "number" && post.correctIndex >= 0;
						const sortedReplies = isExpanded ? [...replies].sort((a, b) => {
							if (post.acceptedReplyId === a.id) return -1;
							if (post.acceptedReplyId === b.id) return 1;
							return (a.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (b.createdAtMs ?? Number.MAX_SAFE_INTEGER);
						}) : [];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `overflow-hidden rounded-2xl border bg-white transition-colors dark:bg-[#0C1324] ${post.isHidden ? "border-rose-500/40 opacity-80" : post.isPinned ? "border-amber-500/45 shadow-sm" : "border-slate-200/90 dark:border-white/[0.1]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "p-5 sm:p-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400",
												children: [
													post.isPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-extrabold text-amber-700 dark:text-amber-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مثبّت" })]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
														children: POST_TYPE_META[post.postType].shortLabel
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-semibold text-[#0B1324] dark:text-[#F1F5F9]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
															className: "h-3.5 w-3.5 text-slate-400",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.subjectTag })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-semibold text-slate-700 dark:text-slate-200",
														children: post.authorName
													}),
													post.authorRole === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-extrabold text-amber-700 dark:text-amber-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الإدارة" })]
													}),
													post.authorGrade && post.authorRole !== "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.authorGrade })] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatForumTime(post.createdAtMs) }),
													post.isResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم الحل" })]
													})] }),
													post.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الردود مغلقة" })]
													})] }),
													post.moderationStatus === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-extrabold text-amber-700 dark:text-amber-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بانتظار مراجعة المشرفين" })]
													})] }),
													post.moderationStatus === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 font-extrabold text-rose-600 dark:text-rose-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مرفوض من المراجعة" })]
													})] }),
													post.isHidden && post.moderationStatus !== "pending" && post.moderationStatus !== "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														"aria-hidden": "true",
														children: "·"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-rose-600 dark:text-rose-400",
														children: "مخفي عن الطلبة"
													})] })
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-base font-extrabold leading-snug text-[#0B1324] sm:text-lg dark:text-[#F8FAFC]",
												children: post.title
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex shrink-0 flex-wrap items-center gap-1.5",
											children: [
												isStaff && (post.moderationStatus === "pending" || post.moderationStatus === "rejected") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													disabled: busyPostId === post.id,
													onClick: () => handleStaffToggleField(post, {
														moderationStatus: "approved",
														moderationNote: "",
														isHidden: false
													}),
													className: "inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-2.5 text-[11px] font-bold text-white hover:bg-emerald-700",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اعتماد ونشر" })]
												}),
												isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busyPostId === post.id,
														onClick: () => handleStaffToggleField(post, { isPinned: !post.isPinned }),
														title: post.isPinned ? "إلغاء التثبيت" : "تثبيت أعلى المنتدى",
														className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-300 dark:hover:bg-white/[0.06]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: `h-3.5 w-3.5 ${post.isPinned ? "text-amber-500" : ""}` })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busyPostId === post.id,
														onClick: () => handleStaffToggleField(post, { isLocked: !post.isLocked }),
														title: post.isLocked ? "فتح الردود" : "قفل الردود على الموضوع",
														className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-300 dark:hover:bg-white/[0.06]",
														children: post.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-amber-600" })
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: busyPostId === post.id,
														onClick: () => handleStaffToggleField(post, { isHidden: !post.isHidden }),
														title: post.isHidden ? "إظهار للطلبة" : "إخفاء عن الطلبة",
														className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-300 dark:hover:bg-white/[0.06]",
														children: post.isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5 text-emerald-500" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" })
													})
												] }),
												(isStaff || isAuthor && post.replyCount === 0 && forumOpen) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													disabled: busyPostId === post.id,
													onClick: () => void handleDeletePost(post),
													title: "حذف الموضوع",
													className: "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-rose-500/25 text-rose-600 hover:bg-rose-500/10 dark:text-rose-400",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-200",
										children: post.body
									}),
									post.moderationStatus === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex items-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-900 dark:text-amber-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "هذا السؤال ظاهر لك وللإدارة فقط حالياً؛ بمجرد اعتماده سيظهر لجميع الطلبة للحل والمناقشة." })]
									}),
									post.moderationStatus === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-800 dark:text-rose-200",
										children: ["تم رفض نشر هذا السؤال للعامة.", post.moderationNote ? ` السبب: ${post.moderationNote}` : ""]
									}),
									post.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 max-w-lg",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
											src: post.audioUrl,
											durationSec: post.audioDurationSec,
											label: "رسالة صوتية معالجة من الإدارة"
										})
									}),
									post.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-4",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setZoomedSrc(post.imageUrl),
											className: "cursor-pointer overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FA] transition-opacity hover:opacity-95 dark:border-white/[0.1] dark:bg-[#060A14]",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
												src: post.imageUrl,
												alt: `صورة توضيحية لسؤال ${post.title}`,
												className: "max-h-72 w-auto object-contain"
											})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumAttachmentsView, {
										attachments: post.attachments,
										onZoomImage: (src) => setZoomedSrc(src)
									}),
									(post.postType === "mcq" || post.postType === "tf") && Array.isArray(post.options) && post.options.length >= 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 space-y-2 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 dark:border-white/[0.08] dark:bg-[#060A14]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-500 dark:text-slate-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hasKey ? "اختر إجابتك للتحقق الفوري والتفاعل:" : "شارك باختيارك في التصويت الطلابي:" }), isExpanded && pollVotes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono tabular-nums",
													children: [pollVotes.length, " مشاركة تصويت"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `grid gap-2 ${post.postType === "tf" ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`,
												children: post.options.map((opt, idx) => {
													const selected = myVote === idx;
													const isCorrectOpt = hasKey && post.correctIndex === idx;
													const optionVotes = isExpanded ? pollVotes.filter((v) => v.optionIndex === idx).length : 0;
													const votePct = isExpanded && pollVotes.length > 0 ? Math.round(optionVotes / pollVotes.length * 100) : 0;
													let btnStyle = "border-slate-200 bg-white text-[#0B1324] hover:border-[#1D4ED8]/60 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:border-[#60A5FA]/60";
													if (hasAnswered) {
														if (hasKey && isCorrectOpt) btnStyle = "border-emerald-500 bg-emerald-500/12 text-emerald-800 dark:text-emerald-300";
														else if (selected && hasKey && !isCorrectOpt) btnStyle = "border-rose-500 bg-rose-500/12 text-rose-800 dark:text-rose-300";
														else if (selected) btnStyle = "border-[#1D4ED8] bg-blue-500/10 text-[#1D4ED8] dark:border-[#60A5FA] dark:text-[#60A5FA]";
													}
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: votingPostId === post.id,
														onClick: () => void handleSelectOption(post, idx),
														className: `relative flex min-h-[44px] cursor-pointer items-center justify-between gap-2 overflow-hidden rounded-xl border px-3.5 py-2.5 text-right text-xs font-bold transition-colors ${btnStyle}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-2",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-[11px] font-black",
																children: ARABIC_OPTION_LETTERS[idx] ?? idx + 1
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt })]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "flex items-center gap-1.5 font-mono text-[11px] tabular-nums",
															children: [hasAnswered && isExpanded && pollVotes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [votePct, "%"] }), hasAnswered && hasKey && isCorrectOpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" })]
														})]
													}, idx);
												})
											}),
											hasAnswered && hasKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `pt-1 text-xs font-bold ${myVote === post.correctIndex ? "text-emerald-700 dark:text-emerald-400" : "text-rose-700 dark:text-rose-400"}`,
												children: myVote === post.correctIndex ? "إجابة صحيحة! أحسنت التفكير." : `حاول مراجعة الفكرة — الإجابة الصحيحة هي: ${post.options[post.correctIndex ?? 0] ?? ""}`
											})
										]
									}),
									post.modelAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setRevealedModels((prev) => ({
												...prev,
												[post.id]: !prev[post.id]
											})),
											className: "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F6FA] px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#60A5FA]",
											children: revealedModels[post.id] ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء نموذج الحل والتفسير" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار نموذج الحل / التلميح" })] })
										}), revealedModels[post.id] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs leading-6 text-emerald-950 dark:text-emerald-200",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-1 font-extrabold",
												children: "التفسير / نموذج الإجابة:"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-line",
												children: post.modelAnswer
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3 dark:border-white/[0.08]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "min-w-0 flex-1",
											children: post.lastReplyText ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "truncate text-xs text-slate-600 dark:text-slate-300",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "font-bold text-[#0B1324] dark:text-white",
														children: [
															"آخر رد (",
															post.lastReplyAuthor || "مشارك",
															"):"
														]
													}),
													" ",
													post.lastReplyText
												]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: "لم تُضف ردود بعد — كن أول من يشارك الحل أو الرأي"
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setExpandedPostId((prev) => prev === post.id ? null : post.id),
											className: "inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F6FA] px-3.5 text-xs font-extrabold text-[#0B1324] transition-colors hover:border-[#1D4ED8]/45 hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
													className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
													"aria-hidden": "true"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "tabular-nums",
													children: isExpanded ? `إخفاء الردود (${post.replyCount || replies.length})` : `عرض المناقشة والردود (${post.replyCount || 0})`
												}),
												isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })
											]
										})]
									})
								]
							}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-t border-slate-200/80 bg-[#F4F6FA]/70 p-4 sm:p-6 dark:border-white/[0.08] dark:bg-[#060A14]/70",
								children: [repliesLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center gap-2 py-6 text-xs font-semibold text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل كافة الرسائل والردود..." })]
								}) : sortedReplies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "py-3 text-center text-xs text-slate-500 dark:text-slate-400",
									children: "لا توجد ردود مسجلة في هذا الموضوع حتى الآن."
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-3",
									children: sortedReplies.map((reply) => {
										const isAccepted = post.acceptedReplyId === reply.id;
										const isReplyBusy = busyReplyId === reply.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `rounded-xl border p-3.5 transition-colors ${reply.isHidden ? "border-amber-500/45 bg-amber-50/45 opacity-85 dark:border-amber-500/35 dark:bg-amber-950/15" : isAccepted ? "border-emerald-500/45 bg-emerald-50/75 dark:border-emerald-500/35 dark:bg-emerald-950/25" : reply.authorRole === "staff" ? "border-amber-500/35 bg-amber-50/60 dark:border-amber-500/25 dark:bg-amber-950/15" : "border-slate-200 bg-white dark:border-white/[0.08] dark:bg-[#0C1324]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2 text-xs",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-extrabold text-[#0B1324] dark:text-[#F8FAFC]",
																children: reply.authorName
															}),
															reply.authorRole === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إجابة الإدارة" })]
															}),
															reply.authorGrade && reply.authorRole !== "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "text-slate-500 dark:text-slate-400",
																children: ["· ", reply.authorGrade]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400",
																children: "·"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-[11px] text-slate-500 dark:text-slate-400",
																children: formatForumTime(reply.createdAtMs)
															}),
															reply.isHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400",
																children: "·"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-300",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مخفي عن الطلبة" })]
															})] }),
															isAccepted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "text-slate-400",
																children: "·"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "inline-flex items-center gap-1 font-extrabold text-emerald-700 dark:text-emerald-400",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أفضل إجابة معتمدة" })]
															})] })
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-1.5",
														children: [
															(isStaff || isAuthor && forumOpen && !accountRestriction.restricted) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																disabled: busyPostId === post.id,
																onClick: () => void handleToggleAcceptReply(post, reply.id),
																className: `inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-bold transition-colors ${isAccepted ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-emerald-500 hover:text-emerald-700 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300"}`,
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAccepted ? "إجابة معتمدة" : "اعتماد الحل" })]
															}),
															isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: isReplyBusy,
																onClick: () => void handleToggleReplyHidden(post, reply),
																title: reply.isHidden ? "إظهار الرد للطلبة" : "إخفاء الرد عن الطلبة",
																className: "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-50 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300",
																children: reply.isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3 w-3 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3 w-3 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء" })] })
															}),
															isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busyPostId === post.id,
																onClick: () => void handleDeleteReply(post, reply),
																title: "حذف الرد",
																className: "inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-500/25 text-rose-600 hover:bg-rose-500/10 dark:text-rose-400",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" })
															})
														]
													})]
												}),
												reply.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-2 whitespace-pre-line text-xs leading-6 text-slate-700 sm:text-sm dark:text-slate-200",
													children: reply.body
												}),
												reply.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-2.5 max-w-lg",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
														src: reply.audioUrl,
														durationSec: reply.audioDurationSec,
														label: "رد صوتي من الإدارة والمشرفين",
														compact: true
													})
												}),
												reply.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "mt-2.5",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setZoomedSrc(reply.imageUrl),
														className: "cursor-pointer overflow-hidden rounded-lg border border-slate-200 dark:border-white/[0.1]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
															src: reply.imageUrl,
															alt: `صورة مرفقة في رد ${reply.authorName}`,
															className: "max-h-56 w-auto object-contain"
														})
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumAttachmentsView, {
													attachments: reply.attachments,
													onZoomImage: (src) => setZoomedSrc(src)
												})
											]
										}, reply.id);
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]",
									children: !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5 text-xs dark:border-white/[0.1] dark:bg-[#0C1324]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-600 dark:text-slate-300",
											children: "سجّل الدخول بحساب الطالب لإضافة ردك أو إرفاق صورة أو ملف الحل."
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: onOpenAccount,
											className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#1E40AF]",
											children: "دخول الطالب"
										})]
									}) : !isStaff && (post.isHidden || post.moderationStatus === "pending" || post.moderationStatus === "rejected") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center text-xs font-bold text-amber-800 dark:text-amber-300",
										children: "هذا السؤال بانتظار اعتماد المشرفين؛ تُفتح الإجابات والردود لجميع الطلبة فور الموافقة عليه."
									}) : !isStaff && (!forumOpen || post.isLocked) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-center text-xs font-bold text-amber-800 dark:text-amber-300",
										children: !forumOpen ? "المنتدى مغلق حالياً من قِبل الإدارة ولا يمكن إرسال ردود جديدة." : "تم قفل الردود على هذا الموضوع من قِبل الإدارة."
									}) : !isStaff && accountRestriction.restricted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-center text-xs font-bold text-rose-700 dark:text-rose-300",
										children: "حسابك مقيد حالياً ولا يمكنه إرسال ردود."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSubmitReply(e, post),
										onDragOver: (e) => {
											e.preventDefault();
											e.stopPropagation();
											if (!draggingReplyUpload) setDraggingReplyUpload(true);
										},
										onDragLeave: (e) => {
											e.preventDefault();
											e.stopPropagation();
											setDraggingReplyUpload(false);
										},
										onDrop: (e) => handleDropForumFiles(e, "reply"),
										className: `space-y-2.5 rounded-xl p-1 transition-colors ${draggingReplyUpload ? "bg-blue-50/80 ring-2 ring-[#1D4ED8]/40 dark:bg-blue-950/30" : ""}`,
										children: [
											replyAttachments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-2",
												children: replyAttachments.map((att, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex max-w-[230px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs dark:border-white/[0.1] dark:bg-[#0C1324]",
													children: [
														att.isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate font-medium text-[#0B1324] dark:text-[#F1F5F9]",
															children: att.fileName
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "shrink-0 font-mono text-[10px] text-slate-400",
															children: formatSupportFileSize(att.byteSize)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setReplyAttachments((prev) => prev.filter((_, i) => i !== idx)),
															"aria-label": `إزالة ${att.fileName}`,
															className: "cursor-pointer text-slate-400 hover:text-rose-500",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
														})
													]
												}, att.attachmentId))
											}),
											replyImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative inline-block overflow-hidden rounded-lg border border-slate-200 dark:border-white/[0.1]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
													src: replyImageUrl,
													alt: "معاينة صورة الرد",
													className: "max-h-32 w-auto object-contain"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setReplyImageUrl(""),
													"aria-label": "إزالة صورة الرد",
													className: "absolute top-1 left-1 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
												})]
											}),
											isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderControl, {
												value: replyAudio,
												onChange: setReplyAudio,
												disabled: sendingReply,
												compact: true,
												title: "تسجيل رد صوتي معالج من الإدارة (يسمعه جميع الطلبة)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col gap-2 sm:flex-row sm:items-end",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													rows: 2,
													maxLength: 2500,
													value: replyBody,
													onChange: (e) => setReplyBody(e.target.value),
													onPaste: (e) => handlePasteForumFiles(e, "reply"),
													placeholder: draggingReplyUpload ? "أفلت الصور أو الملفات هنا..." : "اكتب ردك أو الصق/اسحب صورة أو ملفاً للحل...",
													className: "w-full flex-1 rounded-xl border border-slate-300 bg-white p-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none sm:text-sm dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex shrink-0 items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														title: "إرفاق صور أو ملفات للحل (PDF, Word, Excel, PNG, JPG...)",
														"aria-label": "إرفاق صور أو ملفات للحل",
														className: `relative inline-flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-700 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-200 ${uploadingReplyImg || replyAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-60" : "cursor-pointer hover:bg-slate-100 dark:hover:bg-[#111B33]"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															multiple: true,
															disabled: uploadingReplyImg || replyAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
															accept: "image/*,.png,.jpg,.jpeg,.jfif,.webp,.gif,.avif,.bmp,.heic,.heif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.rar,image/png,image/jpeg,image/webp,image/gif,image/avif,application/pdf,text/plain,text/csv",
															onChange: handleUploadReplyFiles,
															className: "sr-only"
														}), uploadingReplyImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#1D4ED8]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, {
															className: "h-4 w-4",
															"aria-hidden": "true"
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "submit",
														disabled: sendingReply || uploadingReplyImg,
														className: "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-xs font-extrabold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
														children: [sendingReply ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إرسال" })]
													})]
												})]
											}),
											replyError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												role: "alert",
												className: "text-xs font-bold text-rose-600 dark:text-rose-400",
												children: replyError
											})
										]
									})
								})]
							})]
						}, post.id);
					})
				})
			]
		}), zoomedSrc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": "عرض الصورة بالحجم الكامل",
			onClick: () => setZoomedSrc(null),
			className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				onClick: (e) => e.stopPropagation(),
				className: "relative max-h-[90dvh] max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-slate-950 shadow-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setZoomedSrc(null),
					"aria-label": "إغلاق المعاينة",
					className: "absolute top-3 left-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-800",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: zoomedSrc,
					alt: "معاينة الصورة المرفقة في المنتدى",
					className: "max-h-[85dvh] w-auto object-contain"
				})]
			})
		})]
	});
}
// src/utils/examEngine.ts
function validateStudentName(name) {
	const trimmed = name.trim();
	if (!trimmed) return {
		valid: false,
		error: "يرجى إدخال اسم الطالب قبل بدء الامتحان."
	};
	if (trimmed.length < 2) return {
		valid: false,
		error: "يجب أن يتكون الاسم من حرفين على الأقل."
	};
	return { valid: true };
}
function shuffleQuestionOptions(question) {
	if (question.type !== "mcq" || !question.options || question.options.length < 2) return question;
	const paired = question.options.map((text, idx) => ({
		text,
		imageUrl: question.optionImageUrls?.[idx] ?? "",
		wasCorrect: idx === (question.correctIndex ?? 0)
	}));
	for (let i = paired.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[paired[i], paired[j]] = [paired[j], paired[i]];
	}
	const newCorrectIdx = Math.max(0, paired.findIndex((p) => p.wasCorrect));
	const nextImages = paired.map((p) => p.imageUrl);
	return {
		...question,
		options: paired.map((p) => p.text),
		...nextImages.some(Boolean) ? { optionImageUrls: nextImages } : {},
		correctIndex: newCorrectIdx
	};
}
function shuffleExamQuestions(questions, shuffleOptions = false) {
	const copy = questions.map((q) => shuffleOptions ? shuffleQuestionOptions(q) : q);
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
function selectExamQuestions(questions, unitFilter, shuffle = false, shuffleOptions = false) {
	const filtered = unitFilter === "all" ? questions : questions.filter((q) => q.unitIndex === unitFilter);
	if (shuffle) return shuffleExamQuestions(filtered, shuffleOptions);
	if (shuffleOptions) return filtered.map((q) => shuffleQuestionOptions(q));
	return filtered;
}
function formatCountdown(totalSeconds) {
	const safe = Math.max(0, Math.floor(totalSeconds));
	const mins = Math.floor(safe / 60);
	const secs = safe % 60;
	return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function gradeExamAttempt(questions, answers, essayGrades, essayImages = {}) {
	let autoScore = 0;
	let essayScore = 0;
	let maxScore = 0;
	let correctCount = 0;
	let wrongCount = 0;
	let unansweredCount = 0;
	let essayCount = 0;
	const unitMap = /* @__PURE__ */ new Map();
	for (const q of questions) {
		maxScore += q.points;
		if (!unitMap.has(q.unitIndex)) unitMap.set(q.unitIndex, {
			unitLabel: q.unitLabel,
			correct: 0,
			total: 0
		});
		const unitStat = unitMap.get(q.unitIndex);
		if (q.type === "essay") {
			essayCount += 1;
			const earned = essayGrades[q.id];
			if (typeof earned === "number" && !Number.isNaN(earned)) {
				const clamped = Math.max(0, Math.min(q.points, earned));
				essayScore += clamped;
				unitStat.total += 1;
				if (clamped >= q.points * .5) unitStat.correct += 1;
			} else {
				const txt = typeof answers[q.id] === "string" ? answers[q.id].trim() : "";
				const hasImg = Boolean((essayImages[q.id] ?? "").trim());
				if (!txt && !hasImg) unansweredCount += 1;
				unitStat.total += 1;
			}
			continue;
		}
		unitStat.total += 1;
		const chosen = answers[q.id];
		if (typeof chosen !== "number") unansweredCount += 1;
		else if (chosen === q.correctIndex) {
			correctCount += 1;
			autoScore += q.points;
			unitStat.correct += 1;
		} else wrongCount += 1;
	}
	const totalScore = Number((autoScore + essayScore).toFixed(2));
	const percentage = Math.round(totalScore / (maxScore > 0 ? maxScore : 1) * 100);
	const unitBreakdown = [...unitMap.entries()].sort((a, b) => a[0] - b[0]).map(([unitIndex, stat]) => ({
		unitIndex,
		unitLabel: stat.unitLabel,
		correct: stat.correct,
		total: stat.total,
		percentage: stat.total > 0 ? Math.round(stat.correct / stat.total * 100) : 0
	}));
	return {
		autoScore: Number(autoScore.toFixed(2)),
		essayScore: Number(essayScore.toFixed(2)),
		totalScore,
		maxScore: Number(maxScore.toFixed(2)),
		percentage,
		correctCount,
		wrongCount,
		unansweredCount,
		essayCount,
		unitBreakdown
	};
}
function filterSubjects(subjects, track, query) {
	const q = query.trim().toLowerCase();
	return subjects.filter((subj) => {
		if (track === "original" && !subj.isOriginalRepo) return false;
		if (track === "new" && subj.isOriginalRepo) return false;
		if (!q) return true;
		return `${subj.title} ${subj.subtitle} ${subj.scopeLabel}`.toLowerCase().includes(q);
	});
}
// src/utils/studentAnalytics.ts
function isExternalLaunchAttempt(attempt, customExams = []) {
	if (customExams.length === 0) return false;
	const targetId = attempt.customExamId || attempt.subjectId;
	const exam = customExams.find((ex) => ex.id === targetId);
	if (!exam) return false;
	return (exam.sourceType === "link" || exam.sourceType === "html") && attempt.score === 0 && attempt.durationSeconds === 0;
}
function buildStudentRosterSummaries(students, attempts, customExams = []) {
	const attemptsByUid = /* @__PURE__ */ new Map();
	for (const attempt of attempts) {
		if (attempt.status === "in_progress") continue;
		const uid = (attempt.studentUid ?? "").trim();
		if (!uid) continue;
		const bucket = attemptsByUid.get(uid) ?? [];
		bucket.push(attempt);
		attemptsByUid.set(uid, bucket);
	}
	const summaries = students.map((profile) => {
		const studentAttempts = [...attemptsByUid.get(profile.uid) ?? []].sort((a, b) => b.completedAt.localeCompare(a.completedAt));
		const gradedAttempts = studentAttempts.filter((a) => !isExternalLaunchAttempt(a, customExams));
		const attemptsCount = studentAttempts.length;
		const totalPct = gradedAttempts.reduce((acc, a) => acc + a.percentage, 0);
		return {
			profile,
			attemptsCount,
			averagePercentage: gradedAttempts.length > 0 ? Math.round(totalPct / gradedAttempts.length) : 0,
			bestPercentage: gradedAttempts.length > 0 ? Math.max(...gradedAttempts.map((a) => a.percentage)) : 0,
			lastAttemptMs: attemptsCount > 0 ? Date.parse(studentAttempts[0].completedAt) || 0 : 0,
			attempts: studentAttempts
		};
	});
	summaries.sort((a, b) => {
		const aRecent = Math.max(a.lastAttemptMs, a.profile.updatedAtMs ?? 0, a.profile.createdAtMs ?? 0);
		return Math.max(b.lastAttemptMs, b.profile.updatedAtMs ?? 0, b.profile.createdAtMs ?? 0) - aRecent;
	});
	return summaries;
}
function filterStudentRoster(roster, rawQuery, statusFilter = "all") {
	const q = rawQuery.trim().toLowerCase();
	return roster.filter((row) => {
		if (statusFilter !== "all") {
			if (evaluateStudentAccountRestriction(row.profile).status !== statusFilter) return false;
		}
		if (!q) return true;
		return [
			row.profile.displayName,
			row.profile.email ?? "",
			row.profile.phone ?? "",
			row.profile.governorate ?? "",
			row.profile.grade,
			row.profile.uid,
			row.profile.statusReason ?? ""
		].join(" ").toLowerCase().includes(q);
	});
}
function escapeCsvCell(value) {
	const str = String(value ?? "");
	if (str.includes(",") || str.includes("\"") || str.includes("\n")) return `"${str.replace(/"/g, "\"\"")}"`;
	return str;
}
function buildStudentsCsv(roster) {
	return `\uFEFF${[[
		"الاسم",
		"رقم الهاتف",
		"المحافظة",
		"السنة الدراسية",
		"البريد الإلكتروني",
		"حالة الحساب",
		"سبب الإجراء",
		"عدد الامتحانات",
		"متوسط النسبة %",
		"أعلى نسبة %"
	], ...roster.map((r) => {
		const restriction = evaluateStudentAccountRestriction(r.profile);
		const statusLabel = restriction.status === "banned" ? "محظور نهائياً" : restriction.status === "suspended" ? "موقوف مؤقتاً" : "نشط";
		return [
			r.profile.displayName,
			r.profile.phone ?? "غير مسجل",
			r.profile.governorate ?? "غير مسجل",
			r.profile.grade,
			r.profile.email ?? "غير مسجل",
			statusLabel,
			r.profile.statusReason ?? "",
			r.attemptsCount,
			r.averagePercentage,
			r.bestPercentage
		];
	})].map((cols) => cols.map(escapeCsvCell).join(",")).join("\n")}`;
}
function buildExamAnalyticsSummary(attempts, passingPercentage = 50, customExams = []) {
	const sortedAttempts = attempts.filter((a) => a.status !== "in_progress" && !isExternalLaunchAttempt(a, customExams)).sort((a, b) => b.completedAt.localeCompare(a.completedAt));
	const count = sortedAttempts.length;
	if (count === 0) return {
		attemptsCount: 0,
		averagePercentage: 0,
		highestPercentage: 0,
		lowestPercentage: 0,
		passCount: 0,
		passRate: 0,
		averageDurationSeconds: 0,
		pendingEssaysCount: 0,
		sortedAttempts: [],
		hardestQuestions: []
	};
	let pctSum = 0;
	let durationSum = 0;
	let highest = 0;
	let lowest = 100;
	let passCount = 0;
	let pendingEssaysCount = 0;
	const qStats = /* @__PURE__ */ new Map();
	for (const att of sortedAttempts) {
		pctSum += att.percentage;
		durationSum += att.durationSeconds || 0;
		if (att.percentage > highest) highest = att.percentage;
		if (att.percentage < lowest) lowest = att.percentage;
		if (att.percentage >= passingPercentage) passCount += 1;
		if (att.reviewStatus === "pending") pendingEssaysCount += 1;
		for (const qRev of att.questionReviews ?? []) {
			if (qRev.type === "essay") continue;
			const existing = qStats.get(qRev.questionId) ?? {
				unitLabel: qRev.unitLabel,
				prompt: qRev.prompt,
				answeredCount: 0,
				wrongCount: 0
			};
			existing.answeredCount += 1;
			if (!qRev.isCorrect) existing.wrongCount += 1;
			qStats.set(qRev.questionId, existing);
		}
	}
	const hardestQuestions = [...qStats.entries()].map(([questionId, stat]) => ({
		questionId,
		unitLabel: stat.unitLabel,
		prompt: stat.prompt,
		answeredCount: stat.answeredCount,
		wrongCount: stat.wrongCount,
		missRate: stat.answeredCount > 0 ? Math.round(stat.wrongCount / stat.answeredCount * 100) : 0
	})).sort((a, b) => b.missRate - a.missRate || b.wrongCount - a.wrongCount);
	return {
		attemptsCount: count,
		averagePercentage: Math.round(pctSum / count),
		highestPercentage: highest,
		lowestPercentage: lowest,
		passCount,
		passRate: Math.round(passCount / count * 100),
		averageDurationSeconds: Math.round(durationSum / count),
		pendingEssaysCount,
		sortedAttempts,
		hardestQuestions
	};
}
function buildExamResultsCsv(examTitle, attempts) {
	return `\uFEFF${[[
		"الامتحان",
		"اسم الطالب",
		"الدرجة",
		"الدرجة الكلية",
		"النسبة %",
		"حالة المقالي",
		"الزمن (ثانية)",
		"مرات الخروج من التبويب",
		"تاريخ التسليم"
	], ...attempts.map((a) => [
		examTitle,
		a.studentName,
		a.score,
		a.maxScore,
		a.percentage,
		a.reviewStatus === "pending" ? "قيد المراجعة" : a.reviewStatus === "reviewed" ? "تم التصحيح" : "تصحيح تلقائي",
		a.durationSeconds,
		a.tabSwitches ?? 0,
		a.completedAt
	])].map((cols) => cols.map(escapeCsvCell).join(",")).join("\n")}`;
}
// src/components/SubjectIcon.tsx
var SUBJECT_ICON_OPTIONS = [
	{
		id: "book",
		label: "كتاب / عام"
	},
	{
		id: "atom",
		label: "الفيزياء / الذرة"
	},
	{
		id: "flask",
		label: "الكيمياء / المختبر"
	},
	{
		id: "calculator",
		label: "الرياضيات / الإحصاء"
	},
	{
		id: "coins",
		label: "المالية / الاقتصاد"
	},
	{
		id: "landmark",
		label: "التاريخ / الجغرافيا"
	},
	{
		id: "globe",
		label: "اللغات / العلوم"
	},
	{
		id: "sparkles",
		label: "مراجعة / متفوقين"
	}
];
function getBuiltInSubjectIconKey(subjectId) {
	switch (subjectId) {
		case "physics": return "atom";
		case "finance": return "coins";
		case "history": return "landmark";
		case "english": return "globe";
		default: return "book";
	}
}
function getSubjectIconTheme(iconKey) {
	switch (iconKey) {
		case "atom": return {
			containerCls: "border-blue-200/80 bg-gradient-to-br from-blue-50 to-sky-100/70 dark:border-blue-500/25 dark:from-blue-950/70 dark:to-sky-950/40",
			iconCls: "text-[#1D4ED8] dark:text-[#60A5FA]"
		};
		case "coins": return {
			containerCls: "border-emerald-200/80 bg-gradient-to-br from-emerald-50 to-teal-100/70 dark:border-emerald-500/25 dark:from-emerald-950/70 dark:to-teal-950/40",
			iconCls: "text-emerald-700 dark:text-emerald-400"
		};
		case "landmark": return {
			containerCls: "border-indigo-200/80 bg-gradient-to-br from-indigo-50 to-violet-100/70 dark:border-indigo-500/25 dark:from-indigo-950/70 dark:to-violet-950/40",
			iconCls: "text-indigo-700 dark:text-indigo-400"
		};
		case "globe": return {
			containerCls: "border-sky-200/80 bg-gradient-to-br from-sky-50 to-cyan-100/70 dark:border-sky-500/25 dark:from-sky-950/70 dark:to-cyan-950/40",
			iconCls: "text-sky-700 dark:text-sky-400"
		};
		case "flask": return {
			containerCls: "border-teal-200/80 bg-gradient-to-br from-teal-50 to-cyan-100/70 dark:border-teal-500/25 dark:from-teal-950/70 dark:to-cyan-950/40",
			iconCls: "text-teal-700 dark:text-teal-400"
		};
		case "calculator": return {
			containerCls: "border-slate-300/80 bg-gradient-to-br from-slate-100 to-blue-50 dark:border-slate-600/40 dark:from-slate-800/80 dark:to-blue-950/40",
			iconCls: "text-slate-700 dark:text-sky-300"
		};
		case "sparkles": return {
			containerCls: "border-amber-200/90 bg-gradient-to-br from-amber-50 to-yellow-100/70 dark:border-amber-500/25 dark:from-amber-950/70 dark:to-yellow-950/30",
			iconCls: "text-amber-700 dark:text-amber-400"
		};
		default: return {
			containerCls: "border-amber-200/80 bg-gradient-to-br from-amber-50/90 to-orange-100/60 dark:border-amber-500/25 dark:from-amber-950/60 dark:to-orange-950/30",
			iconCls: "text-amber-800 dark:text-amber-300"
		};
	}
}
function SubjectIcon({ iconKey, className = "h-5 w-5 text-[#1D4ED8] dark:text-[#60A5FA]" }) {
	switch (iconKey) {
		case "atom": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Atom, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "coins": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "landmark": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "globe": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "flask": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "calculator": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		case "sparkles": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
		default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
			className,
			strokeWidth: 2.1,
			"aria-hidden": "true"
		});
	}
}
function SubjectIconBadge({ iconKey, size = "md" }) {
	const theme = getSubjectIconTheme(iconKey);
	const boxCls = size === "lg" ? "h-11 w-11" : "h-10 w-10";
	const iconSizeCls = size === "lg" ? "h-5.5 w-5.5" : "h-5 w-5";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `flex ${boxCls} shrink-0 items-center justify-center rounded-xl border shadow-2xs ${theme.containerCls}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIcon, {
			iconKey,
			className: `${iconSizeCls} ${theme.iconCls}`
		})
	});
}
// src/components/SubjectsGrid.tsx
function SubjectsGrid({ subjects, customSubjects, customExams, history, catalogHydrated = true, onSelectSubject, onSelectCustomSubject, onSelectCustomExam }) {
	const [track, setTrack] = (0, import_react.useState)("all");
	const [query, setQuery] = (0, import_react.useState)("");
	const [sortBy, setSortBy] = (0, import_react.useState)("default");
	const [onlyAvailable, setOnlyAvailable] = (0, import_react.useState)(false);
	const [quickCodeOpen, setQuickCodeOpen] = (0, import_react.useState)(false);
	const [quickCodeValue, setQuickCodeValue] = (0, import_react.useState)("");
	const [quickCodeBusy, setQuickCodeBusy] = (0, import_react.useState)(false);
	const [quickCodeError, setQuickCodeError] = (0, import_react.useState)(null);
	const publishedCustomExams = (0, import_react.useMemo)(() => customExams.filter((ex) => ex.isPublished), [customExams]);
	const publishedCustomSubjects = (0, import_react.useMemo)(() => customSubjects.filter((s) => s.isPublished), [customSubjects]);
	const { linkedExamsBySubjectId, standaloneCustomExams } = (0, import_react.useMemo)(() => {
		const activeIds = /* @__PURE__ */ new Set([...subjects.map((s) => s.id), ...publishedCustomSubjects.map((s) => s.id)]);
		const linkedMap = /* @__PURE__ */ new Map();
		const standalone = [];
		for (const ex of publishedCustomExams) if (ex.subjectId && activeIds.has(ex.subjectId)) {
			const list = linkedMap.get(ex.subjectId) ?? [];
			list.push(ex);
			linkedMap.set(ex.subjectId, list);
		} else standalone.push(ex);
		return {
			linkedExamsBySubjectId: linkedMap,
			standaloneCustomExams: standalone
		};
	}, [
		subjects,
		publishedCustomSubjects,
		publishedCustomExams
	]);
	const normalizedQuery = query.trim().toLowerCase();
	const visibleSubjects = (0, import_react.useMemo)(() => filterSubjects(subjects, track, query).filter((subj) => !onlyAvailable ? true : !subj.isLocked).sort((a, b) => {
		if (sortBy === "duration_asc") return a.durationMinutes - b.durationMinutes;
		if (sortBy === "questions_desc") return b.questions.length - a.questions.length;
		return 0;
	}), [
		subjects,
		track,
		query,
		onlyAvailable,
		sortBy
	]);
	const visibleCustomSubjects = (0, import_react.useMemo)(() => publishedCustomSubjects.filter((subj) => {
		if (track === "original" && subj.track !== "scientific") return false;
		if (track === "new" && subj.track !== "literary") return false;
		if (onlyAvailable) {
			const linked = linkedExamsBySubjectId.get(subj.id) ?? [];
			const hasOpen = linked.some((ex) => !ex.isLocked && checkExamScheduleWindow({
				availableFromMs: ex.availableFromMs,
				availableUntilMs: ex.availableUntilMs
			}).open);
			if (linked.length > 0 && !hasOpen) return false;
		}
		if (!normalizedQuery) return true;
		const childTitles = (linkedExamsBySubjectId.get(subj.id) ?? []).map((ex) => ex.title).join(" ");
		return `${subj.title} ${subj.description} ${subj.scopeLabel} ${subj.grade} ${childTitles}`.toLowerCase().includes(normalizedQuery);
	}), [
		publishedCustomSubjects,
		track,
		onlyAvailable,
		linkedExamsBySubjectId,
		normalizedQuery
	]);
	const visibleStandaloneExams = (0, import_react.useMemo)(() => standaloneCustomExams.filter((ex) => {
		if (track === "original" && ex.track !== "scientific") return false;
		if (track === "new" && ex.track !== "literary") return false;
		if (onlyAvailable) {
			const schedule = checkExamScheduleWindow({
				availableFromMs: ex.availableFromMs,
				availableUntilMs: ex.availableUntilMs
			});
			if (ex.isLocked || !schedule.open) return false;
		}
		if (!normalizedQuery) return true;
		return `${ex.title} ${ex.subtitle} ${ex.scopeLabel} ${ex.grade}`.toLowerCase().includes(normalizedQuery);
	}).sort((a, b) => {
		if (sortBy === "duration_asc") return a.durationMinutes - b.durationMinutes;
		if (sortBy === "questions_desc") return (b.questionCount ?? 0) - (a.questionCount ?? 0);
		return 0;
	}), [
		standaloneCustomExams,
		track,
		onlyAvailable,
		normalizedQuery,
		sortBy
	]);
	const scientificCount = subjects.filter((s) => s.isOriginalRepo).length + publishedCustomSubjects.filter((s) => s.track === "scientific").length + standaloneCustomExams.filter((e) => e.track === "scientific").length;
	const literaryCount = subjects.filter((s) => !s.isOriginalRepo).length + publishedCustomSubjects.filter((s) => s.track === "literary").length + standaloneCustomExams.filter((e) => e.track === "literary").length;
	const allCount = subjects.length + publishedCustomSubjects.length + standaloneCustomExams.length;
	const { bestAttemptById, openedExternalIds, gradedHistory } = (0, import_react.useMemo)(() => {
		const bestMap = /* @__PURE__ */ new Map();
		const externalSet = /* @__PURE__ */ new Set();
		const graded = [];
		for (const h of history) {
			const isExt = isExternalLaunchAttempt(h, customExams);
			const key = h.customExamId || h.subjectId;
			if (isExt) {
				if (key) externalSet.add(key);
				if (h.subjectId) externalSet.add(h.subjectId);
				continue;
			}
			if (h.status !== "in_progress") graded.push(h);
			const keys = new Set([h.subjectId, h.customExamId ?? ""].filter(Boolean));
			for (const k of keys) {
				const prev = bestMap.get(k);
				if (!prev || h.percentage > prev.percentage) bestMap.set(k, h);
			}
		}
		return {
			bestAttemptById: bestMap,
			openedExternalIds: externalSet,
			gradedHistory: graded
		};
	}, [history, customExams]);
	const getBestAttempt = (subjectId) => bestAttemptById.get(subjectId) ?? null;
	const hasOpenedExternal = (examId) => openedExternalIds.has(examId);
	const hasNoVisibleItems = visibleSubjects.length === 0 && visibleCustomSubjects.length === 0 && visibleStandaloneExams.length === 0;
	const completedAvg = gradedHistory.length > 0 ? Math.round(gradedHistory.reduce((acc, item) => acc + item.percentage, 0) / gradedHistory.length) : 0;
	const completedBest = gradedHistory.length > 0 ? Math.max(...gradedHistory.map((item) => item.percentage)) : 0;
	const hasCodedExams = subjects.some((s) => s.requiresAccessCode && s.accessCodeHash) || publishedCustomExams.some((ex) => ex.requiresAccessCode && ex.accessCodeHash);
	const handleQuickCodeSubmit = async (e) => {
		e.preventDefault();
		setQuickCodeError(null);
		const trimmed = quickCodeValue.trim();
		if (!trimmed) {
			setQuickCodeError("أدخل كود الدخول الذي استلمته من المعلم أولاً.");
			return;
		}
		const throttle = checkAccessCodeThrottle("__quick_jump__");
		if (throttle.locked) {
			setQuickCodeError(`تم تجميد البحث مؤقتاً لتكرار المحاولات الخاطئة. انتظر ${throttle.remainingSeconds} ثانية.`);
			return;
		}
		setQuickCodeBusy(true);
		try {
			const candidates = [trimmed];
			const upper = trimmed.toUpperCase();
			if (upper !== trimmed) candidates.push(upper);
			for (const ex of publishedCustomExams) {
				if (!ex.requiresAccessCode || !ex.accessCodeHash) continue;
				for (const cand of candidates) if (await hashExamAccessCode(ex.id, cand) === ex.accessCodeHash) {
					clearAccessCodeThrottle("__quick_jump__");
					setQuickCodeValue("");
					setQuickCodeOpen(false);
					onSelectCustomExam(ex);
					return;
				}
			}
			for (const subj of subjects) {
				if (!subj.requiresAccessCode || !subj.accessCodeHash) continue;
				for (const cand of candidates) if (await hashExamAccessCode(subj.id, cand) === subj.accessCodeHash) {
					clearAccessCodeThrottle("__quick_jump__");
					setQuickCodeValue("");
					setQuickCodeOpen(false);
					onSelectSubject(subj, []);
					return;
				}
			}
			const failState = recordAccessCodeFailure("__quick_jump__");
			setQuickCodeError(failState.locked ? `تم تجاوز الحد المسموح. انتظر ${failState.remainingSeconds} ثانية ثم أعد المحاولة.` : "لا يوجد امتحان منشور يطابق هذا الكود. تأكد من كتابة الكود بدقة.");
		} finally {
			setQuickCodeBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "exams",
		className: "scroll-mt-20 border-b border-slate-200/80 bg-[#F4F6FA] py-14 dark:border-white/[0.08] dark:bg-[#060A14]",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "inline-block h-1.5 w-5 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold tracking-wide text-[#1D4ED8] dark:text-[#60A5FA]",
							children: "اختر المادة أو الامتحان"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-1.5 text-2xl font-extrabold tracking-tight text-[#0B1324] sm:text-3xl dark:text-[#F1F5F9]",
						children: "بنوك الأسئلة والامتحانات التفاعلية"
					})] }), allCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "group",
							"aria-label": "تصفية المواد",
							className: "flex max-w-full items-center gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-white p-1 shadow-2xs dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [
								{
									id: "all",
									label: `الكل (${allCount})`
								},
								{
									id: "original",
									label: `العلمي والمالي (${scientificCount})`
								},
								{
									id: "new",
									label: `الأدبي واللغات (${literaryCount})`
								}
							].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTrack(tab.id),
								className: `min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${track === tab.id ? "bg-[#1D4ED8] text-white shadow-xs dark:bg-[#2563EB]" : "text-slate-600 hover:bg-[#F4F6FA] hover:text-[#0B1324] dark:text-slate-400 dark:hover:bg-[#111B33] dark:hover:text-[#F1F5F9]"}`,
								children: tab.label
							}, tab.id))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "subject-search",
									className: "sr-only",
									children: "ابحث عن مادة دراسية أو امتحان"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "subject-search",
									type: "text",
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "ابحث عن مادة أو امتحان...",
									className: "min-h-[42px] w-full rounded-xl border border-slate-200/90 bg-white pr-9 pl-9 text-sm text-[#0B1324] shadow-2xs placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none sm:w-64 dark:border-white/[0.08] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#3B82F6]"
								}),
								query && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setQuery(""),
									"aria-label": "مسح نص البحث",
									className: "absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#111B33] dark:hover:text-slate-200",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									})
								})
							]
						})]
					})]
				}),
				gradedHistory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 grid grid-cols-3 gap-3 rounded-xl border border-blue-500/20 bg-white p-3.5 shadow-2xs dark:border-blue-400/15 dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/50 dark:text-[#60A5FA]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "اختبارات أنجزتها"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-base font-extrabold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
								children: gradedHistory.length
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "أعلى نسبة لك"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-base font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400",
								children: [completedBest, "%"]
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/50 dark:text-amber-400",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-4 w-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: "متوسط مستواك"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-mono text-base font-extrabold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
								children: [completedAvg, "%"]
							})] })]
						})
					]
				}),
				allCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3 rounded-xl border border-slate-200/80 bg-white px-4 py-3 dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: onlyAvailable,
									onChange: (e) => setOnlyAvailable(e.target.checked),
									className: "h-4 w-4 rounded border-slate-300 accent-[#1D4ED8]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المتاحة الآن فقط (إخفاء المغلقة والمجدولة)" })]
							}), hasCodedExams && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setQuickCodeOpen((v) => !v);
									setQuickCodeError(null);
								},
								className: `inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold transition-colors ${quickCodeOpen ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]" : "border-amber-500/40 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-400/30 dark:bg-amber-950/30 dark:text-amber-300"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "لدي كود امتحان مباشر" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 sm:justify-end",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "exams-sort-select",
								className: "text-xs font-medium text-slate-500 dark:text-slate-400",
								children: "ترتيب حسب:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "exams-sort-select",
								value: sortBy,
								onChange: (e) => setSortBy(e.target.value),
								className: "min-h-[38px] rounded-lg border border-slate-200 bg-[#F4F6FA] px-2.5 py-1.5 text-xs font-semibold text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "default",
										children: "الترتيب الافتراضي"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "duration_asc",
										children: "الأقل وقتاً"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "questions_desc",
										children: "الأكثر أسئلة"
									})
								]
							})]
						})]
					}), quickCodeOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleQuickCodeSubmit(e),
						className: "flex flex-col gap-2 border-t border-slate-200/80 pt-3 sm:flex-row sm:items-center dark:border-white/[0.08]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-amber-500",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									dir: "ltr",
									value: quickCodeValue,
									onChange: (e) => {
										setQuickCodeValue(e.target.value);
										setQuickCodeError(null);
									},
									placeholder: "EXM-XXXX",
									className: "h-10 w-full rounded-lg border border-slate-300 bg-[#F4F6FA] pr-9 pl-3 font-mono text-sm font-bold text-[#0B1324] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: quickCodeBusy,
								className: "inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: quickCodeBusy ? "جارٍ البحث..." : "فتح الامتحان بالكود" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-3.5 w-3.5" })]
							}),
							quickCodeError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "w-full text-xs font-semibold text-rose-600 sm:w-auto dark:text-rose-400",
								children: quickCodeError
							})
						]
					})]
				}),
				allCount === 0 && !catalogHydrated ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-label": "جارٍ تحميل المكتبة",
					className: "mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: [
						0,
						1,
						2
					].map((idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-white/[0.08] dark:bg-[#0C1324]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-36 w-full animate-pulse rounded-xl bg-slate-200/75 dark:bg-white/[0.06]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-5 h-5 w-2/3 animate-pulse rounded-md bg-slate-200/80 dark:bg-white/[0.07]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-2.5 h-3.5 w-full animate-pulse rounded-md bg-slate-200/60 dark:bg-white/[0.05]" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mt-6 h-11 w-full animate-pulse rounded-xl bg-blue-100/70 dark:bg-blue-950/40" })
						]
					}, idx))
				}) : allCount === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-slate-200/80 bg-white p-12 text-center shadow-xs dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/60 dark:text-[#60A5FA]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
								className: "h-6 w-6",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-lg font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "المكتبة فارغة حالياً"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mx-auto mt-1.5 max-w-md text-sm text-slate-600 dark:text-slate-400",
							children: "لا توجد مواد أو امتحانات منشورة في المكتبة الآن. يمكن للإدارة إضافة مواد وامتحانات جديدة أو استعادة المواد الافتراضية من لوحة التحكم."
						})
					]
				}) : hasNoVisibleItems ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-slate-200/80 bg-white p-10 text-center dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-slate-600 dark:text-slate-400",
						children: "لا توجد مواد أو امتحانات مطابقة لبحثك. جرّب مسح نص البحث أو اختيار «الكل»."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							setTrack("all");
							setQuery("");
							setOnlyAvailable(false);
							setSortBy("default");
						},
						className: "mt-4 cursor-pointer rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-[#0B1324] hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
						children: "إعادة ضبط التصفية"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: [
						visibleSubjects.map((subject) => {
							const best = getBestAttempt(subject.id);
							const linked = linkedExamsBySubjectId.get(subject.id) ?? [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								"data-testid": `subject-card-${subject.id}`,
								className: "group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_-12px_rgba(11,19,36,0.16)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_14px_30px_-14px_rgba(29,78,216,0.28)] dark:border-white/[0.09] dark:bg-[#0C1324] dark:hover:border-blue-500/45",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [subject.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-44 w-full overflow-hidden border-b border-slate-200/80 bg-[#060A14] dark:border-white/[0.08]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
										src: subject.imageUrl,
										alt: subject.title,
										className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 pb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIconBadge, { iconKey: getBuiltInSubjectIconKey(subject.id) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
												children: subject.isOriginalRepo ? "الفيزياء والمالية" : "اللغات والعلوم الإنسانية"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 text-xl font-bold text-[#0B1324] dark:text-[#F1F5F9]",
											children: subject.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
											children: subject.subtitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subject.grade }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subject.scopeLabel }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [subject.units.length, " وحدات"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [subject.questions.length, " سؤالاً"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [subject.durationMinutes, " دقيقة"] }),
												linked.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
													children: [
														"+",
														linked.length,
														" اختبارات مرفقة"
													]
												})] })
											]
										}),
										(best || subject.isLocked || subject.requiresAccessCode || (subject.maxAttempts ?? 0) > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-wrap items-center gap-2.5 text-xs font-semibold",
											children: [
												subject.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-rose-600 dark:text-rose-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مغلق مؤقتاً" })]
												}),
												subject.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بكود دخول" })]
												}),
												(subject.maxAttempts ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-slate-600 tabular-nums dark:text-slate-300",
													children: [
														"حد ",
														subject.maxAttempts,
														" محاولة"
													]
												}),
												best && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-emerald-700 tabular-nums dark:text-emerald-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"تم الحل · أعلى نتيجة ",
														best.percentage,
														"% (",
														best.score,
														" / ",
														best.maxScore,
														")"
													] })]
												})
											]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-slate-100 px-6 pt-4 pb-6 dark:border-white/[0.06]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectSubject(subject, linked),
										className: "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [subject.isLocked && linked.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: linked.length > 0 ? `استعراض امتحانات ${subject.title}` : subject.isLocked ? "التحقق من حالة الامتحان" : `ابدأ ${subject.title}` })]
									})
								})]
							}, subject.id);
						}),
						visibleCustomSubjects.map((subj) => {
							const linked = linkedExamsBySubjectId.get(subj.id) ?? [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								"data-testid": `custom-subject-card-${subj.id}`,
								className: "group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_-12px_rgba(11,19,36,0.16)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_14px_30px_-14px_rgba(29,78,216,0.28)] dark:border-white/[0.09] dark:bg-[#0C1324] dark:hover:border-blue-500/45",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [subj.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-44 w-full overflow-hidden border-b border-slate-200/80 bg-[#060A14] dark:border-white/[0.08]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
										src: subj.coverImageUrl,
										alt: subj.title,
										className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 pb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIconBadge, { iconKey: subj.iconKey }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
												children: subj.track === "scientific" ? "العلمي والمالي" : "الأدبي واللغات"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 text-xl font-bold text-[#0B1324] dark:text-[#F1F5F9]",
											children: subj.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
											children: subj.description
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subj.grade }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subj.scopeLabel }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
													children: [linked.length, " امتحان متاح"]
												})
											]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-slate-100 px-6 pt-4 pb-6 dark:border-white/[0.06]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCustomSubject(subj, linked),
										className: "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderOpen, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["عرض امتحانات ", subj.title] })]
									})
								})]
							}, subj.id);
						}),
						visibleStandaloneExams.map((exam) => {
							const bestExamAttempt = getBestAttempt(exam.id);
							const openedExternal = !bestExamAttempt && hasOpenedExternal(exam.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								"data-testid": `custom-exam-card-${exam.id}`,
								className: "group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_6px_22px_-12px_rgba(11,19,36,0.16)] transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1D4ED8]/50 hover:shadow-[0_14px_30px_-14px_rgba(29,78,216,0.28)] dark:border-white/[0.09] dark:bg-[#0C1324] dark:hover:border-blue-500/45",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [exam.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative h-44 w-full overflow-hidden border-b border-slate-200/80 bg-[#060A14] dark:border-white/[0.08]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
										src: exam.coverImageUrl,
										alt: exam.title,
										className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-6 pb-4",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-2xs ${exam.sourceType === "interactive" ? "border-blue-200/80 bg-blue-50 text-[#1D4ED8] dark:border-blue-500/25 dark:bg-blue-950/60 dark:text-[#60A5FA]" : exam.sourceType === "html" ? "border-indigo-200/80 bg-indigo-50 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-950/60 dark:text-indigo-400" : "border-emerald-200/80 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-950/60 dark:text-emerald-400"}`,
												children: exam.sourceType === "interactive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, {
													className: "h-5 w-5",
													strokeWidth: 2.1,
													"aria-hidden": "true"
												}) : exam.sourceType === "html" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, {
													className: "h-5 w-5",
													strokeWidth: 2.1,
													"aria-hidden": "true"
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {
													className: "h-5 w-5",
													strokeWidth: 2.1,
													"aria-hidden": "true"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
												children: exam.sourceType === "interactive" ? "امتحان تفاعلي متكامل" : exam.sourceType === "html" ? "نموذج HTML تفاعلي" : "اختبار عبر رابط"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-4 text-xl font-bold text-[#0B1324] dark:text-[#F1F5F9]",
											children: exam.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300",
											children: exam.subtitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.grade }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.scopeLabel }),
												exam.sourceType === "interactive" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [exam.questionCount ?? 0, " سؤال"] })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [exam.totalMarks, " درجة"] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [exam.durationMinutes, " دقيقة"] })
											]
										}),
										(bestExamAttempt || openedExternal || exam.isLocked || exam.requiresAccessCode || exam.maxAttempts > 0 || !checkExamScheduleWindow({
											availableFromMs: exam.availableFromMs,
											availableUntilMs: exam.availableUntilMs
										}).open) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
											children: [
												bestExamAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-emerald-700 tabular-nums dark:text-emerald-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"تم الحل مسبقاً (",
														bestExamAttempt.percentage,
														"%)"
													] })]
												}),
												openedExternal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم الفتح مسبقاً" })]
												}),
												exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-rose-600 dark:text-rose-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مغلق مؤقتاً" })]
												}),
												!exam.isLocked && !checkExamScheduleWindow({
													availableFromMs: exam.availableFromMs,
													availableUntilMs: exam.availableUntilMs
												}).open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-amber-700 dark:text-amber-300",
													children: "مجدول بوقت محدد"
												}),
												exam.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "يتطلب كود دخول" })]
												}),
												exam.maxAttempts > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "tabular-nums text-slate-600 dark:text-slate-300",
													children: [
														"الحد الأقصى: ",
														exam.maxAttempts,
														" محاولة"
													]
												})
											]
										})
									]
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "border-t border-slate-100 px-6 pt-4 pb-6 dark:border-white/[0.06]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onSelectCustomExam(exam),
										className: "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [
											exam.sourceType === "link" && !exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											}),
											exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
												className: "h-4 w-4",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.isLocked ? "التحقق من حالة الامتحان" : `ابدأ ${exam.title}` })
										]
									})
								})]
							}, exam.id);
						})
					]
				})
			]
		})
	});
}
// src/components/SupportFloatingDock.tsx
function SupportFloatingDock({ badgeCount = 0, onOpenSupport }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed right-4 bottom-4 z-30 sm:right-5 sm:bottom-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-[#2563EB]/45 via-sky-400/35 to-amber-400/40 blur-md motion-safe:animate-pulse"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpenSupport,
			"aria-label": "فتح الدعم الفني المباشر",
			title: "الدعم الفني المباشر — متاح الآن لرفع الصور والملفات",
			className: "group relative flex h-12 cursor-pointer items-center gap-2.5 rounded-2xl border border-white/40 bg-gradient-to-br from-[#1D4ED8]/95 via-[#1E3A8A]/95 to-[#0B1324]/95 px-3 text-white shadow-[0_14px_38px_-6px_rgba(37,99,235,0.68),0_0_24px_-4px_rgba(251,191,36,0.35),inset_0_1px_1px_rgba(255,255,255,0.5)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-6px_rgba(37,99,235,0.85),0_0_30px_-2px_rgba(251,191,36,0.5),inset_0_1px_1px_rgba(253,230,138,0.75)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] sm:h-14 sm:gap-3 sm:px-3.5 dark:border-amber-300/35 dark:from-[#1D4ED8]/85 dark:via-[#0F1E4A]/95 dark:to-[#060A14]/95",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-x-1.5 top-1 h-5 rounded-t-xl bg-gradient-to-b from-white/30 to-transparent"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-amber-300/55 bg-white/15 shadow-[inset_0_1px_2px_rgba(255,255,255,0.35),0_0_16px_rgba(251,191,36,0.32)] backdrop-blur-md",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -inset-1 rounded-xl border border-amber-300/45 opacity-60 motion-safe:animate-ping",
							style: { animationDuration: "2.6s" }
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 36 36",
							className: "relative h-5 w-5 drop-shadow-xs transition-transform duration-200 group-hover:scale-105",
							fill: "none",
							"aria-hidden": "true",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M18 4.5C11.373 4.5 6 9.873 6 16.5V21C6 22.657 7.343 24 9 24H10.5C11.328 24 12 23.328 12 22.5V17.25C12 16.422 11.328 15.75 10.5 15.75H8.5C8.9 10.95 12.98 7.2 18 7.2C23.02 7.2 27.1 10.95 27.5 15.75H25.5C24.672 15.75 24 16.422 24 17.25V22.5C24 23.328 24.672 24 25.5 24H27C28.657 24 30 22.657 30 21V16.5C30 9.873 24.627 4.5 18 4.5Z",
									fill: "#FDE68A"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									d: "M27.5 23.5V25.25C27.5 27.321 25.821 29 23.75 29H20.5",
									stroke: "#FFFFFF",
									strokeWidth: "2.2",
									strokeLinecap: "round"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
									x: "14.5",
									y: "27.2",
									width: "6.5",
									height: "3.6",
									rx: "1.8",
									fill: "#FDE68A"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							"aria-hidden": "true",
							className: "absolute -top-1 -left-1 flex h-3 w-3 items-center justify-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full border border-[#0B1324] bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.95)]" })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "hidden text-right sm:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex items-center gap-1.5 text-xs font-extrabold tracking-tight text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الدعم المباشر" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-[10px] font-medium text-amber-200/95",
						children: "متاح الآن · صور وملفات"
					})]
				}),
				badgeCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex h-5 min-w-[20px] items-center justify-center rounded-lg border border-amber-300/70 bg-amber-400 px-1.5 font-mono text-[10px] font-extrabold text-[#0B1324] tabular-nums shadow-[0_0_12px_rgba(251,191,36,0.6)]",
					children: badgeCount
				})
			]
		})]
	});
}
// src/data/extractedExams.ts
var PHYSICS_LESSONS = [
	"متجهات السرعة والسرعة النسبية",
	"حركة المقذوفات الأفقية",
	"حركة المقذوفات بزاوية",
	"عزم القوة",
	"اتزان القوى",
	"القدرة والكفاءة",
	"كمية التحرك والدفع",
	"حفظ كمية التحرك"
];
var PHYSICS_QUESTIONS = [
	{
		"id": "phys-1",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "يتحرك قارب مقدمته عمودية على الضفتين بسرعة 4.0 m/s بالنسبة للماء، بينما يجري النهر شرقاً بسرعة 3.0 m/s. ما سرعة القارب بالنسبة للضفة؟",
		"options": [
			"1.0 m/s",
			"5.0 m/s",
			"7.0 m/s",
			"12 m/s"
		],
		"correctIndex": 1,
		"explanation": "المركبتان متعامدتان، إذن v = √(4² + 3²) = 5.0 m/s، وتكون المحصلة نحو الشمال الشرقي.",
		"points": 1
	},
	{
		"id": "phys-2",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "يعبر قارب نهراً عرضه 120 m بسرعة 6.0 m/s عمودياً على الضفة بالنسبة للماء، ويجري التيار شرقاً بسرعة 8.0 m/s. ما إزاحته شرقاً أثناء العبور؟",
		"options": [
			"80 m",
			"120 m",
			"160 m",
			"240 m"
		],
		"correctIndex": 2,
		"explanation": "زمن العبور يعتمد على المركبة العمودية فقط: t = 120 ÷ 6 = 20 s، ثم x = 8.0 × 20 = 160 m شرقاً.",
		"points": 1
	},
	{
		"id": "phys-3",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "يتحرك قطار شرقاً بسرعة 8.0 m/s، ويسقط المطر رأسياً إلى أسفل بسرعة 6.0 m/s بالنسبة للأرض. ما مقدار سرعة المطر بالنسبة لراكب القطار؟",
		"options": [
			"2.0 m/s",
			"7.0 m/s",
			"10 m/s",
			"14 m/s"
		],
		"correctIndex": 2,
		"explanation": "الراكب يرى للمطر مركبة أفقية 8 غرباً ومركبة رأسية 6 لأسفل: v = √(8² + 6²) = 10 m/s.",
		"points": 1
	},
	{
		"id": "phys-4",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "يتحرك قارب بسرعة 5.0 m/s بالنسبة للماء، والتيار شرقاً بسرعة 3.0 m/s. وُجِّه القارب مائلاً عكس التيار ليعبر عمودياً على الضفة. ما سرعته بالنسبة للضفة؟",
		"options": [
			"2.0 m/s",
			"4.0 m/s",
			"5.0 m/s",
			"8.0 m/s"
		],
		"correctIndex": 1,
		"explanation": "لينعدم الانحراف تعادل مركبة سرعة القارب غرباً سرعة التيار شرقاً: v = √(5² − 3²) = 4.0 m/s.",
		"points": 1
	},
	{
		"id": "phys-5",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "تتحرك طائرة شرقاً بسرعة 120 m/s بالنسبة للهواء، وتهب رياح شمالاً بسرعة 50 m/s. ما سرعتها بالنسبة للأرض؟",
		"options": [
			"70 m/s شرقاً",
			"170 m/s شمال شرق",
			"130 m/s بزاوية 23° شمال الشرق",
			"130 m/s بزاوية 67° شمال الشرق"
		],
		"correctIndex": 2,
		"explanation": "v = √(120² + 50²) = 130 m/s، والزاوية مع الشرق θ = tan⁻¹(50/120) ≈ 23° شمال الشرق.",
		"points": 1
	},
	{
		"id": "phys-6",
		"unitIndex": 1,
		"unitLabel": "الدرس 1: متجهات السرعة والسرعة النسبية",
		"type": "mcq",
		"prompt": "تطير طائرة بسرعة 220 m/s بالنسبة للهواء فتقطع 3.6×10⁵ m شرقاً ثم تعود المسافة نفسها غرباً، وتهب رياح شرقاً بسرعة 20 m/s طوال الرحلة. ما نسبة زمن العودة إلى زمن الذهاب؟",
		"options": [
			"5 : 6",
			"6 : 5",
			"1 : 1",
			"11 : 10"
		],
		"correctIndex": 1,
		"explanation": "الذهاب: 220 + 20 = 240 m/s فالزمن 1500 s. العودة: 220 − 20 = 200 m/s فالزمن 1800 s. النسبة 1800 : 1500 = 6 : 5.",
		"points": 1
	},
	{
		"id": "phys-7",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "بماذا تتميز المركبة الأفقية للسرعة في حركة مقذوف أفقي (مع إهمال مقاومة الهواء)؟",
		"options": [
			"تسارع ثابت",
			"سرعة ثابتة",
			"سرعة متزايدة",
			"تسارع متزايد"
		],
		"correctIndex": 1,
		"explanation": "لا توجد قوة أفقية فالعجلة الأفقية aₓ = 0، وتبقى السرعة الأفقية ثابتة.",
		"points": 1
	},
	{
		"id": "phys-8",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "يُطلق جسم أفقياً بسرعة 4.0 m/s من ارتفاع معين فيصل إلى الأرض خلال 2.0 s. احسب الارتفاع والمدى الأفقي. (g = 9.8 m/s²)",
		"options": [
			"h = 19.6 m ، R = 8.0 m",
			"h = 9.8 m ، R = 8.0 m",
			"h = 19.6 m ، R = 4.0 m",
			"h = 39.2 m ، R = 8.0 m"
		],
		"correctIndex": 0,
		"explanation": "h = ½gt² = ½(9.8)(2)² = 19.6 m ، R = vₓt = 4.0 × 2.0 = 8.0 m.",
		"points": 1
	},
	{
		"id": "phys-9",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "ماذا ينتج عن مضاعفة السرعة الأفقية الابتدائية لمقذوف أفقي مع بقاء الارتفاع ثابتاً؟",
		"options": [
			"مضاعفة زمن الطيران",
			"خفض زمن الطيران للنصف",
			"مضاعفة المدى الأفقي",
			"زيادة المدى لأربعة أمثاله"
		],
		"correctIndex": 2,
		"explanation": "الزمن t = √(2h/g) لا يعتمد على السرعة الأفقية فيبقى ثابتاً، أما R = vₓt فيتضاعف.",
		"points": 1
	},
	{
		"id": "phys-10",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "تنطلق كرة بلياردو أفقياً بسرعة 2.4 m/s من طاولة ارتفاعها 0.60 m. احسب زمن سقوطها والمسافة الأفقية من حافة الطاولة إلى مكان هبوطها. (g = 9.8 m/s²)",
		"options": [
			"0.350 s و 0.840 m",
			"0.350 s و 1.68 m",
			"0.700 s و 1.68 m",
			"0.245 s و 0.588 m"
		],
		"correctIndex": 0,
		"explanation": "t = √(2 × 0.60 ÷ 9.8) = 0.350 s ، R = 2.4 × 0.350 = 0.840 m.",
		"points": 1
	},
	{
		"id": "phys-11",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "قُذف جسم أفقياً من أعلى مبنى ارتفاعه 45 m بسرعة 20 m/s. احسب زمن الوصول للأرض والمدى الأفقي. (g = 10 m/s²)",
		"options": [
			"3.0 s و 60 m",
			"4.5 s و 90 m",
			"3.0 s و 30 m",
			"9.0 s و 180 m"
		],
		"correctIndex": 0,
		"explanation": "t = √(2 × 45 ÷ 10) = 3.0 s ، R = 20 × 3 = 60 m.",
		"points": 1
	},
	{
		"id": "phys-12",
		"unitIndex": 2,
		"unitLabel": "الدرس 2: حركة المقذوفات الأفقية",
		"type": "mcq",
		"prompt": "قُذفت عينة صخرية أفقياً بسرعة 8 m/s من ارتفاع 20 m على سطح القمر حيث g = 1.6 m/s². ما المدى الأفقي؟",
		"options": [
			"20 m",
			"32 m",
			"40 m",
			"64 m"
		],
		"correctIndex": 2,
		"explanation": "t = √(2 × 20 ÷ 1.6) = 5 s ، R = 8 × 5 = 40 m.",
		"points": 1
	},
	{
		"id": "phys-13",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "ما الزاوية التي تحقق أكبر مدى أفقي مع ثبات السرعة الابتدائية (عند العودة لمستوى الإطلاق)؟",
		"options": [
			"30°",
			"45°",
			"60°",
			"90°"
		],
		"correctIndex": 1,
		"explanation": "R = v₀² sin 2θ ÷ g تبلغ قيمتها العظمى عندما sin 2θ = 1 أي 2θ = 90° و θ = 45°.",
		"points": 1
	},
	{
		"id": "phys-14",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "قُذف جسم بسرعة v₀ بزاوية 30° مع الأفقي. ما الزاوية الأخرى التي تحقق المدى نفسه بالسرعة ذاتها؟",
		"options": [
			"30°",
			"45°",
			"60°",
			"75°"
		],
		"correctIndex": 2,
		"explanation": "الزاويتان المتتامتان لهما قيمة sin 2θ نفسها: θ₂ = 90° − 30° = 60°.",
		"points": 1
	},
	{
		"id": "phys-15",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "قُذفت كرة بسرعة 20 m/s بزاوية 60° مع الأفقي وعادت إلى مستوى القذف. ما زمن التحليق الكلي؟ (g = 9.8 m/s²)",
		"options": [
			"1.77 s",
			"3.53 s",
			"2.04 s",
			"4.08 s"
		],
		"correctIndex": 1,
		"explanation": "T = 2v₀ sin θ ÷ g = 2(20)(sin 60°) ÷ 9.8 = 3.53 s.",
		"points": 1
	},
	{
		"id": "phys-16",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "في المقذوف السابق (20 m/s بزاوية 60° و g = 9.8 m/s²) ما أقصى ارتفاع تصل إليه الكرة؟",
		"options": [
			"7.65 m",
			"15.31 m",
			"20.4 m",
			"30.6 m"
		],
		"correctIndex": 1,
		"explanation": "v₀y = 20 sin 60° = 17.32 m/s ، H = (17.32)² ÷ (2 × 9.8) = 15.31 m.",
		"points": 1
	},
	{
		"id": "phys-17",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "عند أقصى ارتفاع، ماذا تساوي سرعة المقذوف بزاوية؟",
		"options": [
			"صفر",
			"قيمة عظمى",
			"المركبة الرأسية للسرعة الابتدائية",
			"المركبة الأفقية للسرعة الابتدائية"
		],
		"correctIndex": 3,
		"explanation": "عند القمة تنعدم المركبة الرأسية وتبقى vₓ = v₀ cos θ ثابتة، فالسرعة تساوي v₀ cos θ.",
		"points": 1
	},
	{
		"id": "phys-18",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "قُذف جسم بسرعة v₀ بزاوية θ مع الأفقي. عند أي زاوية يتساوى أقصى ارتفاع مع المدى الأفقي؟",
		"options": [
			"45°",
			"24°",
			"76°",
			"90°"
		],
		"correctIndex": 2,
		"explanation": "بمساواة v₀² sin²θ ÷ 2g مع v₀² sin 2θ ÷ g نحصل على tan θ = 4 ومنها θ ≈ 76°.",
		"points": 1
	},
	{
		"id": "phys-19",
		"unitIndex": 3,
		"unitLabel": "الدرس 3: حركة المقذوفات بزاوية",
		"type": "mcq",
		"prompt": "ركل لاعب كرة قدم بسرعة 30 m/s وبزاوية 60° مع الرأسي. أوجد مداها الأفقي مع افتراض العودة لمستوى الركل. (g = 9.8 m/s²)",
		"options": [
			"45.9 m",
			"79.53 m",
			"91.8 m",
			"159 m"
		],
		"correctIndex": 1,
		"explanation": "الزاوية مع الأفقي = 90° − 60° = 30°، إذن R = 30² × sin 60° ÷ 9.8 = 79.53 m.",
		"points": 1
	},
	{
		"id": "phys-20",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "ما وحدة قياس عزم القوة في النظام الدولي؟",
		"options": [
			"N",
			"J",
			"N·m",
			"m/s"
		],
		"correctIndex": 2,
		"explanation": "العزم = القوة × البعد العمودي، فوحدته نيوتن·متر (N·m).",
		"points": 1
	},
	{
		"id": "phys-21",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "تؤثر قوة مقدارها 5.0 N عمودياً على ذراع طوله 2.0 m من نقطة الارتكاز. احسب مقدار عزمها.",
		"options": [
			"2.5 N·m",
			"7.0 N·m",
			"10.0 N·m",
			"3.0 N·m"
		],
		"correctIndex": 2,
		"explanation": "|M| = F × d = 5.0 × 2.0 = 10.0 N·m.",
		"points": 1
	},
	{
		"id": "phys-22",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "قوة 4.0 N تؤثر عند طرف ذراع طوله 0.30 m بزاوية 45° معه. احسب مقدار العزم. (sin 45° ≈ 0.71)",
		"options": [
			"0.85 N·m",
			"1.2 N·m",
			"1.7 N·m",
			"6.0 N·m"
		],
		"correctIndex": 0,
		"explanation": "|M| = F r sin θ = 4.0 × 0.30 × 0.71 = 0.852 N·m ≈ 0.85 N·m.",
		"points": 1
	},
	{
		"id": "phys-23",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "من أي نقطة يُفتح الباب بسهولة أكبر عند دفعه بالقوة نفسها وباتجاه متعامد مع الباب؟",
		"options": [
			"المفصلة مباشرة",
			"المقبض البعيد عن المفصلة",
			"منتصف الباب فقط",
			"لا فرق بين النقاط"
		],
		"correctIndex": 1,
		"explanation": "المقبض البعيد يعطي ذراع قوة أكبر فينتج عزماً أكبر بالقوة نفسها.",
		"points": 1
	},
	{
		"id": "phys-24",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "تؤثر قوة 6.0 N عند طرف رافعة طولها 0.50 m بزاوية 30° معها. ما مقدار عزمها حول الطرف الآخر؟",
		"options": [
			"0.3 N·m",
			"0.9 N·m",
			"1.5 N·m",
			"0.5 N·m"
		],
		"correctIndex": 2,
		"explanation": "|M| = F r sin 30° = 6.0 × 0.50 × 0.5 = 1.5 N·m.",
		"points": 1
	},
	{
		"id": "phys-25",
		"unitIndex": 4,
		"unitLabel": "الدرس 4: عزم القوة",
		"type": "mcq",
		"prompt": "أربع قوى متساوية المقدار F تؤثر عند طرف قضيب: F₁ مائلة لأعلى، F₂ في امتداد القضيب، F₃ عمودية على القضيب نحو الأسفل، F₄ مائلة لأسفل. أيها يسبب أكبر عزم لدوران القضيب حول نقطة الارتكاز O؟",
		"options": [
			"F₁",
			"F₂",
			"F₃",
			"F₄"
		],
		"correctIndex": 2,
		"explanation": "F₃ عمودية على القضيب فلها أكبر ذراع عمودي، وF₂ خط عملها يمر بالمحور فعزمها صفر، والمائلتان عزمهما أصغر.",
		"points": 1
	},
	{
		"id": "phys-26",
		"unitIndex": 5,
		"unitLabel": "الدرس 5: اتزان القوى",
		"type": "mcq",
		"prompt": "ما الصورة الرياضية لشرط الاتزان الانتقالي؟",
		"options": [
			"ΣF = mg",
			"ΣF = 0",
			"ΣF = ma حيث a ≠ 0",
			"ΣF = F₁ − F₂ فقط"
		],
		"correctIndex": 1,
		"explanation": "عند الاتزان a = 0 فمحصلة القوى المؤثرة تساوي صفراً (ΣF = 0).",
		"points": 1
	},
	{
		"id": "phys-27",
		"unitIndex": 5,
		"unitLabel": "الدرس 5: اتزان القوى",
		"type": "mcq",
		"prompt": "مصباح كتلته 4.0 kg معلق بكابل وحبل أفقي شدّه P = 15 N. احسب شد الكابل T. (g = 9.8 m/s²)",
		"options": [
			"15 N",
			"39.2 N",
			"41.97 N",
			"54.2 N"
		],
		"correctIndex": 2,
		"explanation": "المركبتان المتعامدتان للشد: 15 N أفقياً و39.2 N رأسياً، إذن T = √(15² + 39.2²) = 41.97 N.",
		"points": 1
	},
	{
		"id": "phys-28",
		"unitIndex": 5,
		"unitLabel": "الدرس 5: اتزان القوى",
		"type": "mcq",
		"prompt": "مصباح متدلٍّ بكابلين متماثلين زاوية كل منهما مع الأفقي θ. إذا نقصت θ فأصبح الكابلان أقرب إلى الأفقي مع ثبات الوزن، فماذا يحدث للشد في كل كابل؟",
		"options": [
			"يزداد",
			"يقل",
			"يبقى ثابتاً",
			"يصبح صفراً"
		],
		"correctIndex": 0,
		"explanation": "من 2T sin θ = mg نجد T = mg ÷ (2 sin θ)؛ نقص θ يقلل sin θ فيزداد الشد.",
		"points": 1
	},
	{
		"id": "phys-29",
		"unitIndex": 5,
		"unitLabel": "الدرس 5: اتزان القوى",
		"type": "mcq",
		"prompt": "تدلّت قطعة معدنية كتلتها 1.5 kg من نابضين خفيفين متماثلين، يصنع كل منهما 40° مع الرأسي، وثابت كل نابض 60 N/m. احسب القوة F في كل نابض. (cos 40° ≈ 0.77 ، g = 9.8 m/s²)",
		"options": [
			"7.35 N",
			"9.55 N",
			"14.7 N",
			"19.1 N"
		],
		"correctIndex": 1,
		"explanation": "المركبة الرأسية: 2F cos 40° = mg ⇒ F = 1.5 × 9.8 ÷ (2 × 0.77) ≈ 9.55 N. ثابت النابض لا يلزم هنا.",
		"points": 1
	},
	{
		"id": "phys-30",
		"unitIndex": 5,
		"unitLabel": "الدرس 5: اتزان القوى",
		"type": "mcq",
		"prompt": "جسم متزن تحت تأثير ثلاث قوى على خط واحد: F₁ = 10 N لأعلى و F₂ = 6 N لأسفل. ما القوة الثالثة؟",
		"options": [
			"4 N لأعلى",
			"4 N لأسفل",
			"16 N لأعلى",
			"صفر"
		],
		"correctIndex": 1,
		"explanation": "باختيار الأعلى موجباً: 10 − 6 + F₃ = 0 ⇒ F₃ = −4 N أي 4 N لأسفل.",
		"points": 1
	},
	{
		"id": "phys-31",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "ما وحدة القدرة في النظام الدولي؟",
		"options": [
			"الجول J",
			"الواط W",
			"النيوتن N",
			"الكيلوجرام kg"
		],
		"correctIndex": 1,
		"explanation": "القدرة = الشغل ÷ الزمن، و 1 W = 1 J/s.",
		"points": 1
	},
	{
		"id": "phys-32",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "يرفع المصعدان A و B حِملاً كتلته 600 kg إلى ارتفاع 9.0 m؛ A في 24 s و B في 12 s. ما قدرة المصعد B؟ (g = 9.8 m/s²)",
		"options": [
			"1102 W",
			"2205 W",
			"4410 W",
			"52920 W"
		],
		"correctIndex": 2,
		"explanation": "الشغل المفيد W = mgh = 600 × 9.8 × 9 = 52920 J، و P_B = 52920 ÷ 12 = 4410 W وهي ضعف قدرة A.",
		"points": 1
	},
	{
		"id": "phys-33",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "جهاز كفاءته 40% وطاقة دخله الكلية 250 J. ما طاقة خرجه المفيدة؟",
		"options": [
			"100 J",
			"250 J",
			"62.5 J",
			"400 J"
		],
		"correctIndex": 0,
		"explanation": "الطاقة المفيدة = 0.40 × 250 = 100 J.",
		"points": 1
	},
	{
		"id": "phys-34",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "سخان ماء يستقبل قدرة 2400 W وينتج قدرة حرارية مفيدة 2040 W. احسب كفاءته.",
		"options": [
			"85%",
			"15%",
			"117%",
			"60%"
		],
		"correctIndex": 0,
		"explanation": "η = P_useful ÷ P_in × 100% = 2040 ÷ 2400 × 100% = 85%.",
		"points": 1
	},
	{
		"id": "phys-35",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "يسحب حصان عربة بقوة 500 N في اتجاه حركتها لمسافة 40 m خلال 20 s. احسب القدرة المتولدة.",
		"options": [
			"250 W",
			"1000 W",
			"10000 W",
			"20000 W"
		],
		"correctIndex": 1,
		"explanation": "W = Fd = 500 × 40 = 20000 J ، P = W ÷ t = 20000 ÷ 20 = 1000 W.",
		"points": 1
	},
	{
		"id": "phys-36",
		"unitIndex": 6,
		"unitLabel": "الدرس 6: القدرة والكفاءة",
		"type": "mcq",
		"prompt": "يصعد ثلاثة أشخاص السلم نفسه (الارتفاع نفسه): A كتلته 40 kg في 4 s، B كتلته 50 kg في 5 s، C كتلته 60 kg في 3 s. أيهم يبذل أكبر قدرة؟",
		"options": [
			"A",
			"B",
			"C",
			"متساوية في الحالات الثلاث"
		],
		"correctIndex": 2,
		"explanation": "عند ثبات الارتفاع تتناسب القدرة مع m ÷ t: للأول 10 وللثاني 10 وللثالث 20، فالشخص C هو الأكبر.",
		"points": 1
	},
	{
		"id": "phys-37",
		"unitIndex": 7,
		"unitLabel": "الدرس 7: كمية التحرك والدفع",
		"type": "mcq",
		"prompt": "يتحرك شخص A كتلته 40 kg شرقاً بسرعة 0.3 m/s، ويتحرك شخص B كتلته 60 kg غرباً بسرعة 0.2 m/s. أيهما يمتلك كمية تحرك أكبر في المقدار؟",
		"options": [
			"الشخص A",
			"الشخص B",
			"متساويان في المقدار",
			"لا يمكن التحديد"
		],
		"correctIndex": 2,
		"explanation": "|p_A| = 40 × 0.3 = 12 kg·m/s و |p_B| = 60 × 0.2 = 12 kg·m/s. المقداران متساويان والاتجاهان متعاكسان.",
		"points": 1
	},
	{
		"id": "phys-38",
		"unitIndex": 7,
		"unitLabel": "الدرس 7: كمية التحرك والدفع",
		"type": "mcq",
		"prompt": "يؤثر مضرب في كرة تنس لمدة 4×10⁻³ s فيكسبها من السكون سرعة 50 m/s. إذا كانت كتلتها 0.060 kg، فما الدفع الذي تلقته؟",
		"options": [
			"0.3 N·s",
			"3.0 N·s",
			"12.5 N·s",
			"750 N·s"
		],
		"correctIndex": 1,
		"explanation": "J = Δp = m(v_f − v_i) = 0.060 × (50 − 0) = 3.0 N·s، ولا يلزم زمن التلامس لهذا الحساب.",
		"points": 1
	},
	{
		"id": "phys-39",
		"unitIndex": 7,
		"unitLabel": "الدرس 7: كمية التحرك والدفع",
		"type": "mcq",
		"prompt": "كرة كتلتها 0.10 kg تتحرك بسرعة 8 m/s، ثم ضُربت فتحركت بسرعة 6 m/s في اتجاه عمودي على حركتها الابتدائية. ما مقدار الدفع؟",
		"options": [
			"0.60 N·s",
			"1.00 N·s",
			"1.40 N·s",
			"20 N·s"
		],
		"correctIndex": 1,
		"explanation": "كمية التحرك قبل الضرب 0.80 وبعده 0.60 والاتجاهان متعامدان: J = √(0.8² + 0.6²) = 1.00 N·s.",
		"points": 1
	},
	{
		"id": "phys-40",
		"unitIndex": 7,
		"unitLabel": "الدرس 7: كمية التحرك والدفع",
		"type": "mcq",
		"prompt": "إذا تضاعف زمن التصادم مع ثبات التغير في كمية التحرك، فماذا يحدث للقوة المتوسطة؟",
		"options": [
			"تتضاعف",
			"تقل للنصف",
			"لا تتغير",
			"تزداد أربعة أمثال"
		],
		"correctIndex": 1,
		"explanation": "F̄ = |Δp| ÷ Δt، فعند مضاعفة Δt تصبح القوة F̄ ÷ 2.",
		"points": 1
	},
	{
		"id": "phys-41",
		"unitIndex": 7,
		"unitLabel": "الدرس 7: كمية التحرك والدفع",
		"type": "mcq",
		"prompt": "كرة كتلتها 0.20 kg تتحرك شرقاً بسرعة 5 m/s ثم ضُربت فتحركت غرباً بسرعة 3 m/s. ما مقدار الدفع واتجاهه؟",
		"options": [
			"0.4 N·s غرباً",
			"1.0 N·s شرقاً",
			"1.6 N·s غرباً",
			"1.6 N·s شرقاً"
		],
		"correctIndex": 2,
		"explanation": "باعتبار الشرق موجباً: J = m(v_f − v_i) = 0.20 × (−3 − 5) = −1.6 N·s أي 1.6 N·s غرباً.",
		"points": 1
	},
	{
		"id": "phys-42",
		"unitIndex": 8,
		"unitLabel": "الدرس 8: حفظ كمية التحرك",
		"type": "mcq",
		"prompt": "جسم A كتلته 2.0 kg وسرعته 6.0 m/s يصطدم بجسم B كتلته 4.0 kg يتحرك عكسه بسرعة 2.0 m/s. إذا التصقا، فما سرعتهما واتجاههما؟",
		"options": [
			"0.67 m/s في اتجاه A",
			"0.67 m/s في اتجاه B",
			"2.0 m/s في اتجاه A",
			"2.0 m/s في اتجاه B"
		],
		"correctIndex": 0,
		"explanation": "نختار اتجاه A موجباً: v = [2(6) + 4(−2)] ÷ (2 + 4) = 4 ÷ 6 = 0.67 m/s في اتجاه حركة A الأصلية.",
		"points": 1
	},
	{
		"id": "phys-43",
		"unitIndex": 8,
		"unitLabel": "الدرس 8: حفظ كمية التحرك",
		"type": "mcq",
		"prompt": "جسم كتلته 0.50 kg يتحرك شرقاً بسرعة 6.0 m/s يصطدم بجسم ساكن كتلته 1.00 kg ويلتحمان. احسب السرعة المشتركة بعد التصادم.",
		"options": [
			"1.0 m/s",
			"2.0 m/s",
			"3.0 m/s",
			"6.0 m/s"
		],
		"correctIndex": 1,
		"explanation": "v_f = [0.50(6.0) + 1.00(0)] ÷ (0.50 + 1.00) = 2.0 m/s شرقاً.",
		"points": 1
	},
	{
		"id": "phys-44",
		"unitIndex": 8,
		"unitLabel": "الدرس 8: حفظ كمية التحرك",
		"type": "mcq",
		"prompt": "تنطلق قذيفة أفقياً شرقاً من مدفع على أرض أفقية. كيف يتحرك المدفع أثناء الإطلاق (مع إهمال الدفع الخارجي الأفقي)؟",
		"options": [
			"شرقاً بسرعة القذيفة نفسها",
			"غرباً بسرعة أقل من سرعة القذيفة",
			"غرباً بسرعة القذيفة نفسها",
			"يبقى ساكناً"
		],
		"correctIndex": 1,
		"explanation": "كمية التحرك الكلية قبل الإطلاق صفر: m_c v_c + m_p v_p = 0، فيرتد المدفع غرباً، وتقل سرعة ارتداده لأن كتلته أكبر.",
		"points": 1
	},
	{
		"id": "phys-45",
		"unitIndex": 8,
		"unitLabel": "الدرس 8: حفظ كمية التحرك",
		"type": "mcq",
		"prompt": "يصطدم جسم A كتلته 0.30 kg وسرعته 4.0 m/s بجسم B كتلته 0.60 kg ساكن على سطح أملس. بعد التصادم يتحرك A عمودياً على خط الحركة الأصلي لأعلى، و B بزاوية 60° أسفل الخط الأصلي. ما سرعة B بعد التصادم؟",
		"options": [
			"2.0 m/s",
			"4.0 m/s",
			"6.93 m/s",
			"8.0 m/s"
		],
		"correctIndex": 1,
		"explanation": "أفقياً: 0.30(4.0) = 0.60 v_B cos 60° ⇒ v_B = 1.2 ÷ (0.60 × 0.5) = 4.0 m/s.",
		"points": 1
	},
	{
		"id": "phys-46",
		"unitIndex": 8,
		"unitLabel": "الدرس 8: حفظ كمية التحرك",
		"type": "mcq",
		"prompt": "يوضح المنحنى قوة مؤثرة في جسم كتلته 1.50 kg خلال 0 إلى 6 s. القوة ترتفع خطياً من الصفر إلى 6 N عند 3 s ثم تنخفض للصفر عند 6 s. إذا بدأ من السكون فما سرعته النهائية؟",
		"options": [
			"6.0 m/s",
			"9.0 m/s",
			"12 m/s",
			"18 m/s"
		],
		"correctIndex": 2,
		"explanation": "الدفع = مساحة المثلث = ½ × 6 s × 6 N = 18 N·s، ثم v_f = J ÷ m = 18 ÷ 1.50 = 12 m/s.",
		"points": 1
	}
];
var EXAMS_CATALOG = [
	{
		id: "physics",
		title: "امتحان الفيزياء",
		subtitle: "الامتحان الشامل في الفيزياء — المتجهات، المقذوفات، العزم، الاتزان، وكمية التحرك.",
		grade: "الصف الثاني الثانوي",
		scopeLabel: "الأسابيع من ٥ إلى ١٢",
		durationMinutes: 90,
		totalMarks: PHYSICS_QUESTIONS.length,
		isOriginalRepo: true,
		units: PHYSICS_LESSONS,
		questions: PHYSICS_QUESTIONS,
		imageUrl: "/src/assets/images/subject_physics_cover_1796503389628.jpg"
	},
	{
		id: "finance",
		title: "امتحان الثقافة المالية",
		subtitle: "الامتحان الملكي الشامل في الثقافة المالية — النقود، التمويل، العرض والطلب، والاستثمار.",
		grade: "الصف الثاني الثانوي",
		scopeLabel: "الأسابيع من ١ إلى ٦",
		durationMinutes: 170,
		totalMarks: 100,
		isOriginalRepo: true,
		units: [
			"الأسبوع ١: النقود والشمول المالي",
			"الأسبوع ٢: التمويل والاستثمار",
			"الأسبوع ٣: العرض والطلب وتوازن السوق",
			"الأسبوع ٤: الادخار والميزانية",
			"الأسبوع ٥: المخاطر والتأمين",
			"الأسبوع ٦: ريادة الأعمال والتخطيط"
		],
		questions: [
			{
				"id": "fin-1",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "mcq",
				"prompt": "ما العيب الجوهري في نظام المقايضة الذي دفع المجتمعات لاستخدام النقود؟",
				"options": [
					"صعوبة تخزين النقود",
					"الحاجة إلى التوافق المزدوج للرغبات بين الطرفين",
					"ارتفاع تكلفة طباعة السلع",
					"منع الدولة للتبادل"
				],
				"correctIndex": 1,
				"explanation": "المقايضة تتطلب أن يمتلك كل طرف ما يريده الآخر.",
				"points": 2.5
			},
			{
				"id": "fin-2",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "mcq",
				"prompt": "عند تسعير كتاب بـ 80 جنيهًا وقلم بـ 5 جنيهات، تؤدي النقود وظيفة:",
				"options": [
					"مخزن للقيمة",
					"وسيط للتبادل فقط",
					"وحدة للحساب",
					"أداة للادخار"
				],
				"correctIndex": 2,
				"explanation": "النقود تُستخدم للتعبير عن أسعار السلع، أي وحدة حساب.",
				"points": 2.5
			},
			{
				"id": "fin-3",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "tf",
				"prompt": "«النقود تصلح لحفظ القيمة نسبيًا بخلاف السلع سريعة التلف مثل الطعام».",
				"options": ["صح", "خطأ"],
				"correctIndex": 0,
				"explanation": "صحيح؛ النقود مخزن للقيمة نسبيًا.",
				"points": 2.5
			},
			{
				"id": "fin-4",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "mcq",
				"prompt": "ادخرت مبلغًا ثابتًا بينما ارتفعت الأسعار ارتفاعًا مستمرًا، فماذا يحدث؟",
				"options": [
					"تزيد قوتها الشرائية",
					"تنخفض قوتها الشرائية",
					"لا يتغير شيء",
					"تتحول إلى أصول مشفرة"
				],
				"correctIndex": 1,
				"explanation": "التضخم يقلل القوة الشرائية للمدخرات.",
				"points": 2.5
			},
			{
				"id": "fin-5",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "mcq",
				"prompt": "أي مما يلي يُعد نقودًا قانونية إلزامية في مصر؟",
				"options": [
					"الأصول المشفرة",
					"نقاط المتجر",
					"النقود التي يصدرها البنك المركزي المصري",
					"أسهم الشركات"
				],
				"correctIndex": 2,
				"explanation": "البنك المركزي هو الجهة المصدرة للنقود الإلزامية، والأصول المشفرة ليست نقودًا قانونية.",
				"points": 2.5
			},
			{
				"id": "fin-6",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "mcq",
				"prompt": "أي خدمة تيسّر وصول من لا يملكون حسابًا مصرفيًا إلى الخدمات المالية، وتدعم الشمول المالي؟",
				"options": [
					"الأسهم",
					"محفظة الهاتف المحمول",
					"الجمعية العامة",
					"المقايضة"
				],
				"correctIndex": 1,
				"explanation": "محافظ الهاتف المحمول تُسهّل الوصول للخدمات المالية.",
				"points": 2.5
			},
			{
				"id": "fin-7",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "mcq",
				"prompt": "حصول شركة على أموال المستثمرين مباشرةً بإصدار أسهم يُسمى:",
				"options": [
					"تمويلًا مباشرًا",
					"تمويلًا غير مباشر",
					"استبعادًا ماليًا",
					"تضخمًا"
				],
				"correctIndex": 0,
				"explanation": "التمويل المباشر يتم دون وسيط مالي.",
				"points": 2.5
			},
			{
				"id": "fin-8",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "tf",
				"prompt": "«ينقل التمويل الأموال من الوحدات ذات العجز إلى الوحدات ذات الفائض».",
				"options": ["صح", "خطأ"],
				"correctIndex": 1,
				"explanation": "العكس صحيح: من الوحدات ذات الفائض إلى ذات العجز.",
				"points": 2.5
			},
			{
				"id": "fin-9",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "mcq",
				"prompt": "السهم هو:",
				"options": [
					"قرض على الشركة",
					"وحدة ملكية في شركة",
					"وثيقة تأمين",
					"عملة مشفرة"
				],
				"correctIndex": 1,
				"explanation": "السهم حصة ملكية في الشركة.",
				"points": 2.5
			},
			{
				"id": "fin-10",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "mcq",
				"prompt": "من المهام الأساسية للبنك المركزي:",
				"options": [
					"بيع الأسهم للأفراد",
					"ضبط كمية النقود المتداولة",
					"تقديم قروض متناهية الصغر فقط",
					"إدارة شركات التأمين"
				],
				"correctIndex": 1,
				"explanation": "البنك المركزي يضبط كمية النقود المتداولة.",
				"points": 2.5
			},
			{
				"id": "fin-11",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "mcq",
				"prompt": "شراء مصنع آلات جديدة لزيادة الإنتاج مستقبلًا يُعد:",
				"options": [
					"ادخارًا",
					"استهلاكًا",
					"استثمارًا",
					"استبعادًا ماليًا"
				],
				"correctIndex": 2,
				"explanation": "الاستثمار إنفاق على أصول لزيادة الإنتاج مستقبلًا.",
				"points": 2.5
			},
			{
				"id": "fin-12",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "tf",
				"prompt": "«مؤسسات التمويل متناهي الصغر تخدم الشركات الكبرى فقط».",
				"options": ["صح", "خطأ"],
				"correctIndex": 1,
				"explanation": "هي تخدم المشروعات الصغيرة والفئات التي يصعب وصولها للتمويل.",
				"points": 2.5
			},
			{
				"id": "fin-13",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "mcq",
				"prompt": "عند ارتفاع سعر سلعة مع ثبات العوامل الأخرى، فإن الكمية المطلوبة منها عادةً:",
				"options": [
					"ترتفع",
					"تنخفض",
					"لا تتغير",
					"تتساوى مع العرض دائمًا"
				],
				"correctIndex": 1,
				"explanation": "قانون الطلب: علاقة عكسية بين السعر والكمية المطلوبة.",
				"points": 2.5
			},
			{
				"id": "fin-14",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "mcq",
				"prompt": "يتحقق توازن السوق عندما:",
				"options": [
					"يزيد العرض على الطلب",
					"يزيد الطلب على العرض",
					"تتساوى الكمية المطلوبة والمعروضة",
					"يرتفع الرقم القياسي"
				],
				"correctIndex": 2,
				"explanation": "عند سعر التوازن تتساوى الكميتان.",
				"points": 2.5
			},
			{
				"id": "fin-15",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "mcq",
				"prompt": "يتحقق فائض في الميزان التجاري عندما:",
				"options": [
					"تزيد الواردات على الصادرات",
					"تتساوى الواردات والصادرات",
					"تزيد قيمة الصادرات على قيمة الواردات",
					"ينخفض الناتج المحلي"
				],
				"correctIndex": 2,
				"explanation": "فائض = صادرات أكبر من واردات.",
				"points": 2.5
			},
			{
				"id": "fin-16",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "tf",
				"prompt": "«عند فائض العرض يميل السعر إلى الارتفاع إذا ترك السوق ليتعدل».",
				"options": ["صح", "خطأ"],
				"correctIndex": 1,
				"explanation": "عند فائض العرض يميل السعر إلى الانخفاض.",
				"points": 2.5
			},
			{
				"id": "fin-17",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "mcq",
				"prompt": "أي مما يلي من أدوات السياسة المالية؟",
				"options": [
					"سعر الفائدة",
					"الإنفاق العام والضرائب",
					"طباعة النقود",
					"تعويم العملة"
				],
				"correctIndex": 1,
				"explanation": "الإنفاق العام والضرائب أدوات السياسة المالية.",
				"points": 2.5
			},
			{
				"id": "fin-18",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "mcq",
				"prompt": "مقدار زكاة المال النقدي عند استيفاء الشروط:",
				"options": [
					"٪١٠",
					"٪٥",
					"٪٢٫٥",
					"٪٢٠"
				],
				"correctIndex": 2,
				"explanation": "٢٫٥٪ من المال النقدي.",
				"points": 2.5
			},
			{
				"id": "fin-19",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "mcq",
				"prompt": "نصاب زكاة المال يعادل قيمة كم جرامًا من الذهب (وفق الدرس)؟",
				"options": [
					"٥٥ جرامًا",
					"٨٥ جرامًا",
					"١٠٠ جرام",
					"٢٠٠ جرام"
				],
				"correctIndex": 1,
				"explanation": "ورد بالدرس نصاب يساوي قيمة ٨٥ جرامًا من الذهب.",
				"points": 2.5
			},
			{
				"id": "fin-20",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "tf",
				"prompt": "«تجب زكاة الأموال النقدية حتى قبل بلوغ النصاب».",
				"options": ["صح", "خطأ"],
				"correctIndex": 1,
				"explanation": "لا تجب قبل بلوغ النصاب وتحقق سائر الشروط.",
				"points": 2.5
			},
			{
				"id": "fin-21",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "mcq",
				"prompt": "الزكاة في الزروع المسقية سقيًا طبيعيًا (وفقًا للدرس):",
				"options": [
					"٪٢٫٥",
					"٪٥",
					"٪٧٫٥",
					"٪١٠"
				],
				"correctIndex": 3,
				"explanation": "١٠٪ في الزروع المسقية سقيًا طبيعيًا.",
				"points": 2.5
			},
			{
				"id": "fin-22",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "mcq",
				"prompt": "أي صيغ التمويل الإسلامي التالية تقوم على شراكة بين رب مال ومضارب بخبرته؟",
				"options": [
					"المرابحة",
					"المضاربة",
					"القرض بفائدة",
					"التورق الربوي"
				],
				"correctIndex": 1,
				"explanation": "المضاربة: مال من طرف وعمل من طرف.",
				"points": 2.5
			},
			{
				"id": "fin-23",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "tf",
				"prompt": "«الربا محرم في التمويل الإسلامي».",
				"options": ["صح", "خطأ"],
				"correctIndex": 0,
				"explanation": "صحيح.",
				"points": 2.5
			},
			{
				"id": "fin-24",
				"unitIndex": 5,
				"unitLabel": "الأسبوع 5",
				"type": "mcq",
				"prompt": "عندما تقتصر مسؤولية المستثمر على قدر ما استثمره فقط، فهذه:",
				"options": [
					"مسؤولية غير محدودة",
					"مسؤولية محدودة",
					"ملكية عامة",
					"منشأة فردية"
				],
				"correctIndex": 1,
				"explanation": "هذا هو معنى المسؤولية المحدودة.",
				"points": 2.5
			},
			{
				"id": "fin-25",
				"unitIndex": 5,
				"unitLabel": "الأسبوع 5",
				"type": "mcq",
				"prompt": "الربح هو:",
				"options": [
					"إجمالي الإيرادات",
					"ما يبقى من الإيراد بعد خصم التكاليف",
					"مجموع الأصول",
					"قيمة الأسهم"
				],
				"correctIndex": 1,
				"explanation": "الربح = الإيرادات − التكاليف.",
				"points": 2.5
			},
			{
				"id": "fin-26",
				"unitIndex": 5,
				"unitLabel": "الأسبوع 5",
				"type": "mcq",
				"prompt": "تشمل «ESG» الاعتبارات الخاصة بـ:",
				"options": [
					"الأسعار والأجور والضرائب",
					"البيئة والمجتمع والحوكمة",
					"الادخار والاستثمار والتمويل",
					"العرض والطلب والتوازن"
				],
				"correctIndex": 1,
				"explanation": "البيئة والمجتمع والحوكمة.",
				"points": 2.5
			},
			{
				"id": "fin-27",
				"unitIndex": 5,
				"unitLabel": "الأسبوع 5",
				"type": "tf",
				"prompt": "«أصحاب المصلحة في المنشأة هم المساهمون فقط».",
				"options": ["صح", "خطأ"],
				"correctIndex": 1,
				"explanation": "يشمل أيضًا العاملين والعملاء والموردين والمجتمع المحلي.",
				"points": 2.5
			},
			{
				"id": "fin-28",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "mcq",
				"prompt": "تدور دورة التدفق الدائري للدخل بين:",
				"options": [
					"البنوك والبورصة فقط",
					"الأسر والمنشآت والحكومة",
					"الدول فقط",
					"المصدرين فقط"
				],
				"correctIndex": 1,
				"explanation": "الأسر والمنشآت والحكومة.",
				"points": 2.5
			},
			{
				"id": "fin-29",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "mcq",
				"prompt": "مصنع باع إنتاجه بـ 250 جنيهًا واشترى خامات بـ 90 جنيهًا. القيمة المضافة =",
				"options": [
					"90",
					"160",
					"250",
					"340"
				],
				"correctIndex": 1,
				"explanation": "القيمة المضافة = 250 − 90 = 160 جنيهًا.",
				"points": 2.5
			},
			{
				"id": "fin-30",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "mcq",
				"prompt": "شركة أجنبية تنشئ مصنعًا وتديره في دولة أخرى. هذا مثال على:",
				"options": [
					"الاستثمار الأجنبي المباشر",
					"التعهيد",
					"الاستبعاد المالي",
					"التمويل متناهي الصغر"
				],
				"correctIndex": 0,
				"explanation": "هذا هو الاستثمار الأجنبي المباشر.",
				"points": 2.5
			},
			{
				"id": "fin-31",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "tf",
				"prompt": "«الأثر المضاعف يعني أن زيادة أولية في الإنفاق قد تولد زيادات متتابعة في الدخل والإنفاق».",
				"options": ["صح", "خطأ"],
				"correctIndex": 0,
				"explanation": "صحيح.",
				"points": 2.5
			},
			{
				"id": "fin-32",
				"unitIndex": 2,
				"unitLabel": "الأسبوع 2",
				"type": "mcq",
				"prompt": "شركة تحتاج تمويلًا فاقترضت من بنك أودع فيه الأفراد مدخراتهم. هذا مثال على:",
				"options": [
					"تمويل مباشر",
					"تمويل غير مباشر عبر وسيط مالي",
					"استثمار أجنبي مباشر",
					"مقايضة"
				],
				"correctIndex": 1,
				"explanation": "البنك وسيط مالي ينقل الأموال من أصحاب الفائض إلى الشركة.",
				"points": 2.5
			},
			{
				"id": "fin-33",
				"unitIndex": 3,
				"unitLabel": "الأسبوع 3",
				"type": "mcq",
				"prompt": "إذا زادت الكمية المطلوبة عند كل سعر مع ثبات العرض، فإن سعر التوازن عادةً:",
				"options": [
					"ينخفض",
					"يرتفع",
					"لا يتغير",
					"يصبح صفرًا"
				],
				"correctIndex": 1,
				"explanation": "زيادة الطلب مع ثبات العرض تدفع السعر للارتفاع.",
				"points": 2.5
			},
			{
				"id": "fin-34",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "mcq",
				"prompt": "شخص مبلغه النقدي بلغ النصاب لكنه كله لازم لحاجاته الأساسية. الأقرب أن:",
				"options": [
					"الزكاة تجب كاملة",
					"لا تجب لأن من شروط الوجوب أن يزيد المال عن الحاجات الأساسية",
					"تجب ١٠٪",
					"تتحول إلى صدقة إجبارية"
				],
				"correctIndex": 1,
				"explanation": "من شروط الوجوب أن يكون المال زائدًا على الحاجات الأساسية.",
				"points": 2.5
			},
			{
				"id": "fin-35",
				"unitIndex": 5,
				"unitLabel": "الأسبوع 5",
				"type": "tf",
				"prompt": "«في الشركات المساهمة الكبيرة قد تنفصل الملكية عن الإدارة».",
				"options": ["صح", "خطأ"],
				"correctIndex": 0,
				"explanation": "صحيح؛ المساهمون يملكون والإدارة تُدار بمديرين.",
				"points": 2.5
			},
			{
				"id": "fin-36",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "mcq",
				"prompt": "في التدفق الدائري، ضرائب الشركات تمثل تدفقًا:",
				"options": [
					"من الحكومة إلى الأسر",
					"من المنشآت إلى الحكومة من أرباحها",
					"من الأسر إلى المنشآت",
					"من الخارج إلى الأسر"
				],
				"correctIndex": 1,
				"explanation": "تؤدي المنشآت ضرائب الشركات إلى الحكومة من أرباحها.",
				"points": 2.5
			},
			{
				"id": "fin-37",
				"unitIndex": 1,
				"unitLabel": "الأسبوع 1",
				"type": "essay",
				"prompt": "عرّف التضخم، ثم اشرح أثره على القوة الشرائية للنقود.",
				"explanation": "التضخم ارتفاع مستمر في المستوى العام لأسعار السلع والخدمات، مما يقلل القوة الشرائية للنقود فيشتري الجنيه كمية أقل من السلع.",
				"points": 2.5
			},
			{
				"id": "fin-38",
				"unitIndex": 4,
				"unitLabel": "الأسبوع 4",
				"type": "essay",
				"prompt": "وضّح الفرق بين الزكاة والصدقة، واذكر أثر الزكاة الاقتصادي.",
				"explanation": "الزكاة فريضة واجبة بشروط ومصارف محددة، أما الصدقة فعطاء تطوعي غير ملزم. تساعد الزكاة على تحريك الأموال وزيادة استهلاك المستفيدين وتنشيط النشاط الاقتصادي وتقليل الفوارق الاجتماعية.",
				"points": 2.5
			},
			{
				"id": "fin-39",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "essay",
				"prompt": "ما المقصود بسلسلة التوريد؟ وما مراحلها؟",
				"explanation": "هي سلسلة العمليات التي تنتقل فيها السلعة من توفير المواد الخام، مرورًا بالإنتاج والنقل والبيع، حتى تصل إلى المستهلك.",
				"points": 2.5
			},
			{
				"id": "fin-40",
				"unitIndex": 6,
				"unitLabel": "الأسبوع 6",
				"type": "essay",
				"prompt": "اذكر فائدتين للاستثمار الأجنبي المباشر للدولة المضيفة.",
				"explanation": "يوفر فرص عمل في الدولة المضيفة، وقد يسهم في نقل التكنولوجيا والخبرات إليها، وينشّط الاقتصاد.",
				"points": 2.5
			}
		],
		imageUrl: "/src/assets/images/subject_finance_cover_1796503389794.jpg"
	},
	{
		id: "arabic",
		title: "امتحان اللغة العربية",
		subtitle: "اختبار تفاعلي متكامل يشمل النحو، البلاغة، والأدب الجاهلي والإسلامي مع الشرح النموذجي.",
		grade: "الصف الثاني الثانوي",
		scopeLabel: "الوحدات من ١ إلى ٤",
		durationMinutes: 45,
		totalMarks: 30,
		isOriginalRepo: false,
		units: [
			"الوحدة ١: إعمال المشتقات والنحو",
			"الوحدة ٢: البلاغة والمحسنات",
			"الوحدة ٣: الأدب الجاهلي والإسلامي",
			"الوحدة ٤: النحو المتقدم والتوكيد"
		],
		questions: [
			{
				id: "ar-1",
				unitIndex: 1,
				unitLabel: "الوحدة ١: إعمال المشتقات والنحو",
				type: "mcq",
				prompt: "«المؤمنُ شكورٌ ربَّهُ على نعمهِ». ما إعراب كلمة «ربَّهُ» في الجملة السابقة؟",
				options: [
					"خبر مرفوع وعلامة رفعه الضمة",
					"مفعول به منصوب لصيغة المبالغة العاملة «شكور»",
					"مضاف إليه مجرور وعلامة جره الكسرة",
					"فاعل مرفوع لصيغة المبالغة"
				],
				correctIndex: 1,
				explanation: "صيغة المبالغة «شكور» اعتمدت على مبتدأ ودلت على الحال أو الاستقبال، فنصبت «ربَّهُ» مفعولًا به.",
				points: 2
			},
			{
				id: "ar-2",
				unitIndex: 1,
				unitLabel: "الوحدة ١: إعمال المشتقات والنحو",
				type: "mcq",
				prompt: "حدد الجملة التي ورد فيها الفعل مضارعًا منصوبًا بعد «فاء السببية»:",
				options: [
					"إذاكرُ دروسي فأنجحُ في الامتحان",
					"اجتهدْ في عملك فتسموَ مكانتُك",
					"الطالبُ المجتهدُ يذاكرُ فيتفوقُ",
					"إن تجتهدْ فستحققُ هدفك"
				],
				correctIndex: 1,
				explanation: "سُبقت فاء السببية بطلب (الأمر: اجتهدْ) فنصبت الفعل المضارع «تسموَ».",
				points: 2
			},
			{
				id: "ar-3",
				unitIndex: 1,
				unitLabel: "الوحدة ١: إعمال المشتقات والنحو",
				type: "mcq",
				prompt: "«ما كان الطالبُ ليهملَ واجبَهُ». نوع اللام المتصلة بالفعل «يهملَ» هو:",
				options: [
					"لام التعليل",
					"لام الجحود",
					"لام الأمر",
					"لام التوكيد"
				],
				correctIndex: 1,
				explanation: "جاءت اللام مسبوقة بكون منفي «ما كان»، فهي لام الجحود وتنصب المضارع.",
				points: 2
			},
			{
				id: "ar-4",
				unitIndex: 1,
				unitLabel: "الوحدة ١: إعمال المشتقات والنحو",
				type: "mcq",
				prompt: "المصدر الصناعي الصحيح من كلمة «الإنسان» في جملة: «نسعى لترسيخ القيم ...»:",
				options: [
					"إنساني",
					"الإنسانية",
					"الإنسانيةُ في جملة (الإنسانيةُ غايةٌ نبيلة)",
					"تآنس"
				],
				correctIndex: 2,
				explanation: "يشترط في المصدر الصناعي ألا يقع نعتًا أو معطوفًا على نعت؛ وإذا وقع نعتًا صار اسمًا منسوبًا.",
				points: 2
			},
			{
				id: "ar-5",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: البلاغة والمحسنات",
				type: "mcq",
				prompt: "قول الشاعر: «أتاك الربيعُ الطلقُ يختالُ ضاحكًا» يشتمل على صورة بيانية نوعها:",
				options: [
					"تشبيه بليغ",
					"استعارة مكنية",
					"استعارة تصريحية",
					"مجاز مرسل"
				],
				correctIndex: 1,
				explanation: "شُبّه الربيع بإنسان يختال ويضحك، وحُذف المشبه به وأُتي بشيء من لوازمه (يختال ضاحكًا) على سبيل الاستعارة المكنية.",
				points: 2
			},
			{
				id: "ar-6",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: البلاغة والمحسنات",
				type: "mcq",
				prompt: "من المحسنات البديعية اللفظية التي تُحدث جرسًا موسيقيًا في النثر فقط:",
				options: [
					"التصريع",
					"السجع",
					"الطباق",
					"التورية"
				],
				correctIndex: 1,
				explanation: "السجع هو توافق الفواصل في الحرف الأخير، ويختص بالنثر بينما يختص التصريع بالشعر.",
				points: 2
			},
			{
				id: "ar-7",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: البلاغة والمحسنات",
				type: "mcq",
				prompt: "«الليلُ والخيلُ والبيداءُ تعرفني» — الغرض البلاغي من الخبر في البيت السابق:",
				options: [
					"التحسر",
					"الفخر",
					"العتاب",
					"النصح"
				],
				correctIndex: 1,
				explanation: "يفتخر المتنبي بشجاعته وفروسيته وشهرة بطولاته في كل مكان.",
				points: 2
			},
			{
				id: "ar-8",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الأدب الجاهلي والإسلامي",
				type: "mcq",
				prompt: "سُمّيت المعلقات بهذا الاسم لأسباب متعددة، أشهرها:",
				options: [
					"أنها كُتبت بماء الذهب وعُلّقت على أستار الكعبة",
					"أنها تُلقى في الأسواق دون حفظ",
					"أنها قيلت في العصر العباسي الأول",
					"أنها اقتصرت على الرثاء فقط"
				],
				correctIndex: 0,
				explanation: "رجّح المؤرخون أنها سُمّيت بالمعلقات لأنها لجمالها عُلّقت في الأذهان أو كُتبت وعُلّقت على أستار الكعبة.",
				points: 2
			},
			{
				id: "ar-9",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الأدب الجاهلي والإسلامي",
				type: "mcq",
				prompt: "من سمات أسلوب الحكمة في العصر الجاهلي:",
				options: [
					"الإطالة والتكرار اللفظي",
					"الإيجاز وجمال الصياغة ووضوح الدلالة",
					"كثرة الألفاظ الأعجمية",
					"الاعتماد على الخيال الأسطوري"
				],
				correctIndex: 1,
				explanation: "تعتمد الحكمة الجاهلية على خلاصة التجارب في عبارات موجزة محكمة الصياغة.",
				points: 2
			},
			{
				id: "ar-10",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الأدب الجاهلي والإسلامي",
				type: "tf",
				prompt: "«ظهرت المعلقات الشعرية في العصر الأموي نتيجة الصراعات السياسية».",
				options: ["صح", "خطأ"],
				correctIndex: 1,
				explanation: "خطأ؛ المعلقات من روائع الشعر الجاهلي، أما في العصر الأموي فظهر شعر النقائض والغزل الصريح والعفيف.",
				points: 2
			},
			{
				id: "ar-11",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: النحو المتقدم والتوكيد",
				type: "mcq",
				prompt: "«متى تسعَ في الخيرِ تنلْ رضا الله». علامة جزم الفعلين «تسعَ» و«تنلْ» على الترتيب:",
				options: [
					"السكون – السكون",
					"حذف حرف العلة – السكون",
					"حذف النون – حذف حرف العلة",
					"الفتحة – السكون"
				],
				correctIndex: 1,
				explanation: "«تسعَ» معتل الآخر يُجزم بحذف حرف العلة، و«تنلْ» صحيح الآخر يُجزم بالسكون مع حذف الألف لالتقاء الساكنين.",
				points: 2
			},
			{
				id: "ar-12",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: النحو المتقدم والتوكيد",
				type: "mcq",
				prompt: "«واللهِ لَيَنتصرنَّ الحقُّ». حكم توكيد الفعل المضارع بالنون في المثال السابق:",
				options: [
					"واجب التوكيد",
					"جائز التوكيد",
					"ممتنع التوكيد",
					"مرفوع بالثبوت"
				],
				correctIndex: 0,
				explanation: "اجتمعت شروط الوجوب: واقع في جواب قسم، متصل بلام القسم، مثبت، ودال على الاستقبال.",
				points: 2
			},
			{
				id: "ar-13",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: النحو المتقدم والتوكيد",
				type: "mcq",
				prompt: "المصدر المؤول في قوله تعالى: «وأن تصوموا خيرٌ لكم» في محل:",
				options: [
					"نصب مفعول به",
					"رفع مبتدأ",
					"رفع خبر",
					"جر مضاف إليه"
				],
				correctIndex: 1,
				explanation: "التقدير: «صيامُكم خيرٌ لكم»، فالمصدر المؤول في محل رفع مبتدأ.",
				points: 2
			},
			{
				id: "ar-14",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: النحو المتقدم والتوكيد",
				type: "tf",
				prompt: "«تقترن جواب الشرط بالفاء وجوبًا إذا كان جملة اسمية أو فعلية فعلها جامد».",
				options: ["صح", "خطأ"],
				correctIndex: 0,
				explanation: "صح؛ وفق القاعدة المجموعة في: اسمية طلبية وبجامد وبما ولن وقد وبالتسويف.",
				points: 2
			},
			{
				id: "ar-15",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: النحو المتقدم والتوكيد",
				type: "mcq",
				prompt: "أي الكلمات الآتية يُكشف عنها في المعجم في مادة (ق و م)؟",
				options: [
					"مقولة",
					"استقامة",
					"أقلام",
					"قيمة (مادة ق ي م)"
				],
				correctIndex: 1,
				explanation: "«استقامة» أصلها «قام يقوم» والمصدر المجرد «قَوم»، فمادتها (ق و م).",
				points: 2
			}
		],
		imageUrl: "/src/assets/images/subject_arabic_cover_1796503390032.jpg"
	},
	{
		id: "history",
		title: "امتحان التاريخ",
		subtitle: "مراجعة تفاعلية شاملة لحضارات شبه الجزيرة العربية، قيام الدولة الإسلامية، والفتوحات.",
		grade: "الصف الثاني الثانوي",
		scopeLabel: "الوحدات من ١ إلى ٤",
		durationMinutes: 45,
		totalMarks: 30,
		isOriginalRepo: false,
		units: [
			"الوحدة ١: حضارات شبه الجزيرة العربية قبل الإسلام",
			"الوحدة ٢: ظهور الإسلام وبناء الدولة",
			"الوحدة ٣: الفتوحات الإسلامية في عهد الخلفاء الراشدين",
			"الوحدة ٤: الدولة الأموية ومصر الإسلامية"
		],
		questions: [
			{
				id: "his-1",
				unitIndex: 1,
				unitLabel: "الوحدة ١: حضارات شبه الجزيرة العربية قبل الإسلام",
				type: "mcq",
				prompt: "كانت مملكة «سبأ» من أشهر ممالك جنوب شبه الجزيرة العربية، واشتُهرت ببناء:",
				options: [
					"سد مأرب",
					"البتراء",
					"قصر المشتى",
					"مكتبة الإسكندرية"
				],
				correctIndex: 0,
				explanation: "شيّد السبئيون سد مأرب لتنظيم مياه الأمطار والسيول وتطوير الزراعة في اليمن القديم.",
				points: 2
			},
			{
				id: "his-2",
				unitIndex: 1,
				unitLabel: "الوحدة ١: حضارات شبه الجزيرة العربية قبل الإسلام",
				type: "mcq",
				prompt: "اعتمد النظام السياسي في معظم قبائل شبه الجزيرة العربية قبل الإسلام على:",
				options: [
					"النظام الإمبراطوري الوراثي",
					"النظام القبلي",
					"الحكم الديمقراطي البرلماني",
					"النظام الإقطاعي"
				],
				correctIndex: 1,
				explanation: "القبيلة كانت الوحدة السياسية والاجتماعية الأساسية في البادية والحضر، ويتولاها شيخ القبيلة ومجلسها.",
				points: 2
			},
			{
				id: "his-3",
				unitIndex: 1,
				unitLabel: "الوحدة ١: حضارات شبه الجزيرة العربية قبل الإسلام",
				type: "mcq",
				prompt: "اكتسبت مدينة «مكة» مكانتها التجارية قبل الإسلام بفضل تنظيم رحلتي:",
				options: [
					"الصيف والربيع",
					"الشتاء والصيف",
					"الخريف والشتاء",
					"البر والبحر المتوسط"
				],
				correctIndex: 1,
				explanation: "نظّم القرشيون رحلة الشتاء إلى اليمن ورحلة الصيف إلى بلاد الشام، مما عزز اقتصاد مكة.",
				points: 2
			},
			{
				id: "his-4",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: ظهور الإسلام وبناء الدولة",
				type: "mcq",
				prompt: "أول عمل قام به الرسول ﷺ بعد وصوله إلى المدينة المنورة لتنظيم العلاقة بين سكانها هو:",
				options: [
					"بناء المسجد النبوي وإقرار صحيفة المدينة",
					"فتح مكة مباشرة",
					"إنشاء الأسطول البحري",
					"تدوين الدواوين الفارسية"
				],
				correctIndex: 0,
				explanation: "أسّس المسجد مركزًا للدولة والمؤاخاة بين المهاجرين والأنصار، ثم وضع وثيقة (صحيفة) المدينة.",
				points: 2
			},
			{
				id: "his-5",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: ظهور الإسلام وبناء الدولة",
				type: "tf",
				prompt: "«كان صلح الحديبية عام ٦ هـ نصرًا سياسيًا مهّد لانتشار الدعوة خارج الجزيرة العربية».",
				options: ["صح", "خطأ"],
				correctIndex: 0,
				explanation: "صح؛ أقرّت قريش بكيان الدولة الإسلامية وتفرغ المسلمون لمراسلة الملوك والأمراء.",
				points: 2
			},
			{
				id: "his-6",
				unitIndex: 2,
				unitLabel: "الوحدة ٢: ظهور الإسلام وبناء الدولة",
				type: "mcq",
				prompt: "السبب المباشر لمعركة «بدر الكبرى» عام ٢ هـ هو:",
				options: [
					"اعتراض قافلة قريش التجارية لاسترداد جزء من أموال المهاجرين المصادرة",
					"نكث معاهدة الحديبية",
					"دفاع الروم عن حدود الشام",
					"خروج المرتدين في نجد"
				],
				correctIndex: 0,
				explanation: "خرج المسلمون لاعتراض قافلة أبي سفيان تعويضًا عن أموالهم التي استولت عليها قريش في مكة.",
				points: 2
			},
			{
				id: "his-7",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الفتوحات الإسلامية في عهد الخلفاء الراشدين",
				type: "mcq",
				prompt: "تم فتح مصر على يد القائد عمرو بن العاص في عهد الخليفة:",
				options: [
					"أبي بكر الصديق",
					"عمر بن الخطاب",
					"عثمان بن عفان",
					"علي بن أبي طالب"
				],
				correctIndex: 1,
				explanation: "تم فتح مصر (٢٠ هـ / ٦٤١ م) في خلافة عمر بن الخطاب رضي الله عنه.",
				points: 2
			},
			{
				id: "his-8",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الفتوحات الإسلامية في عهد الخلفاء الراشدين",
				type: "mcq",
				prompt: "أُنشئ أول أسطول بحري إسلامي لصد هجمات الروم في عهد الخليفة:",
				options: [
					"عمر بن الخطاب",
					"عثمان بن عفان",
					"علي بن أبي طالب",
					"هارون الرشيد"
				],
				correctIndex: 1,
				explanation: "أذن عثمان بن عفان لمعاوية بن أبي سفيان والي الشام وعبد الله بن سعد والي مصر ببناء الأسطول البحري.",
				points: 2
			},
			{
				id: "his-9",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الفتوحات الإسلامية في عهد الخلفاء الراشدين",
				type: "mcq",
				prompt: "انتهت الدولة الساسانية الفارسية فعليًا بعد انتصار المسلمين الحاسم في معركة:",
				options: [
					"اليرموك",
					"نهاوند (فتح الفتوح)",
					"ذات الصواري",
					"أجنادين"
				],
				correctIndex: 1,
				explanation: "انتصر المسلمون في معركة نهاوند عام ٢١ هـ وسُميت «فتح الفتوح» لسقوط عرش الفرس بعدها.",
				points: 2
			},
			{
				id: "his-10",
				unitIndex: 3,
				unitLabel: "الوحدة ٣: الفتوحات الإسلامية في عهد الخلفاء الراشدين",
				type: "tf",
				prompt: "«أنشأ الخليفة عمر بن الخطاب الدواوين مثل ديوان الجند وديوان الخراج لتنظيم شؤون الدولة».",
				options: ["صح", "خطأ"],
				correctIndex: 0,
				explanation: "صح؛ اتسعت رقعة الدولة في عهده فاستحدث الدواوين لضبط الجند والعطاء والمالية.",
				points: 2
			},
			{
				id: "his-11",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: الدولة الأموية ومصر الإسلامية",
				type: "mcq",
				prompt: "اتخذت الدولة الأموية عاصمةً لها في مدينة:",
				options: [
					"بغداد",
					"دمشق",
					"القيروان",
					"الكوفة"
				],
				correctIndex: 1,
				explanation: "اتخذ معاوية بن أبي سفيان دمشق عاصمة للدولة الأموية.",
				points: 2
			},
			{
				id: "his-12",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: الدولة الأموية ومصر الإسلامية",
				type: "mcq",
				prompt: "أول من أمر بتعريب الدواوين وسك أول عملة إسلامية خالصة هو الخليفة الأموي:",
				options: [
					"الوليد بن عبد الملك",
					"عبد الملك بن مروان",
					"عمر بن عبد العزيز",
					"هشام بن عبد الملك"
				],
				correctIndex: 1,
				explanation: "قام عبد الملك بن مروان بتعريب الدواوين وصك الدينار العربي الإسلامي لتوحيد الاقتصاد والإدارة.",
				points: 2
			},
			{
				id: "his-13",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: الدولة الأموية ومصر الإسلامية",
				type: "mcq",
				prompt: "وصلت الفتوحات الإسلامية إلى الأندلس بقيادة طارق بن زياد وموسى بن نصير عام:",
				options: [
					"٧١ هـ",
					"٩٢ هـ",
					"١٣٢ هـ",
					"١٥٠ هـ"
				],
				correctIndex: 1,
				explanation: "عبر طارق بن زياد المضيق عام ٩٢ هـ (٧١١ م) وانتصر في معركة وادي لكة.",
				points: 2
			},
			{
				id: "his-14",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: الدولة الأموية ومصر الإسلامية",
				type: "mcq",
				prompt: "أوقفت معركة «بلاط الشهداء» (تور بواتييه) التوسع الإسلامي في:",
				options: [
					"شمال أفريقيا",
					"بلاد ما وراء النهر",
					"جنوب فرنسا (أوروبا الغربية)",
					"الهند"
				],
				correctIndex: 2,
				explanation: "وقعت معركة بلاط الشهداء عام ١١٤ هـ في فرنسا بقيادة عبد الرحمن الغافقي.",
				points: 2
			},
			{
				id: "his-15",
				unitIndex: 4,
				unitLabel: "الوحدة ٤: الدولة الأموية ومصر الإسلامية",
				type: "tf",
				prompt: "«لُقّب عمر بن عبد العزيز بخامس الخلفاء الراشدين لعدله وزهده وإصلاحاته».",
				options: ["صح", "خطأ"],
				correctIndex: 0,
				explanation: "صح؛ عُرف بعدله ورد المظالم ونشر الرخاء في الدولة الأموية.",
				points: 2
			}
		],
		imageUrl: "/src/assets/images/subject_history_cover_1796503390630.jpg"
	},
	{
		id: "english",
		title: "امتحان اللغة الإنجليزية",
		subtitle: "اختبار تفاعلي في القواعد والمفردات والترجمة وفق منهج الصف الثاني الثانوي.",
		grade: "الصف الثاني الثانوي",
		scopeLabel: "Units 1 – 4",
		durationMinutes: 45,
		totalMarks: 30,
		isOriginalRepo: false,
		units: [
			"Unit 1: Staying Healthy & Modal Verbs",
			"Unit 2: Eating Around the World & Comparatives",
			"Unit 3: The Future of Food & Future Forms",
			"Unit 4: Communication & Reported Speech"
		],
		questions: [
			{
				id: "en-1",
				unitIndex: 1,
				unitLabel: "Unit 1: Staying Healthy & Modal Verbs",
				type: "mcq",
				prompt: "You ______ touch that exposed electrical wire; it is extremely dangerous.",
				options: [
					"must",
					"mustn’t",
					"don’t have to",
					"needn’t"
				],
				correctIndex: 1,
				explanation: "We use \"mustn’t\" to express strong prohibition when something is dangerous or forbidden.",
				points: 2
			},
			{
				id: "en-2",
				unitIndex: 1,
				unitLabel: "Unit 1: Staying Healthy & Modal Verbs",
				type: "mcq",
				prompt: "The doctor advised my grandfather to ______ regular check-ups every six months.",
				options: [
					"do",
					"make",
					"have",
					"give"
				],
				correctIndex: 2,
				explanation: "The natural collocation in English is \"have a check-up\" or \"get a check-up\".",
				points: 2
			},
			{
				id: "en-3",
				unitIndex: 1,
				unitLabel: "Unit 1: Staying Healthy & Modal Verbs",
				type: "mcq",
				prompt: "A balanced diet helps boost the body’s ______ system against infections.",
				options: [
					"immune",
					"digest",
					"infect",
					"react"
				],
				correctIndex: 0,
				explanation: "\"Immune system\" is the biological network that defends the body against disease.",
				points: 2
			},
			{
				id: "en-4",
				unitIndex: 2,
				unitLabel: "Unit 2: Eating Around the World & Comparatives",
				type: "mcq",
				prompt: "This physics problem is ______ more complex than the one we solved yesterday.",
				options: [
					"very",
					"far",
					"most",
					"too"
				],
				correctIndex: 1,
				explanation: "Use \"far\", \"much\", or \"a lot\" to modify comparative adjectives (\"far more complex\").",
				points: 2
			},
			{
				id: "en-5",
				unitIndex: 2,
				unitLabel: "Unit 2: Eating Around the World & Comparatives",
				type: "mcq",
				prompt: "Of all the candidates who applied, Nadia is ______ qualified for the engineering role.",
				options: [
					"the more",
					"the most",
					"most of",
					"as"
				],
				correctIndex: 1,
				explanation: "Use the superlative form \"the most qualified\" when comparing three or more people.",
				points: 2
			},
			{
				id: "en-6",
				unitIndex: 2,
				unitLabel: "Unit 2: Eating Around the World & Comparatives",
				type: "tf",
				prompt: "True or False: \"By the time we arrived at the station, the train had already left\" uses the Past Perfect correctly.",
				options: ["True (صح)", "False (خطأ)"],
				correctIndex: 0,
				explanation: "True. The Past Perfect (\"had left\") marks the earlier action before another past event (\"arrived\").",
				points: 2
			},
			{
				id: "en-7",
				unitIndex: 3,
				unitLabel: "Unit 3: The Future of Food & Future Forms",
				type: "mcq",
				prompt: "Look at those dark clouds gathering overhead; it ______ soon.",
				options: [
					"will be rained",
					"is going to rain",
					"rains",
					"would rain"
				],
				correctIndex: 1,
				explanation: "Use \"be going to\" for predictions supported by clear present evidence.",
				points: 2
			},
			{
				id: "en-8",
				unitIndex: 3,
				unitLabel: "Unit 3: The Future of Food & Future Forms",
				type: "mcq",
				prompt: "By this time next year, the research team ______ the new solar irrigation project.",
				options: [
					"will complete",
					"will have completed",
					"is completing",
					"has completed"
				],
				correctIndex: 1,
				explanation: "Future Perfect (\"will have completed\") describes an action finished before a specific future time (\"by this time next year\").",
				points: 2
			},
			{
				id: "en-9",
				unitIndex: 3,
				unitLabel: "Unit 3: The Future of Food & Future Forms",
				type: "mcq",
				prompt: "Hydroponics allows farmers to grow crops in nutrient-rich water ______ soil.",
				options: [
					"instead of",
					"despite",
					"because",
					"due to"
				],
				correctIndex: 0,
				explanation: "\"Instead of\" means in place of, fitting the definition of soil-less hydroponic farming.",
				points: 2
			},
			{
				id: "en-10",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "mcq",
				prompt: "My teacher asked me why ______ submitted my lab report yet.",
				options: [
					"hadn’t I",
					"I hadn’t",
					"haven’t I",
					"didn’t I"
				],
				correctIndex: 1,
				explanation: "Reported questions follow statement word order (subject + verb) and shift tenses back (\"I hadn’t\").",
				points: 2
			},
			{
				id: "en-11",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "mcq",
				prompt: "If students manage their revision time effectively, they ______ feel overwhelmed before finals.",
				options: [
					"won’t",
					"wouldn’t have",
					"didn’t",
					"hadn’t"
				],
				correctIndex: 0,
				explanation: "First Conditional pairs Present Simple (\"manage\") with \"will / won’t + infinitive\".",
				points: 2
			},
			{
				id: "en-12",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "mcq",
				prompt: "If I ______ the scholarship rules earlier, I would have applied before the deadline.",
				options: [
					"knew",
					"had known",
					"know",
					"would know"
				],
				correctIndex: 1,
				explanation: "Third Conditional uses \"If + Past Perfect (had known)\" with \"would have + past participle\".",
				points: 2
			},
			{
				id: "en-13",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "mcq",
				prompt: "The scientist warned the assistants ______ any uncalibrated sensors during the trial.",
				options: [
					"not use",
					"not to use",
					"don’t use",
					"not using"
				],
				correctIndex: 1,
				explanation: "Reporting verbs like \"warn\", \"advise\", and \"tell\" take \"object + (not) to + infinitive\".",
				points: 2
			},
			{
				id: "en-14",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "tf",
				prompt: "True or False: The prefix \"mis-\" in \"misunderstand\" indicates doing something wrongly or inaccurately.",
				options: ["True (صح)", "False (خطأ)"],
				correctIndex: 0,
				explanation: "True. \"Mis-\" means wrongly or badly (e.g., misunderstand, miscalculate, misread).",
				points: 2
			},
			{
				id: "en-15",
				unitIndex: 4,
				unitLabel: "Unit 4: Communication & Reported Speech",
				type: "mcq",
				prompt: "Choose the closest Arabic translation for: \"Digital literacy has become essential for modern careers.\"",
				options: [
					"أصبحت القراءة الورقية اختيارية في الوظائف الحديثة.",
					"أصبحت المعرفة الرقمية ضرورية للمهن الحديثة.",
					"توقفت المهن الحديثة عن استخدام الأجهزة الرقمية.",
					"تُعد المهارات اليدوية بديلًا عن المعرفة الرقمية."
				],
				correctIndex: 1,
				explanation: "\"Digital literacy\" means المعرفة/الثقافة الرقمية and \"essential\" means ضرورية/أساسية.",
				points: 2
			}
		],
		imageUrl: "/src/assets/images/subject_english_cover_1796503390154.jpg"
	}
];
// src/utils/htmlChunkStorage.ts
var CHUNK_BATCH_LIMIT = 8;
async function saveCustomExamWithChunks(params) {
	const { examId, isEdit, previousChunkCount, previousQuestionChunkCount, sanitized, chunks, questionChunks, authorUid, onProgress } = params;
	const examRef = doc(db, "custom_exams", examId);
	const newChunkCount = sanitized.chunkCount ?? 0;
	const newQuestionChunkCount = sanitized.questionChunkCount ?? 0;
	let accessCodeHash = sanitized.accessCodeHash ?? "";
	const trimmedCode = (sanitized.accessCode ?? "").trim();
	if (sanitized.requiresAccessCode) {
		if (trimmedCode.length >= 2) accessCodeHash = await hashExamAccessCode(examId, trimmedCode);
	} else accessCodeHash = "";
	const docPayload = {
		title: sanitized.title,
		subtitle: sanitized.subtitle,
		grade: sanitized.grade,
		scopeLabel: sanitized.scopeLabel,
		track: sanitized.track,
		subjectId: sanitized.subjectId,
		sourceType: sanitized.sourceType,
		externalUrl: sanitized.externalUrl,
		htmlContent: sanitized.htmlContent,
		chunkCount: newChunkCount,
		questionCount: sanitized.questionCount ?? 0,
		questionChunkCount: newQuestionChunkCount,
		coverImageUrl: sanitized.coverImageUrl ?? "",
		requiresAccessCode: sanitized.requiresAccessCode,
		accessCodeHash,
		isLocked: sanitized.isLocked,
		lockReason: sanitized.lockReason ?? "",
		maxAttempts: sanitized.maxAttempts,
		antiCopyEnabled: sanitized.antiCopyEnabled,
		tabSwitchLimit: sanitized.tabSwitchLimit,
		shuffleQuestions: sanitized.shuffleQuestions,
		shuffleOptions: Boolean(sanitized.shuffleOptions),
		passingPercentage: sanitized.passingPercentage ?? 50,
		availableFromMs: sanitized.availableFromMs ?? 0,
		availableUntilMs: sanitized.availableUntilMs ?? 0,
		showResultsImmediately: sanitized.showResultsImmediately ?? true,
		durationMinutes: sanitized.durationMinutes,
		totalMarks: sanitized.totalMarks,
		isPublished: sanitized.isPublished,
		updatedAt: serverTimestamp()
	};
	if (isEdit) await updateDoc(examRef, docPayload);
	else await setDoc(examRef, {
		...docPayload,
		authorId: authorUid,
		createdAt: serverTimestamp()
	});
	await saveExamAccessCodeSecret({
		examId,
		requiresAccessCode: sanitized.requiresAccessCode,
		rawAccessCode: trimmedCode,
		authorUid
	});
	if (chunks.length > 0) for (let offset = 0; offset < chunks.length; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const slice = chunks.slice(offset, offset + CHUNK_BATCH_LIMIT);
		slice.forEach((chunkContent, localIdx) => {
			const chunkIndex = offset + localIdx;
			const chunkRef = doc(db, "custom_exams", examId, "html_chunks", `chunk_${chunkIndex}`);
			batch.set(chunkRef, {
				examId,
				index: chunkIndex,
				content: chunkContent,
				authorId: authorUid,
				createdAt: serverTimestamp()
			});
		});
		await batch.commit();
		onProgress?.(Math.min(chunks.length, offset + slice.length), chunks.length);
	}
	if (questionChunks.length > 0) for (let offset = 0; offset < questionChunks.length; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const slice = questionChunks.slice(offset, offset + CHUNK_BATCH_LIMIT);
		slice.forEach((chunkContent, localIdx) => {
			const chunkIndex = offset + localIdx;
			const chunkRef = doc(db, "custom_exams", examId, "question_chunks", `chunk_${chunkIndex}`);
			batch.set(chunkRef, {
				examId,
				index: chunkIndex,
				content: chunkContent,
				authorId: authorUid,
				createdAt: serverTimestamp()
			});
		});
		await batch.commit();
		onProgress?.(Math.min(questionChunks.length, offset + slice.length), questionChunks.length);
	}
	if (previousChunkCount > newChunkCount) for (let offset = newChunkCount; offset < previousChunkCount; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const end = Math.min(previousChunkCount, offset + CHUNK_BATCH_LIMIT);
		for (let i = offset; i < end; i++) batch.delete(doc(db, "custom_exams", examId, "html_chunks", `chunk_${i}`));
		await batch.commit();
	}
	if (previousQuestionChunkCount > newQuestionChunkCount) for (let offset = newQuestionChunkCount; offset < previousQuestionChunkCount; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const end = Math.min(previousQuestionChunkCount, offset + CHUNK_BATCH_LIMIT);
		for (let i = offset; i < end; i++) batch.delete(doc(db, "custom_exams", examId, "question_chunks", `chunk_${i}`));
		await batch.commit();
	}
}
async function loadCustomExamHtml(exam) {
	if (exam.htmlContent && exam.htmlContent.trim().length > 0) return exam.htmlContent;
	const chunkCount = Number(exam.chunkCount ?? 0);
	if (chunkCount <= 0) return "";
	const parts = [];
	for (let offset = 0; offset < chunkCount; offset += 12) {
		const end = Math.min(chunkCount, offset + 12);
		const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDoc(doc(db, "custom_exams", exam.id, "html_chunks", `chunk_${offset + i}`))));
		for (let i = 0; i < snaps.length; i++) {
			const snap = snaps[i];
			if (!snap.exists()) throw new Error(`الجزء رقم ${offset + i + 1} من محتوى الامتحان مفقود.`);
			parts.push(String(snap.data().content ?? ""));
		}
	}
	return parts.join("");
}
async function loadCustomExamQuestions(exam) {
	const chunkCount = Number(exam.questionChunkCount ?? 0);
	if (chunkCount <= 0) return [];
	const allQuestions = [];
	for (let offset = 0; offset < chunkCount; offset += 12) {
		const end = Math.min(chunkCount, offset + 12);
		const snaps = await Promise.all(Array.from({ length: end - offset }, (_, i) => getDoc(doc(db, "custom_exams", exam.id, "question_chunks", `chunk_${offset + i}`))));
		for (let i = 0; i < snaps.length; i++) {
			const snap = snaps[i];
			if (!snap.exists()) throw new Error(`حزمة الأسئلة رقم ${offset + i + 1} مفقودة.`);
			const parsed = JSON.parse(String(snap.data().content ?? "[]"));
			if (Array.isArray(parsed)) allQuestions.push(...parsed);
		}
	}
	return allQuestions;
}
async function saveExamAccessCodeSecret(params) {
	const { examId, requiresAccessCode, rawAccessCode, authorUid } = params;
	const secretRef = doc(db, "custom_exams", examId, "secrets", "config");
	const trimmedCode = rawAccessCode.trim();
	if (requiresAccessCode && trimmedCode.length >= 2) await setDoc(secretRef, {
		examId,
		accessCode: trimmedCode,
		updatedBy: authorUid,
		updatedAt: serverTimestamp()
	});
	else if (!requiresAccessCode) try {
		await deleteDoc(secretRef);
	} catch {}
}
async function loadStaffExamAccessCode(examId) {
	try {
		const snap = await getDoc(doc(db, "custom_exams", examId, "secrets", "config"));
		if (!snap.exists()) return "";
		return String(snap.data().accessCode ?? "");
	} catch {
		return "";
	}
}
async function saveSubjectOverrideAccessCode(params) {
	const { subjectId, requiresAccessCode, rawAccessCode, authorUid } = params;
	const secretRef = doc(db, "subject_overrides", subjectId, "secrets", "config");
	const trimmedCode = rawAccessCode.trim();
	if (requiresAccessCode && trimmedCode.length >= 2) await setDoc(secretRef, {
		examId: subjectId,
		accessCode: trimmedCode,
		updatedBy: authorUid,
		updatedAt: serverTimestamp()
	});
	else if (!requiresAccessCode) try {
		await deleteDoc(secretRef);
	} catch {}
}
async function loadStaffSubjectAccessCode(subjectId) {
	try {
		const snap = await getDoc(doc(db, "subject_overrides", subjectId, "secrets", "config"));
		if (!snap.exists()) return "";
		return String(snap.data().accessCode ?? "");
	} catch {
		return "";
	}
}
async function deleteCustomExamWithChunks(exam) {
	const chunkCount = Number(exam.chunkCount ?? 0);
	if (chunkCount > 0) for (let offset = 0; offset < chunkCount; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const end = Math.min(chunkCount, offset + CHUNK_BATCH_LIMIT);
		for (let i = offset; i < end; i++) batch.delete(doc(db, "custom_exams", exam.id, "html_chunks", `chunk_${i}`));
		await batch.commit();
	}
	const qChunkCount = Number(exam.questionChunkCount ?? 0);
	if (qChunkCount > 0) for (let offset = 0; offset < qChunkCount; offset += CHUNK_BATCH_LIMIT) {
		const batch = writeBatch(db);
		const end = Math.min(qChunkCount, offset + CHUNK_BATCH_LIMIT);
		for (let i = offset; i < end; i++) batch.delete(doc(db, "custom_exams", exam.id, "question_chunks", `chunk_${i}`));
		await batch.commit();
	}
	try {
		await deleteDoc(doc(db, "custom_exams", exam.id, "secrets", "config"));
	} catch {}
	await deleteDoc(doc(db, "custom_exams", exam.id));
}
// src/App.tsx
var AdminDashboardModal = (0, import_react.lazy)(() => __vitePreload(() => import("./AdminDashboardModal-DqBhCr9C.js").then((m) => ({ default: m.AdminDashboardModal })), __vite__mapDeps([0,1,2,3,4,5]), import.meta.url));
var CustomExamLaunchModal = (0, import_react.lazy)(() => __vitePreload(() => import("./CustomExamLaunchModal-CGK_kRtD.js").then((m) => ({ default: m.CustomExamLaunchModal })), __vite__mapDeps([6,1,2,4]), import.meta.url));
var CustomExamViewerModal = (0, import_react.lazy)(() => __vitePreload(() => import("./CustomExamViewerModal-1TegGXIo.js").then((m) => ({ default: m.CustomExamViewerModal })), __vite__mapDeps([7,1,2,4]), import.meta.url));
var ExamResults = (0, import_react.lazy)(() => __vitePreload(() => import("./ExamResults-B2T9unkI.js").then((m) => ({ default: m.ExamResults })), __vite__mapDeps([8,1,2,4]), import.meta.url));
var ExamRunner = (0, import_react.lazy)(() => __vitePreload(() => import("./ExamRunner-kzNOzYiU.js").then((m) => ({ default: m.ExamRunner })), __vite__mapDeps([9,1,2,4]), import.meta.url));
var ExamSetupModal = (0, import_react.lazy)(() => __vitePreload(() => import("./ExamSetupModal-CuQtedgr.js").then((m) => ({ default: m.ExamSetupModal })), __vite__mapDeps([10,1,2,4]), import.meta.url));
var LegalPolicyModal = (0, import_react.lazy)(() => __vitePreload(() => import("./LegalPolicyModal-DJbhulIl.js").then((m) => ({ default: m.LegalPolicyModal })), __vite__mapDeps([11,1,2,4]), import.meta.url));
var StudentAccountModal = (0, import_react.lazy)(() => __vitePreload(() => import("./StudentAccountModal-BugD8yRl.js").then((m) => ({ default: m.StudentAccountModal })), __vite__mapDeps([12,1,2,3,4]), import.meta.url));
var SubjectExamsModal = (0, import_react.lazy)(() => __vitePreload(() => import("./SubjectExamsModal-Df9UoZ-u.js").then((m) => ({ default: m.SubjectExamsModal })), __vite__mapDeps([13,1,2,4]), import.meta.url));
var SupportModal = (0, import_react.lazy)(() => __vitePreload(() => import("./SupportModal-DVNiezg_.js").then((m) => ({ default: m.SupportModal })), __vite__mapDeps([14,1,2,3,5,4]), import.meta.url));
var THEME_STORAGE_KEY = "royal_portal_theme_v1";
var HISTORY_STORAGE_KEY = "royal_portal_history_v1";
var STUDENT_NAME_KEY = "royal_portal_student_name_v1";
var ACTIVE_EXAM_STORAGE_KEY = "royal_active_exam_session_v2";
function loadSavedActiveSession() {
	try {
		const raw = localStorage.getItem(ACTIVE_EXAM_STORAGE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object" || !parsed.subject || !Array.isArray(parsed.questions) || parsed.questions.length === 0) return null;
		return parsed;
	} catch {
		return null;
	}
}
function persistActiveSession(session) {
	try {
		if (!session) localStorage.removeItem(ACTIVE_EXAM_STORAGE_KEY);
		else {
			const redactedSession = {
				...session,
				questions: redactQuestionsForStorage(session.questions),
				subject: {
					...session.subject,
					questions: redactQuestionsForStorage(session.subject.questions)
				}
			};
			localStorage.setItem(ACTIVE_EXAM_STORAGE_KEY, JSON.stringify(redactedSession));
		}
	} catch {}
}
function toMillis(val) {
	if (val && typeof val === "object" && "toMillis" in val) return val.toMillis();
	return 0;
}
function mapCustomExamDoc(id, data) {
	const rawType = String(data.sourceType ?? "link");
	const sourceType = rawType === "html" ? "html" : rawType === "interactive" ? "interactive" : "link";
	return {
		id,
		title: String(data.title ?? ""),
		subtitle: String(data.subtitle ?? ""),
		grade: String(data.grade ?? ""),
		scopeLabel: String(data.scopeLabel ?? ""),
		track: data.track === "literary" ? "literary" : "scientific",
		subjectId: String(data.subjectId ?? ""),
		sourceType,
		externalUrl: String(data.externalUrl ?? ""),
		htmlContent: String(data.htmlContent ?? ""),
		chunkCount: Number(data.chunkCount ?? 0),
		questionCount: Number(data.questionCount ?? 0),
		questionChunkCount: Number(data.questionChunkCount ?? 0),
		coverImageUrl: String(data.coverImageUrl ?? ""),
		requiresAccessCode: Boolean(data.requiresAccessCode),
		accessCodeHash: String(data.accessCodeHash ?? ""),
		isLocked: Boolean(data.isLocked),
		lockReason: String(data.lockReason ?? ""),
		maxAttempts: Number(data.maxAttempts ?? 0),
		antiCopyEnabled: typeof data.antiCopyEnabled === "boolean" ? data.antiCopyEnabled : true,
		tabSwitchLimit: Number(data.tabSwitchLimit ?? 3),
		shuffleQuestions: Boolean(data.shuffleQuestions),
		shuffleOptions: Boolean(data.shuffleOptions),
		passingPercentage: typeof data.passingPercentage === "number" ? data.passingPercentage : 50,
		availableFromMs: Number(data.availableFromMs ?? 0),
		availableUntilMs: Number(data.availableUntilMs ?? 0),
		showResultsImmediately: typeof data.showResultsImmediately === "boolean" ? data.showResultsImmediately : true,
		durationMinutes: Number(data.durationMinutes ?? 45),
		totalMarks: Number(data.totalMarks ?? 50),
		isPublished: Boolean(data.isPublished),
		authorId: String(data.authorId ?? ""),
		createdAtMs: toMillis(data.createdAt),
		updatedAtMs: toMillis(data.updatedAt)
	};
}
function mapCustomSubjectDoc(id, data) {
	const rawIcon = String(data.iconKey ?? "book");
	const iconKey = ALLOWED_SUBJECT_ICON_KEYS.includes(rawIcon) ? rawIcon : "book";
	return {
		id,
		title: String(data.title ?? ""),
		description: String(data.description ?? ""),
		grade: String(data.grade ?? ""),
		scopeLabel: String(data.scopeLabel ?? ""),
		track: data.track === "literary" ? "literary" : "scientific",
		iconKey,
		coverImageUrl: String(data.coverImageUrl ?? ""),
		isPublished: Boolean(data.isPublished),
		authorId: String(data.authorId ?? ""),
		createdAtMs: toMillis(data.createdAt),
		updatedAtMs: toMillis(data.updatedAt)
	};
}
function mapAttemptDoc(id, data) {
	const createdMs = toMillis(data.createdAt);
	const rawStatus = String(data.reviewStatus ?? "not_needed");
	const reviewStatus = rawStatus === "pending" ? "pending" : rawStatus === "reviewed" ? "reviewed" : "not_needed";
	const essaySubmissions = Array.isArray(data.essaySubmissions) ? data.essaySubmissions.map((item) => ({
		questionId: String(item.questionId ?? ""),
		unitLabel: String(item.unitLabel ?? ""),
		prompt: String(item.prompt ?? ""),
		...typeof item.promptImageUrl === "string" && item.promptImageUrl ? { promptImageUrl: item.promptImageUrl } : {},
		answerText: String(item.answerText ?? ""),
		...typeof item.answerImageUrl === "string" && item.answerImageUrl ? { answerImageUrl: item.answerImageUrl } : {},
		maxPoints: Number(item.maxPoints ?? 0),
		...typeof item.awardedPoints === "number" ? { awardedPoints: item.awardedPoints } : {},
		...typeof item.teacherNote === "string" && item.teacherNote ? { teacherNote: item.teacherNote } : {}
	})) : [];
	const questionReviews = Array.isArray(data.questionReviews) ? data.questionReviews.map((item) => ({
		questionId: String(item.questionId ?? ""),
		unitLabel: String(item.unitLabel ?? ""),
		type: item.type === "tf" ? "tf" : item.type === "essay" ? "essay" : "mcq",
		prompt: String(item.prompt ?? ""),
		...typeof item.selectedIndex === "number" ? { selectedIndex: item.selectedIndex } : {},
		...typeof item.selectedText === "string" && item.selectedText ? { selectedText: item.selectedText } : {},
		...typeof item.correctIndex === "number" ? { correctIndex: item.correctIndex } : {},
		...typeof item.correctText === "string" && item.correctText ? { correctText: item.correctText } : {},
		...typeof item.isCorrect === "boolean" ? { isCorrect: item.isCorrect } : {},
		earnedPoints: Number(item.earnedPoints ?? 0),
		maxPoints: Number(item.maxPoints ?? 0)
	})) : [];
	return {
		id,
		studentUid: String(data.studentUid ?? ""),
		subjectId: String(data.subjectId ?? "physics"),
		customExamId: typeof data.customExamId === "string" && data.customExamId ? data.customExamId : void 0,
		subjectTitle: String(data.subjectTitle ?? ""),
		studentName: String(data.studentName ?? ""),
		mode: data.mode === "official" ? "official" : "practice",
		status: data.status === "in_progress" ? "in_progress" : "completed",
		...typeof data.startedAtMs === "number" ? { startedAtMs: data.startedAtMs } : {},
		...typeof data.endsAtMs === "number" ? { endsAtMs: data.endsAtMs } : {},
		...Array.isArray(data.questionIds) ? { questionIds: data.questionIds.map((qId) => String(qId)) } : {},
		score: Number(data.score ?? 0),
		maxScore: Number(data.maxScore ?? 100),
		percentage: Number(data.percentage ?? 0),
		autoScore: typeof data.autoScore === "number" ? data.autoScore : Number(data.score ?? 0),
		essayScore: typeof data.essayScore === "number" ? data.essayScore : 0,
		reviewStatus,
		...essaySubmissions.length > 0 ? { essaySubmissions } : {},
		...questionReviews.length > 0 ? { questionReviews } : {},
		...typeof data.reviewedBy === "string" && data.reviewedBy ? { reviewedBy: data.reviewedBy } : {},
		...data.reviewedAt ? { reviewedAtMs: toMillis(data.reviewedAt) } : {},
		completedAt: createdMs ? new Date(createdMs).toISOString() : (/* @__PURE__ */ new Date()).toISOString(),
		durationSeconds: Number(data.durationSeconds ?? 0),
		tabSwitches: Number(data.tabSwitches ?? 0),
		isCloud: true
	};
}
function mapForumPostDoc(id, data) {
	const rawType = String(data.postType ?? "discussion");
	const postType = rawType === "mcq" || rawType === "tf" || rawType === "essay" ? rawType : "discussion";
	const rawModStatus = data.moderationStatus;
	const moderationStatus = rawModStatus === "pending" || rawModStatus === "approved" || rawModStatus === "rejected" ? rawModStatus : void 0;
	return {
		id,
		authorUid: String(data.authorUid ?? ""),
		authorName: String(data.authorName ?? "طالب"),
		authorRole: data.authorRole === "staff" ? "staff" : "student",
		authorGrade: typeof data.authorGrade === "string" ? data.authorGrade : "",
		postType,
		subjectTag: String(data.subjectTag ?? "مناقشة عامة"),
		title: String(data.title ?? ""),
		body: String(data.body ?? ""),
		imageUrl: typeof data.imageUrl === "string" && data.imageUrl ? data.imageUrl : void 0,
		audioUrl: typeof data.audioUrl === "string" && data.audioUrl ? data.audioUrl : void 0,
		audioDurationSec: typeof data.audioDurationSec === "number" && data.audioDurationSec > 0 ? data.audioDurationSec : void 0,
		attachments: sanitizeSupportAttachmentRefs(data.attachments),
		moderationStatus,
		moderationNote: typeof data.moderationNote === "string" && data.moderationNote ? data.moderationNote : void 0,
		options: Array.isArray(data.options) ? data.options.map((opt) => String(opt)) : void 0,
		correctIndex: typeof data.correctIndex === "number" ? data.correctIndex : void 0,
		modelAnswer: typeof data.modelAnswer === "string" && data.modelAnswer ? data.modelAnswer : void 0,
		isPinned: Boolean(data.isPinned),
		isLocked: Boolean(data.isLocked),
		isHidden: Boolean(data.isHidden),
		isResolved: Boolean(data.isResolved),
		acceptedReplyId: typeof data.acceptedReplyId === "string" && data.acceptedReplyId ? data.acceptedReplyId : void 0,
		replyCount: Number(data.replyCount ?? 0),
		lastReplyText: typeof data.lastReplyText === "string" && data.lastReplyText ? data.lastReplyText : void 0,
		lastReplyAuthor: typeof data.lastReplyAuthor === "string" && data.lastReplyAuthor ? data.lastReplyAuthor : void 0,
		createdAtMs: toMillis(data.createdAt) || void 0,
		updatedAtMs: toMillis(data.updatedAt) || void 0
	};
}
function App() {
	const [theme, setTheme] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(THEME_STORAGE_KEY);
			if (saved === "light" || saved === "dark") return saved;
		} catch {}
		return "dark";
	});
	const [defaultStudentName, setDefaultStudentName] = (0, import_react.useState)(() => {
		try {
			return localStorage.getItem(STUDENT_NAME_KEY) ?? "";
		} catch {
			return "";
		}
	});
	const [localHistory, setLocalHistory] = (0, import_react.useState)(() => {
		try {
			const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
			if (saved) {
				const parsed = JSON.parse(saved);
				if (Array.isArray(parsed)) return parsed;
			}
		} catch {}
		return [];
	});
	const [user, setUser] = (0, import_react.useState)(null);
	const [authReady, setAuthReady] = (0, import_react.useState)(false);
	const [isCoAdmin, setIsCoAdmin] = (0, import_react.useState)(false);
	const [studentProfile, setStudentProfile] = (0, import_react.useState)(null);
	const [cloudHistory, setCloudHistory] = (0, import_react.useState)([]);
	const [customSubjects, setCustomSubjects] = (0, import_react.useState)([]);
	const [customExams, setCustomExams] = (0, import_react.useState)([]);
	const [subjectOverrides, setSubjectOverrides] = (0, import_react.useState)({});
	const [coAdmins, setCoAdmins] = (0, import_react.useState)([]);
	const [studentsList, setStudentsList] = (0, import_react.useState)([]);
	const [allAttempts, setAllAttempts] = (0, import_react.useState)([]);
	const [faqs, setFaqs] = (0, import_react.useState)([]);
	const [examUnlocks, setExamUnlocks] = (0, import_react.useState)([]);
	const [supportTickets, setSupportTickets] = (0, import_react.useState)([]);
	const [forumPosts, setForumPosts] = (0, import_react.useState)([]);
	const [portalSettings, setPortalSettings] = (0, import_react.useState)(DEFAULT_PORTAL_SETTINGS);
	const [settingsLoaded, setSettingsLoaded] = (0, import_react.useState)(false);
	const [subjectOverridesLoaded, setSubjectOverridesLoaded] = (0, import_react.useState)(false);
	const [customExamsLoaded, setCustomExamsLoaded] = (0, import_react.useState)(false);
	const [setupSubject, setSetupSubject] = (0, import_react.useState)(null);
	const [subjectModalState, setSubjectModalState] = (0, import_react.useState)(null);
	const [launchExamTarget, setLaunchExamTarget] = (0, import_react.useState)(null);
	const [loadingInteractiveExam, setLoadingInteractiveExam] = (0, import_react.useState)(false);
	const [launchErrorToast, setLaunchErrorToast] = (0, import_react.useState)(null);
	const [policyModalTab, setPolicyModalTab] = (0, import_react.useState)(null);
	const [accountOpen, setAccountOpen] = (0, import_react.useState)(false);
	const [supportOpen, setSupportOpen] = (0, import_react.useState)(false);
	const [showScrollTop, setShowScrollTop] = (0, import_react.useState)(false);
	const [dismissedAnnouncement, setDismissedAnnouncement] = (0, import_react.useState)(null);
	const [adminInitialTab, setAdminInitialTab] = (0, import_react.useState)("overview");
	const [adminOpen, setAdminOpen] = (0, import_react.useState)(() => {
		if (typeof window !== "undefined") return new URLSearchParams(window.location.search).get("admin") === "1" || window.location.hash === "#admin";
		return false;
	});
	const [activeCustomExam, setActiveCustomExam] = (0, import_react.useState)(null);
	const [activeSession, setActiveSession] = (0, import_react.useState)(() => typeof window !== "undefined" ? loadSavedActiveSession() : null);
	const [completedSession, setCompletedSession] = (0, import_react.useState)(null);
	const finalizingAttemptsRef = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	const finishingSessionRef = (0, import_react.useRef)(null);
	const isOwner = isOwnerUser(user);
	const isStaff = isOwner || isCoAdmin;
	const [restrictionClockTick, setRestrictionClockTick] = (0, import_react.useState)(0);
	const accountRestriction = (0, import_react.useMemo)(() => {
		return evaluateStudentAccountRestriction(studentProfile, isStaff);
	}, [
		studentProfile,
		isStaff,
		restrictionClockTick
	]);
	(0, import_react.useEffect)(() => {
		if (!studentProfile || studentProfile.accountStatus !== "suspended" || !studentProfile.suspendedUntilMs) return;
		const remainingMs = studentProfile.suspendedUntilMs - Date.now();
		if (remainingMs <= 0) return;
		const timer = window.setTimeout(() => setRestrictionClockTick((t) => t + 1), Math.min(remainingMs + 250, 0x7fffffff));
		return () => window.clearTimeout(timer);
	}, [studentProfile]);
	(0, import_react.useEffect)(() => {
		if (!accountRestriction.restricted || isStaff) return;
		if (activeSession && !activeSession.staffPreview) {
			persistActiveSession(null);
			setActiveSession(null);
			setLaunchErrorToast(accountRestriction.message || "تم إيقاف أو حظر حسابك من قِبل الإدارة وتوقف الدخول للامتحان.");
		}
		if (activeCustomExam && !activeCustomExam.staffPreview) {
			setActiveCustomExam(null);
			setLaunchErrorToast(accountRestriction.message || "تم إيقاف أو حظر حسابك من قِبل الإدارة.");
		}
	}, [
		accountRestriction,
		isStaff,
		activeSession,
		activeCustomExam
	]);
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		try {
			localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {}
	}, [theme]);
	(0, import_react.useEffect)(() => {
		if (portalSettings.siteTitle) document.title = portalSettings.siteTitle;
	}, [portalSettings.siteTitle]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(localHistory));
		} catch {}
	}, [localHistory]);
	(0, import_react.useEffect)(() => {
		const onScroll = () => {
			setShowScrollTop(window.scrollY > 500);
		};
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	(0, import_react.useEffect)(() => {
		const unsub = onAuthStateChanged(auth, (nextUser) => {
			setUser(nextUser);
			if (!nextUser) {
				setIsCoAdmin(false);
				setStudentProfile(null);
				setCloudHistory([]);
				setCoAdmins([]);
				setStudentsList([]);
				setAllAttempts([]);
				setExamUnlocks([]);
				setSupportTickets([]);
			}
			setAuthReady(true);
		});
		return () => unsub();
	}, []);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user || !user.emailVerified || !user.email || isOwner) {
			setIsCoAdmin(false);
			return;
		}
		const adminKey = emailToDocId(user.email);
		const docPath = `co_admins/${adminKey}`;
		const unsub = onSnapshot(doc(db, "co_admins", adminKey), (snap) => {
			if (!snap.exists()) {
				setIsCoAdmin(false);
				return;
			}
			setIsCoAdmin(snap.data().active === true);
		}, (error) => {
			handleFirestoreError(error, OperationType.GET, docPath);
		});
		return () => unsub();
	}, [
		authReady,
		user,
		isOwner
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user) {
			setStudentProfile(null);
			return;
		}
		const docPath = `students/${user.uid}`;
		const studentRef = doc(db, "students", user.uid);
		const safeEmail = (user.email ?? "").trim().slice(0, 160);
		const safePhoto = (user.photoURL ?? "").trim().slice(0, 500);
		const isGoogleSignIn = user.providerData.some((p) => p.providerId === "google.com");
		const unsub = onSnapshot(studentRef, (snap) => {
			if (!snap.exists()) {
				const createdTimeMs = user.metadata.creationTime ? Date.parse(user.metadata.creationTime) : 0;
				if (!isGoogleSignIn && Date.now() - createdTimeMs < 8e3) return;
				const initialName = (user.displayName ?? "طالب مسجل").trim().slice(0, 100);
				const safeName = initialName.length >= 2 ? initialName : "طالب مسجل";
				setDoc(studentRef, {
					uid: user.uid,
					displayName: safeName,
					phone: "",
					governorate: "",
					grade: "الثاني الثانوي (علمي)",
					email: safeEmail,
					photoUrl: safePhoto,
					createdAt: serverTimestamp(),
					updatedAt: serverTimestamp()
				}, { merge: true }).catch((err) => {
					handleFirestoreError(err, OperationType.CREATE, docPath);
				});
				return;
			}
			const data = snap.data();
			const existingEmail = typeof data.email === "string" ? data.email : "";
			const existingPhoto = typeof data.photoUrl === "string" ? data.photoUrl : "";
			const parsedStatus = data.accountStatus === "banned" ? "banned" : data.accountStatus === "suspended" ? "suspended" : "active";
			const profile = {
				uid: snap.id,
				displayName: String(data.displayName ?? user.displayName ?? ""),
				phone: typeof data.phone === "string" ? data.phone : "",
				governorate: typeof data.governorate === "string" ? data.governorate : "",
				grade: String(data.grade ?? "الثاني الثانوي (علمي)"),
				email: existingEmail || safeEmail || void 0,
				photoUrl: existingPhoto || safePhoto || void 0,
				accountStatus: parsedStatus,
				statusReason: typeof data.statusReason === "string" ? data.statusReason : "",
				suspendedUntilMs: typeof data.suspendedUntilMs === "number" ? data.suspendedUntilMs : 0,
				statusUpdatedBy: typeof data.statusUpdatedBy === "string" && data.statusUpdatedBy ? data.statusUpdatedBy : void 0,
				statusUpdatedAtMs: toMillis(data.statusUpdatedAt),
				createdAtMs: toMillis(data.createdAt),
				updatedAtMs: toMillis(data.updatedAt)
			};
			if (!evaluateStudentAccountRestriction(profile, isOwnerUser(user)).restricted && (safeEmail && existingEmail !== safeEmail || safePhoto && existingPhoto !== safePhoto)) {
				const rawDisplay = String(data.displayName ?? user.displayName ?? "طالب مسجل").trim();
				const safeDisplayName = rawDisplay.length >= 2 ? rawDisplay.slice(0, 100) : "طالب مسجل";
				const rawGrade = String(data.grade ?? "الثاني الثانوي (علمي)").trim();
				const safeGrade = rawGrade.length >= 2 ? rawGrade.slice(0, 100) : "الثاني الثانوي (علمي)";
				updateDoc(studentRef, {
					displayName: safeDisplayName,
					grade: safeGrade,
					email: safeEmail,
					photoUrl: safePhoto,
					updatedAt: serverTimestamp()
				}).catch(() => {});
			}
			setStudentProfile(profile);
			if (profile.displayName) setDefaultStudentName(profile.displayName);
		}, (error) => {
			handleFirestoreError(error, OperationType.GET, docPath);
		});
		return () => unsub();
	}, [authReady, user]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user) {
			setCloudHistory([]);
			return;
		}
		const q = query(collection(db, "exam_attempts"), where("studentUid", "==", user.uid));
		const unsub = onSnapshot(q, (snapshot) => {
			const rows = snapshot.docs.map((snap) => mapAttemptDoc(snap.id, snap.data()));
			rows.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
			setCloudHistory(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "exam_attempts");
		});
		return () => unsub();
	}, [authReady, user]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		const unsubSettings = onSnapshot(doc(db, "portal_settings", "main"), (snap) => {
			setSettingsLoaded(true);
			if (!snap.exists()) {
				setPortalSettings(DEFAULT_PORTAL_SETTINGS);
				return;
			}
			const data = snap.data();
			setPortalSettings({
				announcementText: String(data.announcementText ?? ""),
				announcementActive: Boolean(data.announcementActive),
				siteTitle: typeof data.siteTitle === "string" && data.siteTitle.trim() ? data.siteTitle : DEFAULT_PORTAL_SETTINGS.siteTitle,
				heroKicker: typeof data.heroKicker === "string" && data.heroKicker.trim() ? data.heroKicker : DEFAULT_PORTAL_SETTINGS.heroKicker,
				heroTitle: typeof data.heroTitle === "string" && data.heroTitle.trim() ? data.heroTitle : DEFAULT_PORTAL_SETTINGS.heroTitle,
				heroSubtitle: typeof data.heroSubtitle === "string" && data.heroSubtitle.trim() ? data.heroSubtitle : DEFAULT_PORTAL_SETTINGS.heroSubtitle,
				footerAttribution: typeof data.footerAttribution === "string" && data.footerAttribution.trim() ? data.footerAttribution : DEFAULT_PORTAL_SETTINGS.footerAttribution,
				supportPhone: typeof data.supportPhone === "string" ? data.supportPhone : DEFAULT_PORTAL_SETTINGS.supportPhone,
				showFaqSection: typeof data.showFaqSection === "boolean" ? data.showFaqSection : true,
				useCustomFaqsOnly: typeof data.useCustomFaqsOnly === "boolean" ? data.useCustomFaqsOnly : false,
				showHistorySection: typeof data.showHistorySection === "boolean" ? data.showHistorySection : true,
				showForumSection: typeof data.showForumSection === "boolean" ? data.showForumSection : true,
				forumOpen: typeof data.forumOpen === "boolean" ? data.forumOpen : true,
				forumRequireApproval: Boolean(data.forumRequireApproval),
				forumLockReason: typeof data.forumLockReason === "string" ? data.forumLockReason : "",
				allowRegistration: typeof data.allowRegistration === "boolean" ? data.allowRegistration : true,
				maintenanceMode: Boolean(data.maintenanceMode),
				maintenanceMessage: typeof data.maintenanceMessage === "string" && data.maintenanceMessage.trim() ? data.maintenanceMessage : DEFAULT_PORTAL_SETTINGS.maintenanceMessage,
				defaultAntiCopy: typeof data.defaultAntiCopy === "boolean" ? data.defaultAntiCopy : true,
				defaultTabSwitchLimit: Number(data.defaultTabSwitchLimit ?? DEFAULT_PORTAL_SETTINGS.defaultTabSwitchLimit),
				personalLinks: sanitizePortalPersonalLinks(data.personalLinks)
			});
		}, (error) => {
			handleFirestoreError(error, OperationType.GET, "portal_settings/main");
		});
		const overridesQuery = isOwner ? collection(db, "subject_overrides") : query(collection(db, "subject_overrides"), where("isActiveRecord", "==", true));
		const unsubOverrides = onSnapshot(overridesQuery, (snapshot) => {
			const nextMap = {};
			for (const snap of snapshot.docs) {
				const data = snap.data();
				nextMap[snap.id] = {
					subjectId: snap.id,
					title: String(data.title ?? ""),
					subtitle: String(data.subtitle ?? ""),
					grade: String(data.grade ?? ""),
					scopeLabel: String(data.scopeLabel ?? ""),
					imageUrl: String(data.imageUrl ?? ""),
					durationMinutes: Number(data.durationMinutes ?? 45),
					totalMarks: Number(data.totalMarks ?? 50),
					isHidden: Boolean(data.isHidden),
					isLocked: Boolean(data.isLocked),
					lockReason: String(data.lockReason ?? ""),
					requiresAccessCode: Boolean(data.requiresAccessCode),
					accessCodeHash: String(data.accessCodeHash ?? ""),
					maxAttempts: Number(data.maxAttempts ?? 0),
					antiCopyEnabled: typeof data.antiCopyEnabled === "boolean" ? data.antiCopyEnabled : true,
					tabSwitchLimit: Number(data.tabSwitchLimit ?? 3),
					shuffleQuestions: Boolean(data.shuffleQuestions),
					shuffleOptions: Boolean(data.shuffleOptions),
					passingPercentage: typeof data.passingPercentage === "number" ? data.passingPercentage : 50,
					showResultsImmediately: typeof data.showResultsImmediately === "boolean" ? data.showResultsImmediately : true,
					units: Array.isArray(data.units) ? data.units.map((u) => String(u)) : [],
					questions: Array.isArray(data.questions) ? data.questions : [],
					updatedBy: String(data.updatedBy ?? ""),
					updatedAtMs: toMillis(data.updatedAt)
				};
			}
			setSubjectOverrides(nextMap);
			setSubjectOverridesLoaded(true);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "subject_overrides");
		});
		return () => {
			unsubSettings();
			unsubOverrides();
		};
	}, [authReady, isOwner]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		const faqQuery = isStaff ? collection(db, "faqs") : query(collection(db, "faqs"), where("isPublished", "==", true));
		const unsub = onSnapshot(faqQuery, (snapshot) => {
			const rows = snapshot.docs.map((snap) => {
				const data = snap.data();
				return {
					id: snap.id,
					question: String(data.question ?? ""),
					answer: String(data.answer ?? ""),
					category: String(data.category ?? "عام"),
					orderIndex: Number(data.orderIndex ?? 0),
					isPublished: Boolean(data.isPublished),
					authorId: String(data.authorId ?? ""),
					createdAtMs: toMillis(data.createdAt),
					updatedAtMs: toMillis(data.updatedAt)
				};
			});
			rows.sort((a, b) => a.orderIndex - b.orderIndex);
			setFaqs(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "faqs");
		});
		return () => unsub();
	}, [authReady, isStaff]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user) {
			setExamUnlocks([]);
			return;
		}
		const unlocksQuery = isStaff ? collection(db, "exam_unlocks") : query(collection(db, "exam_unlocks"), where("studentUid", "==", user.uid));
		const unsub = onSnapshot(unlocksQuery, (snapshot) => {
			const rows = snapshot.docs.map((snap) => {
				const data = snap.data();
				return {
					id: snap.id,
					examId: String(data.examId ?? ""),
					studentUid: String(data.studentUid ?? ""),
					extraAttempts: Number(data.extraAttempts ?? 0),
					isBlocked: Boolean(data.isBlocked),
					note: typeof data.note === "string" ? data.note : "",
					updatedBy: String(data.updatedBy ?? ""),
					updatedAtMs: toMillis(data.updatedAt)
				};
			});
			setExamUnlocks(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "exam_unlocks");
		});
		return () => unsub();
	}, [
		authReady,
		user,
		isStaff
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		if (isOwner) {
			const unsub = onSnapshot(collection(db, "custom_exams"), (snapshot) => {
				const items = snapshot.docs.map((snap) => mapCustomExamDoc(snap.id, snap.data()));
				items.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
				setCustomExams(items);
				setCustomExamsLoaded(true);
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_exams");
			});
			return () => unsub();
		}
		if (isCoAdmin && user) {
			let publishedDocs = [];
			let ownDocs = [];
			const syncMerged = () => {
				const byId = /* @__PURE__ */ new Map();
				for (const item of publishedDocs) byId.set(item.id, item);
				for (const item of ownDocs) byId.set(item.id, item);
				const merged = [...byId.values()].sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
				setCustomExams(merged);
				setCustomExamsLoaded(true);
			};
			const unsubPub = onSnapshot(query(collection(db, "custom_exams"), where("isPublished", "==", true)), (snapshot) => {
				publishedDocs = snapshot.docs.map((snap) => mapCustomExamDoc(snap.id, snap.data()));
				syncMerged();
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_exams");
			});
			const unsubOwn = onSnapshot(query(collection(db, "custom_exams"), where("authorId", "==", user.uid)), (snapshot) => {
				ownDocs = snapshot.docs.map((snap) => mapCustomExamDoc(snap.id, snap.data()));
				syncMerged();
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_exams");
			});
			return () => {
				unsubPub();
				unsubOwn();
			};
		}
		const unsubPublic = onSnapshot(query(collection(db, "custom_exams"), where("isPublished", "==", true)), (snapshot) => {
			const items = snapshot.docs.map((snap) => mapCustomExamDoc(snap.id, snap.data()));
			items.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
			setCustomExams(items);
			setCustomExamsLoaded(true);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "custom_exams");
		});
		return () => unsubPublic();
	}, [
		authReady,
		isOwner,
		isCoAdmin,
		user
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		if (isOwner) {
			const unsub = onSnapshot(collection(db, "custom_subjects"), (snapshot) => {
				const items = snapshot.docs.map((snap) => mapCustomSubjectDoc(snap.id, snap.data()));
				items.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
				setCustomSubjects(items);
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_subjects");
			});
			return () => unsub();
		}
		if (isCoAdmin && user) {
			let publishedDocs = [];
			let ownDocs = [];
			const syncMerged = () => {
				const byId = /* @__PURE__ */ new Map();
				for (const item of publishedDocs) byId.set(item.id, item);
				for (const item of ownDocs) byId.set(item.id, item);
				const merged = [...byId.values()].sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
				setCustomSubjects(merged);
			};
			const unsubPub = onSnapshot(query(collection(db, "custom_subjects"), where("isPublished", "==", true)), (snapshot) => {
				publishedDocs = snapshot.docs.map((snap) => mapCustomSubjectDoc(snap.id, snap.data()));
				syncMerged();
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_subjects");
			});
			const unsubOwn = onSnapshot(query(collection(db, "custom_subjects"), where("authorId", "==", user.uid)), (snapshot) => {
				ownDocs = snapshot.docs.map((snap) => mapCustomSubjectDoc(snap.id, snap.data()));
				syncMerged();
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "custom_subjects");
			});
			return () => {
				unsubPub();
				unsubOwn();
			};
		}
		const unsubPublic = onSnapshot(query(collection(db, "custom_subjects"), where("isPublished", "==", true)), (snapshot) => {
			const items = snapshot.docs.map((snap) => mapCustomSubjectDoc(snap.id, snap.data()));
			items.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
			setCustomSubjects(items);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "custom_subjects");
		});
		return () => unsubPublic();
	}, [
		authReady,
		isOwner,
		isCoAdmin,
		user
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !isOwner) {
			setCoAdmins([]);
			setStudentsList([]);
			return;
		}
		const unsubCoAdmins = onSnapshot(collection(db, "co_admins"), (snapshot) => {
			const rows = snapshot.docs.map((snap) => {
				const data = snap.data();
				return {
					id: snap.id,
					email: String(data.email ?? ""),
					displayName: String(data.displayName ?? ""),
					active: Boolean(data.active),
					addedBy: String(data.addedBy ?? ""),
					createdAtMs: toMillis(data.createdAt),
					updatedAtMs: toMillis(data.updatedAt)
				};
			});
			rows.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
			setCoAdmins(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "co_admins");
		});
		const unsubStudents = onSnapshot(collection(db, "students"), (snapshot) => {
			const rows = snapshot.docs.map((snap) => {
				const data = snap.data();
				return {
					uid: snap.id,
					displayName: String(data.displayName ?? "طالب مسجل"),
					phone: typeof data.phone === "string" ? data.phone : "",
					governorate: typeof data.governorate === "string" ? data.governorate : "",
					grade: String(data.grade ?? "الثاني الثانوي (علمي)"),
					email: typeof data.email === "string" && data.email ? data.email : void 0,
					photoUrl: typeof data.photoUrl === "string" && data.photoUrl ? data.photoUrl : void 0,
					accountStatus: data.accountStatus === "banned" ? "banned" : data.accountStatus === "suspended" ? "suspended" : "active",
					statusReason: typeof data.statusReason === "string" ? data.statusReason : "",
					suspendedUntilMs: typeof data.suspendedUntilMs === "number" ? data.suspendedUntilMs : 0,
					statusUpdatedBy: typeof data.statusUpdatedBy === "string" && data.statusUpdatedBy ? data.statusUpdatedBy : void 0,
					statusUpdatedAtMs: toMillis(data.statusUpdatedAt),
					createdAtMs: toMillis(data.createdAt),
					updatedAtMs: toMillis(data.updatedAt)
				};
			});
			rows.sort((a, b) => (b.updatedAtMs ?? b.createdAtMs ?? 0) - (a.updatedAtMs ?? a.createdAtMs ?? 0));
			setStudentsList(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "students");
		});
		return () => {
			unsubCoAdmins();
			unsubStudents();
		};
	}, [authReady, isOwner]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !isStaff) {
			setAllAttempts([]);
			return;
		}
		const unsubAttempts = onSnapshot(collection(db, "exam_attempts"), (snapshot) => {
			const rows = snapshot.docs.map((snap) => mapAttemptDoc(snap.id, snap.data()));
			rows.sort((a, b) => b.completedAt.localeCompare(a.completedAt));
			setAllAttempts(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "exam_attempts");
		});
		return () => unsubAttempts();
	}, [authReady, isStaff]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user) {
			setSupportTickets([]);
			return;
		}
		const ticketsQuery = isStaff ? collection(db, "support_tickets") : query(collection(db, "support_tickets"), where("studentUid", "==", user.uid));
		const unsubTickets = onSnapshot(ticketsQuery, (snapshot) => {
			const rows = snapshot.docs.map((snap) => {
				const data = snap.data();
				const rawCategory = String(data.category ?? "other");
				const rawStatus = String(data.status ?? "open");
				return {
					id: snap.id,
					studentUid: typeof data.studentUid === "string" ? data.studentUid : "",
					senderName: String(data.senderName ?? ""),
					contactPhone: String(data.contactPhone ?? ""),
					senderEmail: typeof data.senderEmail === "string" ? data.senderEmail : void 0,
					category: rawCategory,
					subject: String(data.subject ?? ""),
					message: String(data.message ?? ""),
					status: rawStatus === "resolved" || rawStatus === "in_progress" ? rawStatus : "open",
					adminReply: typeof data.adminReply === "string" ? data.adminReply : void 0,
					repliedBy: typeof data.repliedBy === "string" ? data.repliedBy : void 0,
					lastMessageText: typeof data.lastMessageText === "string" ? data.lastMessageText : void 0,
					attachments: sanitizeSupportAttachmentRefs(data.attachments),
					createdAtMs: toMillis(data.createdAt),
					updatedAtMs: toMillis(data.updatedAt)
				};
			});
			rows.sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));
			setSupportTickets(rows);
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "support_tickets");
		});
		return () => unsubTickets();
	}, [
		authReady,
		user,
		isStaff
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		const sortPosts = (items) => {
			items.sort((a, b) => {
				if (a.isPinned !== b.isPinned) return Number(b.isPinned) - Number(a.isPinned);
				const aTime = a.createdAtMs || a.updatedAtMs || Number.MAX_SAFE_INTEGER;
				return (b.createdAtMs || b.updatedAtMs || Number.MAX_SAFE_INTEGER) - aTime;
			});
			return items;
		};
		if (isStaff) {
			const unsubStaff = onSnapshot(query(collection(db, "forum_posts"), limit(150)), (snapshot) => {
				const items = snapshot.docs.map((snap) => mapForumPostDoc(snap.id, snap.data()));
				setForumPosts(sortPosts(items));
			}, (error) => {
				handleFirestoreError(error, OperationType.LIST, "forum_posts");
			});
			return () => unsubStaff();
		}
		let publicPosts = [];
		let ownPosts = [];
		const syncMergedPosts = () => {
			const byId = /* @__PURE__ */ new Map();
			for (const p of publicPosts) byId.set(p.id, p);
			for (const p of ownPosts) byId.set(p.id, p);
			setForumPosts(sortPosts([...byId.values()]));
		};
		const unsubPublic = onSnapshot(query(collection(db, "forum_posts"), where("isHidden", "==", false), limit(120)), (snapshot) => {
			publicPosts = snapshot.docs.map((snap) => mapForumPostDoc(snap.id, snap.data()));
			syncMergedPosts();
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "forum_posts");
		});
		let unsubOwn = null;
		if (user) unsubOwn = onSnapshot(query(collection(db, "forum_posts"), where("authorUid", "==", user.uid), limit(50)), (snapshot) => {
			ownPosts = snapshot.docs.map((snap) => mapForumPostDoc(snap.id, snap.data()));
			syncMergedPosts();
		}, (error) => {
			handleFirestoreError(error, OperationType.LIST, "forum_posts");
		});
		return () => {
			unsubPublic();
			if (unsubOwn) unsubOwn();
		};
	}, [
		authReady,
		isStaff,
		user
	]);
	const effectiveCatalog = (0, import_react.useMemo)(() => mergeCatalogWithOverrides(EXAMS_CATALOG, subjectOverrides, false), [subjectOverrides]);
	const mergedHistory = (0, import_react.useMemo)(() => {
		const scopedLocal = localHistory.filter((item) => user ? item.studentUid === user.uid : !item.studentUid);
		const byId = /* @__PURE__ */ new Map();
		for (const item of scopedLocal) byId.set(item.id, item);
		for (const item of cloudHistory) byId.set(item.id, item);
		return [...byId.values()].sort((a, b) => b.completedAt.localeCompare(a.completedAt)).slice(0, 30);
	}, [
		localHistory,
		cloudHistory,
		user
	]);
	const attemptTrackingHistory = (0, import_react.useMemo)(() => isolateAttemptTrackingHistory({
		isSignedIn: Boolean(user),
		cloudHistory,
		localHistory
	}), [
		user,
		cloudHistory,
		localHistory
	]);
	const completedHistory = (0, import_react.useMemo)(() => mergedHistory.filter((item) => item.status !== "in_progress"), [mergedHistory]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !user) return;
		if (activeSession && !activeSession.staffPreview && activeSession.attemptId) {
			if (cloudHistory.some((a) => a.id === activeSession.attemptId && a.status === "completed")) {
				persistActiveSession(null);
				setActiveSession(null);
				return;
			}
		}
		if (activeSession) return;
		const nowMs = Date.now();
		for (const att of cloudHistory) if (att.status === "in_progress" && typeof att.endsAtMs === "number" && att.endsAtMs > 0 && att.endsAtMs <= nowMs && !finalizingAttemptsRef.current.has(att.id)) {
			finalizingAttemptsRef.current.add(att.id);
			const startMs = typeof att.startedAtMs === "number" && att.startedAtMs > 0 ? att.startedAtMs : att.endsAtMs;
			const durationSeconds = Math.min(86400, Math.max(0, Math.round((att.endsAtMs - startMs) / 1e3)));
			updateDoc(doc(db, "exam_attempts", att.id), {
				status: "completed",
				score: 0,
				maxScore: Math.max(1, att.maxScore || 10),
				percentage: 0,
				autoScore: 0,
				essayScore: 0,
				reviewStatus: "not_needed",
				durationSeconds,
				tabSwitches: att.tabSwitches ?? 0
			}).catch(() => {
				finalizingAttemptsRef.current.delete(att.id);
			});
		}
	}, [
		authReady,
		user,
		cloudHistory,
		activeSession
	]);
	(0, import_react.useEffect)(() => {
		if (!authReady || !settingsLoaded || !subjectOverridesLoaded || !customExamsLoaded) return;
		if (activeSession && !activeSession.staffPreview) {
			const targetCustomId = activeSession.subject.customExamId;
			if (targetCustomId) {
				const liveExam = customExams.find((ex) => ex.id === targetCustomId);
				if (!liveExam) {
					persistActiveSession(null);
					setActiveSession(null);
					setLaunchErrorToast("هذا الامتحان لم يعد منشوراً أو متاحاً حالياً.");
					return;
				}
				const studentUnlock = user ? examUnlocks.find((u) => u.examId === liveExam.id && u.studentUid === user.uid) : void 0;
				const gate = evaluateExamLaunchAccess({
					examId: liveExam.id,
					isStaff,
					staffBypassLock: false,
					isLocked: liveExam.isLocked,
					lockReason: liveExam.lockReason,
					isPublished: liveExam.isPublished,
					requiresAccessCode: liveExam.requiresAccessCode,
					accessCodeHash: liveExam.accessCodeHash,
					availableFromMs: liveExam.availableFromMs,
					availableUntilMs: liveExam.availableUntilMs,
					perStudentBlocked: Boolean(studentUnlock?.isBlocked),
					maintenanceMode: portalSettings.maintenanceMode,
					maintenanceMessage: portalSettings.maintenanceMessage
				});
				if (!gate.allowed) {
					persistActiveSession(null);
					setActiveSession(null);
					setLaunchErrorToast(gate.reason || "تم إغلاق هذا الامتحان من الإدارة.");
					return;
				}
			} else {
				const liveSubject = effectiveCatalog.find((s) => s.id === activeSession.subject.id);
				if (!liveSubject) {
					persistActiveSession(null);
					setActiveSession(null);
					setLaunchErrorToast("هذه المادة لم تعد متاحة في المكتبة حالياً.");
					return;
				}
				const studentUnlock = user ? examUnlocks.find((u) => u.examId === liveSubject.id && u.studentUid === user.uid) : void 0;
				const gate = evaluateExamLaunchAccess({
					examId: liveSubject.id,
					isStaff,
					staffBypassLock: false,
					isLocked: liveSubject.isLocked,
					lockReason: liveSubject.lockReason,
					isPublished: true,
					requiresAccessCode: liveSubject.requiresAccessCode,
					accessCodeHash: liveSubject.accessCodeHash,
					perStudentBlocked: Boolean(studentUnlock?.isBlocked),
					maintenanceMode: portalSettings.maintenanceMode,
					maintenanceMessage: portalSettings.maintenanceMessage
				});
				if (!gate.allowed) {
					persistActiveSession(null);
					setActiveSession(null);
					setLaunchErrorToast(gate.reason || "تم إغلاق هذا الامتحان من الإدارة.");
					return;
				}
			}
		}
		if (activeCustomExam && !activeCustomExam.staffPreview) {
			const liveExam = customExams.find((ex) => ex.id === activeCustomExam.exam.id);
			if (!liveExam) {
				setActiveCustomExam(null);
				setLaunchErrorToast("هذا الامتحان لم يعد منشوراً أو متاحاً حالياً.");
				return;
			}
			const studentUnlock = user ? examUnlocks.find((u) => u.examId === liveExam.id && u.studentUid === user.uid) : void 0;
			const gate = evaluateExamLaunchAccess({
				examId: liveExam.id,
				isStaff,
				staffBypassLock: false,
				isLocked: liveExam.isLocked,
				lockReason: liveExam.lockReason,
				isPublished: liveExam.isPublished,
				requiresAccessCode: liveExam.requiresAccessCode,
				accessCodeHash: liveExam.accessCodeHash,
				availableFromMs: liveExam.availableFromMs,
				availableUntilMs: liveExam.availableUntilMs,
				perStudentBlocked: Boolean(studentUnlock?.isBlocked),
				maintenanceMode: portalSettings.maintenanceMode,
				maintenanceMessage: portalSettings.maintenanceMessage
			});
			if (!gate.allowed) {
				setActiveCustomExam(null);
				setLaunchErrorToast(gate.reason || "تم إغلاق هذا الامتحان من الإدارة.");
			}
		}
	}, [
		authReady,
		settingsLoaded,
		subjectOverridesLoaded,
		customExamsLoaded,
		activeSession,
		activeCustomExam,
		customExams,
		effectiveCatalog,
		examUnlocks,
		portalSettings,
		isStaff,
		user
	]);
	const publishedCustomSubjects = customSubjects.filter((s) => s.isPublished);
	const forumSubjectOptions = (0, import_react.useMemo)(() => {
		const names = /* @__PURE__ */ new Set();
		for (const s of effectiveCatalog) if (s.title.trim()) names.add(s.title.trim());
		for (const s of publishedCustomSubjects) if (s.title.trim()) names.add(s.title.trim());
		return [...names];
	}, [effectiveCatalog, publishedCustomSubjects]);
	const activeSubjectIds = /* @__PURE__ */ new Set([...effectiveCatalog.map((s) => s.id), ...publishedCustomSubjects.map((s) => s.id)]);
	const publishedStandaloneCount = customExams.filter((e) => e.isPublished && (!e.subjectId || !activeSubjectIds.has(e.subjectId))).length;
	const totalQuestions = effectiveCatalog.reduce((sum, s) => sum + s.questions.length, 0) + customExams.filter((e) => e.isPublished && e.sourceType === "interactive").reduce((sum, e) => sum + (e.questionCount ?? 0), 0);
	const physicsSubject = effectiveCatalog.find((s) => s.id === "physics") ?? effectiveCatalog[0] ?? null;
	const financeSubject = effectiveCatalog.find((s) => s.id === "finance");
	const effectiveDefaultName = studentProfile?.displayName || user?.displayName || defaultStudentName;
	const studentLabel = studentProfile?.displayName || user?.displayName || user?.email?.split("@")[0] || "حسابي";
	const rehydrateSessionQuestions = async (session) => {
		if (!session.questions.some((q) => q.type !== "essay" && typeof q.correctIndex !== "number")) return session;
		let canonicalQuestions = [];
		if (session.subject.customExamId) {
			const customExam = customExams.find((ex) => ex.id === session.subject.customExamId);
			if (customExam) try {
				canonicalQuestions = await loadCustomExamQuestions(customExam);
			} catch {
				canonicalQuestions = [];
			}
		} else {
			const builtIn = effectiveCatalog.find((s) => s.id === session.subject.id) ?? EXAMS_CATALOG.find((s) => s.id === session.subject.id);
			if (builtIn) canonicalQuestions = builtIn.questions;
		}
		if (canonicalQuestions.length === 0) return session;
		const hydratedQuestions = rehydrateQuestionsFromCanonical(session.questions, canonicalQuestions);
		const hydratedSubjectQuestions = rehydrateQuestionsFromCanonical(session.subject.questions, canonicalQuestions);
		return {
			...session,
			questions: hydratedQuestions,
			subject: {
				...session.subject,
				questions: hydratedSubjectQuestions
			}
		};
	};
	(0, import_react.useEffect)(() => {
		if (!authReady || !activeSession) return;
		if (!activeSession.questions.some((q) => q.type !== "essay" && typeof q.correctIndex !== "number")) return;
		let cancelled = false;
		rehydrateSessionQuestions(activeSession).then((hydrated) => {
			if (cancelled) return;
			if (hydrated.questions.some((q) => q.type !== "essay" && typeof q.correctIndex === "number")) setActiveSession((prev) => prev && prev.attemptId === hydrated.attemptId ? hydrated : prev);
		});
		return () => {
			cancelled = true;
		};
	}, [
		authReady,
		activeSession?.attemptId,
		customExams,
		effectiveCatalog
	]);
	const createInProgressCloudAttempt = async (params) => {
		if (!user) return false;
		const computedMax = Number(params.questions.reduce((sum, q) => sum + q.points, 0).toFixed(2));
		const maxScore = Math.max(1, computedMax || params.subject.totalMarks || 10);
		const docPath = `exam_attempts/${params.attemptId}`;
		try {
			await setDoc(doc(db, "exam_attempts", params.attemptId), {
				studentUid: user.uid,
				studentName: params.studentName.slice(0, 100),
				subjectId: String(params.subject.id).slice(0, 64),
				...params.subject.customExamId ? { customExamId: params.subject.customExamId } : {},
				subjectTitle: params.subject.title.slice(0, 160),
				mode: "official",
				status: "in_progress",
				startedAtMs: params.startedAtMs,
				endsAtMs: params.endsAtMs,
				questionIds: params.questions.slice(0, 300).map((q) => q.id),
				score: 0,
				maxScore,
				percentage: 0,
				autoScore: 0,
				essayScore: 0,
				reviewStatus: "not_needed",
				durationSeconds: 0,
				tabSwitches: 0,
				createdAt: serverTimestamp()
			});
			return true;
		} catch (error) {
			handleFirestoreError(error, OperationType.CREATE, docPath);
			return false;
		}
	};
	const handleOpenBuiltInSetup = (subject) => {
		if (!subject) {
			document.getElementById("exams")?.scrollIntoView({ behavior: "smooth" });
			return;
		}
		if (portalSettings.maintenanceMode && !isStaff) {
			setLaunchErrorToast(portalSettings.maintenanceMessage);
			return;
		}
		setSetupSubject({
			...subject,
			antiCopyEnabled: subject.antiCopyEnabled ?? portalSettings.defaultAntiCopy,
			tabSwitchLimit: subject.tabSwitchLimit ?? portalSettings.defaultTabSwitchLimit
		});
	};
	const orderQuestionsByIds = (questions, questionIds) => {
		if (!questionIds || questionIds.length === 0) return questions;
		const byId = new Map(questions.map((q) => [q.id, q]));
		const ordered = [];
		for (const qId of questionIds) {
			const found = byId.get(qId);
			if (found) ordered.push(found);
		}
		return ordered.length > 0 ? ordered : questions;
	};
	const handleResumeInProgressAttempt = async (attempt) => {
		if (attempt.endsAtMs && attempt.endsAtMs <= Date.now()) {
			setLaunchErrorToast("انتهى الوقت الرسمي للمحاولة الجارية.");
			return;
		}
		const customExam = attempt.customExamId ? customExams.find((ex) => ex.id === attempt.customExamId) ?? null : customExams.find((ex) => ex.id === attempt.subjectId) ?? null;
		if (customExam) {
			const studentUnlock = user ? examUnlocks.find((u) => u.examId === customExam.id && u.studentUid === user.uid) : void 0;
			const gate = evaluateExamLaunchAccess({
				examId: customExam.id,
				isStaff,
				staffBypassLock: false,
				accountRestricted: accountRestriction.restricted,
				accountRestrictionReason: accountRestriction.message,
				isLocked: customExam.isLocked,
				lockReason: customExam.lockReason,
				isPublished: customExam.isPublished,
				requiresAccessCode: customExam.requiresAccessCode,
				accessCodeHash: customExam.accessCodeHash,
				availableFromMs: customExam.availableFromMs,
				availableUntilMs: customExam.availableUntilMs,
				perStudentBlocked: Boolean(studentUnlock?.isBlocked),
				maintenanceMode: portalSettings.maintenanceMode,
				maintenanceMessage: portalSettings.maintenanceMessage
			});
			if (!gate.allowed) {
				setLaunchErrorToast(gate.reason || "لا يمكن استئناف هذا الامتحان حالياً.");
				return;
			}
			setLoadingInteractiveExam(true);
			setLaunchErrorToast(null);
			try {
				const loadedQuestions = await loadCustomExamQuestions(customExam);
				if (loadedQuestions.length === 0) {
					setLaunchErrorToast("تعذر العثور على أسئلة هذه المحاولة للاستئناف.");
					return;
				}
				const ordered = orderQuestionsByIds(loadedQuestions, attempt.questionIds);
				const units = Array.from(new Set(ordered.map((q) => q.unitLabel).filter(Boolean)));
				const syntheticSubject = {
					id: customExam.id,
					customExamId: customExam.id,
					title: customExam.title,
					subtitle: customExam.subtitle,
					grade: customExam.grade,
					scopeLabel: customExam.scopeLabel,
					durationMinutes: customExam.durationMinutes,
					totalMarks: customExam.totalMarks,
					isOriginalRepo: customExam.track === "scientific",
					units: units.length > 0 ? units : [customExam.scopeLabel || "عام"],
					questions: ordered,
					imageUrl: customExam.coverImageUrl,
					antiCopyEnabled: customExam.antiCopyEnabled,
					tabSwitchLimit: customExam.tabSwitchLimit,
					shuffleQuestions: customExam.shuffleQuestions,
					shuffleOptions: Boolean(customExam.shuffleOptions),
					passingPercentage: typeof customExam.passingPercentage === "number" ? customExam.passingPercentage : 50,
					showResultsImmediately: customExam.showResultsImmediately !== false
				};
				const nextSession = {
					attemptId: attempt.id,
					startedAtMs: attempt.startedAtMs,
					endsAtMs: attempt.endsAtMs,
					staffPreview: false,
					preCreatedInCloud: true,
					subject: syntheticSubject,
					studentName: attempt.studentName,
					mode: attempt.mode,
					questions: ordered
				};
				persistActiveSession(nextSession);
				setSetupSubject(null);
				setLaunchExamTarget(null);
				setCompletedSession(null);
				setActiveSession(nextSession);
				window.scrollTo({ top: 0 });
			} catch (err) {
				setLaunchErrorToast(err instanceof Error ? err.message : "تعذّر استئناف الجلسة الجارية.");
			} finally {
				setLoadingInteractiveExam(false);
			}
			return;
		}
		const builtInSubject = effectiveCatalog.find((s) => s.id === attempt.subjectId);
		if (!builtInSubject) {
			setLaunchErrorToast("هذه المادة لم تعد متاحة للاستئناف.");
			return;
		}
		const builtInUnlock = user ? examUnlocks.find((u) => u.examId === builtInSubject.id && u.studentUid === user.uid) : void 0;
		const builtInGate = evaluateExamLaunchAccess({
			examId: builtInSubject.id,
			isStaff,
			staffBypassLock: false,
			accountRestricted: accountRestriction.restricted,
			accountRestrictionReason: accountRestriction.message,
			isLocked: builtInSubject.isLocked,
			lockReason: builtInSubject.lockReason,
			isPublished: true,
			requiresAccessCode: builtInSubject.requiresAccessCode,
			accessCodeHash: builtInSubject.accessCodeHash,
			perStudentBlocked: Boolean(builtInUnlock?.isBlocked),
			maintenanceMode: portalSettings.maintenanceMode,
			maintenanceMessage: portalSettings.maintenanceMessage
		});
		if (!builtInGate.allowed) {
			setLaunchErrorToast(builtInGate.reason || "لا يمكن استئناف هذا الامتحان حالياً.");
			return;
		}
		const ordered = orderQuestionsByIds(builtInSubject.questions, attempt.questionIds);
		const nextSession = {
			attemptId: attempt.id,
			startedAtMs: attempt.startedAtMs,
			endsAtMs: attempt.endsAtMs,
			staffPreview: false,
			preCreatedInCloud: true,
			subject: builtInSubject,
			studentName: attempt.studentName,
			mode: attempt.mode,
			questions: ordered
		};
		persistActiveSession(nextSession);
		setSetupSubject(null);
		setLaunchExamTarget(null);
		setCompletedSession(null);
		setActiveSession(nextSession);
		window.scrollTo({ top: 0 });
	};
	const handleStartExam = async (payload) => {
		const staffPreview = Boolean(isStaff && payload.staffBypassLock);
		const liveSubject = effectiveCatalog.find((s) => s.id === payload.subject.id) ?? payload.subject;
		const subjectUnlock = user ? examUnlocks.find((u) => u.examId === liveSubject.id && u.studentUid === user.uid) : void 0;
		const gate = evaluateExamLaunchAccess({
			examId: liveSubject.id,
			isStaff,
			staffBypassLock: staffPreview,
			accountRestricted: accountRestriction.restricted,
			accountRestrictionReason: accountRestriction.message,
			isLocked: liveSubject.isLocked,
			lockReason: liveSubject.lockReason,
			isPublished: effectiveCatalog.some((s) => s.id === liveSubject.id),
			requiresAccessCode: liveSubject.requiresAccessCode,
			accessCodeHash: liveSubject.accessCodeHash,
			perStudentBlocked: Boolean(subjectUnlock?.isBlocked),
			maintenanceMode: portalSettings.maintenanceMode,
			maintenanceMessage: portalSettings.maintenanceMessage
		});
		if (!gate.allowed) {
			setSetupSubject(null);
			setLaunchErrorToast(gate.reason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة.");
			return;
		}
		if (user && !staffPreview) {
			const activeExisting = findActiveInProgressAttempt(attemptTrackingHistory, payload.subject.id);
			if (activeExisting) {
				await handleResumeInProgressAttempt(activeExisting);
				return;
			}
		}
		const selectedQuestions = selectExamQuestions(payload.subject.questions, payload.unitFilter, Boolean(payload.subject.shuffleQuestions), Boolean(payload.subject.shuffleOptions));
		if (selectedQuestions.length === 0) {
			setSetupSubject(null);
			setLaunchErrorToast("لا توجد أسئلة متاحة حالياً في هذا الامتحان.");
			return;
		}
		setDefaultStudentName(payload.studentName);
		try {
			localStorage.setItem(STUDENT_NAME_KEY, payload.studentName);
		} catch {}
		const attemptId = generateValidAttemptId();
		const startedAtMs = Date.now();
		const endsAtMs = startedAtMs + Math.max(1, payload.subject.durationMinutes) * 60 * 1e3;
		const preCreatedInCloud = Boolean(user && !staffPreview);
		if (preCreatedInCloud) {
			setLoadingInteractiveExam(true);
			await createInProgressCloudAttempt({
				attemptId,
				subject: payload.subject,
				studentName: payload.studentName,
				questions: selectedQuestions,
				startedAtMs,
				endsAtMs
			});
			setLoadingInteractiveExam(false);
		}
		const nextSession = {
			attemptId,
			startedAtMs,
			endsAtMs,
			staffPreview,
			preCreatedInCloud,
			subject: payload.subject,
			studentName: payload.studentName,
			mode: "official",
			questions: selectedQuestions
		};
		persistActiveSession(nextSession);
		setSetupSubject(null);
		setCompletedSession(null);
		setActiveSession(nextSession);
		window.scrollTo({ top: 0 });
	};
	const launchInteractiveCustomExam = async (exam, studentName, mode, staffPreview = false) => {
		if (user && !staffPreview) {
			const activeExisting = findActiveInProgressAttempt(attemptTrackingHistory, exam.id);
			if (activeExisting) {
				await handleResumeInProgressAttempt(activeExisting);
				return;
			}
		}
		setLoadingInteractiveExam(true);
		setLaunchErrorToast(null);
		try {
			const loadedQuestions = await loadCustomExamQuestions(exam);
			if (loadedQuestions.length === 0) {
				setLaunchErrorToast("هذا الامتحان لا يحتوي على أسئلة منشورة بعد.");
				return;
			}
			const ordered = selectExamQuestions(loadedQuestions, "all", Boolean(exam.shuffleQuestions), Boolean(exam.shuffleOptions));
			const units = Array.from(new Set(ordered.map((q) => q.unitLabel).filter(Boolean)));
			const syntheticSubject = {
				id: exam.id,
				customExamId: exam.id,
				title: exam.title,
				subtitle: exam.subtitle,
				grade: exam.grade,
				scopeLabel: exam.scopeLabel,
				durationMinutes: exam.durationMinutes,
				totalMarks: exam.totalMarks,
				isOriginalRepo: exam.track === "scientific",
				units: units.length > 0 ? units : [exam.scopeLabel || "عام"],
				questions: ordered,
				imageUrl: exam.coverImageUrl,
				antiCopyEnabled: exam.antiCopyEnabled,
				tabSwitchLimit: exam.tabSwitchLimit,
				shuffleQuestions: exam.shuffleQuestions,
				shuffleOptions: Boolean(exam.shuffleOptions),
				passingPercentage: typeof exam.passingPercentage === "number" ? exam.passingPercentage : 50,
				showResultsImmediately: exam.showResultsImmediately !== false
			};
			const attemptId = generateValidAttemptId();
			const startedAtMs = Date.now();
			const endsAtMs = startedAtMs + Math.max(1, exam.durationMinutes) * 60 * 1e3;
			const preCreatedInCloud = Boolean(user && !staffPreview);
			if (preCreatedInCloud) await createInProgressCloudAttempt({
				attemptId,
				subject: syntheticSubject,
				studentName,
				questions: ordered,
				startedAtMs,
				endsAtMs
			});
			const nextSession = {
				attemptId,
				startedAtMs,
				endsAtMs,
				staffPreview,
				preCreatedInCloud,
				subject: syntheticSubject,
				studentName,
				mode,
				questions: ordered
			};
			persistActiveSession(nextSession);
			setCompletedSession(null);
			setActiveSession(nextSession);
			window.scrollTo({ top: 0 });
		} catch (err) {
			const msg = err instanceof Error ? err.message : "تعذّر تحميل أسئلة الامتحان التفاعلي.";
			setLaunchErrorToast(msg);
		} finally {
			setLoadingInteractiveExam(false);
		}
	};
	const handleConfirmCustomExamLaunch = async (payload) => {
		const staffPreview = Boolean(isStaff && payload.staffBypassLock);
		const liveExam = customExams.find((ex) => ex.id === payload.exam.id) ?? payload.exam;
		const examUnlock = user ? examUnlocks.find((u) => u.examId === liveExam.id && u.studentUid === user.uid) : void 0;
		const gate = evaluateExamLaunchAccess({
			examId: liveExam.id,
			isStaff,
			staffBypassLock: staffPreview,
			accountRestricted: accountRestriction.restricted,
			accountRestrictionReason: accountRestriction.message,
			isLocked: liveExam.isLocked,
			lockReason: liveExam.lockReason,
			isPublished: liveExam.isPublished,
			requiresAccessCode: liveExam.requiresAccessCode,
			accessCodeHash: liveExam.accessCodeHash,
			availableFromMs: liveExam.availableFromMs,
			availableUntilMs: liveExam.availableUntilMs,
			perStudentBlocked: Boolean(examUnlock?.isBlocked),
			maintenanceMode: portalSettings.maintenanceMode,
			maintenanceMessage: portalSettings.maintenanceMessage
		});
		if (!gate.allowed) {
			setLaunchExamTarget(null);
			setLaunchErrorToast(gate.reason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة.");
			return;
		}
		setLaunchExamTarget(null);
		setDefaultStudentName(payload.studentName);
		try {
			localStorage.setItem(STUDENT_NAME_KEY, payload.studentName);
		} catch {}
		if (payload.exam.sourceType === "interactive") {
			await launchInteractiveCustomExam(payload.exam, payload.studentName, "official", staffPreview);
			return;
		}
		if (!staffPreview) {
			const linkAttemptId = generateValidAttemptId();
			const maxScore = Math.max(1, payload.exam.totalMarks || 10);
			const localRecord = {
				id: linkAttemptId,
				studentUid: user?.uid,
				subjectId: payload.exam.id,
				customExamId: payload.exam.id,
				subjectTitle: payload.exam.title,
				studentName: payload.studentName,
				mode: "official",
				status: "completed",
				score: 0,
				maxScore,
				percentage: 0,
				autoScore: 0,
				essayScore: 0,
				reviewStatus: "not_needed",
				completedAt: (/* @__PURE__ */ new Date()).toISOString(),
				durationSeconds: 0,
				tabSwitches: 0
			};
			setLocalHistory((prev) => [localRecord, ...prev].slice(0, 30));
			setDoc(doc(db, "exam_attempts", linkAttemptId), {
				studentUid: user?.uid ?? "",
				studentName: payload.studentName.slice(0, 100),
				subjectId: String(payload.exam.id).slice(0, 64),
				customExamId: payload.exam.id,
				subjectTitle: payload.exam.title.slice(0, 160),
				mode: "official",
				status: "completed",
				score: 0,
				maxScore,
				percentage: 0,
				autoScore: 0,
				essayScore: 0,
				reviewStatus: "not_needed",
				durationSeconds: 0,
				tabSwitches: 0,
				createdAt: serverTimestamp()
			}).catch((error) => {
				handleFirestoreError(error, OperationType.CREATE, `exam_attempts/${linkAttemptId}`);
			});
		}
		setActiveCustomExam({
			exam: liveExam,
			staffPreview
		});
	};
	const handlePreviewExamFromAdmin = async (exam) => {
		if (exam.sourceType === "interactive") {
			await launchInteractiveCustomExam(exam, effectiveDefaultName || "معاينة الإدارة", "official", true);
			return;
		}
		setActiveCustomExam({
			exam,
			staffPreview: true
		});
	};
	const handleFinishExam = async (payload) => {
		const baseSession = activeSession;
		if (!baseSession) return;
		const finishKey = baseSession.attemptId || `${baseSession.subject.id}_${baseSession.startedAtMs ?? 0}`;
		if (finishingSessionRef.current === finishKey) return;
		finishingSessionRef.current = finishKey;
		try {
			const currentSession = await rehydrateSessionQuestions(baseSession);
			const summary = gradeExamAttempt(currentSession.questions, payload.answers, {}, payload.essayImages);
			const essaySubmissions = currentSession.questions.filter((q) => q.type === "essay").map((q) => {
				const rawAns = payload.answers[q.id];
				const answerText = typeof rawAns === "string" ? rawAns.trim() : "";
				const answerImg = (payload.essayImages[q.id] ?? "").trim();
				return {
					questionId: q.id,
					unitLabel: q.unitLabel,
					prompt: q.prompt,
					...q.promptImageUrl ? { promptImageUrl: q.promptImageUrl } : {},
					answerText,
					...answerImg ? { answerImageUrl: answerImg } : {},
					maxPoints: q.points
				};
			});
			const hasEssays = essaySubmissions.length > 0;
			const reviewStatus = hasEssays ? "pending" : "not_needed";
			const initialScore = hasEssays ? summary.autoScore : summary.totalScore;
			const initialPct = summary.maxScore > 0 ? Math.round(initialScore / summary.maxScore * 100) : 0;
			const questionReviews = currentSession.questions.slice(0, 300).map((q) => {
				if (q.type === "essay") return {
					questionId: q.id,
					unitLabel: q.unitLabel.slice(0, 120),
					type: "essay",
					prompt: q.prompt.slice(0, 300),
					earnedPoints: 0,
					maxPoints: q.points
				};
				const rawChoice = payload.answers[q.id];
				const chosenIdx = typeof rawChoice === "number" ? rawChoice : void 0;
				const correctIdx = typeof q.correctIndex === "number" ? q.correctIndex : 0;
				const isCorrect = typeof chosenIdx === "number" && chosenIdx === correctIdx;
				const opts = q.options ?? ["صح", "خطأ"];
				const selectedText = typeof chosenIdx === "number" && opts[chosenIdx] ? opts[chosenIdx].slice(0, 200) : "";
				const correctText = opts[correctIdx] ? opts[correctIdx].slice(0, 200) : "";
				return {
					questionId: q.id,
					unitLabel: q.unitLabel.slice(0, 120),
					type: q.type,
					prompt: q.prompt.slice(0, 300),
					...typeof chosenIdx === "number" ? { selectedIndex: chosenIdx } : {},
					...selectedText ? { selectedText } : {},
					correctIndex: correctIdx,
					...correctText ? { correctText } : {},
					isCorrect,
					earnedPoints: isCorrect ? q.points : 0,
					maxPoints: q.points
				};
			});
			const attemptId = currentSession.attemptId || generateValidAttemptId();
			const safeMaxScore = Math.max(1, summary.maxScore);
			const safeDurationSeconds = Math.max(0, Math.round(payload.durationSeconds));
			const safeTabSwitches = Math.max(0, Math.round(payload.tabSwitches));
			const record = {
				id: attemptId,
				studentUid: user?.uid,
				subjectId: currentSession.subject.id,
				customExamId: currentSession.subject.customExamId,
				subjectTitle: currentSession.subject.title,
				studentName: currentSession.studentName,
				mode: "official",
				status: "completed",
				score: initialScore,
				maxScore: safeMaxScore,
				percentage: initialPct,
				autoScore: summary.autoScore,
				essayScore: 0,
				reviewStatus,
				...hasEssays ? { essaySubmissions } : {},
				...questionReviews.length > 0 ? { questionReviews } : {},
				completedAt: (/* @__PURE__ */ new Date()).toISOString(),
				durationSeconds: safeDurationSeconds,
				tabSwitches: safeTabSwitches
			};
			if (!currentSession.staffPreview) {
				setLocalHistory((prev) => [record, ...prev.filter((p) => p.id !== attemptId)].slice(0, 30));
				const docPath = `exam_attempts/${attemptId}`;
				let safeEssaySubmissions = essaySubmissions;
				if (hasEssays && !user) {
					let runningBytes = 0;
					safeEssaySubmissions = essaySubmissions.map((item) => {
						const img = item.answerImageUrl ?? "";
						if (!img) return item;
						runningBytes += img.length;
						if (runningBytes > 65e4) {
							const { answerImageUrl: _dropped, ...rest } = item;
							return rest;
						}
						return item;
					});
				}
				const completionFields = {
					status: "completed",
					score: initialScore,
					maxScore: safeMaxScore,
					percentage: initialPct,
					autoScore: summary.autoScore,
					essayScore: 0,
					reviewStatus,
					...hasEssays ? { essaySubmissions: safeEssaySubmissions } : {},
					...questionReviews.length > 0 ? { questionReviews } : {},
					durationSeconds: safeDurationSeconds,
					tabSwitches: safeTabSwitches
				};
				const targetStudentUid = user?.uid ?? "";
				if (Boolean(user) && (Boolean(currentSession.preCreatedInCloud) || cloudHistory.some((a) => a.id === attemptId && a.status === "in_progress"))) updateDoc(doc(db, "exam_attempts", attemptId), completionFields).catch(() => {
					setDoc(doc(db, "exam_attempts", attemptId), {
						studentUid: targetStudentUid,
						studentName: currentSession.studentName.slice(0, 100),
						subjectId: String(currentSession.subject.id).slice(0, 64),
						...currentSession.subject.customExamId ? { customExamId: currentSession.subject.customExamId } : {},
						subjectTitle: currentSession.subject.title.slice(0, 160),
						mode: "official",
						...completionFields,
						createdAt: serverTimestamp()
					}).catch((error) => {
						handleFirestoreError(error, OperationType.CREATE, docPath);
					});
				});
				else setDoc(doc(db, "exam_attempts", attemptId), {
					studentUid: targetStudentUid,
					studentName: currentSession.studentName.slice(0, 100),
					subjectId: String(currentSession.subject.id).slice(0, 64),
					...currentSession.subject.customExamId ? { customExamId: currentSession.subject.customExamId } : {},
					subjectTitle: currentSession.subject.title.slice(0, 160),
					mode: "official",
					...completionFields,
					createdAt: serverTimestamp()
				}).catch((error) => {
					handleFirestoreError(error, OperationType.CREATE, docPath);
				});
			}
			persistActiveSession(null);
			setCompletedSession({
				...currentSession,
				attemptId,
				answers: payload.answers,
				essayImages: payload.essayImages,
				durationSeconds: safeDurationSeconds,
				tabSwitches: safeTabSwitches
			});
			setActiveSession(null);
			window.scrollTo({ top: 0 });
		} finally {
			if (finishingSessionRef.current === finishKey) finishingSessionRef.current = null;
		}
	};
	const guestLocalAttempts = (0, import_react.useMemo)(() => localHistory.filter((item) => !item.studentUid && item.status !== "in_progress"), [localHistory]);
	const studentExamUnlocks = (0, import_react.useMemo)(() => {
		if (!user) return [];
		return examUnlocks.filter((u) => u.studentUid === user.uid);
	}, [examUnlocks, user]);
	const examTitlesById = (0, import_react.useMemo)(() => {
		const map = {};
		for (const subj of effectiveCatalog) map[subj.id] = subj.title;
		for (const exam of customExams) map[exam.id] = exam.title;
		return map;
	}, [effectiveCatalog, customExams]);
	const handleSyncGuestAttempts = async () => {
		if (!user) return 0;
		const pending = localHistory.filter((item) => !item.studentUid && item.status !== "in_progress");
		if (pending.length === 0) return 0;
		const existingCloudIds = new Set(cloudHistory.map((item) => item.id));
		const fallbackNameRaw = (studentProfile?.displayName || user.displayName || "طالب مسجل").trim();
		const fallbackName = fallbackNameRaw.length >= 2 ? fallbackNameRaw.slice(0, 100) : "طالب مسجل";
		let migratedCount = 0;
		const syncedMap = /* @__PURE__ */ new Map();
		for (const item of pending) {
			if (existingCloudIds.has(item.id)) {
				syncedMap.set(item.id, item.id);
				continue;
			}
			const targetId = /^att_[a-zA-Z0-9_-]{4,60}$/.test(item.id) ? item.id : generateValidAttemptId();
			const safeMaxScore = Math.max(1, Math.min(1e3, Math.round(Number(item.maxScore) || 10)));
			const safeScore = Math.max(0, Math.min(safeMaxScore, Number(item.score) || 0));
			const safePercentage = Math.max(0, Math.min(100, Math.round(Number.isFinite(item.percentage) ? item.percentage : safeScore / safeMaxScore * 100)));
			const rawName = (item.studentName || "").trim();
			const safeName = rawName.length >= 2 ? rawName.slice(0, 100) : fallbackName;
			const rawTitle = (item.subjectTitle || "").trim();
			const safeTitle = rawTitle.length >= 2 ? rawTitle.slice(0, 160) : "اختبار المنصة";
			let safeEssaySubmissions = item.essaySubmissions;
			if (Array.isArray(safeEssaySubmissions) && safeEssaySubmissions.length > 0) {
				let runningBytes = 0;
				safeEssaySubmissions = safeEssaySubmissions.map((entry) => {
					const img = entry.answerImageUrl ?? "";
					if (!img) return entry;
					runningBytes += img.length;
					if (runningBytes > 65e4) {
						const { answerImageUrl: _dropped, ...rest } = entry;
						return rest;
					}
					return entry;
				});
			}
			try {
				await setDoc(doc(db, "exam_attempts", targetId), {
					studentUid: user.uid,
					studentName: safeName,
					subjectId: String(item.subjectId || item.customExamId || "physics").slice(0, 64),
					...item.customExamId ? { customExamId: item.customExamId } : {},
					subjectTitle: safeTitle,
					mode: "official",
					status: "completed",
					score: safeScore,
					maxScore: safeMaxScore,
					percentage: safePercentage,
					autoScore: Math.max(0, Math.min(safeMaxScore, Number(item.autoScore ?? safeScore) || 0)),
					essayScore: Math.max(0, Math.min(safeMaxScore, Number(item.essayScore) || 0)),
					reviewStatus: item.reviewStatus === "pending" ? "pending" : "not_needed",
					...Array.isArray(safeEssaySubmissions) && safeEssaySubmissions.length > 0 ? { essaySubmissions: safeEssaySubmissions } : {},
					...Array.isArray(item.questionReviews) && item.questionReviews.length > 0 ? { questionReviews: item.questionReviews.slice(0, 300) } : {},
					durationSeconds: Math.max(0, Math.round(Number(item.durationSeconds) || 0)),
					tabSwitches: Math.max(0, Math.round(Number(item.tabSwitches) || 0)),
					createdAt: serverTimestamp()
				});
				syncedMap.set(item.id, targetId);
				migratedCount += 1;
			} catch (error) {
				handleFirestoreError(error, OperationType.CREATE, `exam_attempts/${targetId}`);
			}
		}
		if (syncedMap.size > 0) setLocalHistory((prev) => prev.map((entry) => {
			const mappedId = syncedMap.get(entry.id);
			if (!mappedId) return entry;
			return {
				...entry,
				id: mappedId,
				studentUid: user.uid
			};
		}));
		return migratedCount;
	};
	const activeSetupUnlock = (0, import_react.useMemo)(() => {
		if (!setupSubject || !user) return null;
		return examUnlocks.find((u) => u.examId === setupSubject.id && u.studentUid === user.uid) ?? null;
	}, [
		setupSubject,
		user,
		examUnlocks
	]);
	const activeLaunchUnlock = (0, import_react.useMemo)(() => {
		if (!launchExamTarget || !user) return null;
		return examUnlocks.find((u) => u.examId === launchExamTarget.id && u.studentUid === user.uid) ?? null;
	}, [
		launchExamTarget,
		user,
		examUnlocks
	]);
	if (activeSession) {
		if (!authReady && !activeSession.staffPreview) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			role: "status",
			"aria-live": "polite",
			className: "flex min-h-screen items-center justify-center bg-[#F4F6FA] p-6 text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ استعادة جلسة الامتحان والتحقق من الحساب..." })]
			})
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: "flex min-h-screen items-center justify-center bg-[#F4F6FA] p-6 text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تجهيز محرك الامتحان..." })]
				})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamRunner, {
				attemptId: activeSession.attemptId,
				startedAtMs: activeSession.startedAtMs,
				endsAtMs: activeSession.endsAtMs,
				subject: activeSession.subject,
				studentName: activeSession.studentName,
				studentUid: user?.uid,
				mode: activeSession.mode,
				questions: activeSession.questions,
				defaultAntiCopy: portalSettings.defaultAntiCopy,
				defaultTabSwitchLimit: portalSettings.defaultTabSwitchLimit,
				authReady,
				onCancel: () => {
					persistActiveSession(null);
					setActiveSession(null);
				},
				onFinish: handleFinishExam
			})
		});
	}
	if (completedSession) {
		const completedCustomExam = completedSession.subject.customExamId ? customExams.find((ex) => ex.id === completedSession.subject.customExamId) ?? null : null;
		const completedLiveSubject = !completedSession.subject.customExamId ? effectiveCatalog.find((s) => s.id === completedSession.subject.id) ?? completedSession.subject : completedSession.subject;
		const completedUnlock = user ? examUnlocks.find((u) => u.examId === (completedCustomExam?.id ?? completedLiveSubject.id) && u.studentUid === user.uid) ?? null : null;
		const usedForCompletedTarget = attemptTrackingHistory.filter((a) => a.customExamId === (completedCustomExam?.id ?? completedLiveSubject.id) || a.subjectId === (completedCustomExam?.id ?? completedLiveSubject.id)).length;
		const canRetakeExam = isStaff ? true : completedCustomExam ? !completedCustomExam.isLocked && checkExamScheduleWindow({
			availableFromMs: completedCustomExam.availableFromMs,
			availableUntilMs: completedCustomExam.availableUntilMs
		}).open && !completedUnlock?.isBlocked && (completedCustomExam.maxAttempts <= 0 || usedForCompletedTarget < completedCustomExam.maxAttempts + (completedUnlock?.extraAttempts ?? 0)) : !completedLiveSubject.isLocked && !completedUnlock?.isBlocked && ((completedLiveSubject.maxAttempts ?? 0) <= 0 || usedForCompletedTarget < (completedLiveSubject.maxAttempts ?? 0) + (completedUnlock?.extraAttempts ?? 0));
		const allowMistakeDrill = completedLiveSubject.showResultsImmediately !== false && !completedLiveSubject.requiresAccessCode && (completedCustomExam?.maxAttempts ?? 0) <= 0 && (completedLiveSubject.maxAttempts ?? 0) <= 0 && canRetakeExam;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
			fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: "flex min-h-screen items-center justify-center bg-[#F4F6FA] p-6 text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 text-sm font-semibold shadow-sm dark:border-slate-800 dark:bg-[#0C1324]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحضير صفحة النتيجة..." })]
				})
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamResults, {
				subject: completedSession.subject,
				studentName: completedSession.studentName,
				isSignedIn: Boolean(user),
				canRetake: canRetakeExam,
				footerAttribution: portalSettings.footerAttribution,
				questions: completedSession.questions,
				answers: completedSession.answers,
				essayImages: completedSession.essayImages,
				durationSeconds: completedSession.durationSeconds,
				tabSwitches: completedSession.tabSwitches,
				onPracticeMistakes: allowMistakeDrill ? (wrongQuestions) => {
					const drillSubject = {
						...completedSession.subject,
						title: `${completedSession.subject.title} — تدريب على الأخطاء`,
						durationMinutes: Math.max(10, wrongQuestions.length * 2)
					};
					const startedAtMs = Date.now();
					setCompletedSession(null);
					setActiveSession({
						attemptId: generateValidAttemptId(),
						startedAtMs,
						endsAtMs: startedAtMs + drillSubject.durationMinutes * 6e4,
						staffPreview: true,
						subject: drillSubject,
						studentName: completedSession.studentName,
						mode: "practice",
						questions: wrongQuestions
					});
					window.scrollTo({ top: 0 });
				} : void 0,
				onRetake: () => {
					if (completedCustomExam) {
						setCompletedSession(null);
						setLaunchExamTarget(completedCustomExam);
						window.scrollTo({ top: 0 });
						return;
					}
					if (completedLiveSubject.isLocked && !isStaff) {
						setCompletedSession(null);
						setLaunchErrorToast(completedLiveSubject.lockReason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة.");
						window.scrollTo({ top: 0 });
						return;
					}
					setCompletedSession(null);
					handleOpenBuiltInSetup(completedLiveSubject);
					window.scrollTo({ top: 0 });
				},
				onBackHome: () => {
					setCompletedSession(null);
					window.scrollTo({ top: 0 });
				}
			})
		});
	}
	const supportBadgeCount = isStaff ? supportTickets.filter((t) => t.status === "open").length : supportTickets.filter((t) => Boolean(t.adminReply)).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#F4F6FA] text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				siteTitle: portalSettings.siteTitle,
				showFaqSection: portalSettings.showFaqSection,
				showHistorySection: portalSettings.showHistorySection,
				showForumSection: portalSettings.showForumSection !== false,
				theme,
				isSignedIn: Boolean(user),
				studentLabel,
				isStaff,
				supportBadgeCount,
				onToggleTheme: () => setTheme((prev) => prev === "dark" ? "light" : "dark"),
				onQuickStart: () => handleOpenBuiltInSetup(physicsSubject),
				onOpenAccount: () => setAccountOpen(true),
				onOpenSupport: () => setSupportOpen(true),
				onOpenAdmin: () => {
					setAdminInitialTab("overview");
					setAdminOpen(true);
				}
			}),
			portalSettings.announcementActive && portalSettings.announcementText.trim().length > 0 && dismissedAnnouncement !== portalSettings.announcementText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "region",
				"aria-label": "إعلان المنصة",
				className: "relative overflow-hidden border-b border-blue-300/60 bg-gradient-to-l from-[#1D4ED8]/[0.09] via-blue-50/95 to-amber-50/85 px-4 py-2.5 text-xs font-semibold text-blue-950 shadow-2xs dark:border-blue-500/30 dark:from-[#1D4ED8]/25 dark:via-[#0C1324] dark:to-amber-500/10 dark:text-[#F1F5F9]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center justify-center gap-2.5 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-blue-400/40 bg-white/90 text-[#1D4ED8] shadow-2xs dark:border-blue-400/30 dark:bg-[#111B33] dark:text-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute -top-0.5 -end-0.5 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white motion-safe:animate-pulse dark:ring-[#0C1324]",
									"aria-hidden": "true"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden shrink-0 rounded-md border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-extrabold text-amber-800 sm:inline-flex dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300",
								children: "إعلان هام"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate leading-relaxed sm:whitespace-normal",
								children: portalSettings.announcementText
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setDismissedAnnouncement(portalSettings.announcementText),
						"aria-label": "إغلاق شريط الإعلان",
						title: "إخفاء الإعلان",
						className: "inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-blue-300/60 bg-white/70 text-blue-900 transition-colors hover:bg-white hover:text-blue-950 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:bg-white/[0.12] dark:hover:text-white",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						})
					})]
				})
			}),
			user && accountRestriction.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: `border-b px-4 py-3 text-xs font-semibold ${accountRestriction.status === "banned" ? "border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200" : "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200"}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
							className: "h-4 w-4 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: accountRestriction.message })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setAccountOpen(true),
							className: "cursor-pointer rounded-lg border border-current/25 px-2.5 py-1 text-[11px] font-bold hover:bg-black/5 dark:hover:bg-white/5",
							children: "تفاصيل الحساب"
						}), accountRestriction.status === "suspended" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setSupportOpen(true),
							className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1E40AF]",
							children: "تواصل مع الدعم"
						})]
					})]
				})
			}),
			launchErrorToast && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "mx-auto mt-4 max-w-6xl px-4 sm:px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-700 dark:text-rose-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: launchErrorToast }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setLaunchErrorToast(null),
						className: "cursor-pointer underline",
						children: "إغلاق"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {
					portalSettings,
					theme,
					totalSubjects: effectiveCatalog.length + publishedCustomSubjects.length + publishedStandaloneCount,
					totalQuestions,
					physicsCount: physicsSubject?.questions.length ?? 0,
					financeCount: financeSubject?.questions.length ?? 0,
					isSignedIn: Boolean(user),
					studentLabel,
					isStaff,
					onToggleTheme: () => setTheme((prev) => prev === "dark" ? "light" : "dark"),
					onStartPhysics: () => handleOpenBuiltInSetup(physicsSubject),
					onOpenAccount: () => setAccountOpen(true),
					onOpenAdmin: () => {
						setAdminInitialTab("overview");
						setAdminOpen(true);
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectsGrid, {
					subjects: effectiveCatalog,
					customSubjects,
					customExams,
					history: completedHistory,
					catalogHydrated: customExamsLoaded && subjectOverridesLoaded,
					onSelectSubject: (subject, linkedExams) => {
						if (linkedExams.length > 0) setSubjectModalState({
							builtIn: subject,
							custom: null,
							linkedExams
						});
						else handleOpenBuiltInSetup(subject);
					},
					onSelectCustomSubject: (subject, linkedExams) => setSubjectModalState({
						builtIn: null,
						custom: subject,
						linkedExams
					}),
					onSelectCustomExam: (exam) => setLaunchExamTarget(exam)
				}),
				portalSettings.showForumSection !== false && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentForumSection, {
					posts: forumPosts,
					forumOpen: portalSettings.forumOpen !== false,
					forumRequireApproval: Boolean(portalSettings.forumRequireApproval),
					forumLockReason: portalSettings.forumLockReason,
					subjectOptions: forumSubjectOptions,
					user,
					studentProfile,
					isStaff,
					accountRestriction,
					onOpenAccount: () => setAccountOpen(true),
					onOpenAdminForum: () => {
						setAdminInitialTab("forum");
						setAdminOpen(true);
					}
				}),
				portalSettings.showFaqSection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqSection, {
					faqs,
					useCustomFaqsOnly: portalSettings.useCustomFaqsOnly
				}),
				portalSettings.showHistorySection && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultsHistorySection, {
					history: completedHistory,
					customExams,
					isSignedIn: Boolean(user),
					onOpenAccount: () => setAccountOpen(true)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PoliciesSection, {
					siteTitle: portalSettings.siteTitle,
					onOpenPolicy: (tab) => setPolicyModalTab(tab)
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactFooter, {
				siteTitle: portalSettings.siteTitle,
				supportPhone: portalSettings.supportPhone,
				footerAttribution: portalSettings.footerAttribution,
				personalLinks: portalSettings.personalLinks ?? [],
				isStaff,
				onOpenSupport: () => setSupportOpen(true),
				onOpenPolicy: (tab) => setPolicyModalTab(tab),
				onManagePersonalLinks: () => {
					setAdminInitialTab("settings");
					setAdminOpen(true);
				}
			}),
			subjectModalState && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectExamsModal, {
					builtInSubject: subjectModalState.builtIn,
					customSubject: subjectModalState.custom,
					linkedExams: subjectModalState.linkedExams,
					onClose: () => setSubjectModalState(null),
					onStartBuiltInSubject: (subject) => handleOpenBuiltInSetup(subject),
					onLaunchCustomExam: (exam) => setLaunchExamTarget(exam)
				})
			}),
			setupSubject && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamSetupModal, {
					subject: setupSubject,
					user,
					defaultStudentName: effectiveDefaultName,
					isStaff,
					accountRestriction,
					studentAttempts: attemptTrackingHistory,
					examUnlock: activeSetupUnlock,
					maintenanceMode: portalSettings.maintenanceMode,
					maintenanceMessage: portalSettings.maintenanceMessage,
					onOpenStudentAccount: () => setAccountOpen(true),
					onResumeAttempt: (attempt) => {
						handleResumeInProgressAttempt(attempt);
					},
					onClose: () => setSetupSubject(null),
					onStart: (payload) => {
						handleStartExam(payload);
					}
				})
			}),
			launchExamTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomExamLaunchModal, {
					exam: launchExamTarget,
					user,
					isStaff,
					accountRestriction,
					defaultStudentName: effectiveDefaultName,
					studentAttempts: attemptTrackingHistory,
					examUnlock: activeLaunchUnlock,
					maintenanceMode: portalSettings.maintenanceMode,
					maintenanceMessage: portalSettings.maintenanceMessage,
					onClose: () => setLaunchExamTarget(null),
					onOpenStudentAccount: () => setAccountOpen(true),
					onResumeAttempt: (attempt) => {
						handleResumeInProgressAttempt(attempt);
					},
					onConfirmLaunch: (payload) => {
						handleConfirmCustomExamLaunch(payload);
					}
				})
			}),
			policyModalTab && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LegalPolicyModal, {
					activeTab: policyModalTab,
					siteTitle: portalSettings.siteTitle,
					supportPhone: portalSettings.supportPhone,
					footerAttribution: portalSettings.footerAttribution,
					onChangeTab: (tab) => setPolicyModalTab(tab),
					onOpenSupport: () => setSupportOpen(true),
					onClose: () => setPolicyModalTab(null)
				})
			}),
			accountOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					"aria-live": "polite",
					className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-white" })
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentAccountModal, {
					open: accountOpen,
					user,
					authReady,
					isStaff,
					isOwner,
					allowRegistration: portalSettings.allowRegistration,
					studentProfile,
					accountRestriction,
					syncedAttemptsCount: cloudHistory.filter((item) => item.status !== "in_progress").length,
					guestLocalAttemptsCount: guestLocalAttempts.length,
					examUnlocks: studentExamUnlocks,
					examTitlesById,
					onSyncGuestAttempts: handleSyncGuestAttempts,
					onClose: () => setAccountOpen(false),
					onOpenAdmin: () => {
						setAdminInitialTab("overview");
						setAdminOpen(true);
					},
					onOpenSupport: () => setSupportOpen(true),
					onOpenPolicy: (tab) => setPolicyModalTab(tab)
				})
			}),
			adminOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					"aria-live": "polite",
					className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-slate-700 bg-[#0C1324] px-5 py-3.5 text-sm font-semibold text-[#F1F5F9] shadow-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل لوحة الإدارة..." })]
					})
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboardModal, {
					open: adminOpen,
					user,
					authReady,
					isOwner,
					isStaff,
					customSubjects,
					customExams,
					portalSettings,
					baseCatalog: EXAMS_CATALOG,
					subjectOverrides,
					coAdmins,
					studentsList,
					allAttempts,
					faqs,
					examUnlocks,
					supportTickets,
					forumPosts,
					initialTab: adminInitialTab,
					onClose: () => setAdminOpen(false),
					onPreviewExam: (exam) => {
						handlePreviewExamFromAdmin(exam);
					}
				})
			}),
			supportOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "status",
					"aria-live": "polite",
					className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-7 w-7 animate-spin text-white" })
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportModal, {
					open: supportOpen,
					user,
					studentProfile,
					supportPhone: portalSettings.supportPhone,
					tickets: supportTickets,
					onOpenAccount: () => setAccountOpen(true),
					onClose: () => setSupportOpen(false)
				})
			}),
			activeCustomExam && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomExamViewerModal, {
					exam: activeCustomExam.exam,
					staffPreview: Boolean(activeCustomExam.staffPreview),
					onClose: () => setActiveCustomExam(null)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportFloatingDock, {
				badgeCount: supportBadgeCount,
				onOpenSupport: () => setSupportOpen(true)
			}),
			showScrollTop && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => window.scrollTo({
					top: 0,
					behavior: "smooth"
				}),
				"aria-label": "العودة إلى الأعلى",
				title: "العودة إلى الأعلى",
				className: "fixed bottom-4 left-4 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#1D4ED8] shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-slate-50 sm:bottom-5 sm:left-5 dark:border-slate-700 dark:bg-[#0C1324] dark:text-[#60A5FA] dark:hover:bg-[#1E293B]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
					className: "h-5 w-5",
					"aria-hidden": "true"
				})
			}),
			loadingInteractiveExam && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "status",
				"aria-live": "polite",
				className: "fixed inset-0 z-[70] flex items-center justify-center bg-black/70 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 rounded-2xl border border-slate-700 bg-[#0C1324] px-6 py-4 text-sm font-semibold text-[#F1F5F9] shadow-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-5 w-5 animate-spin text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل أسئلة الامتحان والصور..." })]
				})
			})
		]
	});
}
// src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(..._args) {
		super(..._args);
		this.state = {
			hasError: false,
			message: ""
		};
		this.handleReset = () => {
			this.setState({
				hasError: false,
				message: ""
			});
			window.location.reload();
		};
	}
	static getDerivedStateFromError(error) {
		let readable = "حدث خطأ غير متوقع أثناء تحميل البيانات.";
		try {
			const parsed = JSON.parse(error.message);
			if (parsed && typeof parsed.error === "string") {
				if (parsed.error.toLowerCase().includes("permission")) readable = "ليست لديك صلاحية كافية لتنفيذ هذا الإجراء في قاعدة البيانات.";
				else readable = parsed.error;
			}
		} catch {
			if (error.message) readable = error.message;
		}
		return {
			hasError: true,
			message: readable
		};
	}
	componentDidCatch(error, info) {
		console.error("Uncaught application error:", error, info);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			dir: "rtl",
			className: "flex min-h-screen items-center justify-center bg-[#090E1A] px-4 text-[#F1F5F9]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-7 text-center shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-300",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
							className: "h-6 w-6",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-lg font-bold",
						children: "تعذّر إكمال العملية"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-slate-400",
						children: this.state.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: this.handleReset,
						className: "mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعادة تحميل المنصة" })]
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/main.tsx
try {
	registerSW({ immediate: true });
} catch {}
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { evaluateStudentAccountRestriction as $, uploadAudioAssetUnlimited as A, DEFAULT_PORTAL_SETTINGS as At, uploadPreparedSupportAttachment as B, VoiceRecorderControl as C, validateForumReplyInput as Ct, OperationType as D, validateSupportFileCandidate as Dt, AudioMessagePlayer as E, validateSubjectOverrideInput as Et, deleteTicketAttachmentsCascade as F, SUPPORT_ATTACHMENT_LIMITS as G, BLUEPRINT_LIMITS as H, downloadSupportAttachment as I, clearAccessCodeThrottle as J, checkAccessCodeThrottle as K, formatSupportFileSize as L, uploadImageAssetUnlimited as M, db as Mt, STAFF_SUPPORT_ATTACHMENT_ACCEPT as N, googleProvider as Nt, handleFirestoreError as O, validateSupportMessageInput as Ot, SUPPORT_ATTACHMENT_ACCEPT as P, detectPortalLinkPlatform as Q, prepareSupportAttachment as R, validateStudentName as S, validateFaqInput as St, ResolvedImage as T, validateStudentProfileInput as Tt, EGYPT_GOVERNORATES as U, uploadSupportAttachment as V, STUDENT_GRADES as W, computeRemainingAttempts as X, clearExamAccessVerified as Y, countConsumedAttempts as Z, filterStudentRoster as _, sanitizeSupportAttachmentRefs as _t, loadStaffSubjectAccessCode as a, generateValidForumReplyId as at, gradeExamAttempt as b, validateCustomExamInput as bt, saveSubjectOverrideAccessCode as c, generateValidSupportTicketId as ct, SubjectIconBadge as d, isSupportAudioMime as dt, findActiveInProgressAttempt as et, getBuiltInSubjectIconKey as f, markExamAccessVerified as ft, buildStudentsCsv as g, sanitizeExternalUrl as gt, buildStudentRosterSummaries as h, recordAccessCodeFailure as ht, loadStaffExamAccessCode as i, generateValidFaqId as it, uploadForumAttachmentAsset as j, auth as jt, compressImageToSafeDataUrl as k, validateSupportTicketInput as kt, SUBJECT_ICON_OPTIONS as l, hashExamAccessCode as lt, buildExamResultsCsv as m, parseBulkQuestionsText as mt, loadCustomExamHtml as n, generateValidCustomSubjectId as nt, saveCustomExamWithChunks as o, generateValidPortalLinkId as ot, buildExamAnalyticsSummary as p, normalizeExternalImageUrl as pt, checkExamScheduleWindow as q, loadCustomExamQuestions as r, generateValidExamId as rt, saveExamAccessCodeSecret as s, generateValidSupportMessageId as st, deleteCustomExamWithChunks as t, generateRandomAccessCode as tt, SubjectIcon as u, isExamAccessVerified as ut, isExternalLaunchAttempt as v, validateAccountModerationInput as vt, ForumAttachmentsView as w, validatePortalSettingsInput as wt, selectExamQuestions as x, validateCustomSubjectInput as xt, formatCountdown as y, validateCoAdminInput as yt, resolveSupportAttachmentDataUrl as z };
