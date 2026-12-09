import { K as Minimize2, Mt as ExternalLink, S as ShieldCheck, ct as LoaderCircle, et as Maximize2, fn as require_react, ot as Lock, r as X } from "./icons-BD1LnNaI.js";
import { gt as sanitizeExternalUrl, n as loadCustomExamHtml, q as checkExamScheduleWindow, ut as isExamAccessVerified } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/CustomExamViewerModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function CustomExamViewerModal({ exam, staffPreview = false, onClose }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [resolvedHtml, setResolvedHtml] = (0, import_react.useState)("");
	const [loadingHtml, setLoadingHtml] = (0, import_react.useState)(false);
	const [loadError, setLoadError] = (0, import_react.useState)(null);
	const scheduleCheck = exam ? checkExamScheduleWindow({
		availableFromMs: exam.availableFromMs,
		availableUntilMs: exam.availableUntilMs
	}) : { open: true };
	const blockedBySecurity = Boolean(exam && !staffPreview && (exam.isLocked || exam.isPublished === false || !scheduleCheck.open || exam.requiresAccessCode && (!(exam.accessCodeHash ?? "").trim() || !isExamAccessVerified(exam.id, exam.accessCodeHash))));
	(0, import_react.useEffect)(() => {
		if (!exam || blockedBySecurity || exam.sourceType !== "html") {
			setResolvedHtml("");
			setLoadingHtml(false);
			setLoadError(null);
			return;
		}
		if (exam.htmlContent && exam.htmlContent.trim().length > 0) {
			setResolvedHtml(exam.htmlContent);
			setLoadingHtml(false);
			setLoadError(null);
			return;
		}
		let cancelled = false;
		setLoadingHtml(true);
		setLoadError(null);
		setResolvedHtml("");
		loadCustomExamHtml(exam).then((html) => {
			if (!cancelled) setResolvedHtml(html);
		}).catch((err) => {
			if (!cancelled) {
				const msg = err instanceof Error ? err.message : "تعذّر تحميل أجزاء ملف الامتحان.";
				setLoadError(msg);
			}
		}).finally(() => {
			if (!cancelled) setLoadingHtml(false);
		});
		return () => {
			cancelled = true;
		};
	}, [exam, blockedBySecurity]);
	(0, import_react.useEffect)(() => {
		if (!exam) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				onClose();
				return;
			}
			if (exam.antiCopyEnabled && (e.ctrlKey || e.metaKey) && [
				"c",
				"x",
				"u",
				"p"
			].includes(e.key.toLowerCase())) e.preventDefault();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [exam, onClose]);
	if (!exam) return null;
	const safeExternalUrl = !blockedBySecurity && exam.sourceType === "link" ? sanitizeExternalUrl(exam.externalUrl) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "custom-exam-viewer-title",
		onContextMenu: exam.antiCopyEnabled ? (e) => e.preventDefault() : void 0,
		onCopy: exam.antiCopyEnabled ? (e) => e.preventDefault() : void 0,
		className: `fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-5 ${exam.antiCopyEnabled ? "select-none" : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324] ${expanded ? "h-[96dvh] w-[98vw]" : "h-[88dvh] w-full max-w-5xl"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-3.5 dark:border-white/[0.08]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "custom-exam-viewer-title",
						className: "text-base font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
						children: exam.title
					}), exam.antiCopyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
						className: "h-4 w-4 text-emerald-600 dark:text-emerald-400",
						"aria-label": "حماية ضد النسخ مفعّلة"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-slate-500 tabular-nums dark:text-slate-400",
					children: [
						exam.grade,
						" · ",
						exam.scopeLabel,
						" · ",
						exam.durationMinutes,
						" دقيقة ·",
						" ",
						exam.totalMarks,
						" درجة"
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						safeExternalUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: safeExternalUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح في نافذة مستقلة" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setExpanded((prev) => !prev),
							"aria-label": expanded ? "تصغير نافذة الامتحان" : "تكبير نافذة الامتحان",
							className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.1] dark:text-[#F1F5F9] dark:hover:bg-[#162038]",
							children: [expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: expanded ? "تصغير" : "ملء الشاشة"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "إغلاق نافذة الامتحان",
							className: "cursor-pointer rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-400 dark:hover:bg-[#162038]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative flex-1 bg-[#F4F6FA] dark:bg-[#060A14]",
				children: blockedBySecurity ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full flex-col items-center justify-center gap-3 p-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "h-6 w-6",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-base font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "هذا الامتحان مقفل أو محمي ولا يمكن عرضه الآن"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-xs leading-relaxed text-slate-600 dark:text-slate-400",
							children: exam.lockReason || "تم قفل الامتحان أو تغيير كود الدخول أو انتهاء الموعد من قِبل الإدارة."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "mt-2 cursor-pointer rounded-xl bg-[#1D4ED8] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E40AF]",
							children: "إغلاق"
						})
					]
				}) : exam.sourceType === "html" ? loadingHtml ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-sm text-slate-600 dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "h-7 w-7 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل محتوى الامتحان التفاعلي..." })]
				}) : loadError ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full items-center justify-center p-6 text-center text-sm text-rose-600 dark:text-rose-300",
					children: loadError
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: exam.title,
					sandbox: "allow-scripts allow-forms",
					srcDoc: resolvedHtml,
					className: "h-full w-full border-0 bg-white"
				}) : safeExternalUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-slate-200/80 bg-blue-50/80 px-4 py-2 text-xs text-blue-950 dark:border-white/[0.08] dark:bg-[#111B33] dark:text-[#F1F5F9]",
					children: "إذا لم يظهر الموقع الخارجي داخل الإطار بسبب قيود الأمان الخاصة به، استخدم زر «فتح في نافذة مستقلة» بالأعلى."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
					title: exam.title,
					sandbox: "allow-scripts allow-forms allow-popups",
					referrerPolicy: "no-referrer",
					src: safeExternalUrl,
					className: "h-[calc(100%-36px)] w-full border-0 bg-white"
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-full items-center justify-center p-6 text-center text-sm text-rose-600 dark:text-rose-300",
					children: "رابط الامتحان غير صالح أو لا يبدأ بـ https://."
				})
			})]
		})
	});
}
export { CustomExamViewerModal };
