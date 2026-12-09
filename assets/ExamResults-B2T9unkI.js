import { C as ShieldAlert, Ht as CircleX, Jt as Check, N as Printer, Pt as Copy, Vt as ClipboardCheck, Wt as CircleCheck, fn as require_react, j as RotateCcw, jt as EyeOff, nn as Award, v as Sparkles, zt as Clock } from "./icons-BD1LnNaI.js";
import { T as ResolvedImage, b as gradeExamAttempt, y as formatCountdown } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/ExamResults.tsx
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
function ExamResults({ subject, studentName, isSignedIn = true, canRetake = true, footerAttribution = "البوابة الملكية للامتحانات", questions, answers, essayImages = {}, durationSeconds, tabSwitches = 0, onRetake, onPracticeMistakes, onBackHome }) {
	const [mistakesOnly, setMistakesOnly] = (0, import_react.useState)(false);
	const [zoomedImg, setZoomedImg] = (0, import_react.useState)(null);
	const [copiedSummary, setCopiedSummary] = (0, import_react.useState)(false);
	const summary = gradeExamAttempt(questions, answers, {}, essayImages);
	const hasEssays = summary.essayCount > 0;
	const essayMaxPoints = questions.filter((q) => q.type === "essay").reduce((sum, q) => sum + q.points, 0);
	const objectiveMaxScore = Number((summary.maxScore - essayMaxPoints).toFixed(2));
	const passingPct = subject.passingPercentage ?? 50;
	const passed = !hasEssays && summary.percentage >= passingPct;
	const showAnswerKey = subject.showResultsImmediately !== false;
	const wrongObjectiveQuestions = questions.filter((q) => q.type !== "essay" && answers[q.id] !== q.correctIndex);
	const avgSecondsPerQuestion = questions.length > 0 ? Math.max(1, Math.round(durationSeconds / questions.length)) : 0;
	const visibleQuestions = mistakesOnly ? questions.filter((q) => {
		if (q.type === "essay") return true;
		return answers[q.id] !== q.correctIndex;
	}) : questions;
	const handleCopySummary = async () => {
		const scorePart = hasEssays ? `${summary.autoScore} / ${objectiveMaxScore} (موضوعي، بانتظار تصحيح ${summary.essayCount} مقالي)` : `${summary.totalScore} / ${summary.maxScore} (${summary.percentage}%)`;
		const text = [
			`تقرير نتيجة — ${subject.title}`,
			`الطالب: ${studentName}`,
			`الدرجة: ${scorePart}`,
			`صحيحة: ${summary.correctCount} | خاطئة: ${summary.wrongCount} | الزمن: ${formatCountdown(durationSeconds)}`,
			footerAttribution
		].join("\n");
		try {
			await navigator.clipboard.writeText(text);
			setCopiedSummary(true);
			window.setTimeout(() => setCopiedSummary(false), 2200);
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-[#F4F6FA] py-10 text-[#0B1324] dark:bg-[#060A14] dark:text-[#F1F5F9]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-4xl space-y-8 px-4 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden rounded-2xl border-2 border-[#1D4ED8] bg-white p-8 text-center text-[#0B1324] print:block",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-400 bg-[#081236]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-8 w-8 text-amber-300" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-extrabold tracking-wide text-[#1D4ED8]",
							children: footerAttribution
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-2xl font-black",
							children: "شهادة وإشعار نتيجة اختبار"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm text-slate-600",
							children: [
								"تشهد المنصة بأن الطالب/ة",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324]",
									children: studentName
								}),
								" قد أتم أداء",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-[#0B1324]",
									children: subject.title
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 inline-flex items-center gap-6 rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"الدرجة: ",
									hasEssays ? summary.autoScore : summary.totalScore,
									" /",
									" ",
									hasEssays ? objectiveMaxScore : summary.maxScore
								] }),
								!hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"النسبة: ",
									summary.percentage,
									"%"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["التاريخ: ", (/* @__PURE__ */ new Date()).toLocaleDateString("ar-EG")] })
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-white/[0.08] dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
									children: ["تقرير التسليم والنتيجة · ", studentName]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									style: { textWrap: "balance" },
									className: "mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl",
									children: subject.title
								}),
								!hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: `mt-2 inline-flex items-center gap-1.5 text-xs font-bold ${passed ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`,
									children: [passed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
										className: "h-4 w-4 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: passed ? `ناجح (حد النجاح ${passingPct}%)` : `بحاجة لمزيد من المراجعة (حد النجاح ${passingPct}%)` })]
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-right sm:text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									dir: "ltr",
									className: "inline-block font-mono text-3xl font-extrabold text-[#1D4ED8] tabular-nums sm:text-4xl dark:text-[#60A5FA]",
									children: [
										hasEssays ? summary.autoScore : summary.totalScore,
										" /",
										" ",
										hasEssays ? objectiveMaxScore : summary.maxScore
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400",
									children: [
										hasEssays ? `الدرجة الموضوعية المبدئية (من أصل ${summary.maxScore} درجة كلية)` : `النسبة المئوية: ${summary.percentage}%`,
										" ",
										"· الزمن: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											children: formatCountdown(durationSeconds)
										}),
										avgSecondsPerQuestion > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											" · متوسط السؤال: ",
											avgSecondsPerQuestion,
											" ث"
										] })
									]
								})]
							})]
						}),
						!hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسبة الإتقان الكلية" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [summary.percentage, "%"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-2.5 w-full overflow-hidden rounded-full bg-[#EAEFF6] dark:bg-[#111B33]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `h-full transition-all duration-300 ${passed ? "bg-emerald-600 dark:bg-emerald-500" : "bg-[#1D4ED8] dark:bg-[#3B82F6]"}`,
									style: { width: `${summary.percentage}%` }
								})
							})]
						}),
						hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-950 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
								className: "mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold",
										children: [
											"بانتظار المراجعة اليدوية للأسئلة المقالية (",
											summary.essayCount,
											" سؤال · ",
											essayMaxPoints,
											" درجة)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "تم إرسال إجاباتك النصية والصور المرفقة بنجاح إلى لوحة الإدارة. سيقوم المعلم بمراجعة إجاباتك المقالية ورصد درجاتها يدوياً لاعتماد النتيجة النهائية." }),
									!isSignedIn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
										children: "ملاحظة: وصلت إجاباتك للإدارة بالفعل؛ ويمكنك تسجيل الدخول بحسابك لمتابعة الدرجة المعتمدة فور تصحيحها من أي جهاز."
									})
								]
							})]
						}),
						tabSwitches > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"سجل المراقبة: تم رصد مغادرة نافذة الامتحان ",
								tabSwitches,
								" مرة."
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EAEFF6] p-4 dark:bg-[#111B33]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
										children: summary.correctCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "موضوعية صحيحة"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EAEFF6] p-4 dark:bg-[#111B33]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-2xl font-bold text-rose-600 tabular-nums dark:text-rose-400",
										children: summary.wrongCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "موضوعية خاطئة"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EAEFF6] p-4 dark:bg-[#111B33]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-2xl font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
										children: summary.unansweredCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-xs font-medium text-slate-600 dark:text-slate-400",
										children: "دون إجابة"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-[#EAEFF6] p-4 dark:bg-[#111B33]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono text-2xl font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
										children: hasEssays ? `${summary.essayCount} مقالي` : `${summary.percentage}%`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 text-xs font-medium text-slate-600 dark:text-slate-400",
										children: hasEssays ? "قيد مراجعة المعلم" : "النسبة النهائية"
									})]
								})
							]
						}),
						summary.unitBreakdown.length > 0 && !hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 border-t border-slate-200/80 pt-6 dark:border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-sm font-bold",
								children: "تحليل الأداء حسب الدرس / القسم"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 space-y-3",
								children: summary.unitBreakdown.map((u) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs tabular-nums",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-slate-700 dark:text-[#F1F5F9]",
											children: u.unitLabel
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-mono text-slate-500 dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													dir: "ltr",
													children: [
														u.correct,
														" / ",
														u.total
													]
												}),
												" ",
												"(",
												u.percentage,
												"%)"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-2 w-full overflow-hidden rounded-full bg-[#EAEFF6] dark:bg-[#111B33]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-full bg-[#1D4ED8] dark:bg-[#3B82F6]",
											style: { width: `${u.percentage}%` }
										})
									})]
								}, u.unitIndex))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5 print:hidden dark:border-white/[0.08]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									canRetake && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: onRetake,
										className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعادة الامتحان" })]
									}),
									showAnswerKey && onPracticeMistakes && wrongObjectiveQuestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onPracticeMistakes(wrongObjectiveQuestions),
										className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-amber-500/45 bg-amber-50 px-4 py-2 text-xs font-bold text-amber-900 transition-colors hover:bg-amber-100 dark:border-amber-400/35 dark:bg-amber-950/35 dark:text-amber-300 dark:hover:bg-amber-900/45",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"تدرب على الأخطاء (",
											wrongObjectiveQuestions.length,
											")"
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => void handleCopySummary(),
										className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:text-slate-200 dark:hover:bg-[#111B33]",
										children: copiedSummary ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم النسخ!" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسخ ملخص النتيجة" })] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => window.print(),
										className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:text-slate-200 dark:hover:bg-[#111B33]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شهادة / طباعة PDF" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: onBackHome,
										className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:text-slate-200 dark:hover:bg-[#111B33]",
										children: "العودة إلى البوابة"
									})
								]
							}), showAnswerKey && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setMistakesOnly((prev) => !prev),
								"aria-pressed": mistakesOnly,
								className: `min-h-[40px] cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${mistakesOnly ? "border-[#1D4ED8] bg-blue-500/10 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-blue-500/15 dark:text-[#60A5FA]" : "border-slate-300 text-slate-700 hover:bg-[#EAEFF6] dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-[#111B33]"}`,
								children: mistakesOnly ? "عرض كل الأسئلة" : "مراجعة الأخطاء فقط"
							})]
						})
					]
				}),
				!showAnswerKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-6 text-sm text-slate-600 dark:border-white/[0.08] dark:bg-[#0C1324] dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
						className: "mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
						children: "نموذج الإجابة التفصيلي مخفي حالياً بقرار المعلم"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs leading-relaxed",
						children: "تم حفظ إجاباتك ودرجتك بنجاح في النظام، وتُتاح مراجعة الإجابات النموذجية والشرح بعد انتهاء جميع الطلاب أو تفعيلها من المعلم."
					})] })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: visibleQuestions.map((q, idx) => {
						const originalIdx = questions.findIndex((item) => item.id === q.id);
						const questionNum = (originalIdx >= 0 ? originalIdx : idx) + 1;
						const chosen = answers[q.id];
						const isCorrect = q.type !== "essay" && chosen === q.correctIndex;
						const studentEssayImg = essayImages[q.id] ?? "";
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border border-slate-200/80 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"سؤال ",
										questionNum,
										" · ",
										q.unitLabel,
										" · (",
										q.points,
										" درجة)"
									] }), q.type === "essay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-300",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قيد المراجعة اليدوية" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `inline-flex items-center gap-1 font-semibold ${isCorrect ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`,
										children: isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إجابة صحيحة" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: typeof chosen === "number" ? "إجابة خاطئة" : "غير مجاب" })] })
									})]
								}),
								q.prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									dir: "auto",
									className: "mt-3 whitespace-pre-line text-base font-bold leading-relaxed text-[#0B1324] dark:text-[#F1F5F9]",
									children: q.prompt
								}),
								q.promptImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
									src: q.promptImageUrl,
									alt: `صورة السؤال ${idx + 1}`,
									variant: "diagram",
									onClick: () => setZoomedImg(q.promptImageUrl ?? null),
									className: "mt-3 max-h-64 cursor-zoom-in rounded-xl border border-slate-200 object-contain dark:border-white/[0.1]"
								}),
								q.type === "essay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 rounded-xl bg-[#F4F6FA] p-4 text-sm dark:bg-[#060A14]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: "إجابتك المرسلة: "
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-slate-700 dark:text-slate-300",
											dir: "auto",
											children: typeof chosen === "string" && chosen.trim() ? chosen : studentEssayImg ? "إجابة مرفقة كصورة:" : "لم تكتب إجابة."
										})] }), studentEssayImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
											src: studentEssayImg,
											alt: "صورة إجابة الطالب",
											variant: "diagram",
											onClick: () => setZoomedImg(studentEssayImg),
											className: "max-h-60 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-white/[0.1]"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-950 dark:text-amber-200",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
											className: "mt-0.5 h-4 w-4 shrink-0",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم إرسال هذه الإجابة للمراجعة والتصحيح اليدوي من قِبل المعلم. ستظهر الدرجة المعتمدة وملاحظات التصحيح في سجل نتائجك فور انتهاء المراجعة." })]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-2",
									children: [
										(q.options ?? []).map((opt, optIdx) => {
											const isRight = optIdx === q.correctIndex;
											const isPicked = optIdx === chosen;
											const optImg = q.optionImageUrls?.[optIdx] ?? "";
											const letter = getOptionLabel(optIdx);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `space-y-2 rounded-xl border px-3.5 py-2.5 text-sm ${isRight ? "border-emerald-600 bg-emerald-50 text-emerald-950 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-[#F1F5F9]" : isPicked ? "border-rose-500 bg-rose-50 text-rose-950 dark:border-rose-500/50 dark:bg-rose-500/15 dark:text-[#F1F5F9]" : "border-slate-200 bg-[#F4F6FA] text-slate-600 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-400"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2.5",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-bold",
															children: letter
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "flex-1",
															dir: "auto",
															children: opt
														}),
														isRight && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-emerald-700 dark:text-emerald-400",
															children: "الإجابة الصحيحة"
														}),
														!isRight && isPicked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "text-xs font-bold text-rose-600 dark:text-rose-400",
															children: "اختيارك"
														})
													]
												}), optImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
													src: optImg,
													alt: `صورة الخيار ${letter}`,
													variant: "diagram",
													onClick: () => setZoomedImg(optImg),
													className: "max-h-32 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-white/[0.1]"
												})]
											}, `${q.id}-rev-${optIdx}`);
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "pt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
												className: "text-[#0B1324] dark:text-[#F1F5F9]",
												children: ["التفسير:", " "]
											}), q.explanation]
										}),
										q.explanationImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
											src: q.explanationImageUrl,
											alt: "صورة التفسير",
											variant: "diagram",
											onClick: () => setZoomedImg(q.explanationImageUrl ?? null),
											className: "mt-2 max-h-56 cursor-zoom-in rounded-xl border border-slate-200 object-contain dark:border-white/[0.1]"
										})
									]
								})
							]
						}, q.id);
					})
				})
			]
		}), zoomedImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			onClick: () => setZoomedImg(null),
			className: "fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-xs",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
				src: zoomedImg,
				alt: "عرض الصورة بالحجم الكامل",
				variant: "diagram",
				className: "max-h-[90dvh] max-w-[92vw] rounded-xl object-contain"
			})
		})]
	});
}
export { ExamResults };
