import { Bt as ClipboardList, Dt as FileCode2, Mt as ExternalLink, Zt as Calendar, en as BookOpen, f as Trophy, lt as Link2, mt as KeyRound, ot as Lock, r as X, zt as Clock } from "./icons-BD1LnNaI.js";
import { T as ResolvedImage, d as SubjectIconBadge, f as getBuiltInSubjectIconKey, q as checkExamScheduleWindow } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/SubjectExamsModal.tsx
var import_jsx_runtime = require_jsx_runtime();
function SubjectExamsModal({ builtInSubject, customSubject, linkedExams, onClose, onStartBuiltInSubject, onLaunchCustomExam }) {
	if (!builtInSubject && !customSubject) return null;
	const title = customSubject?.title ?? builtInSubject?.title ?? "";
	const description = customSubject?.description ?? builtInSubject?.subtitle ?? "";
	const grade = customSubject?.grade ?? builtInSubject?.grade ?? "";
	const scopeLabel = customSubject?.scopeLabel ?? builtInSubject?.scopeLabel ?? "";
	const coverImageUrl = customSubject?.coverImageUrl ?? builtInSubject?.imageUrl;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "subject-exams-modal-title",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/80 p-3 backdrop-blur-sm sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4 border-b border-slate-200/80 px-4 py-4 sm:px-6 sm:py-5 dark:border-white/[0.08]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIconBadge, {
						size: "lg",
						iconKey: customSubject ? customSubject.iconKey : getBuiltInSubjectIconKey(builtInSubject?.id ?? "")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
						children: [
							grade,
							" · ",
							scopeLabel
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "subject-exams-modal-title",
						className: "mt-0.5 text-xl font-bold text-[#0B1324] dark:text-[#F1F5F9]",
						children: title
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "إغلاق نافذة امتحانات المادة",
					className: "cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-[#EAEFF6] dark:text-slate-400 dark:hover:bg-[#111B33]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-5 overflow-y-auto p-6",
				children: [
					coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
						src: coverImageUrl,
						alt: title,
						className: "max-h-52 w-full rounded-xl border border-slate-200/80 object-cover dark:border-white/[0.08]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 text-sm leading-relaxed text-slate-700 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300",
						children: description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
								className: "text-sm font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: [
									"الامتحانات المتاحة داخل المادة (",
									(builtInSubject ? 1 : 0) + linkedExams.length,
									")"
								]
							}),
							builtInSubject && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-4 rounded-xl border border-[#1D4ED8]/30 bg-blue-50/70 p-4 sm:flex-row sm:items-center dark:border-blue-500/30 dark:bg-[#060A14]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
												className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
												children: ["البنك التفاعلي الشامل — ", builtInSubject.title]
											}),
											builtInSubject.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-300",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
													className: "h-3 w-3",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مغلق مؤقتاً" })]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-slate-600 tabular-nums dark:text-slate-400",
										children: [
											builtInSubject.questions.length,
											" سؤالاً تفاعلياً ·",
											" ",
											builtInSubject.units.length,
											" وحدات ·",
											" ",
											builtInSubject.durationMinutes,
											" دقيقة"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onStartBuiltInSubject(builtInSubject);
									},
									className: "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [builtInSubject.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: builtInSubject.isLocked ? "حالة الدخول" : "بدء البنك التفاعلي" })]
								})]
							}),
							linkedExams.length === 0 && !builtInSubject ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-8 text-center text-sm text-slate-500 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-400",
								children: "لم تُضف امتحانات داخل هذه المادة بعد. يمكنك متابعتها فور نشرها من الإدارة."
							}) : linkedExams.map((exam) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-4 rounded-xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-[#1D4ED8]/45 sm:flex-row sm:items-center dark:border-white/[0.08] dark:bg-[#060A14] dark:hover:border-blue-500/45",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex min-w-0 flex-1 items-start gap-3",
									children: [exam.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
										src: exam.coverImageUrl,
										alt: exam.title,
										className: "h-16 w-20 shrink-0 rounded-lg border border-slate-200/80 object-cover dark:border-white/[0.08]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 space-y-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													exam.sourceType === "interactive" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, {
														className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
														"aria-hidden": "true"
													}) : exam.sourceType === "html" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCode2, {
														className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
														"aria-hidden": "true"
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, {
														className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
														className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
														children: exam.title
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
														children: [
															"·",
															" ",
															exam.sourceType === "interactive" ? `تفاعلي (${exam.questionCount ?? 0} سؤال)` : exam.sourceType === "html" ? "نموذج HTML" : "رابط خارجي"
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
												children: exam.subtitle
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-3 text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.scopeLabel }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
																className: "h-3 w-3",
																"aria-hidden": "true"
															}),
															exam.durationMinutes,
															" دقيقة"
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, {
																className: "h-3 w-3",
																"aria-hidden": "true"
															}),
															exam.totalMarks,
															" درجة"
														]
													}),
													exam.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-[#1D4ED8] dark:text-[#60A5FA]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
															className: "h-3 w-3",
															"aria-hidden": "true"
														}), "بكود دخول"]
													}),
													!checkExamScheduleWindow(exam).open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-amber-700 dark:text-amber-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
															className: "h-3 w-3",
															"aria-hidden": "true"
														}), "مجدول بوقت محدد"]
													}),
													exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex items-center gap-1 text-rose-600 dark:text-rose-300",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
															className: "h-3 w-3",
															"aria-hidden": "true"
														}), "مغلق مؤقتاً"]
													})
												]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onLaunchCustomExam(exam);
									},
									className: "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [
										exam.sourceType === "link" && !exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}),
										exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: exam.isLocked ? "حالة الدخول" : "ابدأ الامتحان" })
									]
								})]
							}, exam.id))
						]
					})
				]
			})]
		})
	});
}
export { SubjectExamsModal };
