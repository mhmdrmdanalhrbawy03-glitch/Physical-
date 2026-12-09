import { At as Eye, I as Play, S as ShieldCheck, f as Trophy, fn as require_react, mt as KeyRound, ot as Lock, p as TriangleAlert, r as X, u as UserCheck, zt as Clock } from "./icons-BD1LnNaI.js";
import { J as clearAccessCodeThrottle, K as checkAccessCodeThrottle, S as validateStudentName, T as ResolvedImage, X as computeRemainingAttempts, Z as countConsumedAttempts, et as findActiveInProgressAttempt, ft as markExamAccessVerified, ht as recordAccessCodeFailure, lt as hashExamAccessCode, ut as isExamAccessVerified, x as selectExamQuestions, y as formatCountdown } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/ExamSetupModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function ExamSetupModal({ subject, user, defaultStudentName, isStaff = false, accountRestriction, studentAttempts, examUnlock, maintenanceMode, maintenanceMessage, onOpenStudentAccount, onResumeAttempt, onClose, onStart }) {
	const [studentName, setStudentName] = (0, import_react.useState)(defaultStudentName);
	const [unitFilter, setUnitFilter] = (0, import_react.useState)("all");
	const [accessCode, setAccessCode] = (0, import_react.useState)("");
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setStudentName(defaultStudentName);
		setUnitFilter("all");
		setAccessCode("");
		setError(null);
	}, [subject, defaultStudentName]);
	(0, import_react.useEffect)(() => {
		if (!subject) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [subject, onClose]);
	if (!subject) return null;
	const isLocked = Boolean(subject.isLocked);
	const selectedCount = selectExamQuestions(subject.questions, unitFilter).length;
	const maxAttempts = Number(subject.maxAttempts ?? 0);
	const activeInProgress = user && !isStaff ? findActiveInProgressAttempt(studentAttempts, subject.id) : null;
	const usedCount = countConsumedAttempts(studentAttempts, subject.id, activeInProgress?.id);
	const attemptCheck = computeRemainingAttempts({
		maxAttempts,
		usedAttempts: usedCount,
		extraAttempts: examUnlock?.extraAttempts ?? 0,
		isBlocked: examUnlock?.isBlocked ?? false
	});
	const perStudentBlocked = Boolean(examUnlock?.isBlocked);
	const accountRestricted = Boolean(!isStaff && accountRestriction?.restricted);
	const needsLoginForLimits = !user && !isStaff && !isLocked && !perStudentBlocked && !accountRestricted && maxAttempts > 0;
	const requiresCode = Boolean(subject.requiresAccessCode);
	const hasValidStoredProof = requiresCode && Boolean((subject.accessCodeHash ?? "").trim()) && isExamAccessVerified(subject.id, subject.accessCodeHash);
	const noAttemptsLeft = !isStaff && !attemptCheck.allowed;
	const activeRemainingSec = activeInProgress?.endsAtMs ? Math.max(0, Math.ceil((activeInProgress.endsAtMs - Date.now()) / 1e3)) : 0;
	const verifyEnteredAccessCode = async () => {
		if (!requiresCode || hasValidStoredProof) return true;
		const cleanHash = (subject.accessCodeHash ?? "").trim();
		if (!cleanHash) {
			setError("تم تفعيل حماية الكود لهذه المادة، لكن الكود السري قيد التحديث من الإدارة.");
			return false;
		}
		const throttle = checkAccessCodeThrottle(subject.id);
		if (throttle.locked) {
			setError(`تم إدخال كود خاطئ 5 مرات. يرجى الانتظار ${throttle.remainingSeconds} ثانية قبل المحاولة مجدداً.`);
			return false;
		}
		if (!accessCode.trim()) {
			setError("هذا الامتحان محمي بكود؛ يرجى إدخال كود الدخول السري.");
			return false;
		}
		setChecking(true);
		try {
			if (await hashExamAccessCode(subject.id, accessCode) !== cleanHash) {
				const failureState = recordAccessCodeFailure(subject.id);
				if (failureState.locked) setError(`تم إدخال كود خاطئ 5 مرات. يرجى الانتظار ${failureState.remainingSeconds} ثانية قبل المحاولة مجدداً.`);
				else setError("كود الدخول غير صحيح. تأكد من الكود وحاول مجدداً.");
				return false;
			}
			clearAccessCodeThrottle(subject.id);
			markExamAccessVerified(subject.id, cleanHash);
			return true;
		} finally {
			setChecking(false);
		}
	};
	const handleResumeClick = async () => {
		if (!activeInProgress || !onResumeAttempt) return;
		setError(null);
		if (accountRestricted) {
			setError(accountRestriction?.message || "حسابك مقيد حالياً (موقوف أو محظور) من قِبل الإدارة.");
			return;
		}
		if (maintenanceMode && !isStaff) {
			setError(maintenanceMessage);
			return;
		}
		if (isLocked) {
			setError(subject.lockReason || "هذا الامتحان مغلق حالياً من الإدارة ولا يمكن للطلاب الدخول إليه.");
			return;
		}
		if (!isStaff && perStudentBlocked) {
			setError("تم تقييد دخول حسابك إلى هذا الامتحان من قِبل الإدارة.");
			return;
		}
		if (!await verifyEnteredAccessCode()) return;
		onClose();
		onResumeAttempt(activeInProgress);
	};
	const startSession = async (staffBypassLock = false) => {
		setError(null);
		const bypass = Boolean(isStaff && staffBypassLock);
		if (!bypass) {
			if (accountRestricted) {
				setError(accountRestriction?.message || "حسابك مقيد حالياً (موقوف أو محظور) من قِبل الإدارة.");
				return;
			}
			if (maintenanceMode && !isStaff) {
				setError(maintenanceMessage);
				return;
			}
			if (isLocked) {
				setError(subject.lockReason || "هذا الامتحان مغلق حالياً من الإدارة ولا يمكن للطلاب الدخول إليه.");
				return;
			}
			if (!isStaff && perStudentBlocked) {
				setError("تم تقييد دخول حسابك إلى هذا الامتحان من قِبل الإدارة.");
				return;
			}
			if (needsLoginForLimits) {
				setError("هذا الامتحان محدد المحاولات؛ سجّل دخولك أولاً للمتابعة.");
				return;
			}
			if (!await verifyEnteredAccessCode()) return;
			if (activeInProgress && onResumeAttempt) {
				onClose();
				onResumeAttempt(activeInProgress);
				return;
			}
			if (noAttemptsLeft) {
				setError(attemptCheck.reason || "تم استنفاد جميع المحاولات المسموحة.");
				return;
			}
		}
		if (selectedCount === 0) {
			setError("لا توجد أسئلة متاحة حالياً في هذا النطاق.");
			return;
		}
		const check = validateStudentName(bypass && !studentName.trim() ? "معاينة الإدارة" : studentName);
		if (!check.valid) {
			setError(check.error ?? "يرجى إدخال اسم صحيح.");
			return;
		}
		onStart({
			subject,
			studentName: bypass && !studentName.trim() ? "معاينة الإدارة" : studentName.trim(),
			mode: "official",
			unitFilter,
			staffBypassLock: bypass
		});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		await startSession(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "exam-setup-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [subject.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative h-36 w-full overflow-hidden border-b border-slate-200/80 bg-[#0B1324] sm:h-40 dark:border-white/[0.08]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: subject.imageUrl,
					alt: subject.title,
					className: "h-full w-full object-cover"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "p-4 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
						children: [
							subject.grade,
							" · ",
							subject.scopeLabel
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "exam-setup-title",
						className: "mt-1 text-xl font-extrabold tracking-tight text-[#0B1324] dark:text-[#F1F5F9]",
						children: subject.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "إغلاق نافذة إعداد الامتحان",
						className: "flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-400 dark:hover:bg-[#162038]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "mt-5 space-y-4",
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200/80 bg-slate-200/80 text-center text-xs sm:grid-cols-4 dark:border-white/[0.08] dark:bg-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#F4F6FA] p-3 dark:bg-[#060A14]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-center gap-1 font-mono font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [subject.durationMinutes, " د"] })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "المدة الرسمية"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#F4F6FA] p-3 dark:bg-[#060A14]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-center gap-1 font-mono font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: subject.totalMarks })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "الدرجة الكلية"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#F4F6FA] p-3 dark:bg-[#060A14]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
										children: selectedCount
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "عدد الأسئلة"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "bg-[#F4F6FA] p-3 dark:bg-[#060A14]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
										children: maxAttempts <= 0 ? "مفتوح" : attemptCheck.remaining === null ? "مفتوح" : `${attemptCheck.remaining} / ${attemptCheck.effectiveLimit}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "المحاولات المتبقية"
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-blue-500/25 bg-blue-50/70 p-3.5 text-xs leading-relaxed text-slate-700 dark:border-blue-500/20 dark:bg-blue-950/25 dark:text-slate-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"يعمل الامتحان بالنظام الرسمي الموقوت (",
								subject.durationMinutes,
								" دقيقة) مع حفظ الجلسة والعداد تلقائياً، والتحقق المستمر من حالة القفل وكود الدخول."
							] })]
						}),
						isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: "هذا الامتحان مغلق حالياً أمام الطلاب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: subject.lockReason || "أغلقت الإدارة هذا الامتحان مؤقتاً. لا يمكن لأي طالب الدخول حتى يتم فتحه."
							})] })]
						}),
						accountRestricted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: accountRestriction?.status === "banned" ? "تم حظر حسابك نهائياً" : "حسابك موقوف مؤقتاً"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: accountRestriction?.message
							})] })]
						}),
						!isLocked && perStudentBlocked && !accountRestricted && !isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: "الحساب مقيد عن هذا الامتحان"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: "تم تقييد دخول حسابك إلى هذا الامتحان من قِبل الإدارة."
							})] })]
						}),
						needsLoginForLimits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "هذا الامتحان محدد المحاولات؛ سجل دخولك للمتابعة." })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									onClose();
									onOpenStudentAccount();
								},
								className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-3 py-1.5 font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: "تسجيل الدخول"
							})]
						}),
						requiresCode && !isLocked && !perStudentBlocked && !accountRestricted && !needsLoginForLimits && !noAttemptsLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-4 dark:border-white/[0.1] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "subject-access-code-input",
								className: "mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "كود الدخول السري للمادة *" })]
							}), hasValidStoredProof ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-emerald-700 dark:text-emerald-400",
								children: "تم التحقق من الكود السري مسبقاً في هذه الجلسة."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "subject-access-code-input",
								type: "text",
								dir: "ltr",
								required: true,
								value: accessCode,
								onChange: (e) => {
									setAccessCode(e.target.value);
									if (error) setError(null);
								},
								placeholder: "أدخل كود الدخول...",
								className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						activeInProgress && !isLocked && !perStudentBlocked && !accountRestricted && onResumeAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-500/40 bg-blue-500/10 p-3.5 text-xs text-blue-950 dark:text-blue-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold",
									children: "لديك محاولة جارية لهذا الامتحان"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-[11px] tabular-nums opacity-90",
									children: ["الوقت المتبقي على نفس الجلسة: ", formatCountdown(activeRemainingSec)]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: checking,
								onClick: () => void handleResumeClick(),
								className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-1.5 font-bold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "جارٍ التحقق..." : "استئناف المحاولة الجارية" })]
							})]
						}),
						!isLocked && !perStudentBlocked && !accountRestricted && !needsLoginForLimits && !noAttemptsLeft && !activeInProgress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "student-name-input",
								className: "block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "اسم الطالب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "student-name-input",
								type: "text",
								value: studentName,
								onChange: (e) => {
									setStudentName(e.target.value);
									if (error) setError(null);
								},
								placeholder: "اكتب اسمك الكامل...",
								className: "mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B1324] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "unit-filter-select",
								className: "block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: [
									"نطاق الأسئلة (",
									selectedCount,
									" سؤال)"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "unit-filter-select",
								value: unitFilter,
								onChange: (e) => setUnitFilter(e.target.value === "all" ? "all" : Number(e.target.value)),
								className: "mt-1.5 min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
									value: "all",
									children: [
										"المنهج كاملًا (",
										subject.questions.length,
										" سؤال)"
									]
								}), subject.units.map((unitName, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: idx + 1,
									children: unitName
								}, unitName))]
							})] })]
						}),
						noAttemptsLeft && !isLocked && !perStudentBlocked && !needsLoginForLimits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: attemptCheck.reason })]
						}),
						error && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "alert",
							className: "flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs font-medium text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: error })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-end gap-2.5 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClose,
									className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-[#162038]",
									children: "إلغاء"
								}),
								isStaff && (isLocked || requiresCode) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void startSession(true),
									className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2 text-xs font-bold text-[#1D4ED8] hover:bg-blue-500/20 dark:text-[#60A5FA]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "معاينة إدارية (تجاوز القفل والكود)" })]
								}),
								!activeInProgress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: checking || isLocked || perStudentBlocked || accountRestricted || needsLoginForLimits || noAttemptsLeft,
									className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-2 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [isLocked || accountRestricted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "جارٍ التحقق..." : accountRestricted ? "الحساب مقيد" : isLocked ? "مغلق أمام الطلاب" : "بدء الامتحان الآن" })]
								})
							]
						})
					]
				})]
			})]
		})
	});
}
export { ExamSetupModal };
