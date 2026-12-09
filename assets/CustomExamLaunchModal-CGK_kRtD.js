import { At as Eye, I as Play, Qt as CalendarClock, S as ShieldCheck, fn as require_react, mt as KeyRound, ot as Lock, p as TriangleAlert, r as X, u as UserCheck } from "./icons-BD1LnNaI.js";
import { J as clearAccessCodeThrottle, K as checkAccessCodeThrottle, T as ResolvedImage, X as computeRemainingAttempts, Z as countConsumedAttempts, et as findActiveInProgressAttempt, ft as markExamAccessVerified, ht as recordAccessCodeFailure, lt as hashExamAccessCode, q as checkExamScheduleWindow, ut as isExamAccessVerified, y as formatCountdown } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/CustomExamLaunchModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function CustomExamLaunchModal({ exam, user, isStaff, accountRestriction, defaultStudentName, studentAttempts, examUnlock, maintenanceMode, maintenanceMessage, onClose, onOpenStudentAccount, onResumeAttempt, onConfirmLaunch }) {
	const [studentName, setStudentName] = (0, import_react.useState)(defaultStudentName);
	const [accessCode, setAccessCode] = (0, import_react.useState)("");
	const [checking, setChecking] = (0, import_react.useState)(false);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setStudentName(defaultStudentName);
		setAccessCode("");
		setErrorMsg(null);
	}, [exam, defaultStudentName]);
	(0, import_react.useEffect)(() => {
		if (!exam) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [exam, onClose]);
	if (!exam) return null;
	const activeInProgress = user && !isStaff && exam.sourceType === "interactive" ? findActiveInProgressAttempt(studentAttempts, exam.id) : null;
	const usedCount = countConsumedAttempts(studentAttempts, exam.id, activeInProgress?.id);
	const attemptCheck = computeRemainingAttempts({
		maxAttempts: exam.maxAttempts,
		usedAttempts: usedCount,
		extraAttempts: examUnlock?.extraAttempts ?? 0,
		isBlocked: examUnlock?.isBlocked ?? false
	});
	const globallyLocked = Boolean(exam.isLocked);
	const scheduleCheck = checkExamScheduleWindow({
		availableFromMs: exam.availableFromMs,
		availableUntilMs: exam.availableUntilMs
	});
	const outsideSchedule = !scheduleCheck.open;
	const perStudentBlocked = Boolean(examUnlock?.isBlocked);
	const accountRestricted = Boolean(!isStaff && accountRestriction?.restricted);
	const studentBlocked = globallyLocked || perStudentBlocked || outsideSchedule || accountRestricted;
	const activeRemainingSec = activeInProgress?.endsAtMs ? Math.max(0, Math.ceil((activeInProgress.endsAtMs - Date.now()) / 1e3)) : 0;
	const needsLoginForLimits = !user && !isStaff && !studentBlocked && exam.maxAttempts > 0;
	const requiresCode = Boolean(exam.requiresAccessCode);
	const hasValidStoredProof = requiresCode && Boolean((exam.accessCodeHash ?? "").trim()) && isExamAccessVerified(exam.id, exam.accessCodeHash);
	const verifyEnteredAccessCode = async () => {
		if (!requiresCode || hasValidStoredProof) return true;
		const cleanHash = (exam.accessCodeHash ?? "").trim();
		if (!cleanHash) {
			setErrorMsg("تم تفعيل حماية الكود لهذا الامتحان، لكن الكود السري قيد التحديث من الإدارة.");
			return false;
		}
		const throttle = checkAccessCodeThrottle(exam.id);
		if (throttle.locked) {
			setErrorMsg(`تم إدخال كود خاطئ 5 مرات. يرجى الانتظار ${throttle.remainingSeconds} ثانية قبل المحاولة مجدداً.`);
			return false;
		}
		if (!accessCode.trim()) {
			setErrorMsg("هذا الامتحان محمي بكود؛ يرجى إدخال كود الدخول السري.");
			return false;
		}
		setChecking(true);
		try {
			if (await hashExamAccessCode(exam.id, accessCode) !== cleanHash) {
				const failureState = recordAccessCodeFailure(exam.id);
				if (failureState.locked) setErrorMsg(`تم إدخال كود خاطئ 5 مرات. يرجى الانتظار ${failureState.remainingSeconds} ثانية قبل المحاولة مجدداً.`);
				else setErrorMsg("كود الدخول غير صحيح. تأكد من الكود وحاول مجدداً.");
				return false;
			}
			clearAccessCodeThrottle(exam.id);
			markExamAccessVerified(exam.id, cleanHash);
			return true;
		} finally {
			setChecking(false);
		}
	};
	const handleResumeClick = async () => {
		if (!activeInProgress || !onResumeAttempt) return;
		setErrorMsg(null);
		if (accountRestricted) {
			setErrorMsg(accountRestriction?.message || "حسابك مقيد حالياً (موقوف أو محظور) من قِبل الإدارة.");
			return;
		}
		if (maintenanceMode && !isStaff) {
			setErrorMsg(maintenanceMessage);
			return;
		}
		if (globallyLocked) {
			setErrorMsg(exam.lockReason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة.");
			return;
		}
		if (outsideSchedule) {
			setErrorMsg(scheduleCheck.message || "الامتحان خارج نافذة الموعد المحدد.");
			return;
		}
		if (!isStaff && perStudentBlocked) {
			setErrorMsg("تم تقييد وصولك إلى هذا الامتحان من قِبل الإدارة.");
			return;
		}
		if (!await verifyEnteredAccessCode()) return;
		onClose();
		onResumeAttempt(activeInProgress);
	};
	const launchExam = async (staffBypassLock = false) => {
		setErrorMsg(null);
		const bypass = Boolean(isStaff && staffBypassLock);
		if (!bypass) {
			if (accountRestricted) {
				setErrorMsg(accountRestriction?.message || "حسابك مقيد حالياً (موقوف أو محظور) من قِبل الإدارة.");
				return;
			}
			if (maintenanceMode && !isStaff) {
				setErrorMsg(maintenanceMessage);
				return;
			}
			if (globallyLocked) {
				setErrorMsg(exam.lockReason || "هذا الامتحان مغلق حالياً أمام جميع الطلاب من قِبل الإدارة.");
				return;
			}
			if (outsideSchedule) {
				setErrorMsg(scheduleCheck.message || "الامتحان خارج نافذة الموعد المحدد.");
				return;
			}
			if (!isStaff && perStudentBlocked) {
				setErrorMsg("تم تقييد وصولك إلى هذا الامتحان من قِبل الإدارة.");
				return;
			}
			if (needsLoginForLimits) {
				setErrorMsg("يرجى تسجيل الدخول بحسابك أولاً للتحقق من محاولاتك المسموحة.");
				return;
			}
			if (!await verifyEnteredAccessCode()) return;
			if (activeInProgress && onResumeAttempt) {
				onClose();
				onResumeAttempt(activeInProgress);
				return;
			}
			if (!isStaff && !attemptCheck.allowed) {
				setErrorMsg(attemptCheck.reason || "لا توجد محاولات متبقية.");
				return;
			}
		}
		const finalName = bypass && studentName.trim().length < 2 ? "معاينة الإدارة" : studentName.trim();
		if (exam.sourceType === "interactive" && !bypass && finalName.length < 2) {
			setErrorMsg("يرجى كتابة اسم الطالب قبل بدء الامتحان.");
			return;
		}
		onConfirmLaunch({
			exam,
			studentName: finalName || "طالب البوابة",
			mode: "official",
			staffBypassLock: bypass
		});
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		await launchExam(false);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "custom-exam-launch-title",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [
				exam.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-36 w-full overflow-hidden border-b border-slate-200/80 bg-[#0B1324] sm:h-44 dark:border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
						src: exam.coverImageUrl,
						alt: exam.title,
						className: "h-full w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-4 border-b border-slate-200/80 px-4 py-4 sm:px-6 dark:border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
						children: [
							exam.grade,
							" · ",
							exam.scopeLabel
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "custom-exam-launch-title",
						className: "mt-1 text-lg font-extrabold tracking-tight text-[#0B1324] dark:text-[#F1F5F9]",
						children: exam.title
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "إغلاق النافذة",
						className: "cursor-pointer rounded-xl border border-slate-200 p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-400 dark:hover:bg-[#162038]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-4 p-4 sm:p-6",
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-slate-600 dark:text-slate-300",
							children: exam.subtitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-3 divide-x divide-x-reverse divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200/80 bg-[#F4F6FA] text-center text-xs dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-[#060A14]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "font-mono font-bold text-[#0B1324] tabular-nums dark:text-[#F1F5F9]",
										children: [exam.durationMinutes, " د"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "المدة الرسمية"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
										children: exam.totalMarks
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "الدرجة"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
										children: exam.maxAttempts <= 0 ? "مفتوح" : attemptCheck.remaining === null ? "مفتوح" : `${attemptCheck.remaining} / ${attemptCheck.effectiveLimit}`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-0.5 text-[11px] text-slate-500 dark:text-slate-400",
										children: "المحاولات المتبقية"
									})]
								})
							]
						}),
						(exam.antiCopyEnabled || exam.tabSwitchLimit > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-blue-500/25 bg-blue-50/70 p-3.5 text-xs text-slate-700 dark:border-blue-500/20 dark:bg-blue-950/25 dark:text-slate-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "تنبيهات الأمان والمراقبة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [exam.antiCopyEnabled ? "منع النسخ والنقر الأيمن مفعّل. " : "", exam.tabSwitchLimit > 0 ? `الخروج من نافذة الامتحان أكثر من ${exam.tabSwitchLimit} مرات يؤدي للتسليم التلقائي.` : ""] })]
							})]
						}),
						outsideSchedule && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: "خارج موعد الامتحان المجدول"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: scheduleCheck.message
							})] })]
						}),
						globallyLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold",
								children: "هذا الامتحان مغلق حالياً أمام الطلاب"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5",
								children: exam.lockReason || "أغلقت الإدارة هذا الامتحان مؤقتاً. لا يمكن لأي طالب الدخول حتى يتم فتحه."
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
						!globallyLocked && perStudentBlocked && !accountRestricted && !isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						requiresCode && !studentBlocked && !needsLoginForLimits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-4 dark:border-white/[0.1] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								htmlFor: "custom-exam-access-code",
								className: "mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "كود الدخول السري للامتحان *" })]
							}), hasValidStoredProof ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-emerald-700 dark:text-emerald-400",
								children: "تم التحقق من الكود السري مسبقاً في هذه الجلسة."
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "custom-exam-access-code",
								type: "text",
								dir: "ltr",
								required: true,
								value: accessCode,
								onChange: (e) => {
									setAccessCode(e.target.value);
									if (errorMsg) setErrorMsg(null);
								},
								placeholder: "أدخل كود الامتحان...",
								className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						activeInProgress && !studentBlocked && onResumeAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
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
						exam.sourceType === "interactive" && !studentBlocked && !needsLoginForLimits && !activeInProgress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "اسم الطالب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: studentName,
							onChange: (e) => {
								setStudentName(e.target.value);
								if (errorMsg) setErrorMsg(null);
							},
							placeholder: "اكتب اسمك الكامل...",
							className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						!isStaff && !attemptCheck.allowed && !studentBlocked && !needsLoginForLimits && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: attemptCheck.reason })]
						}),
						errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: "flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs font-medium text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: errorMsg })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap justify-end gap-2 border-t border-slate-200/80 pt-4 dark:border-white/[0.08]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: onClose,
									className: "min-h-[42px] cursor-pointer rounded-xl border border-slate-300 px-4 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-[#162038]",
									children: "إلغاء"
								}),
								isStaff && (globallyLocked || outsideSchedule || requiresCode) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void launchExam(true),
									className: "inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 text-xs font-bold text-[#1D4ED8] hover:bg-blue-500/20 dark:text-[#60A5FA]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "معاينة إدارية (تجاوز القفل والكود)" })]
								}),
								!activeInProgress && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: checking || globallyLocked || outsideSchedule || perStudentBlocked || accountRestricted || needsLoginForLimits || !isStaff && !attemptCheck.allowed,
									className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [globallyLocked || outsideSchedule || accountRestricted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: checking ? "جارٍ التحقق..." : accountRestricted ? "الحساب مقيد" : globallyLocked ? "مغلق أمام الطلاب" : outsideSchedule ? "خارج الموعد المحدد" : "بدء الامتحان الآن" })]
								})
							]
						})
					]
				})
			]
		})
	});
}
export { CustomExamLaunchModal };
