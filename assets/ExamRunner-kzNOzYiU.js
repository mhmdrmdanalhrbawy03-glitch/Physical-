import { C as ShieldAlert, Jt as Check, S as ShieldCheck, cn as ArrowRight, ct as LoaderCircle, et as Maximize2, fn as require_react, gt as ImagePlus, ln as ArrowLeft, r as X, t as ZoomIn, ut as Lightbulb, wt as Flag, zt as Clock } from "./icons-BD1LnNaI.js";
import { M as uploadImageAssetUnlimited, T as ResolvedImage, k as compressImageToSafeDataUrl, y as formatCountdown } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/ExamRunner.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var ARABIC_OPTION_LETTERS = [
	"أ",
	"ب",
	"ج",
	"د",
	"هـ",
	"و",
	"ز",
	"ح"
];
function getOptionLabel(index) {
	return ARABIC_OPTION_LETTERS[index] ?? String(index + 1);
}
function loadDraft(key) {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function ExamRunner({ attemptId, startedAtMs, endsAtMs, subject, studentName, studentUid, mode, questions, defaultAntiCopy = true, defaultTabSwitchLimit = 3, authReady = true, onCancel, onFinish }) {
	const draftKey = attemptId ? `royal_exam_draft_${attemptId}` : `royal_exam_draft_${subject.id}_${mode}`;
	const antiCopyEnabled = subject.antiCopyEnabled ?? defaultAntiCopy;
	const tabSwitchLimit = subject.tabSwitchLimit ?? defaultTabSwitchLimit;
	const initialDraft = (0, import_react.useMemo)(() => loadDraft(draftKey), [draftKey]);
	const [currentIdx, setCurrentIdx] = (0, import_react.useState)(() => {
		const idx = Number(initialDraft.currentIdx ?? 0);
		return Number.isFinite(idx) && idx >= 0 && idx < questions.length ? idx : 0;
	});
	const [answers, setAnswers] = (0, import_react.useState)(() => initialDraft.answers ?? {});
	const [essayImages, setEssayImages] = (0, import_react.useState)(() => initialDraft.essayImages ?? {});
	const [flagged, setFlagged] = (0, import_react.useState)(() => initialDraft.flagged ?? {});
	const [secondsLeft, setSecondsLeft] = (0, import_react.useState)(() => {
		if (endsAtMs && Number.isFinite(endsAtMs)) return Math.max(0, Math.ceil((endsAtMs - Date.now()) / 1e3));
		const saved = Number(initialDraft.secondsLeft);
		return Number.isFinite(saved) && saved > 5 ? saved : subject.durationMinutes * 60;
	});
	const [elapsedSeconds, setElapsedSeconds] = (0, import_react.useState)(() => {
		if (startedAtMs && Number.isFinite(startedAtMs)) return Math.max(0, Math.floor((Date.now() - startedAtMs) / 1e3));
		const saved = Number(initialDraft.elapsedSeconds);
		return Number.isFinite(saved) && saved >= 0 ? saved : 0;
	});
	const [confirmExit, setConfirmExit] = (0, import_react.useState)(false);
	const [confirmSubmit, setConfirmSubmit] = (0, import_react.useState)(false);
	const [tabSwitches, setTabSwitches] = (0, import_react.useState)(() => {
		const saved = Number(initialDraft.tabSwitches);
		return Number.isFinite(saved) && saved >= 0 ? saved : 0;
	});
	const [securityBanner, setSecurityBanner] = (0, import_react.useState)(null);
	const [uploadingEssayImg, setUploadingEssayImg] = (0, import_react.useState)(false);
	const [essayUploadMsg, setEssayUploadMsg] = (0, import_react.useState)(null);
	const [zoomedImg, setZoomedImg] = (0, import_react.useState)(null);
	const [largeFont, setLargeFont] = (0, import_react.useState)(false);
	const [mapFilter, setMapFilter] = (0, import_react.useState)("all");
	const [revealedHints, setRevealedHints] = (0, import_react.useState)({});
	const submittedRef = (0, import_react.useRef)(false);
	const answersRef = (0, import_react.useRef)(answers);
	const essayImagesRef = (0, import_react.useRef)(essayImages);
	const elapsedRef = (0, import_react.useRef)(elapsedSeconds);
	const tabSwitchesRef = (0, import_react.useRef)(tabSwitches);
	const navigatorRef = (0, import_react.useRef)(null);
	answersRef.current = answers;
	essayImagesRef.current = essayImages;
	elapsedRef.current = elapsedSeconds;
	tabSwitchesRef.current = tabSwitches;
	const currentQuestion = questions[currentIdx];
	const triggerSubmit = (0, import_react.useCallback)((finalTabCount) => {
		if (submittedRef.current) return;
		submittedRef.current = true;
		try {
			localStorage.removeItem(draftKey);
		} catch {}
		const authoritativeElapsed = startedAtMs && Number.isFinite(startedAtMs) ? Math.max(0, Math.floor((Date.now() - startedAtMs) / 1e3)) : elapsedRef.current;
		onFinish({
			answers: answersRef.current,
			essayImages: essayImagesRef.current,
			durationSeconds: authoritativeElapsed,
			tabSwitches: finalTabCount ?? tabSwitchesRef.current
		});
	}, [
		draftKey,
		onFinish,
		startedAtMs
	]);
	(0, import_react.useEffect)(() => {
		try {
			localStorage.setItem(draftKey, JSON.stringify({
				answers,
				essayImages,
				flagged,
				secondsLeft,
				elapsedSeconds,
				tabSwitches,
				currentIdx
			}));
		} catch {}
	}, [
		answers,
		essayImages,
		flagged,
		secondsLeft,
		elapsedSeconds,
		tabSwitches,
		currentIdx,
		draftKey
	]);
	(0, import_react.useEffect)(() => {
		const tick = () => {
			if (startedAtMs && Number.isFinite(startedAtMs)) setElapsedSeconds(Math.max(0, Math.floor((Date.now() - startedAtMs) / 1e3)));
			else setElapsedSeconds((prev) => prev + 1);
			if (endsAtMs && Number.isFinite(endsAtMs)) {
				const left = Math.max(0, Math.ceil((endsAtMs - Date.now()) / 1e3));
				setSecondsLeft(left);
			} else setSecondsLeft((prev) => prev <= 1 ? 0 : prev - 1);
		};
		const timer = window.setInterval(tick, 1e3);
		return () => window.clearInterval(timer);
	}, [endsAtMs, startedAtMs]);
	(0, import_react.useEffect)(() => {
		if (!authReady) return;
		if (secondsLeft === 0) triggerSubmit();
	}, [
		authReady,
		secondsLeft,
		triggerSubmit
	]);
	(0, import_react.useEffect)(() => {
		const handleVisibility = () => {
			if (document.visibilityState === "hidden") setTabSwitches((prev) => {
				const next = prev + 1;
				if (tabSwitchLimit > 0 && next >= tabSwitchLimit) {
					setSecurityBanner(`تم تجاوز الحد الأقصى للخروج من نافذة الامتحان (${tabSwitchLimit}) — جاري التسليم التلقائي.`);
					window.setTimeout(() => triggerSubmit(next), 500);
				} else setSecurityBanner(`تنبيه مراقبة: تم رصد خروج من نافذة الامتحان (${next}${tabSwitchLimit > 0 ? ` / ${tabSwitchLimit}` : ""}).`);
				return next;
			});
		};
		document.addEventListener("visibilitychange", handleVisibility);
		return () => {
			document.removeEventListener("visibilitychange", handleVisibility);
		};
	}, [tabSwitchLimit, triggerSubmit]);
	(0, import_react.useEffect)(() => {
		if (!antiCopyEnabled) return;
		const blockEvent = (e) => {
			const target = e.target;
			if (target && (target.tagName === "TEXTAREA" || target.tagName === "INPUT")) return;
			e.preventDefault();
			setSecurityBanner("النسخ وقائمة السياق معطلة لحماية أسئلة الامتحان.");
		};
		const blockCopyKeys = (e) => {
			if ((e.ctrlKey || e.metaKey) && [
				"c",
				"x",
				"u",
				"p"
			].includes(e.key.toLowerCase())) {
				const target = e.target;
				if (target && (target.tagName === "TEXTAREA" || target.tagName === "INPUT")) return;
				e.preventDefault();
				setSecurityBanner("تم حظر اختصار النسخ أو الطباعة أثناء الامتحان.");
			}
		};
		document.addEventListener("contextmenu", blockEvent);
		document.addEventListener("copy", blockEvent);
		document.addEventListener("cut", blockEvent);
		window.addEventListener("keydown", blockCopyKeys);
		return () => {
			document.removeEventListener("contextmenu", blockEvent);
			document.removeEventListener("copy", blockEvent);
			document.removeEventListener("cut", blockEvent);
			window.removeEventListener("keydown", blockCopyKeys);
		};
	}, [antiCopyEnabled]);
	(0, import_react.useEffect)(() => {
		const onKeyDown = (e) => {
			if (zoomedImg && e.key === "Escape") {
				setZoomedImg(null);
				return;
			}
			const target = e.target;
			if (target && (target.tagName === "TEXTAREA" || target.tagName === "INPUT")) return;
			if (e.key === "ArrowLeft") setCurrentIdx((prev) => Math.min(questions.length - 1, prev + 1));
			else if (e.key === "ArrowRight") setCurrentIdx((prev) => Math.max(0, prev - 1));
			else if (currentQuestion && currentQuestion.type !== "essay" && /^[1-9]$/.test(e.key)) {
				const optIdx = Number(e.key) - 1;
				if (optIdx >= 0 && optIdx < (currentQuestion.options ?? []).length) setAnswers((prev) => ({
					...prev,
					[currentQuestion.id]: optIdx
				}));
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		questions.length,
		zoomedImg,
		currentQuestion
	]);
	const isQuestionDone = (0, import_react.useCallback)((q) => {
		const val = answers[q.id];
		if (q.type === "essay") {
			const hasTxt = typeof val === "string" && val.trim().length > 0;
			const hasImg = Boolean((essayImages[q.id] ?? "").trim());
			return hasTxt || hasImg;
		}
		return typeof val === "number";
	}, [answers, essayImages]);
	const answeredCount = questions.filter(isQuestionDone).length;
	const unansweredCount = Math.max(0, questions.length - answeredCount);
	const flaggedCount = questions.filter((q) => Boolean(flagged[q.id])).length;
	const progressPct = questions.length > 0 ? Math.round(answeredCount / questions.length * 100) : 0;
	const selectOption = (qId, optionIdx) => {
		setAnswers((prev) => ({
			...prev,
			[qId]: optionIdx
		}));
	};
	const clearOption = (qId) => {
		setAnswers((prev) => {
			const next = { ...prev };
			delete next[qId];
			return next;
		});
	};
	const setEssayAnswer = (qId, text) => {
		setAnswers((prev) => ({
			...prev,
			[qId]: text
		}));
	};
	const uploadEssayBlob = async (file, qId) => {
		setUploadingEssayImg(true);
		setEssayUploadMsg("جارٍ رفع صورة إجابتك...");
		try {
			if (studentUid) {
				const assetRef = await uploadImageAssetUnlimited({
					file,
					ownerUid: studentUid,
					visibility: "private",
					onProgress: (done, total) => {
						setEssayUploadMsg(`جاري رفع الأجزاء (${done}/${total})...`);
					}
				});
				setEssayImages((prev) => ({
					...prev,
					[qId]: assetRef
				}));
				setEssayUploadMsg(null);
			} else {
				setEssayUploadMsg("جارٍ تجهيز وضغط صورة إجابتك للإرسال...");
				const safeDataUrl = await compressImageToSafeDataUrl(file, 16e4);
				setEssayImages((prev) => ({
					...prev,
					[qId]: safeDataUrl
				}));
				setEssayUploadMsg(null);
			}
		} catch (err) {
			setEssayUploadMsg(err instanceof Error ? err.message : "فشل رفع الصورة.");
		} finally {
			setUploadingEssayImg(false);
		}
	};
	const handleEssayImageUpload = (e, qId) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		uploadEssayBlob(file, qId);
	};
	const handleEssayPaste = (e, qId) => {
		const items = e.clipboardData?.items;
		if (!items) return;
		for (const item of items) if (item.kind === "file" && item.type.startsWith("image/")) {
			const blob = item.getAsFile();
			if (blob) {
				e.preventDefault();
				uploadEssayBlob(blob, qId);
				return;
			}
		}
	};
	const toggleFlag = (qId) => {
		setFlagged((prev) => ({
			...prev,
			[qId]: !prev[qId]
		}));
	};
	const handleEnterFullscreen = () => {
		if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
	};
	if (!currentQuestion) return null;
	const chosenValue = answers[currentQuestion.id];
	const currentEssayImg = essayImages[currentQuestion.id] ?? "";
	const isLowTime = secondsLeft <= 120;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `min-h-screen bg-[#F4F6FA] text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9] ${antiCopyEnabled ? "select-none" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#060A14]/95",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-bold text-[#0B1324] sm:text-base dark:text-[#F1F5F9]",
								children: subject.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-[11px] font-medium text-slate-500 dark:text-slate-400",
								children: [
									studentName,
									" · ",
									answeredCount,
									" / ",
									questions.length,
									" مجاب"
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `flex items-center gap-1.5 font-mono text-sm font-bold tabular-nums sm:text-base ${isLowTime ? "text-rose-600 dark:text-rose-400" : "text-[#1D4ED8] dark:text-[#60A5FA]"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "ltr",
										children: formatCountdown(secondsLeft)
									}),
									isLowTime && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden font-sans text-[11px] font-bold sm:inline",
										children: "(وقت حرج)"
									})
								]
							}), antiCopyEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden items-center gap-1 text-xs font-semibold text-emerald-700 md:inline-flex dark:text-emerald-400",
								title: "وضع حماية الأسئلة ومراقبة التبويب مفعّل",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
									className: "h-4 w-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محمي" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex shrink-0 items-center gap-1.5 sm:gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLargeFont((v) => !v),
									title: "تكبير / تصغير خط السؤال",
									"aria-label": "تكبير أو تصغير خط السؤال",
									className: "inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
									children: largeFont ? "أ-" : "أ+"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: handleEnterFullscreen,
									title: "وضع ملء الشاشة",
									"aria-label": "وضع ملء الشاشة",
									className: "hidden min-h-[38px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-2.5 text-slate-600 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: uploadingEssayImg,
									onClick: () => setConfirmSubmit(true),
									className: "min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg bg-[#1D4ED8] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] disabled:opacity-50 sm:px-4 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: "تسليم الامتحان"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmExit(true),
									className: "min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg border border-slate-300 px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:px-3 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
									children: "خروج"
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-[3px] w-full bg-slate-200/80 dark:bg-white/[0.06]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full bg-[#1D4ED8] transition-all duration-200 dark:bg-[#3B82F6]",
						style: { width: `${progressPct}%` }
					})
				})]
			}),
			securityBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				role: "alert",
				className: "border-b border-rose-500/30 bg-rose-500/10 px-4 py-2 text-center text-xs font-semibold text-rose-700 dark:text-rose-300",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
						className: "h-3.5 w-3.5 shrink-0",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: securityBanner })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 py-7 sm:px-6 lg:grid-cols-12 lg:py-9",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "space-y-5 lg:col-span-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 dark:border-white/[0.08] dark:bg-[#0C1324]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
											children: [
												"سؤال ",
												currentIdx + 1,
												" من ",
												questions.length
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: currentQuestion.unitLabel }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [currentQuestion.points, " درجة"] }),
										currentQuestion.type === "essay" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سؤال مقالي" })] })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										currentQuestion.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setRevealedHints((prev) => ({
												...prev,
												[currentQuestion.id]: !prev[currentQuestion.id]
											})),
											className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] transition-colors hover:bg-slate-100 dark:border-white/[0.12] dark:text-[#60A5FA] dark:hover:bg-white/[0.06]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: revealedHints[currentQuestion.id] ? "إخفاء التلميح" : "تلميح" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => toggleFlag(currentQuestion.id),
											"aria-pressed": Boolean(flagged[currentQuestion.id]),
											className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${flagged[currentQuestion.id] ? "border-amber-500 bg-amber-500/12 text-amber-800 dark:border-amber-400/70 dark:text-amber-300" : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: flagged[currentQuestion.id] ? "معلّم للمراجعة" : "تعليم للمراجعة" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => navigatorRef.current?.scrollIntoView({ behavior: "smooth" }),
											className: "inline-flex min-h-[36px] cursor-pointer items-center rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 lg:hidden dark:border-white/[0.12] dark:text-slate-300",
											children: "خريطة الأسئلة"
										})
									]
								})]
							}),
							revealedHints[currentQuestion.id] && currentQuestion.hint && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lightbulb, {
									className: "mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "auto",
									children: currentQuestion.hint
								})]
							}),
							currentQuestion.prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								dir: "auto",
								style: { textWrap: "balance" },
								className: `mt-6 whitespace-pre-line font-bold leading-[1.8] text-[#0B1324] dark:text-[#F1F5F9] ${largeFont ? "text-xl sm:text-2xl" : "text-lg sm:text-[1.3rem]"}`,
								children: currentQuestion.prompt
							}),
							currentQuestion.promptImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-3 dark:border-white/[0.08] dark:bg-[#060A14]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
									src: currentQuestion.promptImageUrl,
									alt: `صورة السؤال ${currentIdx + 1}`,
									variant: "diagram",
									onClick: () => setZoomedImg(currentQuestion.promptImageUrl ?? null),
									className: "mx-auto max-h-80 w-full cursor-zoom-in rounded-lg object-contain"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 flex items-center justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setZoomedImg(currentQuestion.promptImageUrl ?? null),
										className: "inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اضغط لتكبير الشكل التوضيحي" })]
									})
								})]
							}),
							currentQuestion.type === "essay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: `essay-${currentQuestion.id}`,
									className: "block text-xs font-semibold text-slate-600 dark:text-slate-300",
									children: "اكتب إجابتك المقالية أو ارفع/الصق صورة واضحة لورقة الحل (أو كليهما):"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: `essay-${currentQuestion.id}`,
									rows: 6,
									value: typeof chosenValue === "string" ? chosenValue : "",
									onChange: (e) => setEssayAnswer(currentQuestion.id, e.target.value),
									placeholder: "اكتب خطوات الحل والإجابة هنا بوضوح...",
									className: "mt-2 w-full select-text rounded-xl border border-slate-300 bg-[#F4F6FA] p-4 text-sm leading-relaxed text-[#0B1324] transition-colors focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									tabIndex: 0,
									onPaste: (e) => handleEssayPaste(e, currentQuestion.id),
									className: "rounded-xl border border-dashed border-slate-300 bg-[#F4F6FA] p-4 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/40 dark:border-white/[0.15] dark:bg-[#060A14] dark:focus:ring-[#60A5FA]/40",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-slate-600 dark:text-slate-300",
												children: "إرفاق صورة ورقة الإجابة (يدعم اللصق المباشر بـ Ctrl+V)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2",
												children: [currentEssayImg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => setEssayImages((prev) => {
														const copy = { ...prev };
														delete copy[currentQuestion.id];
														return copy;
													}),
													className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:border-rose-500/35 dark:text-rose-400 dark:hover:bg-rose-500/10",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف الصورة" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
													children: [
														uploadingEssayImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
															className: "h-3.5 w-3.5 animate-spin",
															"aria-hidden": "true"
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingEssayImg ? essayUploadMsg || "جارٍ الرفع..." : currentEssayImg ? "تغيير صورة الإجابة" : "رفع صورة الإجابة" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															accept: "image/*",
															disabled: uploadingEssayImg,
															onChange: (e) => handleEssayImageUpload(e, currentQuestion.id),
															className: "sr-only"
														})
													]
												})]
											})]
										}),
										essayUploadMsg && !uploadingEssayImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs font-medium text-rose-600 dark:text-rose-400",
											children: essayUploadMsg
										}),
										currentEssayImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
											src: currentEssayImg,
											alt: "صورة إجابة الطالب",
											variant: "diagram",
											onClick: () => setZoomedImg(currentEssayImg),
											className: "mt-3 max-h-64 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-white/[0.1]"
										})
									]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-3",
								children: [(currentQuestion.options ?? []).map((opt, optIdx) => {
									const isSelected = chosenValue === optIdx;
									const optImg = currentQuestion.optionImageUrls?.[optIdx] ?? "";
									const letter = getOptionLabel(optIdx);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-xl border transition-all duration-150 ${isSelected ? "border-[#1D4ED8] bg-blue-600/[0.07] ring-1 ring-[#1D4ED8]/30 dark:border-[#3B82F6] dark:bg-blue-500/[0.14] dark:ring-[#3B82F6]/35" : "border-slate-200/90 bg-[#F4F6FA] hover:border-slate-300 hover:bg-[#EAEFF6] dark:border-white/[0.08] dark:bg-[#060A14] dark:hover:border-white/[0.18] dark:hover:bg-[#111B33]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center justify-between gap-2 px-4 py-3.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => selectOption(currentQuestion.id, optIdx),
												"aria-pressed": isSelected,
												className: `flex min-h-[34px] flex-1 cursor-pointer items-center gap-3.5 text-right font-medium ${largeFont ? "text-base leading-relaxed" : "text-[15px] leading-relaxed"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${isSelected ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "border border-slate-300 bg-white text-slate-700 dark:border-white/[0.14] dark:bg-[#0C1324] dark:text-slate-300"}`,
													children: isSelected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
														className: "h-4 w-4",
														"aria-hidden": "true"
													}) : letter
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "auto",
													className: "flex-1 text-[#0B1324] dark:text-[#F1F5F9]",
													children: opt
												})]
											}), optImg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												title: "تكبير صورة الخيار",
												onClick: () => setZoomedImg(optImg),
												className: "inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-300 dark:hover:bg-white/[0.06]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, {
													className: "h-3 w-3",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تكبير" })]
											})]
										}), optImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "px-4 pb-3.5 pr-15",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
												src: optImg,
												alt: `صورة الخيار ${letter}`,
												variant: "diagram",
												onClick: () => setZoomedImg(optImg),
												className: "max-h-44 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-white/[0.1]"
											})
										})]
									}, `${currentQuestion.id}-${optIdx}`);
								}), typeof chosenValue === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex justify-end pt-1",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => clearOption(currentQuestion.id),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مسح الإجابة" })]
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-7 flex items-center justify-between gap-3 border-t border-slate-200/80 pt-5 dark:border-white/[0.08]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: currentIdx === 0,
									onClick: () => setCurrentIdx((i) => Math.max(0, i - 1)),
									className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0B1324] transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/[0.12] dark:text-[#F1F5F9] dark:hover:bg-white/[0.06]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "السابق" })]
								}), currentIdx < questions.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1)),
									className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التالي" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: uploadingEssayImg,
									onClick: () => setConfirmSubmit(true),
									className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-800 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إنهاء وتسليم الامتحان" })
								})]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					ref: navigatorRef,
					className: "lg:col-span-4 lg:sticky lg:top-24",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-5 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 dark:border-white/[0.08] dark:bg-[#0C1324]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-bold text-slate-600 tabular-nums dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "خريطة الأسئلة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [
										answeredCount,
										" / ",
										questions.length
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-3 gap-2 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#EAEFF6] px-2 py-2.5 dark:bg-[#111B33]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono text-base font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
											children: answeredCount
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400",
											children: "تمت الإجابة"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#EAEFF6] px-2 py-2.5 dark:bg-[#111B33]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono text-base font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
											children: unansweredCount
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400",
											children: "متبقي"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-[#EAEFF6] px-2 py-2.5 dark:bg-[#111B33]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "font-mono text-base font-bold text-amber-600 tabular-nums dark:text-amber-400",
											children: flaggedCount
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-400",
											children: "معلّم"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-3 gap-1 rounded-xl bg-[#EAEFF6] p-1 text-[11px] dark:bg-[#111B33]",
								children: [
									{
										id: "all",
										label: `الكل (${questions.length})`
									},
									{
										id: "unanswered",
										label: `متبقي (${unansweredCount})`
									},
									{
										id: "flagged",
										label: `معلّم (${flaggedCount})`
									}
								].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setMapFilter(t.id),
									className: `min-h-[34px] cursor-pointer whitespace-nowrap rounded-lg px-2 py-1 font-semibold tabular-nums transition-colors ${mapFilter === t.id ? "bg-white text-[#0B1324] shadow-xs dark:bg-[#2563EB] dark:text-white" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-white"}`,
									children: t.label
								}, t.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-6 gap-2 sm:grid-cols-8 lg:grid-cols-5",
								children: questions.map((q, idx) => {
									const isDone = isQuestionDone(q);
									const isCurrent = idx === currentIdx;
									const isFlagged = Boolean(flagged[q.id]);
									if (mapFilter === "unanswered" && isDone) return null;
									if (mapFilter === "flagged" && !isFlagged) return null;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCurrentIdx(idx),
										"aria-label": `الانتقال إلى السؤال ${idx + 1}${isDone ? " (مجاب)" : ""}${isFlagged ? " (معلّم للمراجعة)" : ""}`,
										className: `flex h-10 cursor-pointer items-center justify-center rounded-xl border font-mono text-xs font-bold tabular-nums transition-all ${isCurrent ? "border-[#0C1324] ring-2 ring-[#1D4ED8] dark:border-white dark:ring-[#60A5FA]" : isFlagged ? "border-amber-500 ring-1 ring-amber-500/40" : "border-slate-200 dark:border-white/[0.1]"} ${isDone ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB] dark:text-white" : "bg-[#F4F6FA] text-slate-700 hover:bg-[#EAEFF6] dark:bg-[#060A14] dark:text-slate-300 dark:hover:bg-[#111B33]"}`,
										children: idx + 1
									}, q.id);
								})
							}),
							unansweredCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									const nextIdx = questions.findIndex((q) => !isQuestionDone(q));
									if (nextIdx >= 0) setCurrentIdx(nextIdx);
								},
								className: "min-h-[40px] w-full cursor-pointer rounded-xl border border-slate-200 bg-[#F4F6FA] px-3 py-2 text-xs font-bold text-[#1D4ED8] transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#60A5FA] dark:hover:bg-[#111B33]",
								children: [
									"الانتقال لأول سؤال غير مجاب (",
									unansweredCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "hidden border-t border-slate-200/80 pt-3 text-center text-[11px] font-medium text-slate-500 lg:block dark:border-white/[0.08] dark:text-slate-400",
								children: "اختصارات لوحة المفاتيح: الأسهم للتنقل · الأرقام للاختيار"
							})
						]
					})
				})]
			}),
			zoomedImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setZoomedImg(null),
				className: "fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: zoomedImg,
					alt: "عرض الصورة بالحجم الكامل",
					variant: "diagram",
					className: "max-h-[90dvh] max-w-[92vw] rounded-xl object-contain"
				})
			}),
			confirmSubmit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "submit-confirm-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "submit-confirm-title",
							className: "text-lg font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "تأكيد تسليم الامتحان"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400",
							children: "راجع ملخص إجاباتك أدناه قبل الإرسال النهائي واعتماد المحاولة:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#EAEFF6] p-3 text-center text-xs tabular-nums dark:bg-[#111B33]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-base font-bold text-emerald-700 dark:text-emerald-400",
									children: answeredCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-600 dark:text-slate-400",
									children: "تمت الإجابة"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-base font-bold text-rose-600 dark:text-rose-400",
									children: unansweredCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-600 dark:text-slate-400",
									children: "غير مجاب"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-base font-bold text-amber-600 dark:text-amber-400",
									children: flaggedCount
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-slate-600 dark:text-slate-400",
									children: "معلّم للمراجعة"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex justify-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmSubmit(false),
								className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
								children: "عودة للمراجعة"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: uploadingEssayImg,
								onClick: () => {
									setConfirmSubmit(false);
									triggerSubmit();
								},
								className: "min-h-[42px] cursor-pointer rounded-xl bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-50 dark:bg-emerald-600 dark:hover:bg-emerald-500",
								children: "تأكيد التسليم النهائي"
							})]
						})
					]
				})
			}),
			confirmExit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs",
				role: "dialog",
				"aria-modal": "true",
				"aria-labelledby": "exit-confirm-title",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							id: "exit-confirm-title",
							className: "text-lg font-bold text-[#0B1324] dark:text-[#F1F5F9]",
							children: "تأكيد الخروج من الامتحان"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400",
							children: endsAtMs ? "سيتم إنهاء عرض الأسئلة في هذه الصفحة، علماً أن محاولتك ومؤقتها الزمني مسجلان بالفعل." : "سيتم حفظ إجاباتك الحالية مؤقتاً، ولن تُحتسب درجة نهائية قبل التسليم."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex justify-end gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmExit(false),
								className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-white/[0.06]",
								children: "متابعة الامتحان"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onCancel,
								className: "min-h-[42px] cursor-pointer rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white hover:bg-rose-700",
								children: "تأكيد الخروج"
							})]
						})
					]
				})
			})
		]
	});
}
export { ExamRunner };
