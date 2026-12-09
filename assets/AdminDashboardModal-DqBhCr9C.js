import { $ as Megaphone, At as Eye, B as Pencil, C as ShieldAlert, D as Search, Dt as FileCode2, E as Send, F as Plus, Ht as CircleX, J as MessagesSquare, Jt as Check, Kt as ChevronUp, L as Pin, M as RefreshCw, Mt as ExternalLink, Nt as Download, P as Power, Pt as Copy, R as PinOff, S as ShieldCheck, Tt as FileText, U as Paperclip, Ut as CircleQuestionMark, V as PenLine, Vt as ClipboardCheck, Wt as CircleCheck, Yt as ChartColumn, Z as MessageCircle, a as Volume2, b as SlidersVertical, bt as GraduationCap, c as UserX, ct as LoaderCircle, d as Upload, dn as Activity, dt as LayoutDashboard, en as BookOpen, f as Trophy, fn as require_react, gt as ImagePlus, h as Trash2, it as LogOut, j as RotateCcw, jt as EyeOff, k as Save, l as UserPlus, ln as ArrowLeft, lt as Link2, m as TrendingDown, mt as KeyRound, nn as Award, nt as Mail, on as ArrowUp, ot as Lock, qt as ChevronDown, r as X, s as Users, st as LockOpen, tn as Ban, tt as MapPin, u as UserCheck, un as ArrowDown, v as Sparkles, vt as Headphones, x as Shield, xt as FolderPlus, yt as Globe, z as Phone, zt as Clock } from "./icons-BD1LnNaI.js";
import { O as signInWithPopup, a as limit, d as updateDoc, h as doc, i as getDocs, k as signOut, l as query, m as collection, o as onSnapshot, p as writeBatch, t as deleteDoc, u as setDoc, v as serverTimestamp } from "./firebase-Ca9r56rI.js";
import { $ as evaluateStudentAccountRestriction, A as uploadAudioAssetUnlimited, At as DEFAULT_PORTAL_SETTINGS, C as VoiceRecorderControl, Ct as validateForumReplyInput, D as OperationType, Dt as validateSupportFileCandidate, E as AudioMessagePlayer, Et as validateSubjectOverrideInput, F as deleteTicketAttachmentsCascade, G as SUPPORT_ATTACHMENT_LIMITS, H as BLUEPRINT_LIMITS, L as formatSupportFileSize, M as uploadImageAssetUnlimited, Mt as db, N as STAFF_SUPPORT_ATTACHMENT_ACCEPT, Nt as googleProvider, O as handleFirestoreError, Ot as validateSupportMessageInput, Q as detectPortalLinkPlatform, St as validateFaqInput, T as ResolvedImage, Tt as validateStudentProfileInput, U as EGYPT_GOVERNORATES, V as uploadSupportAttachment, W as STUDENT_GRADES, Y as clearExamAccessVerified, _ as filterStudentRoster, _t as sanitizeSupportAttachmentRefs, a as loadStaffSubjectAccessCode, at as generateValidForumReplyId, bt as validateCustomExamInput, c as saveSubjectOverrideAccessCode, dt as isSupportAudioMime, g as buildStudentsCsv, gt as sanitizeExternalUrl, h as buildStudentRosterSummaries, i as loadStaffExamAccessCode, it as generateValidFaqId, j as uploadForumAttachmentAsset, jt as auth, l as SUBJECT_ICON_OPTIONS, lt as hashExamAccessCode, m as buildExamResultsCsv, mt as parseBulkQuestionsText, nt as generateValidCustomSubjectId, o as saveCustomExamWithChunks, ot as generateValidPortalLinkId, p as buildExamAnalyticsSummary, pt as normalizeExternalImageUrl, r as loadCustomExamQuestions, rt as generateValidExamId, s as saveExamAccessCodeSecret, st as generateValidSupportMessageId, t as deleteCustomExamWithChunks, tt as generateRandomAccessCode, u as SubjectIcon, v as isExternalLaunchAttempt, vt as validateAccountModerationInput, w as ForumAttachmentsView, wt as validatePortalSettingsInput, xt as validateCustomSubjectInput, y as formatCountdown, yt as validateCoAdminInput } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
import { t as SupportAttachmentsView } from "./SupportAttachmentsView-NqYPAUrh.js";
// src/components/AccessCodesHubTab.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function AccessCodesHubTab({ customExams, baseCatalog, subjectOverrides, staffUid }) {
	const [codeDrafts, setCodeDrafts] = (0, import_react.useState)({});
	const [revealedIds, setRevealedIds] = (0, import_react.useState)({});
	const [copiedId, setCopiedId] = (0, import_react.useState)(null);
	const [loadingCodes, setLoadingCodes] = (0, import_react.useState)(false);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [noticeMsg, setNoticeMsg] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const loadAllSecrets = (0, import_react.useCallback)(async () => {
		setLoadingCodes(true);
		try {
			const entries = await Promise.all([...customExams.map(async (ex) => {
				if (!ex.requiresAccessCode) return [ex.id, ""];
				const plain = await loadStaffExamAccessCode(ex.id);
				return [ex.id, plain];
			}), ...baseCatalog.map(async (subj) => {
				if (!subjectOverrides[subj.id]?.requiresAccessCode) return [subj.id, ""];
				const plain = await loadStaffSubjectAccessCode(subj.id);
				return [subj.id, plain];
			})]);
			const next = {};
			for (const [id, code] of entries) if (code) next[id] = code;
			setCodeDrafts((prev) => ({
				...next,
				...prev
			}));
		} finally {
			setLoadingCodes(false);
		}
	}, [
		customExams,
		baseCatalog,
		subjectOverrides
	]);
	(0, import_react.useEffect)(() => {
		loadAllSecrets();
	}, [loadAllSecrets]);
	const handleCopy = async (id, value) => {
		const clean = value.trim();
		if (!clean) return;
		try {
			await navigator.clipboard.writeText(clean);
			setCopiedId(id);
			setTimeout(() => {
				setCopiedId((cur) => cur === id ? null : cur);
			}, 2e3);
		} catch {}
	};
	const handleGenerateFor = (id, prefix) => {
		const code = generateRandomAccessCode(prefix);
		setCodeDrafts((prev) => ({
			...prev,
			[id]: code
		}));
		setRevealedIds((prev) => ({
			...prev,
			[id]: true
		}));
		setErrorMsg(null);
	};
	const handleSaveCustomExamCode = async (exam, enableCode) => {
		setErrorMsg(null);
		setNoticeMsg(null);
		const rawCode = (codeDrafts[exam.id] ?? "").trim();
		if (enableCode && rawCode.length < 2) {
			setErrorMsg(`أدخل كوداً من حرفين على الأقل للامتحان «${exam.title}» أو اضغط توليد عشوائي.`);
			return;
		}
		setBusyId(exam.id);
		try {
			const nextHash = enableCode ? await hashExamAccessCode(exam.id, rawCode) : "";
			await updateDoc(doc(db, "custom_exams", exam.id), {
				requiresAccessCode: enableCode,
				accessCodeHash: nextHash,
				updatedAt: serverTimestamp()
			});
			await saveExamAccessCodeSecret({
				examId: exam.id,
				requiresAccessCode: enableCode,
				rawAccessCode: enableCode ? rawCode : "",
				authorUid: staffUid
			});
			clearExamAccessVerified(exam.id);
			if (!enableCode) setCodeDrafts((prev) => ({
				...prev,
				[exam.id]: ""
			}));
			setNoticeMsg(enableCode ? `تم تفعيل وحفظ كود الدخول للامتحان «${exam.title}» وتصفير الجلسات السابقة.` : `تم إلغاء كود الدخول عن الامتحان «${exam.title}».`);
		} catch (error) {
			const raw = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تحديث كود الامتحان: ${raw}`);
		} finally {
			setBusyId(null);
		}
	};
	const handleToggleCustomExamLock = async (exam) => {
		setBusyId(exam.id);
		setErrorMsg(null);
		setNoticeMsg(null);
		const nextLocked = !exam.isLocked;
		try {
			await updateDoc(doc(db, "custom_exams", exam.id), {
				isLocked: nextLocked,
				updatedAt: serverTimestamp()
			});
			if (nextLocked) clearExamAccessVerified(exam.id);
			setNoticeMsg(nextLocked ? `تم قفل الامتحان «${exam.title}» أمام جميع الطلاب.` : `تم فتح الامتحان «${exam.title}» لدخول الطلاب.`);
		} catch (error) {
			const raw = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تغيير قفل الامتحان: ${raw}`);
		} finally {
			setBusyId(null);
		}
	};
	const saveBuiltInOverridePatch = async (subj, patch) => {
		const ov = subjectOverrides[subj.id];
		const subjectRef = doc(db, "subject_overrides", subj.id);
		if (ov) await updateDoc(subjectRef, {
			...patch,
			updatedBy: staffUid,
			updatedAt: serverTimestamp()
		});
		else await setDoc(subjectRef, {
			subjectId: subj.id,
			title: subj.title,
			subtitle: subj.subtitle,
			grade: subj.grade,
			scopeLabel: subj.scopeLabel,
			imageUrl: subj.imageUrl ?? "",
			durationMinutes: subj.durationMinutes,
			totalMarks: subj.totalMarks,
			isHidden: false,
			isLocked: patch.isLocked ?? false,
			lockReason: "",
			requiresAccessCode: patch.requiresAccessCode ?? false,
			accessCodeHash: patch.accessCodeHash ?? "",
			maxAttempts: subj.maxAttempts ?? 0,
			antiCopyEnabled: subj.antiCopyEnabled ?? true,
			tabSwitchLimit: subj.tabSwitchLimit ?? 3,
			shuffleQuestions: Boolean(subj.shuffleQuestions),
			shuffleOptions: Boolean(subj.shuffleOptions),
			passingPercentage: subj.passingPercentage ?? 50,
			showResultsImmediately: subj.showResultsImmediately !== false,
			isActiveRecord: true,
			units: subj.units,
			questions: subj.questions,
			updatedBy: staffUid,
			updatedAt: serverTimestamp()
		});
	};
	const handleSaveSubjectCode = async (subj, enableCode) => {
		setErrorMsg(null);
		setNoticeMsg(null);
		const rawCode = (codeDrafts[subj.id] ?? "").trim();
		if (enableCode && rawCode.length < 2) {
			setErrorMsg(`أدخل كوداً من حرفين على الأقل للمادة «${subj.title}» أو اضغط توليد عشوائي.`);
			return;
		}
		setBusyId(subj.id);
		try {
			const nextHash = enableCode ? await hashExamAccessCode(subj.id, rawCode) : "";
			await saveBuiltInOverridePatch(subj, {
				requiresAccessCode: enableCode,
				accessCodeHash: nextHash
			});
			await saveSubjectOverrideAccessCode({
				subjectId: subj.id,
				requiresAccessCode: enableCode,
				rawAccessCode: enableCode ? rawCode : "",
				authorUid: staffUid
			});
			clearExamAccessVerified(subj.id);
			if (!enableCode) setCodeDrafts((prev) => ({
				...prev,
				[subj.id]: ""
			}));
			setNoticeMsg(enableCode ? `تم تفعيل وحفظ كود الدخول للمادة «${subj.title}».` : `تم إلغاء كود الدخول عن المادة «${subj.title}».`);
		} catch (error) {
			const raw = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تحديث كود المادة: ${raw}`);
		} finally {
			setBusyId(null);
		}
	};
	const handleToggleSubjectLock = async (subj) => {
		const ov = subjectOverrides[subj.id];
		const nextLocked = !Boolean(ov?.isLocked);
		setBusyId(subj.id);
		setErrorMsg(null);
		setNoticeMsg(null);
		try {
			await saveBuiltInOverridePatch(subj, { isLocked: nextLocked });
			if (nextLocked) clearExamAccessVerified(subj.id);
			setNoticeMsg(nextLocked ? `تم قفل المادة «${ov?.title ?? subj.title}» مؤقتاً أمام جميع الطلاب.` : `تم فتح المادة «${ov?.title ?? subj.title}» لدخول الطلاب.`);
		} catch (error) {
			const raw = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تغيير قفل المادة: ${raw}`);
		} finally {
			setBusyId(null);
		}
	};
	const activeCodesCount = customExams.filter((e) => e.requiresAccessCode).length + baseCatalog.filter((s) => subjectOverrides[s.id]?.requiresAccessCode).length;
	const lockedCount = customExams.filter((e) => e.isLocked).length + baseCatalog.filter((s) => subjectOverrides[s.id]?.isLocked).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"مركز إدارة الأكواد والأقفال (",
						activeCodesCount,
						" كود · ",
						lockedCount,
						" مغلق)"
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: "تحكم فوري في أكواد الدخول السرية (نسخ، توليد عشوائي، تغيير أو إلغاء) وقفل/فتح أي مادة أو امتحان بضغطة واحدة."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: loadingCodes,
					onClick: () => void loadAllSecrets(),
					className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: `h-3.5 w-3.5 ${loadingCodes ? "animate-spin" : ""}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تحديث الأكواد" })]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
				children: errorMsg
			}),
			noticeMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
				children: noticeMsg
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "flex items-center gap-1.5 text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"الامتحانات المخصصة (",
						customExams.length,
						")"
					] })]
				}), customExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
					children: "لا توجد امتحانات مخصصة مضافة بعد."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: customExams.map((exam) => {
						const draft = codeDrafts[exam.id] ?? "";
						const revealed = Boolean(revealedIds[exam.id]);
						const isBusy = busyId === exam.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#090E1A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: exam.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-xs font-semibold ${exam.isLocked ? "text-rose-600 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}`,
											children: ["· ", exam.isLocked ? "مغلق أمام الطلاب" : "متاح للدخول"]
										}),
										exam.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-amber-600 dark:text-amber-400",
											children: "· كود سري مفعّل"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										exam.grade,
										" · ",
										exam.isPublished ? "منشور" : "مسودة مخفية"
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center rounded-lg border border-slate-300 bg-slate-50 px-2 dark:border-slate-700 dark:bg-[#111827]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: revealed ? "text" : "password",
												dir: "ltr",
												maxLength: 64,
												value: draft,
												onChange: (e) => setCodeDrafts((prev) => ({
													...prev,
													[exam.id]: e.target.value
												})),
												placeholder: "أدخل أو ولّد كوداً...",
												"aria-label": `كود الدخول لامتحان ${exam.title}`,
												className: "min-h-[36px] w-36 bg-transparent px-1.5 font-mono text-xs text-[#0F172A] focus:outline-none dark:text-[#F1F5F9]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setRevealedIds((p) => ({
													...p,
													[exam.id]: !p[exam.id]
												})),
												"aria-label": revealed ? "إخفاء الكود" : "إظهار الكود",
												className: "cursor-pointer p-1 text-slate-500 hover:text-[#1D4ED8] dark:text-slate-400 dark:hover:text-[#60A5FA]",
												children: revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" })
											}),
											draft.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCopy(exam.id, draft),
												"aria-label": `نسخ كود ${exam.title}`,
												className: "cursor-pointer p-1 text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400",
												children: copiedId === exam.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => handleGenerateFor(exam.id, "EXM"),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "توليد" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleSaveCustomExamCode(exam, true),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حفظ الكود" })
									}),
									exam.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleSaveCustomExamCode(exam, false),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-rose-300 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إلغاء الكود" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleToggleCustomExamLock(exam),
										className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${exam.isLocked ? "border-emerald-500/40 text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30" : "border-rose-500/40 text-rose-700 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"}`,
										children: exam.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل" })] })
									})
								]
							})]
						}, exam.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "flex items-center gap-1.5 text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"المواد الأساسية (",
						baseCatalog.length,
						")"
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-2.5",
					children: baseCatalog.map((subj) => {
						const ov = subjectOverrides[subj.id];
						const displayTitle = ov?.title ?? subj.title;
						const isLocked = Boolean(ov?.isLocked);
						const requiresCode = Boolean(ov?.requiresAccessCode);
						const draft = codeDrafts[subj.id] ?? "";
						const revealed = Boolean(revealedIds[subj.id]);
						const isBusy = busyId === subj.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-[#090E1A]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: displayTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-xs font-semibold ${isLocked ? "text-rose-600 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}`,
											children: ["· ", isLocked ? "مغلقة" : "مفتوحة"]
										}),
										requiresCode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-amber-600 dark:text-amber-400",
											children: "· كود سري مفعّل"
										}),
										ov?.isHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
											children: "· مخفية"
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: ov?.grade ?? subj.grade
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center rounded-lg border border-slate-300 bg-slate-50 px-2 dark:border-slate-700 dark:bg-[#111827]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: revealed ? "text" : "password",
												dir: "ltr",
												maxLength: 64,
												value: draft,
												onChange: (e) => setCodeDrafts((prev) => ({
													...prev,
													[subj.id]: e.target.value
												})),
												placeholder: "أدخل أو ولّد كوداً...",
												"aria-label": `كود الدخول لمادة ${displayTitle}`,
												className: "min-h-[36px] w-36 bg-transparent px-1.5 font-mono text-xs text-[#0F172A] focus:outline-none dark:text-[#F1F5F9]"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setRevealedIds((p) => ({
													...p,
													[subj.id]: !p[subj.id]
												})),
												"aria-label": revealed ? "إخفاء الكود" : "إظهار الكود",
												className: "cursor-pointer p-1 text-slate-500 hover:text-[#1D4ED8] dark:text-slate-400 dark:hover:text-[#60A5FA]",
												children: revealed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" })
											}),
											draft.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => void handleCopy(subj.id, draft),
												"aria-label": `نسخ كود ${displayTitle}`,
												className: "cursor-pointer p-1 text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400",
												children: copiedId === subj.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => handleGenerateFor(subj.id, "SUB"),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "h-3.5 w-3.5 text-amber-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "توليد" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleSaveSubjectCode(subj, true),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حفظ الكود" })
									}),
									requiresCode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleSaveSubjectCode(subj, false),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-rose-300 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إلغاء الكود" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleToggleSubjectLock(subj),
										className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold disabled:opacity-50 ${isLocked ? "border-emerald-500/40 text-emerald-700 hover:bg-emerald-50 dark:text-emerald-400 dark:hover:bg-emerald-950/30" : "border-rose-500/40 text-rose-700 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"}`,
										children: isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل" })] })
									})
								]
							})]
						}, subj.id);
					})
				})]
			})
		]
	});
}
// src/components/CoAdminsManager.tsx
function CoAdminsManager({ coAdmins, ownerUid }) {
	const [email, setEmail] = (0, import_react.useState)("");
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const handleAddCoAdmin = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validateCoAdminInput(email, displayName);
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setSaving(true);
		const existingAdmin = coAdmins.find((c) => c.id === validated.docId);
		const ref = doc(db, "co_admins", validated.docId);
		try {
			if (existingAdmin) {
				await updateDoc(ref, {
					displayName: validated.displayName,
					active: true,
					updatedAt: serverTimestamp()
				});
				setNotice(`تم تحديث بيانات المشرف المساعد ${validated.displayName} وتفعيل صلاحيته بنجاح.`);
			} else {
				await setDoc(ref, {
					email: validated.email,
					displayName: validated.displayName,
					active: true,
					addedBy: ownerUid,
					createdAt: serverTimestamp(),
					updatedAt: serverTimestamp()
				});
				setNotice(`تمت إضافة ${validated.displayName} كمشرف مساعد بنجاح. عند تسجيل دخوله بنفس بريد Google ستظهر له أيقونة «لوحة التحكم» تلقائياً.`);
			}
			setEmail("");
			setDisplayName("");
		} catch (error) {
			console.error("Co-Admin save failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر حفظ بيانات المشرف المساعد. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	const handleToggleActive = async (admin) => {
		setBusyId(admin.id);
		setErrors([]);
		setNotice(null);
		try {
			await updateDoc(doc(db, "co_admins", admin.id), {
				displayName: admin.displayName,
				active: !admin.active,
				updatedAt: serverTimestamp()
			});
			setNotice(!admin.active ? `تم تفعيل صلاحية المشرف ${admin.displayName}.` : `تم إيقاف صلاحية المشرف ${admin.displayName} مؤقتاً.`);
		} catch (error) {
			console.error("Co-Admin toggle failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر تحديث حالة المشرف المساعد. (${rawMsg})`]);
		} finally {
			setBusyId(null);
		}
	};
	const handleDelete = async (adminId) => {
		setBusyId(adminId);
		setErrors([]);
		setNotice(null);
		try {
			await deleteDoc(doc(db, "co_admins", adminId));
			setConfirmDeleteId(null);
			setNotice("تمت إزالة المشرف المساعد من فريق الإدارة.");
		} catch (error) {
			console.error("Co-Admin delete failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر إزالة المشرف المساعد. (${rawMsg})`]);
		} finally {
			setBusyId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1324]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
						className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: "تعيين مشرف مساعد جديد"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400",
					children: "أضف بريد Google الخاص بالمشرف المساعد: سيتمكن من الدخول بحسابه لإضافة ونشر الامتحانات وتعديل المواد وبنوك الأسئلة والإعلان العام، بينما تبقى إدارة المشرفين وبيانات الطلاب مخصصة للمالك فقط."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleAddCoAdmin,
					className: "mt-4 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "coadmin-name",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "اسم المشرف المساعد"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "coadmin-name",
								type: "text",
								required: true,
								maxLength: BLUEPRINT_LIMITS.displayName.max,
								value: displayName,
								onChange: (e) => setDisplayName(e.target.value),
								placeholder: "مثال: أ. أحمد محمود",
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "coadmin-email",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "البريد الإلكتروني (Google Gmail)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "coadmin-email",
								type: "email",
								dir: "ltr",
								required: true,
								maxLength: BLUEPRINT_LIMITS.email.max,
								value: email,
								onChange: (e) => setEmail(e.target.value),
								placeholder: "teacher@gmail.com",
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})] })]
						}),
						errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "alert",
							className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
							children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
						}),
						notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
							children: notice
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex justify-end",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: saving,
								className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "جارٍ الحفظ..." : "إضافة / تفعيل مشرف مساعد" })]
							})
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
					className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [
						"قائمة المشرفين المساعدين (",
						coAdmins.length,
						")"
					]
				})]
			}), coAdmins.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: "لم تقم بإضافة أي مشرف مساعد بعد."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-2.5",
				children: coAdmins.map((admin) => {
					const isBusy = busyId === admin.id;
					const confirming = confirmDeleteId === admin.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
								children: admin.displayName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `text-xs font-semibold ${admin.active ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`,
								children: ["· ", admin.active ? "نشط" : "موقوف مؤقتاً"]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "mt-0.5 text-right font-mono text-xs text-slate-500 dark:text-slate-400",
							children: admin.email
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: isBusy,
								onClick: () => handleToggleActive(admin),
								className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: admin.active ? "إيقاف الصلاحية" : "تفعيل الصلاحية" })]
							}), confirming ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "inline-flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isBusy,
									onClick: () => handleDelete(admin.id),
									className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700",
									children: "تأكيد الإزالة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setConfirmDeleteId(null),
									className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
									children: "إلغاء"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setConfirmDeleteId(admin.id),
								className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إزالة" })]
							})]
						})]
					}, admin.id);
				})
			})]
		})]
	});
}
// src/components/CustomSubjectsManager.tsx
var EMPTY_SUBJECT = {
	title: "",
	description: "",
	grade: "الصف الثاني الثانوي",
	scopeLabel: "الفصل الدراسي الحالي",
	track: "scientific",
	iconKey: "book",
	coverImageUrl: "",
	isPublished: true
};
function CustomSubjectsManager({ customSubjects, customExams, userUid, onAddExamToSubject }) {
	const [form, setForm] = (0, import_react.useState)(EMPTY_SUBJECT);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [uploadingImg, setUploadingImg] = (0, import_react.useState)(false);
	const [uploadMsg, setUploadMsg] = (0, import_react.useState)(null);
	const [showCoverUrlInput, setShowCoverUrlInput] = (0, import_react.useState)(false);
	const [coverUrlDraft, setCoverUrlDraft] = (0, import_react.useState)("");
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [confirmDeleteAll, setConfirmDeleteAll] = (0, import_react.useState)(false);
	const [deletingAll, setDeletingAll] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const resetForm = () => {
		setForm(EMPTY_SUBJECT);
		setEditingId(null);
		setErrors([]);
	};
	const handleDeleteAllCustomSubjects = async () => {
		if (customSubjects.length === 0) return;
		setDeletingAll(true);
		setErrors([]);
		setNotice(null);
		try {
			for (const subj of customSubjects) await deleteDoc(doc(db, "custom_subjects", subj.id));
			setConfirmDeleteAll(false);
			resetForm();
			setNotice("تم حذف جميع المواد المخصصة من المكتبة بنجاح.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر حذف جميع المواد المخصصة. (${rawMsg})`]);
		} finally {
			setDeletingAll(false);
		}
	};
	const uploadCoverFile = async (file) => {
		setUploadingImg(true);
		setUploadMsg("جارٍ رفع صورة الغلاف...");
		setErrors([]);
		try {
			const refUrl = await uploadImageAssetUnlimited({
				file,
				ownerUid: userUid,
				visibility: "public",
				onProgress: (done, total) => setUploadMsg(`رفع (${done}/${total})...`)
			});
			setForm((p) => ({
				...p,
				coverImageUrl: refUrl
			}));
		} catch (err) {
			setErrors([err instanceof Error ? err.message : "تعذر رفع صورة المادة."]);
		} finally {
			setUploadingImg(false);
			setUploadMsg(null);
		}
	};
	const handleCoverUpload = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		uploadCoverFile(file);
	};
	const handleCoverPaste = (e) => {
		const items = e.clipboardData?.items;
		if (!items) return;
		for (const item of items) if (item.kind === "file" && item.type.startsWith("image/")) {
			const blob = item.getAsFile();
			if (blob) {
				e.preventDefault();
				uploadCoverFile(blob);
				return;
			}
		}
	};
	const handleSave = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validateCustomSubjectInput(form);
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setSaving(true);
		try {
			if (editingId) {
				await updateDoc(doc(db, "custom_subjects", editingId), {
					title: validated.sanitized.title,
					description: validated.sanitized.description,
					grade: validated.sanitized.grade,
					scopeLabel: validated.sanitized.scopeLabel,
					track: validated.sanitized.track,
					iconKey: validated.sanitized.iconKey,
					coverImageUrl: validated.sanitized.coverImageUrl ?? "",
					isPublished: validated.sanitized.isPublished,
					updatedAt: serverTimestamp()
				});
				setNotice("تم حفظ تعديلات المادة ووصفها بنجاح.");
			} else {
				const newId = generateValidCustomSubjectId();
				await setDoc(doc(db, "custom_subjects", newId), {
					title: validated.sanitized.title,
					description: validated.sanitized.description,
					grade: validated.sanitized.grade,
					scopeLabel: validated.sanitized.scopeLabel,
					track: validated.sanitized.track,
					iconKey: validated.sanitized.iconKey,
					coverImageUrl: validated.sanitized.coverImageUrl ?? "",
					isPublished: validated.sanitized.isPublished,
					authorId: userUid,
					createdAt: serverTimestamp(),
					updatedAt: serverTimestamp()
				});
				setNotice("تم إنشاء المادة الجديدة بنجاح؛ يمكنك الآن إضافة أكثر من امتحان بداخلها.");
			}
			resetForm();
		} catch (error) {
			console.error("Custom subject save failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر حفظ المادة في قاعدة البيانات. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	const handleEditStart = (subject) => {
		setEditingId(subject.id);
		setForm({
			title: subject.title,
			description: subject.description,
			grade: subject.grade,
			scopeLabel: subject.scopeLabel,
			track: subject.track,
			iconKey: subject.iconKey,
			coverImageUrl: subject.coverImageUrl ?? "",
			isPublished: subject.isPublished
		});
		setErrors([]);
		setNotice(null);
	};
	const handleTogglePublish = async (subject) => {
		setBusyId(subject.id);
		setErrors([]);
		try {
			await updateDoc(doc(db, "custom_subjects", subject.id), {
				isPublished: !subject.isPublished,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر تغيير حالة نشر المادة. (${rawMsg})`]);
		} finally {
			setBusyId(null);
		}
	};
	const handleDelete = async (subjectId) => {
		setBusyId(subjectId);
		setErrors([]);
		try {
			await deleteDoc(doc(db, "custom_subjects", subjectId));
			setConfirmDeleteId(null);
			if (editingId === subjectId) resetForm();
			setNotice("تم حذف المادة بنجاح.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر حذف المادة. (${rawMsg})`]);
		} finally {
			setBusyId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSave,
			className: "space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderPlus, {
							className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingId ? "تعديل بيانات ووصف المادة" : "إنشاء مادة جديدة (تضم أكثر من امتحان)" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
						children: "أنشئ مادة دراسية بوصف تفصيلي وصورة غلاف (بدون حد للحجم)، ثم أضف بداخلها ما تشاء من الامتحانات."
					})] }), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: resetForm,
						className: "cursor-pointer text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
						children: "إلغاء التعديل"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "custom-subj-title",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "اسم المادة الجديدة"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "custom-subj-title",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.title.max,
							value: form.title,
							onChange: (e) => setForm((p) => ({
								...p,
								title: e.target.value
							})),
							placeholder: "مثال: الكيمياء أو مراجعات الفيزياء الشاملة",
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "custom-subj-grade",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "الصف الدراسي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "custom-subj-grade",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.grade.max,
							value: form.grade,
							onChange: (e) => setForm((p) => ({
								...p,
								grade: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "custom-subj-desc",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "وصف المادة (يظهر للطلاب على البطاقة وعند استعراض الامتحانات)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "custom-subj-desc",
								rows: 3,
								required: true,
								maxLength: BLUEPRINT_LIMITS.subjectDescription.max,
								value: form.description,
								onChange: (e) => setForm((p) => ({
									...p,
									description: e.target.value
								})),
								placeholder: "اكتب وصفاً شاملاً لمحتوى المادة والأبواب التي تغطيها...",
								className: "w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "custom-subj-scope",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "نطاق المنهج / الفصل"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "custom-subj-scope",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.scopeLabel.max,
							value: form.scopeLabel,
							onChange: (e) => setForm((p) => ({
								...p,
								scopeLabel: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "custom-subj-track",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "القسم الأكاديمي"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "custom-subj-track",
								value: form.track,
								onChange: (e) => setForm((p) => ({
									...p,
									track: e.target.value
								})),
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "scientific",
									children: "العلمي والمالي"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "literary",
									children: "الأدبي واللغات"
								})]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "custom-subj-icon",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "أيقونة المادة"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "custom-subj-icon",
								value: form.iconKey,
								onChange: (e) => setForm((p) => ({
									...p,
									iconKey: e.target.value
								})),
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
								children: SUBJECT_ICON_OPTIONS.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: opt.id,
									children: opt.label
								}, opt.id))
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							tabIndex: 0,
							onPaste: handleCoverPaste,
							className: "sm:col-span-2 rounded-lg border border-dashed border-slate-300 bg-white p-3.5 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 dark:border-slate-700 dark:bg-[#111827] dark:focus:ring-[#60A5FA]/35",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
										children: "صورة غلاف المادة (اختياري — يدعم اللصق بـ Ctrl+V أو رابط مباشر)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											form.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setForm((p) => ({
													...p,
													coverImageUrl: ""
												})),
												className: "inline-flex cursor-pointer items-center gap-1 rounded border border-rose-300 px-2.5 py-1 text-xs text-rose-600 dark:border-rose-500/30 dark:text-rose-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إزالة" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowCoverUrlInput((s) => !s),
												className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رابط صورة" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8]/10 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8]/20 dark:bg-[#2563EB]/20 dark:text-[#60A5FA] dark:hover:bg-[#2563EB]/30",
												children: [
													uploadingImg ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingImg ? uploadMsg : form.coverImageUrl ? "تغيير صورة الغلاف" : "رفع صورة غلاف" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "image/*",
														disabled: uploadingImg,
														onChange: handleCoverUpload,
														className: "sr-only"
													})
												]
											})
										]
									})]
								}),
								showCoverUrlInput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										dir: "ltr",
										value: coverUrlDraft,
										onChange: (e) => {
											setCoverUrlDraft(e.target.value);
											if (errors.length > 0) setErrors([]);
										},
										placeholder: "https://... (أو رابط مشاركة Google Drive)",
										className: "min-h-[34px] flex-1 rounded border border-slate-300 bg-slate-50 px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											const normalized = normalizeExternalImageUrl(coverUrlDraft);
											if (normalized) {
												setForm((p) => ({
													...p,
													coverImageUrl: normalized
												}));
												setCoverUrlDraft("");
												setShowCoverUrlInput(false);
												setErrors([]);
											} else setErrors(["رابط الصورة غير صالح أو غير آمن. استخدم رابط https:// أو Google Drive أو صورة PNG/JPG/WEBP."]);
										},
										className: "cursor-pointer rounded bg-[#1D4ED8] px-3 py-1 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
										children: "إضافة"
									})]
								}),
								form.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
									src: form.coverImageUrl,
									alt: "غلاف المادة",
									className: "mt-3 max-h-40 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4 pt-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.isPublished,
							onChange: (e) => setForm((p) => ({
								...p,
								isPublished: e.target.checked
							})),
							className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار المادة للطلاب على الصفحة الرئيسية" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: saving || uploadingImg,
						className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "جارٍ الحفظ..." : editingId ? "حفظ تعديلات المادة" : "إنشاء المادة" })]
					})]
				}),
				errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "alert",
					className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
					children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
				}),
				notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
					children: notice
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [
						"المواد المخصصة المُنشأة (",
						customSubjects.length,
						")"
					]
				}), customSubjects.length > 0 && (confirmDeleteAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "inline-flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: deletingAll,
						onClick: handleDeleteAllCustomSubjects,
						className: "min-h-[34px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
						children: deletingAll ? "جارٍ الحذف..." : "تأكيد حذف كل المواد المخصصة"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setConfirmDeleteAll(false),
						className: "min-h-[34px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
						children: "إلغاء"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setConfirmDeleteAll(true),
					className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
						className: "h-3.5 w-3.5",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف جميع المواد المخصصة" })]
				}))]
			}), customSubjects.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: "لم تقم بإنشاء مواد جديدة بعد. أنشئ مادة أعلاه ثم أضف بداخلها ما تشاء من الامتحانات."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: customSubjects.map((subj) => {
					const linkedCount = customExams.filter((ex) => ex.subjectId === subj.id).length;
					const isBusy = busyId === subj.id;
					const confirmingDelete = confirmDeleteId === subj.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [subj.coverImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
								src: subj.coverImageUrl,
								alt: subj.title,
								className: "h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-[#111827]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectIcon, { iconKey: subj.iconKey })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
												children: subj.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
												children: [
													"· ",
													linkedCount,
													" امتحان"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: `text-xs font-semibold ${subj.isPublished ? "text-emerald-700 dark:text-emerald-400" : "text-slate-500 dark:text-slate-400"}`,
												children: ["· ", subj.isPublished ? "ظاهرة للطلاب" : "مخفية"]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "line-clamp-2 text-xs text-slate-600 dark:text-slate-400",
										children: subj.description
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[11px] text-slate-500 dark:text-slate-400",
										children: [
											subj.grade,
											" · ",
											subj.scopeLabel
										]
									})
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => onAddExamToSubject(subj),
									className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إضافة امتحان" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: isBusy,
									onClick: () => handleTogglePublish(subj),
									className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
									children: subj.isPublished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleEditStart(subj),
									className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعديل" })]
								}),
								confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => handleDelete(subj.id),
										className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700",
										children: "تأكيد الحذف"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setConfirmDeleteId(null),
										className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
										children: "إلغاء"
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setConfirmDeleteId(subj.id),
									className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف" })]
								})
							]
						})]
					}, subj.id);
				})
			})]
		})]
	});
}
// src/components/EssayReviewTab.tsx
function formatArabicDate$2(iso) {
	if (!iso) return "غير محدد";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "غير محدد";
	return d.toLocaleDateString("ar-EG", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function EssayReviewTab({ attempts, staffUid, focusAttemptId, onClearFocusAttempt }) {
	const [filter, setFilter] = (0, import_react.useState)("pending");
	const [query, setQuery] = (0, import_react.useState)("");
	const [expandedId, setExpandedId] = (0, import_react.useState)(null);
	const [draftScores, setDraftScores] = (0, import_react.useState)({});
	const [draftNotes, setDraftNotes] = (0, import_react.useState)({});
	const [savingId, setSavingId] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [noticeMsg, setNoticeMsg] = (0, import_react.useState)(null);
	const [zoomedImg, setZoomedImg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!focusAttemptId) return;
		const target = attempts.find((a) => a.id === focusAttemptId);
		if (!target) return;
		setFilter("all");
		setQuery("");
		setExpandedId(target.id);
		const items = target.essaySubmissions ?? [];
		if (items.length > 0) {
			setDraftScores((prev) => {
				if (prev[target.id]) return prev;
				const initial = {};
				for (const item of items) initial[item.questionId] = typeof item.awardedPoints === "number" ? item.awardedPoints : 0;
				return {
					...prev,
					[target.id]: initial
				};
			});
			setDraftNotes((prev) => {
				if (prev[target.id]) return prev;
				const initialNotes = {};
				for (const item of items) initialNotes[item.questionId] = item.teacherNote ?? "";
				return {
					...prev,
					[target.id]: initialNotes
				};
			});
		}
		onClearFocusAttempt?.();
	}, [
		focusAttemptId,
		attempts,
		onClearFocusAttempt
	]);
	const essayAttempts = (0, import_react.useMemo)(() => attempts.filter((a) => a.essaySubmissions && a.essaySubmissions.length > 0 || a.reviewStatus === "pending" || a.reviewStatus === "reviewed"), [attempts]);
	const pendingCount = essayAttempts.filter((a) => a.reviewStatus === "pending").length;
	const reviewedCount = essayAttempts.filter((a) => a.reviewStatus === "reviewed").length;
	const filteredAttempts = (0, import_react.useMemo)(() => {
		const q = query.trim().toLowerCase();
		return essayAttempts.filter((a) => {
			if (filter === "pending" && a.reviewStatus !== "pending") return false;
			if (filter === "reviewed" && a.reviewStatus !== "reviewed") return false;
			if (!q) return true;
			return `${a.studentName} ${a.subjectTitle}`.toLowerCase().includes(q);
		});
	}, [
		essayAttempts,
		filter,
		query
	]);
	const openReviewCard = (attempt) => {
		if (expandedId === attempt.id) {
			setExpandedId(null);
			return;
		}
		setExpandedId(attempt.id);
		setErrorMsg(null);
		setNoticeMsg(null);
		const items = attempt.essaySubmissions ?? [];
		setDraftScores((prev) => {
			if (prev[attempt.id]) return prev;
			const initial = {};
			for (const item of items) initial[item.questionId] = typeof item.awardedPoints === "number" ? item.awardedPoints : 0;
			return {
				...prev,
				[attempt.id]: initial
			};
		});
		setDraftNotes((prev) => {
			if (prev[attempt.id]) return prev;
			const initialNotes = {};
			for (const item of items) initialNotes[item.questionId] = item.teacherNote ?? "";
			return {
				...prev,
				[attempt.id]: initialNotes
			};
		});
	};
	const handleSaveReview = async (attempt) => {
		const items = attempt.essaySubmissions ?? [];
		if (items.length === 0) return;
		setSavingId(attempt.id);
		setErrorMsg(null);
		setNoticeMsg(null);
		const scoresMap = draftScores[attempt.id] ?? {};
		const notesMap = draftNotes[attempt.id] ?? {};
		let essayTotal = 0;
		const updatedSubmissions = items.map((item) => {
			const rawScore = Number(scoresMap[item.questionId] ?? item.awardedPoints ?? 0);
			const clamped = Number(Math.max(0, Math.min(item.maxPoints, Number.isFinite(rawScore) ? rawScore : 0)).toFixed(2));
			essayTotal += clamped;
			const noteText = (notesMap[item.questionId] ?? item.teacherNote ?? "").trim();
			return {
				questionId: item.questionId,
				unitLabel: item.unitLabel,
				prompt: item.prompt,
				...item.promptImageUrl ? { promptImageUrl: item.promptImageUrl } : {},
				answerText: item.answerText,
				...item.answerImageUrl ? { answerImageUrl: item.answerImageUrl } : {},
				maxPoints: item.maxPoints,
				awardedPoints: clamped,
				...noteText ? { teacherNote: noteText.slice(0, 500) } : {}
			};
		});
		const essayScore = Number(essayTotal.toFixed(2));
		const autoScore = Number((attempt.autoScore ?? attempt.score ?? 0).toFixed(2));
		const newTotalScore = Number((autoScore + essayScore).toFixed(2));
		const safeMax = attempt.maxScore > 0 ? attempt.maxScore : 1;
		const newPercentage = Math.min(100, Math.max(0, Math.round(newTotalScore / safeMax * 100)));
		try {
			await updateDoc(doc(db, "exam_attempts", attempt.id), {
				essaySubmissions: updatedSubmissions,
				essayScore,
				score: newTotalScore,
				percentage: newPercentage,
				reviewStatus: "reviewed",
				reviewedBy: staffUid,
				reviewedAt: serverTimestamp()
			});
			setNoticeMsg(`تم اعتماد تصحيح المقالي للطالب «${attempt.studentName}» — النتيجة النهائية: ${newTotalScore} / ${attempt.maxScore} (${newPercentage}%).`);
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر حفظ مراجعة الإجابات المقالية: ${msg}`);
		} finally {
			setSavingId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, {
						className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مراجعة وتصحيح الأسئلة المقالية يدوياً" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: "استعرض إجابات الطلاب المقالية والصور المرفقة، ثم رصد الدرجات واعتماد النتيجة النهائية."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "inline-flex rounded-lg border border-slate-200 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [
							{
								id: "pending",
								label: `بانتظار المراجعة (${pendingCount})`
							},
							{
								id: "reviewed",
								label: `تمت مراجعتها (${reviewedCount})`
							},
							{
								id: "all",
								label: `الكل (${essayAttempts.length})`
							}
						].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setFilter(tab.id),
							className: `cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${filter === tab.id ? "bg-white text-[#0F172A] shadow-sm dark:bg-[#2563EB] dark:text-white" : "text-slate-600 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
							children: tab.label
						}, tab.id))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "essay-review-search",
								className: "sr-only",
								children: "بحث باسم الطالب أو الامتحان"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "essay-review-search",
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "ابحث بالطالب أو المادة...",
								className: "min-h-[38px] w-52 rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})
						]
					})]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
				children: errorMsg
			}),
			noticeMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
				children: noticeMsg
			}),
			filteredAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: filter === "pending" ? "لا توجد محاولات مقالية بانتظار المراجعة حالياً." : "لا توجد محاولات مقالية مطابقة للتصفية الحالية."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredAttempts.map((attempt) => {
					const isExpanded = expandedId === attempt.id;
					const items = attempt.essaySubmissions ?? [];
					const isPending = attempt.reviewStatus === "pending";
					const scoresMap = draftScores[attempt.id] ?? {};
					const notesMap = draftNotes[attempt.id] ?? {};
					const liveEssayTotal = items.reduce((sum, item) => {
						const val = Number(scoresMap[item.questionId] ?? item.awardedPoints ?? 0);
						return sum + (Number.isFinite(val) ? Math.max(0, Math.min(item.maxPoints, val)) : 0);
					}, 0);
					const baseAutoScore = Number((attempt.autoScore ?? attempt.score ?? 0).toFixed(2));
					const liveTotalScore = Number((baseAutoScore + liveEssayTotal).toFixed(2));
					const livePct = attempt.maxScore > 0 ? Math.min(100, Math.round(liveTotalScore / attempt.maxScore * 100)) : 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: attempt.studentName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
											children: ["· ", attempt.subjectTitle]
										}),
										isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:text-amber-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"بانتظار المراجعة (",
												items.length,
												")"
											] })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "معتمد" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-slate-500 tabular-nums dark:text-slate-400",
									children: [
										"الموضوعي: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											dir: "ltr",
											children: baseAutoScore
										}),
										" · المقالي:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											dir: "ltr",
											children: attempt.essayScore ?? 0
										}),
										" · الإجمالي:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
											dir: "ltr",
											children: [
												attempt.score,
												" / ",
												attempt.maxScore
											]
										}),
										" ",
										"(",
										attempt.percentage,
										"%) · الزمن: ",
										formatCountdown(attempt.durationSeconds),
										" ·",
										" ",
										formatArabicDate$2(attempt.completedAt)
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => openReviewCard(attempt),
								"aria-expanded": isExpanded,
								className: "inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isExpanded ? "إخفاء أوراق الإجابة" : isPending ? "بدء التصحيح" : "مراجعة / تعديل الدرجة" }), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" })]
							})]
						}), isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#111827]",
							children: [items.map((item, idx) => {
								const currentScore = scoresMap[item.questionId] ?? item.awardedPoints ?? 0;
								const currentNote = notesMap[item.questionId] ?? item.teacherNote ?? "";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"سؤال مقالي ",
												idx + 1,
												" · ",
												item.unitLabel
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
												children: ["الدرجة العظمى: ", item.maxPoints]
											})]
										}),
										item.prompt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "auto",
											className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: item.prompt
										}),
										item.promptImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
											src: item.promptImageUrl,
											alt: `صورة السؤال ${idx + 1}`,
											variant: "diagram",
											onClick: () => setZoomedImg(item.promptImageUrl ?? null),
											className: "max-h-48 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-slate-700"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-[#111827]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "font-bold text-slate-700 dark:text-[#F1F5F9]",
													children: "إجابة الطالب:"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "auto",
													className: "whitespace-pre-wrap leading-relaxed text-slate-700 dark:text-slate-300",
													children: item.answerText ? item.answerText : item.answerImageUrl ? "أرفق الطالب صورة لإجابته أدناه:" : "لم يكتب الطالب إجابة."
												}),
												item.answerImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
													src: item.answerImageUrl,
													alt: "إجابة الطالب المصورة",
													variant: "diagram",
													onClick: () => setZoomedImg(item.answerImageUrl ?? null),
													className: "max-h-72 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-slate-700"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 text-[11px] text-slate-400",
													children: "اضغط على الصورة للتكبير"
												})] })
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-3 sm:grid-cols-12",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5 sm:col-span-5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
													children: [
														"رصد الدرجة (من ",
														item.maxPoints,
														")"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "number",
														min: 0,
														max: item.maxPoints,
														step: .5,
														value: currentScore,
														onChange: (e) => {
															const next = Number(e.target.value);
															setDraftScores((prev) => ({
																...prev,
																[attempt.id]: {
																	...prev[attempt.id] ?? {},
																	[item.questionId]: Number.isFinite(next) ? Math.max(0, Math.min(item.maxPoints, next)) : 0
																}
															}));
														},
														className: "min-h-[36px] w-20 rounded-lg border border-slate-300 bg-white px-2 font-mono text-xs font-bold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
													}), [
														{
															label: "0",
															val: 0
														},
														{
															label: "نصف",
															val: Number((item.maxPoints / 2).toFixed(2))
														},
														{
															label: "كاملة",
															val: item.maxPoints
														}
													].map((preset) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => setDraftScores((prev) => ({
															...prev,
															[attempt.id]: {
																...prev[attempt.id] ?? {},
																[item.questionId]: preset.val
															}
														})),
														className: `min-h-[32px] cursor-pointer rounded border px-2.5 text-[11px] font-semibold ${currentScore === preset.val ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB] dark:text-white" : "border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`,
														children: preset.label
													}, preset.label))]
												})]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "sm:col-span-7",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
													children: "ملاحظة المعلم للطالب (اختياري)"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "text",
													dir: "auto",
													maxLength: 500,
													value: currentNote,
													onChange: (e) => {
														const val = e.target.value;
														setDraftNotes((prev) => ({
															...prev,
															[attempt.id]: {
																...prev[attempt.id] ?? {},
																[item.questionId]: val
															}
														}));
													},
													placeholder: "مثال: خطوات صحيحة ولكن ينقصها وحدة القياس...",
													className: "min-h-[36px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
												})]
											})]
										})
									]
								}, item.questionId);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5 tabular-nums",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
										children: [
											"ملخص الدرجة بعد المراجعة:",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												dir: "ltr",
												className: "font-mono text-[#1D4ED8] dark:text-[#60A5FA]",
												children: [
													liveTotalScore,
													" / ",
													attempt.maxScore
												]
											}),
											" ",
											"(",
											livePct,
											"%)"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-slate-500 dark:text-slate-400",
										children: [
											"الموضوعي: ",
											baseAutoScore,
											" + المقالي: ",
											Number(liveEssayTotal.toFixed(2))
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: savingId === attempt.id,
									onClick: () => void handleSaveReview(attempt),
									className: "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2 text-xs font-bold text-white hover:bg-emerald-800 disabled:opacity-60 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingId === attempt.id ? "جارٍ الحفظ والاعتماد..." : "حفظ الدرجة واعتماد النتيجة" })]
								})]
							})]
						})]
					}, attempt.id);
				})
			}),
			zoomedImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setZoomedImg(null),
				className: "fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/85 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: zoomedImg,
					alt: "عرض الصورة بالحجم الكامل",
					variant: "diagram",
					className: "max-h-[90dvh] max-w-[92vw] rounded-xl object-contain"
				})
			})
		]
	});
}
// src/components/ExamAnalyticsModal.tsx
function ExamAnalyticsModal({ exam, allAttempts, customExams = [], onClose, onReviewEssayAttempt }) {
	const [inspectAttemptId, setInspectAttemptId] = (0, import_react.useState)(null);
	const examAttempts = (0, import_react.useMemo)(() => {
		if (!exam) return [];
		return allAttempts.filter((a) => a.customExamId === exam.id || a.subjectId === exam.id);
	}, [exam, allAttempts]);
	const analytics = (0, import_react.useMemo)(() => buildExamAnalyticsSummary(examAttempts, exam?.passingPercentage ?? 50, customExams), [
		examAttempts,
		exam?.passingPercentage,
		customExams
	]);
	if (!exam) return null;
	const inspectedAttempt = inspectAttemptId ? examAttempts.find((a) => a.id === inspectAttemptId) ?? null : null;
	const handleExportCsv = () => {
		const csv = buildExamResultsCsv(exam.title, analytics.sortedAttempts);
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `exam-results-${exam.id}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "exam-analytics-title",
		className: "fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#111827]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التحليل الإحصائي ونتائج الطلاب" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					id: "exam-analytics-title",
					className: "mt-0.5 text-lg font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: exam.title
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [analytics.attemptsCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleExportCsv,
						className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصدير CSV" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "إغلاق تحليل الامتحان",
						className: "cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-6 overflow-y-auto p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "عدد المحاولات" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-mono text-xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
									children: analytics.attemptsCount
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: "متوسط النسبة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 font-mono text-xl font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
									children: [analytics.averagePercentage, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										"نسبة النجاح (≥",
										exam.passingPercentage ?? 50,
										"%)"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
									children: [analytics.passRate, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trophy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "أعلى درجة" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 font-mono text-xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
									children: [analytics.highestPercentage, "%"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "متوسط الزمن" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-1 font-mono text-xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
									children: formatCountdown(analytics.averageDurationSeconds)
								})]
							})
						]
					}),
					analytics.hardestQuestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "flex items-center gap-1.5 text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "h-4 w-4 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تحليل صعوبة الأسئلة (أعلى نسب أخطاء بين الطلاب)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2.5",
							children: analytics.hardestQuestions.slice(0, 8).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#111827]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
										children: [
											idx + 1,
											". ",
											item.prompt || "سؤال مصور"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-bold text-rose-600 tabular-nums dark:text-rose-400",
										children: [
											"نسبة الخطأ: ",
											item.missRate,
											"% (",
											item.wrongCount,
											"/",
											item.answeredCount,
											")"
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#090E1A]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-full bg-rose-500",
										style: { width: `${item.missRate}%` }
									})
								})]
							}, item.questionId))
						})]
					}),
					inspectedAttempt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-xl border border-[#1D4ED8]/35 bg-blue-50/50 p-4 dark:border-blue-500/35 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
								className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
								children: [
									"ورقة إجابة الطالب: ",
									inspectedAttempt.studentName,
									" (",
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										dir: "ltr",
										children: [
											inspectedAttempt.score,
											" / ",
											inspectedAttempt.maxScore
										]
									}),
									")"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [onReviewEssayAttempt && ((inspectedAttempt.essaySubmissions?.length ?? 0) > 0 || inspectedAttempt.reviewStatus === "pending" || inspectedAttempt.reviewStatus === "reviewed") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onReviewEssayAttempt(inspectedAttempt.id);
										onClose();
									},
									className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: "فتح في مراجعة المقالي"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setInspectAttemptId(null),
									className: "cursor-pointer text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
									children: "إغلاق الورقة"
								})]
							})]
						}), inspectedAttempt.questionReviews && inspectedAttempt.questionReviews.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-y-2",
							children: inspectedAttempt.questionReviews.map((qr, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#111827]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
										children: [
											i + 1,
											". ",
											qr.prompt || "سؤال مصور"
										]
									}), qr.type === "essay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-amber-700 dark:text-amber-300",
										children: [
											"مقالي (",
											qr.maxPoints,
											" د)"
										]
									}) : qr.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"صحيحة (",
											qr.earnedPoints,
											")"
										] })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"خاطئة (0/",
											qr.maxPoints,
											")"
										] })]
									})]
								}), qr.type !== "essay" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1.5 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "اختيار الطالب: " }), qr.selectedText || "لم يُجب"] }), !qr.isCorrect && qr.correctText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-emerald-700 dark:text-emerald-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "الإجابة الصحيحة: " }), qr.correctText]
									})]
								})]
							}, qr.questionId))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "هذه المحاولة مسجلة قبل تفعيل حفظ تفاصيل الأسئلة لكل ورقة."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: [
								"سجل تسليمات الطلاب (",
								analytics.attemptsCount,
								")"
							]
						}), analytics.sortedAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
							children: "لم يسلم أي طالب هذا الامتحان بعد."
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-right text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "border-b border-slate-200 bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "الطالب"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "الدرجة"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "النسبة"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "الزمن"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "مغادرة التبويب"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2.5 font-semibold",
											children: "ورقة الإجابة"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-slate-200 dark:divide-slate-800",
									children: analytics.sortedAttempts.map((att) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2.5 font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
											children: att.studentName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-2.5 font-mono tabular-nums",
											dir: "ltr",
											children: [
												att.score,
												" / ",
												att.maxScore
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
											className: "px-3 py-2.5 font-mono font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
											children: [att.percentage, "%"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2.5 font-mono tabular-nums",
											children: formatCountdown(att.durationSeconds)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2.5 font-mono tabular-nums",
											children: att.tabSwitches ?? 0
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2.5",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setInspectAttemptId(inspectAttemptId === att.id ? null : att.id),
												className: "inline-flex cursor-pointer items-center gap-1 font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: inspectAttemptId === att.id ? "إخفاء" : "استعراض" })]
											})
										})
									] }, att.id))
								})]
							})
						})]
					})
				]
			})]
		})
	});
}
// src/components/FaqManagerTab.tsx
var EMPTY_FAQ_FORM = {
	question: "",
	answer: "",
	category: "عام",
	orderIndex: 1,
	isPublished: true
};
function FaqManagerTab({ faqs, staffUid, portalSettings }) {
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(EMPTY_FAQ_FORM);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [confirmDeleteAll, setConfirmDeleteAll] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const sortedFaqs = [...faqs].sort((a, b) => a.orderIndex - b.orderIndex);
	const useCustomOnly = Boolean(portalSettings?.useCustomFaqsOnly);
	const handleEdit = (item) => {
		setEditingId(item.id);
		setForm({
			question: item.question,
			answer: item.answer,
			category: item.category,
			orderIndex: item.orderIndex,
			isPublished: item.isPublished
		});
		setErrors([]);
		setNotice(null);
	};
	const resetForm = () => {
		setEditingId(null);
		setForm({
			...EMPTY_FAQ_FORM,
			orderIndex: faqs.length + 1
		});
		setErrors([]);
	};
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validateFaqInput(form);
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setBusy(true);
		try {
			if (editingId) {
				await updateDoc(doc(db, "faqs", editingId), {
					...validated.sanitized,
					updatedAt: serverTimestamp()
				});
				setNotice("تم تحديث السؤال الشائع بنجاح.");
			} else {
				const faqId = generateValidFaqId();
				await setDoc(doc(db, "faqs", faqId), {
					...validated.sanitized,
					authorId: staffUid,
					createdAt: serverTimestamp(),
					updatedAt: serverTimestamp()
				});
				setNotice("تمت إضافة السؤال الشائع بنجاح.");
			}
			resetForm();
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		} finally {
			setBusy(false);
		}
	};
	const handleTogglePublish = async (item) => {
		try {
			await updateDoc(doc(db, "faqs", item.id), {
				isPublished: !item.isPublished,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		}
	};
	const handleDelete = async (id) => {
		try {
			await deleteDoc(doc(db, "faqs", id));
			if (editingId === id) resetForm();
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		}
	};
	const handleDeleteAllFaqs = async () => {
		setBusy(true);
		setErrors([]);
		setNotice(null);
		try {
			for (const item of faqs) await deleteDoc(doc(db, "faqs", item.id));
			const validatedSettings = validatePortalSettingsInput({
				...portalSettings ?? DEFAULT_PORTAL_SETTINGS,
				useCustomFaqsOnly: true,
				showFaqSection: false
			});
			await setDoc(doc(db, "portal_settings", "main"), {
				...validatedSettings.sanitized,
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setConfirmDeleteAll(false);
			resetForm();
			setNotice("تم حذف جميع الأسئلة الشائعة المضافة وإخفاء القسم مؤقتاً.");
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		} finally {
			setBusy(false);
		}
	};
	const handleRestoreStarterFaqs = async () => {
		setBusy(true);
		setErrors([]);
		setNotice(null);
		try {
			const validatedSettings = validatePortalSettingsInput({
				...portalSettings ?? DEFAULT_PORTAL_SETTINGS,
				useCustomFaqsOnly: false,
				showFaqSection: true
			});
			await setDoc(doc(db, "portal_settings", "main"), {
				...validatedSettings.sanitized,
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setNotice("تمت استعادة إظهار الأسئلة الشائعة الافتراضية على الموقع.");
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		} finally {
			setBusy(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSubmit,
			className: "space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingId ? "تعديل سؤال شائع" : "إضافة سؤال شائع جديد" })]
					}), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: resetForm,
						className: "inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إلغاء التعديل" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sm:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "نص السؤال *"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							maxLength: 300,
							value: form.question,
							onChange: (e) => setForm((p) => ({
								...p,
								question: e.target.value
							})),
							placeholder: "مثال: كيف أستعيد كلمة المرور أو أطلب محاولة إضافية؟",
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "التصنيف"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 80,
							value: form.category,
							onChange: (e) => setForm((p) => ({
								...p,
								category: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "الترتيب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							max: 1e4,
							value: form.orderIndex,
							onChange: (e) => setForm((p) => ({
								...p,
								orderIndex: Number(e.target.value) || 0
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-2.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
					children: "الإجابة التفصيلية *"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					rows: 3,
					required: true,
					maxLength: 2500,
					value: form.answer,
					onChange: (e) => setForm((p) => ({
						...p,
						answer: e.target.value
					})),
					placeholder: "اكتب الإجابة الواضحة للطلاب...",
					className: "w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						checked: form.isPublished,
						onChange: (e) => setForm((p) => ({
							...p,
							isPublished: e.target.checked
						})),
						className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نشر السؤال وإظهاره للطلاب في الصفحة الرئيسية" })]
				}),
				errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
					children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
				}),
				notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-700 dark:text-emerald-400",
					children: notice
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-end",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: busy,
						className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
						children: [editingId ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: busy ? "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "إضافة السؤال" })]
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [
						"الأسئلة المضافة (",
						sortedFaqs.length,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [useCustomOnly && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy,
						onClick: handleRestoreStarterFaqs,
						className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استعادة الأسئلة الافتراضية" })
					}), (sortedFaqs.length > 0 || !useCustomOnly) && (confirmDeleteAll ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: handleDeleteAllFaqs,
							className: "min-h-[34px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
							children: busy ? "جارٍ الحذف..." : "تأكيد حذف جميع الأسئلة"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setConfirmDeleteAll(false),
							className: "min-h-[34px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
							children: "إلغاء"
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setConfirmDeleteAll(true),
						className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف جميع الأسئلة الشائعة" })]
					}))]
				})]
			}), sortedFaqs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: useCustomOnly ? "تم تفريغ الأسئلة الشائعة بالكامل ولا يظهر أي سؤال للطلاب حالياً." : "لم تضف أسئلة شائعة مخصصة بعد (يظهر الدليل الافتراضي للطلاب حالياً)."
			}) : sortedFaqs.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs text-[#1D4ED8] dark:text-[#60A5FA]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: ["#", item.orderIndex]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "·" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.isPublished ? "منشور" : "مخفي" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: item.question
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-slate-600 dark:text-slate-400",
							children: item.answer
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleTogglePublish(item),
							"aria-label": "تبديل حالة النشر",
							className: "cursor-pointer rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
							children: item.isPublished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleEdit(item),
							"aria-label": "تعديل السؤال",
							className: "cursor-pointer rounded-lg border border-slate-200 p-2 text-[#1D4ED8] hover:bg-slate-100 dark:border-slate-700 dark:text-[#60A5FA] dark:hover:bg-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => handleDelete(item.id),
							"aria-label": "حذف السؤال",
							className: "cursor-pointer rounded-lg border border-rose-500/30 p-2 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						})
					]
				})]
			}, item.id))]
		})]
	});
}
// src/components/ForumAdminTab.tsx
var POST_TYPE_LABELS = {
	discussion: "مناقشة عامة",
	mcq: "اختيار من متعدد",
	tf: "صح أم خطأ",
	essay: "مقالي / مسألة"
};
var ARABIC_LETTERS = [
	"أ",
	"ب",
	"ج",
	"د",
	"هـ",
	"و"
];
function formatDateTime(ms) {
	if (!ms) return "الآن";
	try {
		return new Date(ms).toLocaleString("ar-EG", {
			dateStyle: "short",
			timeStyle: "short"
		});
	} catch {
		return "الآن";
	}
}
function ForumAdminTab({ posts, portalSettings, staffUid, staffName }) {
	const forumOpen = portalSettings.forumOpen !== false;
	const showForumSection = portalSettings.showForumSection !== false;
	const forumRequireApproval = Boolean(portalSettings.forumRequireApproval);
	const [lockReasonDraft, setLockReasonDraft] = (0, import_react.useState)(portalSettings.forumLockReason ?? "");
	const [settingsBusy, setSettingsBusy] = (0, import_react.useState)(false);
	const [settingsNotice, setSettingsNotice] = (0, import_react.useState)(null);
	const [settingsError, setSettingsError] = (0, import_react.useState)(null);
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [typeFilter, setTypeFilter] = (0, import_react.useState)("all");
	const [busyPostId, setBusyPostId] = (0, import_react.useState)(null);
	const [rejectingPostId, setRejectingPostId] = (0, import_react.useState)(null);
	const [rejectNoteDraft, setRejectNoteDraft] = (0, import_react.useState)("");
	const [confirmDeletePostId, setConfirmDeletePostId] = (0, import_react.useState)(null);
	const [actionNotice, setActionNotice] = (0, import_react.useState)(null);
	const [actionError, setActionError] = (0, import_react.useState)(null);
	const [activePostId, setActivePostId] = (0, import_react.useState)(null);
	const [replies, setReplies] = (0, import_react.useState)([]);
	const [loadingReplies, setLoadingReplies] = (0, import_react.useState)(false);
	const [replyDraft, setReplyDraft] = (0, import_react.useState)("");
	const [replyAttachments, setReplyAttachments] = (0, import_react.useState)([]);
	const [uploadingReplyFiles, setUploadingReplyFiles] = (0, import_react.useState)(false);
	const [draggingReplyFiles, setDraggingReplyFiles] = (0, import_react.useState)(false);
	const [replyAudio, setReplyAudio] = (0, import_react.useState)(null);
	const [sendingReply, setSendingReply] = (0, import_react.useState)(false);
	const [busyReplyId, setBusyReplyId] = (0, import_react.useState)(null);
	const [zoomedSrc, setZoomedSrc] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setLockReasonDraft(portalSettings.forumLockReason ?? "");
	}, [portalSettings.forumLockReason]);
	(0, import_react.useEffect)(() => {
		setReplyAudio(null);
		setReplyDraft("");
		setReplyAttachments([]);
	}, [activePostId]);
	(0, import_react.useEffect)(() => {
		if (!activePostId) {
			setReplies([]);
			setLoadingReplies(false);
			return;
		}
		setLoadingReplies(true);
		const unsub = onSnapshot(query(collection(db, "forum_posts", activePostId, "replies"), limit(200)), (snap) => {
			const items = snap.docs.map((d) => {
				const data = d.data();
				return {
					id: d.id,
					postId: String(data.postId ?? activePostId),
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
			});
			items.sort((a, b) => (a.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (b.createdAtMs ?? Number.MAX_SAFE_INTEGER));
			setReplies(items);
			setLoadingReplies(false);
		}, (err) => {
			setLoadingReplies(false);
			handleFirestoreError(err, OperationType.LIST, `forum_posts/${activePostId}/replies`);
		});
		return () => unsub();
	}, [activePostId]);
	const saveForumSettingsPatch = async (patch, successMessage) => {
		setSettingsError(null);
		setSettingsNotice(null);
		const validated = validatePortalSettingsInput({
			...portalSettings,
			...patch
		});
		if (!validated.valid) {
			setSettingsError(validated.errors.join(" "));
			return;
		}
		setSettingsBusy(true);
		try {
			await setDoc(doc(db, "portal_settings", "main"), {
				...validated.sanitized,
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setSettingsNotice(successMessage);
		} catch (err) {
			setSettingsError(err instanceof Error ? err.message : String(err));
		} finally {
			setSettingsBusy(false);
		}
	};
	const handleTogglePostFlag = async (post, patch, msg) => {
		setBusyPostId(post.id);
		setActionError(null);
		setActionNotice(null);
		try {
			await updateDoc(doc(db, "forum_posts", post.id), {
				...patch,
				updatedAt: serverTimestamp()
			});
			setActionNotice(msg);
			setRejectingPostId(null);
			setRejectNoteDraft("");
		} catch (err) {
			setActionError(err instanceof Error ? err.message : String(err));
		} finally {
			setBusyPostId(null);
		}
	};
	const handleDeletePost = async (post) => {
		setBusyPostId(post.id);
		setActionError(null);
		setActionNotice(null);
		try {
			const repliesSnap = await getDocs(collection(db, "forum_posts", post.id, "replies"));
			const votesSnap = await getDocs(collection(db, "forum_posts", post.id, "poll_votes"));
			const refs = [...repliesSnap.docs.map((d) => d.ref), ...votesSnap.docs.map((d) => d.ref)];
			for (let i = 0; i < refs.length; i += 400) {
				const batch = writeBatch(db);
				for (const r of refs.slice(i, i + 400)) batch.delete(r);
				await batch.commit();
			}
			await deleteDoc(doc(db, "forum_posts", post.id));
			if (activePostId === post.id) setActivePostId(null);
			setConfirmDeletePostId(null);
			setActionNotice(`تم حذف المشاركة "${post.title}" وكل ردودها نهائياً.`);
		} catch (err) {
			setActionError(err instanceof Error ? err.message : String(err));
		} finally {
			setBusyPostId(null);
		}
	};
	const uploadStaffReplyFiles = async (files) => {
		if (files.length === 0) return;
		const remainingSlots = SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage - replyAttachments.length;
		if (remainingSlots <= 0) {
			setActionError(`الحد الأقصى للمرفقات هو ${SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage} صور أو ملفات في الرد الواحد.`);
			return;
		}
		setUploadingReplyFiles(true);
		setActionError(null);
		const uploaded = [];
		const errs = [];
		for (const file of files.slice(0, remainingSlots)) {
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
					ownerUid: staffUid
				});
				uploaded.push(ref);
			} catch (err) {
				errs.push(`${file.name}: ${err instanceof Error ? err.message : "تعذّر رفع الملف."}`);
			}
		}
		if (uploaded.length > 0) setReplyAttachments((prev) => [...prev, ...uploaded]);
		if (errs.length > 0) setActionError(errs.join(" · "));
		setUploadingReplyFiles(false);
	};
	const handleStaffFileChange = async (e) => {
		const picked = Array.from(e.target.files ?? []);
		e.target.value = "";
		await uploadStaffReplyFiles(picked);
	};
	const handlePasteStaffReplyFiles = (e) => {
		const items = Array.from(e.clipboardData?.items ?? []);
		const pasted = [];
		for (const item of items) if (item.kind === "file") {
			const blob = item.getAsFile();
			if (blob) {
				const ext = blob.type.split("/")[1]?.replace("jpeg", "jpg") || "png";
				pasted.push(blob.name ? blob : new File([blob], `staff_forum_${Date.now()}.${ext}`, { type: blob.type || "image/png" }));
			}
		}
		if (pasted.length > 0) {
			e.preventDefault();
			uploadStaffReplyFiles(pasted);
		}
	};
	const handleDropStaffReplyFiles = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDraggingReplyFiles(false);
		const dropped = Array.from(e.dataTransfer?.files ?? []);
		if (dropped.length > 0) uploadStaffReplyFiles(dropped);
	};
	const handleSendStaffReply = async (e, post) => {
		e.preventDefault();
		setActionError(null);
		setActionNotice(null);
		if (!replyDraft.trim() && !replyAudio && replyAttachments.length === 0) {
			setActionError("يرجى كتابة نص الرد أو إرفاق صورة/ملف أو رسالة صوتية أولاً.");
			return;
		}
		setSendingReply(true);
		try {
			let uploadedAudioUrl = "";
			if (replyAudio) uploadedAudioUrl = await uploadAudioAssetUnlimited({
				file: replyAudio.file,
				fileName: replyAudio.file.name,
				ownerUid: staffUid,
				visibility: "forum"
			});
			const validated = validateForumReplyInput({
				body: replyDraft,
				...replyAttachments.length > 0 ? { attachments: replyAttachments } : {},
				...uploadedAudioUrl ? { audioUrl: uploadedAudioUrl } : {},
				...replyAudio ? { audioDurationSec: replyAudio.durationSec } : {}
			}, { allowAudio: true });
			if (!validated.valid) {
				setActionError(validated.error ?? "تعذّر التحقق من نص أو مرفقات الرد.");
				return;
			}
			const replyId = generateValidForumReplyId();
			const batch = writeBatch(db);
			const replyRef = doc(db, "forum_posts", post.id, "replies", replyId);
			const postRef = doc(db, "forum_posts", post.id);
			batch.set(replyRef, {
				postId: post.id,
				authorUid: staffUid,
				authorName: staffName,
				authorRole: "staff",
				authorGrade: "إدارة المنصة",
				body: validated.sanitizedBody,
				...validated.sanitizedAttachments.length > 0 ? { attachments: validated.sanitizedAttachments } : {},
				...validated.sanitizedAudioUrl ? { audioUrl: validated.sanitizedAudioUrl } : {},
				...typeof validated.sanitizedAudioDurationSec === "number" ? { audioDurationSec: validated.sanitizedAudioDurationSec } : {},
				isHidden: false,
				createdAt: serverTimestamp()
			});
			const lastPreview = (validated.sanitizedBody || (validated.sanitizedAudioUrl ? "رسالة صوتية رسمية من الإدارة" : `مرفق من الإدارة: ${validated.sanitizedAttachments[0]?.fileName ?? ""}`)).slice(0, 280);
			batch.update(postRef, {
				replyCount: post.replyCount + 1,
				lastReplyText: lastPreview,
				lastReplyAuthor: staffName,
				updatedAt: serverTimestamp()
			});
			await batch.commit();
			setReplyDraft("");
			setReplyAttachments([]);
			setReplyAudio(null);
			setActionNotice("تم نشر الرد الرسمي وظهر للجميع في المنتدى فوراً.");
		} catch (err) {
			setActionError(err instanceof Error ? err.message : String(err));
		} finally {
			setSendingReply(false);
		}
	};
	const handleToggleReplyHidden = async (postId, reply) => {
		setBusyReplyId(reply.id);
		setActionError(null);
		setActionNotice(null);
		try {
			const nextHidden = !reply.isHidden;
			await updateDoc(doc(db, "forum_posts", postId, "replies", reply.id), { isHidden: nextHidden });
			setActionNotice(nextHidden ? "تم إخفاء الرد عن الطلبة." : "تم إظهار الرد للطلبة.");
		} catch (err) {
			setActionError(err instanceof Error ? err.message : String(err));
		} finally {
			setBusyReplyId(null);
		}
	};
	const handleDeleteReply = async (post, replyId) => {
		setBusyReplyId(replyId);
		setActionError(null);
		try {
			await deleteDoc(doc(db, "forum_posts", post.id, "replies", replyId));
			await updateDoc(doc(db, "forum_posts", post.id), {
				replyCount: Math.max(0, post.replyCount - 1),
				updatedAt: serverTimestamp()
			});
		} catch (err) {
			setActionError(err instanceof Error ? err.message : String(err));
		} finally {
			setBusyReplyId(null);
		}
	};
	const counts = (0, import_react.useMemo)(() => {
		return {
			total: posts.length,
			pending: posts.filter((p) => p.moderationStatus === "pending").length,
			rejected: posts.filter((p) => p.moderationStatus === "rejected").length,
			pinned: posts.filter((p) => p.isPinned).length,
			locked: posts.filter((p) => p.isLocked).length,
			hidden: posts.filter((p) => p.isHidden).length,
			resolved: posts.filter((p) => p.isResolved).length,
			unanswered: posts.filter((p) => p.replyCount === 0).length
		};
	}, [posts]);
	const filteredPosts = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return posts.filter((post) => {
			if (typeFilter !== "all" && post.postType !== typeFilter) return false;
			if (statusFilter === "pending" && post.moderationStatus !== "pending") return false;
			if (statusFilter === "rejected" && post.moderationStatus !== "rejected") return false;
			if (statusFilter === "pinned" && !post.isPinned) return false;
			if (statusFilter === "locked" && !post.isLocked) return false;
			if (statusFilter === "hidden" && !post.isHidden) return false;
			if (statusFilter === "resolved" && !post.isResolved) return false;
			if (statusFilter === "unanswered" && post.replyCount > 0) return false;
			if (q) {
				if (![
					post.title,
					post.body,
					post.authorName,
					post.subjectTag,
					post.lastReplyText ?? ""
				].join(" ").toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		posts,
		searchQuery,
		statusFilter,
		typeFilter
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `rounded-2xl border p-5 ${forumOpen ? "border-emerald-500/30 bg-emerald-50/60 dark:border-emerald-500/30 dark:bg-emerald-950/20" : "border-rose-500/35 bg-rose-50/70 dark:border-rose-500/35 dark:bg-rose-950/20"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 lg:flex-row lg:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [forumOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
									className: "h-5 w-5 text-emerald-600 dark:text-emerald-400",
									"aria-hidden": "true"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
									className: "h-5 w-5 text-rose-600 dark:text-rose-400",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
									className: "text-base font-extrabold text-[#0F172A] dark:text-[#F1F5F9]",
									children: [
										"حالة المنتدى الطلابي:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: forumOpen ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300",
											children: forumOpen ? "مفتوح الآن — الطلاب يمكنهم النشر والتفاعل بحرية" : "مقفل — المنتدى في وضع القراءة فقط للطلاب"
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-600 dark:text-slate-300",
								children: "يمكنك قفل المنتدى عن الطلاب فوراً بنقرة واحدة (مع السماح لإدارة المنصة بالنشر والرد) أو إخفاؤه بالكامل من الصفحة الرئيسية."
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: settingsBusy,
									onClick: () => void saveForumSettingsPatch({
										forumOpen: !forumOpen,
										forumLockReason: lockReasonDraft
									}, !forumOpen ? "تم فتح المنتدى للطلاب بنجاح وأصبح متاحاً للمشاركات والردود." : "تم قفل المنتدى عن الطلبة بنجاح (القراءة فقط)."),
									className: `inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors disabled:opacity-60 ${forumOpen ? "bg-rose-600 hover:bg-rose-700 dark:bg-rose-600 dark:hover:bg-rose-500" : "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500"}`,
									children: forumOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل المنتدى للطلاب" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح المنتدى للطلاب" })] })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: settingsBusy,
									onClick: () => void saveForumSettingsPatch({ forumRequireApproval: !forumRequireApproval }, !forumRequireApproval ? "تم تفعيل مراجعة الأسئلة قبل النشر: أي سؤال جديد للطلبة سيصل لقائمة الانتظار حتى توافق عليه الإدارة." : "تم إيقاف المراجعة المسبقة: أسئلة الطلبة ستنشر مباشرة بالمنتدى."),
									className: `inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors disabled:opacity-60 ${forumRequireApproval ? "border-amber-600 bg-amber-600 text-white hover:bg-amber-700" : "border-slate-300 bg-white text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-slate-800"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: forumRequireApproval ? "مراجعة الأسئلة: مفعّلة (تعتمد أولاً)" : "تفعيل مراجعة الأسئلة قبل النشر" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: settingsBusy,
									onClick: () => void saveForumSettingsPatch({ showForumSection: !showForumSection }, !showForumSection ? "تم إظهار قسم المنتدى في البوابة والشريط العلوي." : "تم إخفاء قسم المنتدى من الواجهة الرئيسية مؤقتاً."),
									className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0F172A] hover:bg-slate-100 disabled:opacity-60 dark:border-slate-700 dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
									children: showForumSection ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4 text-slate-600 dark:text-slate-300" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء من الرئيسية" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار بالرئيسية" })] })
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-col gap-2 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 280,
							value: lockReasonDraft,
							onChange: (e) => setLockReasonDraft(e.target.value),
							placeholder: "رسالة سبب القفل التي تظهر للطلبة (مثال: المنتدى مغلق مؤقتاً وقت الامتحان الشامل...)",
							className: "min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: settingsBusy,
							onClick: () => void saveForumSettingsPatch({ forumLockReason: lockReasonDraft }, "تم حفظ نص رسالة قفل المنتدى بنجاح."),
							className: "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حفظ الرسالة" })]
						})]
					}),
					settingsNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300",
						children: settingsNotice
					}),
					settingsError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300",
						children: settingsError
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "ابحث في الأسئلة أو المناقشات أو اسم الطالب أو المادة...",
							className: "min-h-[40px] w-full rounded-xl border border-slate-300 bg-slate-50 pr-9 pl-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						value: typeFilter,
						onChange: (e) => setTypeFilter(e.target.value),
						"aria-label": "تصفية حسب نوع السؤال",
						className: "min-h-[40px] rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "all",
								children: [
									"جميع الأنواع (",
									counts.total,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "discussion",
								children: "مناقشة عامة"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "mcq",
								children: "اختيار من متعدد"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "tf",
								children: "صح أم خطأ"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "essay",
								children: "مقالي ومسائل"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						{
							id: "all",
							label: `الكل (${counts.total})`
						},
						{
							id: "pending",
							label: `بانتظار المراجعة (${counts.pending})`,
							highlight: counts.pending > 0
						},
						{
							id: "rejected",
							label: `مرفوض (${counts.rejected})`
						},
						{
							id: "pinned",
							label: `مثبّت (${counts.pinned})`
						},
						{
							id: "unanswered",
							label: `بلا ردود (${counts.unanswered})`
						},
						{
							id: "locked",
							label: `مغلق الردود (${counts.locked})`
						},
						{
							id: "hidden",
							label: `مخفي (${counts.hidden})`
						},
						{
							id: "resolved",
							label: `تم الحل (${counts.resolved})`
						}
					].map((tab) => {
						const active = statusFilter === tab.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setStatusFilter(tab.id),
							className: `min-h-[34px] cursor-pointer rounded-lg border px-3 text-xs font-semibold transition-colors ${active ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]" : tab.highlight ? "border-amber-500/45 bg-amber-500/15 font-bold text-amber-800 hover:bg-amber-500/25 dark:text-amber-300" : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-300 dark:hover:bg-slate-800"}`,
							children: tab.label
						}, tab.id);
					})
				})]
			}),
			actionNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300",
				children: actionNotice
			}),
			actionError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-semibold text-rose-700 dark:text-rose-300",
				children: actionError
			}),
			filteredPosts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#0C1324]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: "mx-auto h-9 w-9 text-slate-400" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: "لا توجد مشاركات مطابقة لعوامل التصفية الحالية"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
						children: "عندما يضيف الطلبة أو المشرفون أسئلة ومناقشات ستظهر هنا فوراً للمتابعة والإدارة."
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredPosts.map((post) => {
					const isBusy = busyPostId === post.id;
					const isExpanded = activePostId === post.id;
					const confirmingDelete = confirmDeletePostId === post.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `rounded-2xl border bg-white p-4 transition-colors dark:bg-[#0C1324] ${post.isHidden ? "border-amber-500/40 bg-amber-50/30 dark:border-amber-500/30 dark:bg-amber-950/10" : post.isPinned ? "border-blue-500/35 dark:border-blue-500/30" : "border-slate-200 dark:border-slate-800"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-3 sm:flex-row sm:items-start",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
													children: POST_TYPE_LABELS[post.postType]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.subjectTag }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[#0F172A] dark:text-[#F1F5F9]",
													children: post.authorName
												}),
												post.authorRole === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-3.5 w-3.5" }), "إدارة المنصة"]
												}),
												post.authorGrade && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.authorGrade })] }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(post.createdAtMs) }),
												post.moderationStatus === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-extrabold text-amber-700 dark:text-amber-300",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3 w-3" }),
														" بانتظار المراجعة"
													]
												}),
												post.moderationStatus === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-extrabold text-rose-600 dark:text-rose-400",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3 w-3" }),
														" مرفوض"
													]
												}),
												post.isPinned && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-3 w-3" }),
														" مثبّت"
													]
												}),
												post.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }),
														" ردود مغلقة"
													]
												}),
												post.isHidden && post.moderationStatus !== "pending" && post.moderationStatus !== "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-300",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3 w-3" }),
														" مخفي عن الطلبة"
													]
												}),
												post.isResolved && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400",
													children: [
														"· ",
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3 w-3" }),
														" محلول"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
											className: "text-sm font-extrabold text-[#0F172A] sm:text-base dark:text-[#F1F5F9]",
											children: post.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300",
											children: post.body
										}),
										post.moderationNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "rounded-lg border border-rose-500/25 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300",
											children: ["ملاحظة المراجعة: ", post.moderationNote]
										}),
										post.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 max-w-md",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
												src: post.audioUrl,
												durationSec: post.audioDurationSec,
												label: "تسجيل صوتي مرفق من الإدارة",
												compact: true
											})
										}),
										post.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
											src: post.imageUrl,
											alt: post.title,
											className: "mt-2 max-h-44 rounded-xl border border-slate-200 object-contain dark:border-slate-700"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumAttachmentsView, {
											attachments: post.attachments,
											onZoomImage: (src) => setZoomedSrc(src)
										}),
										(post.postType === "mcq" || post.postType === "tf") && Array.isArray(post.options) && post.options.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2",
											children: post.options.map((opt, idx) => {
												const isCorrect = typeof post.correctIndex === "number" && post.correctIndex === idx;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: `flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs ${isCorrect ? "border-emerald-500/40 bg-emerald-500/10 font-bold text-emerald-800 dark:text-emerald-300" : "border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-300"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-mono text-[11px] opacity-75",
															children: [ARABIC_LETTERS[idx] ?? idx + 1, ")"]
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "flex-1",
															children: opt
														}),
														isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" })
													]
												}, `${post.id}-opt-${idx}`);
											})
										}),
										post.modelAnswer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 rounded-lg border border-blue-500/25 bg-blue-500/5 px-3 py-2 text-xs text-slate-700 dark:text-slate-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
												children: ["نموذج الحل / التوضيح:", " "]
											}), post.modelAnswer]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 flex-wrap items-center gap-1.5 sm:max-w-[300px] sm:justify-end",
									children: [
										(post.moderationStatus === "pending" || post.moderationStatus === "rejected") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleTogglePostFlag(post, {
												moderationStatus: "approved",
												moderationNote: "",
												isHidden: false
											}, `تم اعتماد ونشر "${post.title}" ليظهر لجميع الطلبة للإجابة والمناقشة.`),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-3 text-[11px] font-bold text-white hover:bg-emerald-700 disabled:opacity-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اعتماد ونشر" })]
										}),
										post.moderationStatus === "pending" && rejectingPostId !== post.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => {
												setRejectingPostId(post.id);
												setRejectNoteDraft("");
											},
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-rose-400 bg-rose-50 px-2.5 text-[11px] font-bold text-rose-700 hover:bg-rose-100 disabled:opacity-50 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رفض" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleTogglePostFlag(post, { isPinned: !post.isPinned }, post.isPinned ? "تم إلغاء تثبيت المشاركة." : "تم تثبيت المشاركة في أعلى المنتدى."),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-200 dark:hover:bg-slate-800",
											children: post.isPinned ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PinOff, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إلغاء التثبيت" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pin, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تثبيت" })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleTogglePostFlag(post, { isLocked: !post.isLocked }, post.isLocked ? "تم فتح الردود على هذا الموضوع." : "تم قفل الردود على هذا الموضوع."),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-200 dark:hover:bg-slate-800",
											children: post.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح الردود" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل الردود" })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleTogglePostFlag(post, { isHidden: !post.isHidden }, post.isHidden ? "تم إظهار المشاركة للطلاب." : "تم إخفاء المشاركة عن الطلاب."),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-200 dark:hover:bg-slate-800",
											children: post.isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء" })] })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusy,
											onClick: () => void handleTogglePostFlag(post, { isResolved: !post.isResolved }, post.isResolved ? "تمت إعادة فتح الحالة كغير محلول." : "تم وسم المشاركة بأنها محلولة."),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-200 dark:hover:bg-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: `h-3.5 w-3.5 ${post.isResolved ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.isResolved ? "إلغاء الحل" : "تم الحل" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setActivePostId((prev) => prev === post.id ? null : post.id),
											className: `inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition-colors ${isExpanded ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "border border-[#1D4ED8]/35 bg-[#1D4ED8]/10 text-[#1D4ED8] hover:bg-[#1D4ED8]/15 dark:border-[#60A5FA]/35 dark:bg-[#2563EB]/20 dark:text-[#60A5FA]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"الردود (",
												post.replyCount,
												")"
											] })]
										}),
										confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: isBusy,
												onClick: () => void handleDeletePost(post),
												className: "min-h-[32px] cursor-pointer rounded-lg bg-rose-600 px-2.5 text-[11px] font-bold text-white hover:bg-rose-700",
												children: "تأكيد الحذف"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeletePostId(null),
												className: "min-h-[32px] cursor-pointer rounded-lg border border-slate-300 px-2 text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-300",
												children: "إلغاء"
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setConfirmDeletePostId(post.id),
											className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border border-rose-300 px-2.5 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/35 dark:text-rose-300 dark:hover:bg-rose-500/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف" })]
										})
									]
								})]
							}),
							rejectingPostId === post.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-col gap-2 rounded-xl border border-rose-500/30 bg-rose-50/70 p-3 sm:flex-row sm:items-center dark:bg-rose-950/20",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									maxLength: 300,
									value: rejectNoteDraft,
									onChange: (e) => setRejectNoteDraft(e.target.value),
									placeholder: "سبب الرفض أو ملاحظة للطالب (اختياري)...",
									className: "min-h-[36px] flex-1 rounded-lg border border-rose-300 bg-white px-3 text-xs text-[#0F172A] focus:outline-none dark:border-rose-500/35 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => void handleTogglePostFlag(post, {
											moderationStatus: "rejected",
											moderationNote: rejectNoteDraft.trim().slice(0, 300),
											isHidden: true
										}, `تم رفض وإخفاء "${post.title}".`),
										className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 text-[11px] font-bold text-white hover:bg-rose-700",
										children: "تأكيد الرفض"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setRejectingPostId(null),
										className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300",
										children: "إلغاء"
									})]
								})]
							}),
							isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-3 border-t border-slate-200 pt-4 dark:border-slate-800",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
										className: "text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
										children: [
											"الردود والتعليقات (",
											replies.length,
											")"
										]
									}),
									loadingReplies ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: "جارٍ تحميل الردود..."
									}) : replies.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
										children: "لا توجد ردود على هذه المشاركة بعد."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-2",
										children: replies.map((reply) => {
											const isAccepted = post.acceptedReplyId === reply.id;
											const rBusy = busyReplyId === reply.id;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `rounded-xl border p-3 ${reply.isHidden ? "border-amber-500/40 bg-amber-50/40 dark:border-amber-500/30 dark:bg-amber-950/10" : isAccepted ? "border-emerald-500/40 bg-emerald-50/50 dark:border-emerald-500/35 dark:bg-emerald-950/15" : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#090E1A]"}`,
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
																	children: reply.authorName
																}),
																reply.authorRole === "staff" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-emerald-700 dark:text-emerald-400",
																	children: "· رد رسمي من الإدارة"
																}),
																isAccepted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300",
																	children: [
																		"· ",
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3.5 w-3.5" }),
																		" حل معتمد"
																	]
																}),
																reply.isHidden && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "font-bold text-amber-700 dark:text-amber-300",
																	children: "· مخفي عن الطلبة"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	"aria-hidden": "true",
																	children: "·"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatDateTime(reply.createdAtMs) })
															]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-center gap-1.5",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	disabled: isBusy,
																	onClick: () => void handleTogglePostFlag(post, {
																		isResolved: !isAccepted,
																		acceptedReplyId: isAccepted ? "" : reply.id
																	}, isAccepted ? "تم إلغاء اعتماد الرد كحل." : "تم اعتماد هذا الرد كأفضل حل!"),
																	className: "inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Award, { className: "h-3 w-3 text-emerald-600 dark:text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAccepted ? "إلغاء الاعتماد" : "اعتماد كحل" })]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	disabled: rBusy,
																	onClick: () => void handleToggleReplyHidden(post.id, reply),
																	className: "inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200",
																	children: [reply.isHidden ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-3 w-3 text-emerald-600" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-3 w-3 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: reply.isHidden ? "إظهار" : "إخفاء" })]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	disabled: rBusy,
																	onClick: () => void handleDeleteReply(post, reply.id),
																	className: "inline-flex cursor-pointer items-center gap-1 rounded-md border border-rose-300 bg-white px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/35 dark:bg-[#111827] dark:text-rose-300",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف" })]
																})
															]
														})]
													}),
													reply.body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1.5 whitespace-pre-line text-xs leading-relaxed text-slate-700 dark:text-slate-300",
														children: reply.body
													}),
													reply.audioUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-2 max-w-md",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
															src: reply.audioUrl,
															durationSec: reply.audioDurationSec,
															label: "تسجيل صوتي رسمي",
															compact: true
														})
													}),
													reply.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
														src: reply.imageUrl,
														alt: "مرفق الرد",
														className: "mt-2 max-h-40 rounded-lg border border-slate-200 object-contain dark:border-slate-700"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumAttachmentsView, {
														attachments: reply.attachments,
														onZoomImage: (src) => setZoomedSrc(src)
													})
												]
											}, reply.id);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: (e) => void handleSendStaffReply(e, post),
										onDragOver: (e) => {
											e.preventDefault();
											e.stopPropagation();
											if (!draggingReplyFiles) setDraggingReplyFiles(true);
										},
										onDragLeave: (e) => {
											e.preventDefault();
											e.stopPropagation();
											setDraggingReplyFiles(false);
										},
										onDrop: handleDropStaffReplyFiles,
										className: `space-y-2.5 rounded-xl p-1 transition-colors ${draggingReplyFiles ? "bg-blue-50/80 ring-2 ring-[#1D4ED8]/40 dark:bg-blue-950/30" : ""}`,
										children: [
											replyAttachments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5",
												children: replyAttachments.map((att, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex max-w-[210px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] dark:border-slate-700 dark:bg-[#090E1A]",
													children: [
														att.isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate font-medium",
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
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
														})
													]
												}, att.attachmentId))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderControl, {
												value: replyAudio,
												onChange: setReplyAudio,
												disabled: sendingReply,
												compact: true,
												title: "إرفاق شرح صوتي معالج للطلبة (للمشرفين فقط)"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-col gap-2 sm:flex-row",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														title: "إرفاق صور أو ملفات في الرد الرسمي",
														"aria-label": "إرفاق صور أو ملفات",
														className: `relative inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-200 ${uploadingReplyFiles || replyAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-60" : "cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"}`,
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															multiple: true,
															disabled: uploadingReplyFiles || replyAttachments.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
															accept: "image/*,.png,.jpg,.jpeg,.jfif,.webp,.gif,.avif,.bmp,.heic,.heif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip,.rar,image/png,image/jpeg,image/webp,image/gif,image/avif,application/pdf,text/plain,text/csv",
															onChange: handleStaffFileChange,
															className: "sr-only"
														}), uploadingReplyFiles ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#1D4ED8]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, {
															className: "h-4 w-4",
															"aria-hidden": "true"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														maxLength: 2500,
														value: replyDraft,
														onChange: (e) => setReplyDraft(e.target.value),
														onPaste: handlePasteStaffReplyFiles,
														placeholder: draggingReplyFiles ? "أفلت الصور أو الملفات هنا..." : "أضف رداً رسمياً (نصياً أو مرفق صور/ملفات أو صوتياً — يظهر فوراً)...",
														className: "min-h-[40px] flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "submit",
														disabled: sendingReply || uploadingReplyFiles || !replyDraft.trim() && !replyAudio && replyAttachments.length === 0,
														className: "inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: sendingReply ? "جارٍ النشر..." : "إرسال رد رسمي" })]
													})
												]
											})
										]
									})
								]
							})
						]
					}, post.id);
				})
			}),
			zoomedSrc && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setZoomedSrc(null),
				className: "fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-xs",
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
						alt: "معاينة الصورة",
						className: "max-h-[85dvh] w-auto object-contain"
					})]
				})
			})
		]
	});
}
// src/components/InteractiveQuestionsBuilder.tsx
function ImageDropSlot({ label, value, isBusy, anyBusy, progressText, onUploadFile, onChangeUrl, onZoom, accent = "gold" }) {
	const [showUrlInput, setShowUrlInput] = (0, import_react.useState)(false);
	const [urlDraft, setUrlDraft] = (0, import_react.useState)("");
	const [urlError, setUrlError] = (0, import_react.useState)(null);
	const [dragOver, setDragOver] = (0, import_react.useState)(false);
	const handleFileInput = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (file) onUploadFile(file);
	};
	const handlePaste = (e) => {
		const items = e.clipboardData?.items;
		if (!items) return;
		for (const item of items) if (item.kind === "file" && item.type.startsWith("image/")) {
			const blob = item.getAsFile();
			if (blob) {
				e.preventDefault();
				onUploadFile(blob);
				return;
			}
		}
	};
	const handleDrop = (e) => {
		e.preventDefault();
		setDragOver(false);
		const file = e.dataTransfer?.files?.[0];
		if (file) onUploadFile(file);
	};
	const applyExternalUrl = () => {
		const normalized = normalizeExternalImageUrl(urlDraft);
		if (normalized) {
			onChangeUrl(normalized);
			setUrlDraft("");
			setUrlError(null);
			setShowUrlInput(false);
		} else setUrlError("رابط الصورة غير صالح أو غير آمن. استخدم رابط https:// أو Google Drive أو صورة PNG/JPG/WEBP.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		tabIndex: 0,
		onPaste: handlePaste,
		onDragOver: (e) => {
			e.preventDefault();
			setDragOver(true);
		},
		onDragLeave: () => setDragOver(false),
		onDrop: handleDrop,
		className: `rounded-lg border border-dashed p-3 transition-colors focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 dark:focus:ring-[#60A5FA]/35 ${dragOver ? "border-[#1D4ED8] bg-[#1D4ED8]/5 dark:border-[#60A5FA] dark:bg-[#2563EB]/10" : "border-slate-300 bg-white dark:border-slate-700 dark:bg-[#111827]"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-[11px] font-semibold text-slate-600 dark:text-slate-400",
					children: [label, " (اسحب صورة أو الصق بـ Ctrl+V)"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onChangeUrl(""),
							className: "inline-flex cursor-pointer items-center gap-1 rounded border border-rose-300 px-2 py-1 text-[11px] text-rose-600 dark:border-rose-500/30 dark:text-rose-400",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowUrlInput((s) => !s),
							className: "inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رابط صورة" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: `inline-flex min-h-[30px] cursor-pointer items-center gap-1.5 rounded px-2.5 py-1 text-[11px] font-bold ${accent === "emerald" ? "bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/20 dark:bg-emerald-500/15 dark:text-emerald-400" : "bg-[#1D4ED8]/10 text-[#1D4ED8] hover:bg-[#1D4ED8]/20 dark:bg-[#2563EB]/20 dark:text-[#60A5FA] dark:hover:bg-[#2563EB]/30"}`,
							children: [
								isBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusy ? progressText || "جارٍ الرفع..." : value ? "تغيير الصورة" : "رفع صورة" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*",
									disabled: anyBusy,
									onChange: handleFileInput,
									className: "sr-only"
								})
							]
						})
					]
				})]
			}),
			showUrlInput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-2 space-y-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "url",
						dir: "ltr",
						value: urlDraft,
						onChange: (e) => {
							setUrlDraft(e.target.value);
							if (urlError) setUrlError(null);
						},
						placeholder: "https://... (أو رابط مشاركة Google Drive)",
						className: "min-h-[32px] flex-1 rounded border border-slate-300 bg-slate-50 px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: applyExternalUrl,
						className: "cursor-pointer rounded bg-[#1D4ED8] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
						children: "إضافة الرابط"
					})]
				}), urlError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] font-medium text-rose-600 dark:text-rose-400",
					children: urlError
				})]
			}),
			value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2.5 flex items-center gap-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: value,
					alt: label,
					variant: "diagram",
					onClick: () => onZoom(value),
					className: "max-h-44 cursor-zoom-in rounded-lg border border-slate-200 object-contain dark:border-slate-700"
				})
			})
		]
	});
}
function InteractiveQuestionsBuilder({ questions, onChange, staffUid, units = [], idPrefix = "iq", onUploadingChange, onSyncTotalMarks }) {
	const [expandedIdx, setExpandedIdx] = (0, import_react.useState)(questions.length > 0 ? 0 : null);
	const prevLenRef = (0, import_react.useRef)(questions.length);
	const [uploadingKey, setUploadingKey] = (0, import_react.useState)(null);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(null);
	const [uploadError, setUploadError] = (0, import_react.useState)(null);
	const [zoomedImg, setZoomedImg] = (0, import_react.useState)(null);
	const [showBulkModal, setShowBulkModal] = (0, import_react.useState)(false);
	const [bulkText, setBulkText] = (0, import_react.useState)("");
	const [bulkErrors, setBulkErrors] = (0, import_react.useState)([]);
	const [optUrlKey, setOptUrlKey] = (0, import_react.useState)(null);
	const [optUrlDraft, setOptUrlDraft] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (prevLenRef.current === 0 && questions.length > 0 && expandedIdx === null) setExpandedIdx(0);
		prevLenRef.current = questions.length;
	}, [questions.length, expandedIdx]);
	(0, import_react.useEffect)(() => {
		onUploadingChange?.(uploadingKey !== null);
	}, [uploadingKey, onUploadingChange]);
	const stats = (0, import_react.useMemo)(() => {
		let mcq = 0;
		let tf = 0;
		let essay = 0;
		let totalPoints = 0;
		for (const q of questions) {
			if (q.type === "mcq") mcq += 1;
			else if (q.type === "tf") tf += 1;
			else essay += 1;
			totalPoints += Number(q.points) || 0;
		}
		return {
			mcq,
			tf,
			essay,
			totalPoints: Number(totalPoints.toFixed(2))
		};
	}, [questions]);
	const handleAddQuestion = (type) => {
		const newQuestion = {
			id: `${idPrefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			unitIndex: 1,
			unitLabel: units[0] || "القسم الأول",
			type,
			prompt: "",
			promptImageUrl: "",
			options: type === "tf" ? ["صح", "خطأ"] : type === "mcq" ? [
				"",
				"",
				"",
				""
			] : void 0,
			correctIndex: type === "essay" ? void 0 : 0,
			explanation: "",
			explanationImageUrl: "",
			points: type === "essay" ? 2 : 1
		};
		const next = [...questions, newQuestion];
		onChange(next);
		setExpandedIdx(next.length - 1);
	};
	const handleDuplicateQuestion = (idx) => {
		const src = questions[idx];
		if (!src) return;
		const copy = {
			...src,
			id: `${idPrefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
			options: src.options ? [...src.options] : void 0,
			optionImageUrls: src.optionImageUrls ? [...src.optionImageUrls] : void 0
		};
		onChange([
			...questions.slice(0, idx + 1),
			copy,
			...questions.slice(idx + 1)
		]);
		setExpandedIdx(idx + 1);
	};
	const updateQuestion = (idx, patch) => {
		onChange(questions.map((q, i) => i === idx ? {
			...q,
			...patch
		} : q));
	};
	const removeQuestion = (idx) => {
		onChange(questions.filter((_, i) => i !== idx));
		if (expandedIdx === idx) setExpandedIdx(null);
		else if (expandedIdx !== null && expandedIdx > idx) setExpandedIdx(expandedIdx - 1);
	};
	const moveQuestion = (idx, delta) => {
		const target = idx + delta;
		if (target < 0 || target >= questions.length) return;
		const next = [...questions];
		[next[idx], next[target]] = [next[target], next[idx]];
		onChange(next);
		if (expandedIdx === idx) setExpandedIdx(target);
		else if (expandedIdx === target) setExpandedIdx(idx);
	};
	const uploadBlobForField = async (file, key, applyAsset) => {
		setUploadingKey(key);
		setUploadError(null);
		setUploadProgress("جارٍ قراءة ورفع الصورة...");
		try {
			applyAsset(await uploadImageAssetUnlimited({
				file,
				ownerUid: staffUid,
				visibility: "public",
				onProgress: (done, total) => {
					setUploadProgress(`رفع الأجزاء (${done}/${total})...`);
				}
			}));
		} catch (err) {
			setUploadError(err instanceof Error ? err.message : "فشل رفع الصورة.");
		} finally {
			setUploadingKey(null);
			setUploadProgress(null);
		}
	};
	const handleBulkImport = () => {
		const parsed = parseBulkQuestionsText(bulkText, units[0] || "القسم الأول");
		setBulkErrors(parsed.errors);
		if (parsed.questions.length === 0) return;
		onChange([...questions, ...parsed.questions]);
		setExpandedIdx(questions.length);
		if (parsed.errors.length === 0) {
			setBulkText("");
			setShowBulkModal(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
					className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [
						"محرر الأسئلة التفاعلي (",
						questions.length,
						" سؤالاً ·",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-[#1D4ED8] dark:text-[#60A5FA]",
							children: stats.totalPoints
						}),
						" ",
						"درجة)"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
					children: [
						"اختياري: ",
						stats.mcq,
						" · صح/خطأ: ",
						stats.tf,
						" · مقالي: ",
						stats.essay,
						" — يمكنك رفع الصور أو لصقها بـ Ctrl+V لكل سؤال وخيار."
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-1.5",
					children: [
						onSyncTotalMarks && questions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => onSyncTotalMarks(Math.max(1, Math.round(stats.totalPoints))),
							className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								"مطابقة الدرجة (",
								Math.round(stats.totalPoints),
								")"
							] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setBulkErrors([]);
								setShowBulkModal((s) => !s);
							},
							className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استيراد جماعي" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleAddQuestion("mcq"),
							className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+ اختياري" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleAddQuestion("tf"),
							className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+ صح/خطأ" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => handleAddQuestion("essay"),
							className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "+ مقالي" })]
						})
					]
				})]
			}),
			showBulkModal && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-xl border border-blue-200 bg-slate-50 p-4 dark:border-blue-500/30 dark:bg-[#090E1A]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
							className: "flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استيراد عدة أسئلة مرة واحدة (نص منسق أو JSON)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setBulkText(`س: ما وحدة قياس الضغط في النظام الدولي؟\nأ) باسكال *\nب) نيوتن\nج) جول\nد) وات\nالشرح: الضغط يساوي القوة العمودية مقسومة على المساحة.\nالدرجة: 2\n\n---\n\nس: اشرح العلاقة بين كثافة السائل والعمق على الضغط.\nنوع: مقالي\nالدرجة: 3`),
							className: "cursor-pointer text-[11px] font-bold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
							children: "إدراج مثال جاهز"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 6,
						dir: "auto",
						value: bulkText,
						onChange: (e) => setBulkText(e.target.value),
						placeholder: "الصق الأسئلة هنا مفصولة بسطر فارغ أو --- (ضع * بجانب الإجابة الصحيحة)...",
						className: "w-full rounded-lg border border-slate-300 bg-white p-2.5 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
					}),
					bulkErrors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1 rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5 text-[11px] text-rose-700 dark:text-rose-300",
						children: bulkErrors.map((err, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["• ", err] }, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex justify-end gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowBulkModal(false),
							className: "cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
							children: "إغلاق"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: handleBulkImport,
							className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
							children: "استيراد وإضافة للامتحان"
						})]
					})
				]
			}),
			uploadError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-700 dark:text-rose-300",
				children: uploadError
			}),
			questions.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-xs text-slate-500 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-400",
				children: "لا توجد أسئلة بعد. اضغط على أحد الأزرار أعلاه لإضافة سؤال اختياري أو صح/خطأ أو مقالي، أو استخدم «استيراد جماعي»."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-[520px] space-y-2.5 overflow-y-auto pr-1",
				children: questions.map((q, idx) => {
					const isOpen = expandedIdx === idx;
					const typeLabel = q.type === "mcq" ? "اختياري" : q.type === "tf" ? "صح/خطأ" : "مقالي";
					const hasAnyImg = Boolean(q.promptImageUrl) || Boolean(q.explanationImageUrl) || Boolean(q.optionImageUrls?.some(Boolean));
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 px-3.5 py-2.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setExpandedIdx(isOpen ? null : idx),
								className: "flex flex-1 cursor-pointer items-center gap-2 text-right text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-[#1D4ED8] dark:text-[#60A5FA]",
										children: ["#", idx + 1]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
										children: [
											"[",
											typeLabel,
											" · ",
											q.points,
											" د",
											hasAnyImg ? " · مصور" : "",
											"]"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "line-clamp-1 flex-1",
										dir: "auto",
										children: q.prompt || (q.promptImageUrl ? "سؤال بصورة توضيحية" : "سؤال جديد...")
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleDuplicateQuestion(idx),
										title: "تكرار السؤال",
										"aria-label": "تكرار السؤال",
										className: "cursor-pointer rounded p-1 text-slate-500 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: idx === 0,
										onClick: () => moveQuestion(idx, -1),
										"aria-label": "نقل لأعلى",
										className: "cursor-pointer rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: idx === questions.length - 1,
										onClick: () => moveQuestion(idx, 1),
										"aria-label": "نقل لأسفل",
										className: "cursor-pointer rounded p-1 text-slate-500 hover:bg-slate-200 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => removeQuestion(idx),
										"aria-label": "حذف السؤال",
										className: "cursor-pointer rounded p-1 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setExpandedIdx(isOpen ? null : idx),
										"aria-label": "تبديل عرض السؤال",
										className: "cursor-pointer rounded p-1 text-slate-500 dark:text-slate-400",
										children: isOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
									})
								]
							})]
						}), isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3 border-t border-slate-200 p-3.5 dark:border-slate-800",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-2 sm:grid-cols-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "نوع السؤال"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: q.type,
											onChange: (e) => {
												const nextType = e.target.value;
												updateQuestion(idx, {
													type: nextType,
													options: nextType === "tf" ? ["صح", "خطأ"] : nextType === "mcq" ? q.options && q.options.length >= 2 ? q.options : [
														"",
														"",
														"",
														""
													] : void 0,
													optionImageUrls: nextType === "mcq" ? q.optionImageUrls : void 0,
													correctIndex: nextType === "essay" ? void 0 : 0
												});
											},
											className: "min-h-[36px] w-full rounded border border-slate-300 bg-white px-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "mcq",
													children: "اختيار من متعدد"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "tf",
													children: "صح وخطأ"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "essay",
													children: "مقالي"
												})
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "القسم / الدرس"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "text",
											value: q.unitLabel,
											onChange: (e) => updateQuestion(idx, { unitLabel: e.target.value }),
											placeholder: "القسم الأول",
											className: "min-h-[36px] w-full rounded border border-slate-300 bg-white px-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "الدرجة"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: .5,
											max: 100,
											step: .5,
											value: q.points,
											onChange: (e) => updateQuestion(idx, { points: Number(e.target.value) || 1 }),
											className: "min-h-[36px] w-full rounded border border-slate-300 bg-white px-2 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
									children: "نص السؤال"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									rows: 2,
									dir: "auto",
									value: q.prompt,
									onChange: (e) => updateQuestion(idx, { prompt: e.target.value }),
									placeholder: "اكتب السؤال هنا (أو ارفع صورة توضيحية أدناه)...",
									className: "w-full rounded border border-slate-300 bg-white p-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageDropSlot, {
									label: "صورة السؤال (اختياري — بدون حد للحجم)",
									value: q.promptImageUrl,
									uploadKey: `${idx}-promptImageUrl`,
									isBusy: uploadingKey === `${idx}-promptImageUrl`,
									anyBusy: uploadingKey !== null,
									progressText: uploadProgress,
									onUploadFile: (file) => void uploadBlobForField(file, `${idx}-promptImageUrl`, (assetRef) => updateQuestion(idx, { promptImageUrl: assetRef })),
									onChangeUrl: (nextUrl) => updateQuestion(idx, { promptImageUrl: nextUrl }),
									onZoom: (url) => setZoomedImg(url)
								}),
								q.type !== "essay" && q.options && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: "الاختيارات (اختر الإجابة الصحيحة — يدعم نصاً أو صورة لكل خيار)"
										}), q.type === "mcq" && q.options.length < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => updateQuestion(idx, {
												options: [...q.options ?? [], ""],
												optionImageUrls: q.optionImageUrls ? [...q.optionImageUrls, ""] : void 0
											}),
											className: "cursor-pointer text-[11px] font-bold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
											children: "+ إضافة خيار"
										})]
									}), q.options.map((opt, optIdx) => {
										const optImg = q.optionImageUrls?.[optIdx] ?? "";
										const optUploadKey = `${idx}-optImg-${optIdx}`;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5 rounded-lg border border-slate-200 bg-white p-2 dark:border-slate-800 dark:bg-[#111827]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "radio",
															name: `${idPrefix}-correct-${q.id}`,
															checked: q.correctIndex === optIdx,
															onChange: () => updateQuestion(idx, { correctIndex: optIdx }),
															className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "text",
															dir: "auto",
															value: opt,
															placeholder: q.type === "mcq" ? `اكتب الخيار ${optIdx + 1}...` : void 0,
															onChange: (e) => {
																const nextOpts = [...q.options ?? []];
																nextOpts[optIdx] = e.target.value;
																updateQuestion(idx, { options: nextOpts });
															},
															className: "min-h-[34px] flex-1 rounded border border-slate-300 bg-slate-50 px-2.5 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
														}),
														q.type === "mcq" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															title: "إضافة رابط صورة للخيار",
															onClick: () => {
																setOptUrlKey((prev) => prev === optUploadKey ? null : optUploadKey);
																setOptUrlDraft("");
															},
															className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "hidden sm:inline",
																children: "رابط"
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
															title: "رفع صورة للخيار",
															className: "inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded border border-slate-300 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
															children: [
																uploadingKey === optUploadKey ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5" }),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "hidden sm:inline",
																	children: "صورة"
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "file",
																	accept: "image/*",
																	disabled: uploadingKey !== null,
																	onChange: (e) => {
																		const file = e.target.files?.[0];
																		e.target.value = "";
																		if (!file) return;
																		uploadBlobForField(file, optUploadKey, (assetRef) => {
																			const nextImgs = Array.from({ length: q.options?.length ?? 4 }, (_, k) => q.optionImageUrls?.[k] ?? "");
																			nextImgs[optIdx] = assetRef;
																			updateQuestion(idx, { optionImageUrls: nextImgs });
																		});
																	},
																	className: "sr-only"
																})
															]
														})] }),
														q.type === "mcq" && (q.options?.length ?? 0) > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																const nextOpts = (q.options ?? []).filter((_, i) => i !== optIdx);
																const nextImgs = q.optionImageUrls ? q.optionImageUrls.filter((_, i) => i !== optIdx) : void 0;
																updateQuestion(idx, {
																	options: nextOpts,
																	optionImageUrls: nextImgs,
																	correctIndex: Math.min(q.correctIndex ?? 0, nextOpts.length - 1)
																});
															},
															"aria-label": "حذف الخيار",
															className: "cursor-pointer p-1 text-rose-500",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
														})
													]
												}),
												optUrlKey === optUploadKey && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap gap-1.5 pr-6",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "url",
														dir: "ltr",
														value: optUrlDraft,
														onChange: (e) => setOptUrlDraft(e.target.value),
														placeholder: "https://... أو رابط Google Drive",
														className: "min-h-[30px] flex-1 rounded border border-slate-300 bg-slate-50 px-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															const normalized = normalizeExternalImageUrl(optUrlDraft);
															if (normalized) {
																const nextImgs = Array.from({ length: q.options?.length ?? 4 }, (_, k) => q.optionImageUrls?.[k] ?? "");
																nextImgs[optIdx] = normalized;
																updateQuestion(idx, { optionImageUrls: nextImgs });
																setOptUrlDraft("");
																setOptUrlKey(null);
																setUploadError(null);
															} else setUploadError("رابط صورة الخيار غير صالح أو غير آمن. استخدم رابط https:// أو Google Drive أو صورة PNG/JPG/WEBP.");
														},
														className: "cursor-pointer rounded bg-[#1D4ED8] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
														children: "إضافة"
													})]
												}),
												optImg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-2 pr-6",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
														src: optImg,
														alt: `صورة الخيار ${optIdx + 1}`,
														variant: "diagram",
														onClick: () => setZoomedImg(optImg),
														className: "max-h-24 cursor-zoom-in rounded border border-slate-200 object-contain dark:border-slate-700"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => {
															const nextImgs = [...q.optionImageUrls ?? []];
															nextImgs[optIdx] = "";
															updateQuestion(idx, { optionImageUrls: nextImgs });
														},
														className: "cursor-pointer text-[11px] font-semibold text-rose-600 hover:underline dark:text-rose-400",
														children: "حذف صورة الخيار"
													})]
												})
											]
										}, optIdx);
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									className: "mb-1 block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
									children: "تلميح مساعد للطالب أثناء الحل (اختياري)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									dir: "auto",
									maxLength: 400,
									value: q.hint ?? "",
									onChange: (e) => updateQuestion(idx, { hint: e.target.value }),
									placeholder: "مثال: تذكر تحويل المساحة من سم² إلى م² قبل التعويض...",
									className: "min-h-[34px] w-full rounded border border-slate-300 bg-white px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											className: "block text-[11px] font-semibold text-slate-500 dark:text-slate-400",
											children: q.type === "essay" ? "ملاحظات التصحيح / الإجابة الاسترشادية للمعلم (اختياري — تصحيح المقالي يدوي بالمراجعة)" : "تفسير الإجابة الصحيحة"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											rows: 2,
											dir: "auto",
											value: q.explanation,
											onChange: (e) => updateQuestion(idx, { explanation: e.target.value }),
											placeholder: q.type === "essay" ? "اكتب معيار التصحيح للمعلم أو اتركه فارغاً..." : "اكتب نموذج الإجابة أو التفسير...",
											className: "w-full rounded border border-slate-300 bg-white p-2 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageDropSlot, {
											label: "صورة الإجابة النموذجية / الحل (اختياري — بدون حد للحجم)",
											value: q.explanationImageUrl,
											uploadKey: `${idx}-explanationImageUrl`,
											isBusy: uploadingKey === `${idx}-explanationImageUrl`,
											anyBusy: uploadingKey !== null,
											progressText: uploadProgress,
											accent: "emerald",
											onUploadFile: (file) => void uploadBlobForField(file, `${idx}-explanationImageUrl`, (assetRef) => updateQuestion(idx, { explanationImageUrl: assetRef })),
											onChangeUrl: (nextUrl) => updateQuestion(idx, { explanationImageUrl: nextUrl }),
											onZoom: (url) => setZoomedImg(url)
										})
									]
								})
							]
						})]
					}, q.id);
				})
			}),
			zoomedImg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setZoomedImg(null),
				className: "fixed inset-0 z-[90] flex cursor-zoom-out items-center justify-center bg-black/85 p-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
					src: zoomedImg,
					alt: "معاينة الصورة",
					variant: "diagram",
					className: "max-h-[90dvh] max-w-[92vw] rounded-xl object-contain"
				})
			})
		]
	});
}
// src/components/PortalControlSettingsTab.tsx
var PLATFORM_LABELS = {
	website: "الموقع الشخصي / عام",
	youtube: "قناة يوتيوب",
	telegram: "تليجرام",
	whatsapp: "واتساب",
	facebook: "فيسبوك",
	instagram: "إنستجرام",
	x: "إكس (تويتر)",
	tiktok: "تيك توك",
	linkedin: "لينكدإن",
	other: "رابط آخر"
};
function PortalControlSettingsTab({ settings, staffUid }) {
	const [form, setForm] = (0, import_react.useState)(settings);
	const [isDirty, setIsDirty] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [newLinkLabel, setNewLinkLabel] = (0, import_react.useState)("");
	const [newLinkUrl, setNewLinkUrl] = (0, import_react.useState)("");
	const [newLinkPlatform, setNewLinkPlatform] = (0, import_react.useState)("auto");
	const [linkDraftError, setLinkDraftError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!isDirty) setForm(settings);
	}, [settings, isDirty]);
	const updateForm = (updater) => {
		setIsDirty(true);
		setForm(updater);
	};
	const handleAddPersonalLink = () => {
		setLinkDraftError(null);
		const label = newLinkLabel.trim().slice(0, 80);
		const rawUrl = newLinkUrl.trim();
		const withProtocol = rawUrl && !/^https?:\/\//i.test(rawUrl) ? `https://${rawUrl}` : rawUrl;
		const safeUrl = sanitizeExternalUrl(withProtocol);
		if (label.length < 1) {
			setLinkDraftError("اكتب اسم الرابط أولاً (مثال: قناتي على يوتيوب أو جروب التليجرام).");
			return;
		}
		if (!safeUrl) {
			setLinkDraftError("أدخل رابطاً صحيحاً يبدأ بـ https:// أو اسم نطاق صالح.");
			return;
		}
		if ((form.personalLinks ?? []).length >= 16) {
			setLinkDraftError("الحد الأقصى للروابط الشخصية هو 16 رابطاً.");
			return;
		}
		const platform = newLinkPlatform === "auto" ? detectPortalLinkPlatform(safeUrl) : newLinkPlatform;
		const newItem = {
			id: generateValidPortalLinkId(),
			label,
			url: safeUrl,
			platform
		};
		updateForm((prev) => ({
			...prev,
			personalLinks: [...prev.personalLinks ?? [], newItem]
		}));
		setNewLinkLabel("");
		setNewLinkUrl("");
		setNewLinkPlatform("auto");
		setNotice("تمت إضافة الرابط لقائمة المسودة — اضغط «حفظ كافة إعدادات المنصة» لنشره للطلاب.");
	};
	const handleMovePersonalLink = (index, direction) => {
		const current = [...form.personalLinks ?? []];
		const targetIndex = index + direction;
		if (targetIndex < 0 || targetIndex >= current.length) return;
		const [moved] = current.splice(index, 1);
		current.splice(targetIndex, 0, moved);
		updateForm((prev) => ({
			...prev,
			personalLinks: current
		}));
	};
	const handleRemovePersonalLink = (id) => {
		updateForm((prev) => ({
			...prev,
			personalLinks: (prev.personalLinks ?? []).filter((item) => item.id !== id)
		}));
	};
	const handleSave = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validatePortalSettingsInput(form);
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setBusy(true);
		try {
			await setDoc(doc(db, "portal_settings", "main"), {
				...validated.sanitized,
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setIsDirty(false);
			setNotice("تم حفظ جميع إعدادات التحكم والأمان والروابط في المنصة بنجاح.");
		} catch (error) {
			setErrors([error instanceof Error ? error.message : String(error)]);
		} finally {
			setBusy(false);
		}
	};
	const handleResetDefaults = () => {
		setIsDirty(true);
		setForm({ ...DEFAULT_PORTAL_SETTINGS });
		setNotice(null);
		setErrors([]);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: handleSave,
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "mb-4 flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الهوية والنصوص الرئيسية للمنصة" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "اسم المنصة في الشريط العلوي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 120,
							value: form.siteTitle,
							onChange: (e) => updateForm((p) => ({
								...p,
								siteTitle: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "شعار الترحيب العلوي (Kicker)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 160,
							value: form.heroKicker,
							onChange: (e) => updateForm((p) => ({
								...p,
								heroKicker: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "العنوان الرئيسي في الواجهة"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 200,
								value: form.heroTitle,
								onChange: (e) => updateForm((p) => ({
									...p,
									heroTitle: e.target.value
								})),
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "الوصف أسفل العنوان الرئيسي"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								rows: 2,
								maxLength: 600,
								value: form.heroSubtitle,
								onChange: (e) => updateForm((p) => ({
									...p,
									heroSubtitle: e.target.value
								})),
								className: "w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "نص التوقيع في الفوتر"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 240,
							value: form.footerAttribution,
							onChange: (e) => updateForm((p) => ({
								...p,
								footerAttribution: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "رقم الدعم الفني / واتساب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							dir: "ltr",
							maxLength: 40,
							value: form.supportPhone,
							onChange: (e) => updateForm((p) => ({
								...p,
								supportPhone: e.target.value
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				id: "admin-personal-links-panel",
				className: "rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الروابط الخاصة بي (أسفل الموقع)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-slate-500 dark:text-slate-400",
							children: "أضف روابطك الشخصية (قناة يوتيوب، تليجرام، فيسبوك، موقعك) لتظهر في قسم «الروابط الخاصة بي» أسفل المنصة."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400",
							children: [(form.personalLinks ?? []).length, " / 16 رابطاً"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200 bg-white p-3.5 sm:grid-cols-12 dark:border-slate-800 dark:bg-[#111827]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "new-personal-link-label",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
									children: "اسم الرابط"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "new-personal-link-label",
									type: "text",
									maxLength: 80,
									value: newLinkLabel,
									onChange: (e) => {
										setNewLinkLabel(e.target.value);
										setLinkDraftError(null);
									},
									placeholder: "مثال: قناتي على يوتيوب",
									className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "new-personal-link-url",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
									children: "عنوان الرابط (URL)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "new-personal-link-url",
									type: "url",
									dir: "ltr",
									maxLength: 500,
									value: newLinkUrl,
									onChange: (e) => {
										setNewLinkUrl(e.target.value);
										setLinkDraftError(null);
									},
									placeholder: "https://t.me/username",
									className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "new-personal-link-platform",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
									children: "المنصة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id: "new-personal-link-platform",
									value: newLinkPlatform,
									onChange: (e) => setNewLinkPlatform(e.target.value),
									className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "auto",
										children: "تعرّف تلقائي"
									}), Object.keys(PLATFORM_LABELS).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: key,
										children: PLATFORM_LABELS[key]
									}, key))]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-end sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: handleAddPersonalLink,
									className: "inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إضافة رابط" })]
								})
							}),
							linkDraftError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-medium text-rose-600 sm:col-span-12 dark:text-rose-400",
								children: linkDraftError
							})
						]
					}),
					(form.personalLinks ?? []).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 space-y-2",
						children: (form.personalLinks ?? []).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-[#111827]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/60 dark:text-[#60A5FA]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: item.label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-[11px] font-medium text-slate-500 dark:text-slate-400",
											children: ["· ", PLATFORM_LABELS[item.platform]]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: item.url,
										target: "_blank",
										rel: "noopener noreferrer",
										dir: "ltr",
										className: "inline-flex max-w-xs items-center gap-1 truncate font-mono text-[11px] text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate",
											children: item.url
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
											className: "h-3 w-3 shrink-0",
											"aria-hidden": "true"
										})]
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: idx === 0,
										onClick: () => handleMovePersonalLink(idx, -1),
										"aria-label": `تحريك ${item.label} للأعلى`,
										className: "cursor-pointer rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: idx === (form.personalLinks ?? []).length - 1,
										onClick: () => handleMovePersonalLink(idx, 1),
										"aria-label": `تحريك ${item.label} للأسفل`,
										className: "cursor-pointer rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-35 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => handleRemovePersonalLink(item.id),
										"aria-label": `حذف ${item.label}`,
										className: "cursor-pointer rounded-md border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-400 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									})
								]
							})]
						}, item.id))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs text-slate-500 dark:text-slate-400",
						children: "لا توجد روابط مضافة حالياً. استخدم النموذج أعلاه لإضافة رابط وسيظهر فوراً بعد الحفظ أسفل الموقع في قسم «الروابط الخاصة بي»."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "mb-4 flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Megaphone, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شريط التنبيهات والأقسام المرئية" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700 dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: form.announcementActive,
									onChange: (e) => updateForm((p) => ({
										...p,
										announcementActive: e.target.checked
									})),
									className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل شريط الإعلانات أعلى المنصة" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 500,
								value: form.announcementText,
								onChange: (e) => updateForm((p) => ({
									...p,
									announcementText: e.target.value
								})),
								placeholder: "اكتب إعلاناً هاماً للطلاب...",
								className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.showFaqSection,
										onChange: (e) => updateForm((p) => ({
											...p,
											showFaqSection: e.target.checked
										})),
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار قسم الأسئلة الشائعة" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: Boolean(form.useCustomFaqsOnly),
										onChange: (e) => updateForm((p) => ({
											...p,
											useCustomFaqsOnly: e.target.checked
										})),
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء الأسئلة الشائعة الافتراضية والاكتفاء بالمضاف فقط" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.showHistorySection,
										onChange: (e) => updateForm((p) => ({
											...p,
											showHistorySection: e.target.checked
										})),
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار قسم سجل النتائج" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.allowRegistration,
										onChange: (e) => updateForm((p) => ({
											...p,
											allowRegistration: e.target.checked
										})),
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "السماح بإنشاء حسابات طلاب جديدة" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.showForumSection !== false,
										onChange: (e) => updateForm((p) => ({
											...p,
											showForumSection: e.target.checked
										})),
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار قسم المنتدى الطلابي والمناقشات" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: form.forumOpen !== false,
										onChange: (e) => updateForm((p) => ({
											...p,
											forumOpen: e.target.checked
										})),
										className: "h-4 w-4 accent-emerald-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح المنتدى لمشاركات وردود الطلبة (إلغاء التحديد = قراءة فقط)" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] sm:col-span-2 dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: Boolean(form.forumRequireApproval),
										onChange: (e) => updateForm((p) => ({
											...p,
											forumRequireApproval: e.target.checked
										})),
										className: "h-4 w-4 accent-amber-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مراجعة أسئلة ومشاركات المنتدى من الإدارة أولاً قبل ظهورها لباقي الطلبة" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "رسالة تظهر للطلبة عند قفل المنتدى (اختياري)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								maxLength: 280,
								value: form.forumLockReason ?? "",
								onChange: (e) => updateForm((p) => ({
									...p,
									forumLockReason: e.target.value
								})),
								placeholder: "مثال: تم إغلاق المنتدى مؤقتاً لحين انتهاء فترة الامتحانات...",
								className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "mb-4 flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سياسات الأمان الافتراضية ووضع الصيانة" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white p-3 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:bg-[#111827] dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: form.defaultAntiCopy,
								onChange: (e) => updateForm((p) => ({
									...p,
									defaultAntiCopy: e.target.checked
								})),
								className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل منع النسخ والنقر الأيمن تلقائياً أثناء الامتحان" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "الحد الافتراضي لمغادرة نافذة الامتحان (0 = تحذير فقط)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 0,
							max: 50,
							value: form.defaultTabSwitchLimit,
							onChange: (e) => updateForm((p) => ({
								...p,
								defaultTabSwitchLimit: Number(e.target.value) || 0
							})),
							className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2 rounded-lg border border-rose-500/20 bg-rose-500/5 p-3.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: form.maintenanceMode,
								onChange: (e) => updateForm((p) => ({
									...p,
									maintenanceMode: e.target.checked
								})),
								className: "h-4 w-4 accent-rose-600"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل وضع الصيانة المؤقت (إيقاف دخول الطلاب للامتحانات مؤقتاً)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							maxLength: 400,
							value: form.maintenanceMessage,
							onChange: (e) => updateForm((p) => ({
								...p,
								maintenanceMessage: e.target.value
							})),
							className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})]
					})]
				})]
			}),
			errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
				children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
				children: notice
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: handleResetDefaults,
					className: "inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استعادة القيم الافتراضية" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: busy,
					className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: busy ? "جارٍ الحفظ..." : "حفظ كافة إعدادات المنصة" })]
				})]
			})
		]
	});
}
// src/components/ResultsGradingTab.tsx
function formatArabicDate$1(iso) {
	if (!iso) return "غير محدد";
	const d = new Date(iso);
	if (Number.isNaN(d.getTime())) return "غير محدد";
	return d.toLocaleDateString("ar-EG", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function escapeCsvCell(value) {
	const str = String(value ?? "");
	if (str.includes(",") || str.includes("\"") || str.includes("\n")) return `"${str.replace(/"/g, "\"\"")}"`;
	return str;
}
function ResultsGradingTab({ allAttempts, customExams, baseCatalog, subjectOverrides, onJumpToEssayReview, onOpenAnalytics, onInspectStudent }) {
	const [selectedExamId, setSelectedExamId] = (0, import_react.useState)("all");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [inspectAttemptId, setInspectAttemptId] = (0, import_react.useState)(null);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [busyDeleteId, setBusyDeleteId] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [noticeMsg, setNoticeMsg] = (0, import_react.useState)(null);
	const completedAttempts = (0, import_react.useMemo)(() => allAttempts.filter((a) => a.status !== "in_progress").sort((a, b) => b.completedAt.localeCompare(a.completedAt)), [allAttempts]);
	const examOptions = (0, import_react.useMemo)(() => {
		const customOpts = customExams.map((ex) => ({
			id: ex.id,
			title: ex.title,
			passingPercentage: ex.passingPercentage ?? 50,
			group: "custom"
		}));
		const builtInOpts = baseCatalog.map((subj) => {
			const ov = subjectOverrides[subj.id];
			return {
				id: subj.id,
				title: ov?.title ?? subj.title,
				passingPercentage: ov?.passingPercentage ?? 50,
				group: "builtin"
			};
		});
		return {
			customOpts,
			builtInOpts,
			all: [...customOpts, ...builtInOpts]
		};
	}, [
		customExams,
		baseCatalog,
		subjectOverrides
	]);
	const kpis = (0, import_react.useMemo)(() => {
		const nonExt = completedAttempts.filter((a) => !isExternalLaunchAttempt(a, customExams));
		const pendingCount = completedAttempts.filter((a) => a.reviewStatus === "pending").length;
		const reviewedCount = completedAttempts.filter((a) => a.reviewStatus === "reviewed").length;
		const guestCount = completedAttempts.filter((a) => !(a.studentUid ?? "").trim()).length;
		const avgPct = nonExt.length > 0 ? Math.round(nonExt.reduce((acc, a) => acc + a.percentage, 0) / nonExt.length) : 0;
		return {
			totalCount: completedAttempts.length,
			pendingCount,
			reviewedCount,
			guestCount,
			avgPct
		};
	}, [completedAttempts, customExams]);
	const filteredAttempts = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return completedAttempts.filter((att) => {
			if (selectedExamId !== "all") {
				if (!(att.customExamId === selectedExamId || att.subjectId === selectedExamId)) return false;
			}
			if (statusFilter === "pending" && att.reviewStatus !== "pending") return false;
			if (statusFilter === "reviewed" && att.reviewStatus !== "reviewed") return false;
			if (statusFilter === "auto" && (att.reviewStatus === "pending" || att.reviewStatus === "reviewed")) return false;
			if (statusFilter === "guest" && Boolean((att.studentUid ?? "").trim())) return false;
			if (!q) return true;
			return `${att.studentName} ${att.subjectTitle} ${att.studentUid ?? ""}`.toLowerCase().includes(q);
		});
	}, [
		completedAttempts,
		selectedExamId,
		statusFilter,
		searchQuery
	]);
	const selectedExamTarget = (0, import_react.useMemo)(() => {
		if (selectedExamId === "all") return null;
		return examOptions.all.find((o) => o.id === selectedExamId) ?? null;
	}, [selectedExamId, examOptions.all]);
	const handleExportCsv = () => {
		const targetList = filteredAttempts.filter((a) => !isExternalLaunchAttempt(a, customExams));
		if (targetList.length === 0) return;
		let csv = "";
		if (selectedExamTarget) csv = buildExamResultsCsv(selectedExamTarget.title, targetList);
		else csv = `\uFEFF${[[
			"الامتحان / المادة",
			"اسم الطالب",
			"نوع الحساب",
			"الدرجة",
			"الدرجة الكلية",
			"النسبة %",
			"حالة التصحيح",
			"الزمن (ثانية)",
			"مرات الخروج",
			"التاريخ"
		], ...targetList.map((a) => [
			a.subjectTitle,
			a.studentName,
			(a.studentUid ?? "").trim() ? "حساب مسجل" : "زائر بدون حساب",
			a.score,
			a.maxScore,
			a.percentage,
			a.reviewStatus === "pending" ? "بانتظار تصحيح المقالي" : a.reviewStatus === "reviewed" ? "تم التصحيح" : "تصحيح تلقائي",
			a.durationSeconds,
			a.tabSwitches ?? 0,
			a.completedAt
		])].map((cols) => cols.map(escapeCsvCell).join(",")).join("\n")}`;
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `royal-results-${selectedExamId}.csv`;
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
		URL.revokeObjectURL(url);
	};
	const handleDeleteAttempt = async (attempt) => {
		setBusyDeleteId(attempt.id);
		setErrorMsg(null);
		setNoticeMsg(null);
		try {
			await deleteDoc(doc(db, "exam_attempts", attempt.id));
			if (inspectAttemptId === attempt.id) setInspectAttemptId(null);
			setConfirmDeleteId(null);
			setNoticeMsg(`تم حذف نتيجة الطالب «${attempt.studentName}» بنجاح.`);
		} catch (error) {
			const raw = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر حذف النتيجة: ${raw}`);
		} finally {
			setBusyDeleteId(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"سجل النتائج والتصحيح الشامل (",
						completedAttempts.length,
						")"
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: "تصل إلى هنا جميع تسليمات الطلاب المسجلين والزوار عبر كل المواد والامتحانات، مع استعراض الإجابات والتصحيح المباشر."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [selectedExamTarget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenAnalytics({
							id: selectedExamTarget.id,
							title: selectedExamTarget.title,
							passingPercentage: selectedExamTarget.passingPercentage
						}),
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#1D4ED8]/35 bg-[#1D4ED8]/10 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8]/20 dark:border-[#60A5FA]/35 dark:bg-[#2563EB]/20 dark:text-[#60A5FA]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تحليل صعوبة الأسئلة" })]
					}), filteredAttempts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleExportCsv,
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصدير CSV" })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "إجمالي التسليمات"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-mono text-xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
							children: kpis.totalCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "بانتظار تصحيح المقالي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-mono text-xl font-bold text-amber-600 tabular-nums dark:text-amber-400",
							children: kpis.pendingCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "تم تصحيحها يدوياً"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-mono text-xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
							children: kpis.reviewedCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "تسليمات بدون حساب (زوار)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 font-mono text-xl font-bold text-slate-700 tabular-nums dark:text-slate-300",
							children: kpis.guestCount
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-500 dark:text-slate-400",
							children: "متوسط النسبة العام"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 font-mono text-xl font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
							children: [kpis.avgPct, "%"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "results-exam-filter",
						className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
						children: "تصفية حسب الامتحان أو المادة"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "results-exam-filter",
						value: selectedExamId,
						onChange: (e) => setSelectedExamId(e.target.value),
						className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "all",
								children: "كل المواد والامتحانات"
							}),
							examOptions.customOpts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
								label: "الامتحانات المخصصة",
								children: examOptions.customOpts.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: opt.id,
									children: opt.title
								}, opt.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
								label: "المواد الأساسية",
								children: examOptions.builtInOpts.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: opt.id,
									children: opt.title
								}, opt.id))
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "results-status-filter",
						className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
						children: "حالة التصحيح والحساب"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
						id: "results-status-filter",
						value: statusFilter,
						onChange: (e) => setStatusFilter(e.target.value),
						className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "all",
								children: [
									"جميع الحالات (",
									kpis.totalCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "pending",
								children: [
									"بانتظار تصحيح المقالي (",
									kpis.pendingCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "reviewed",
								children: [
									"تم تصحيح المقالي (",
									kpis.reviewedCount,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "auto",
								children: "تصحيح إلكتروني تلقائي"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: "guest",
								children: [
									"تسليمات بدون حساب / زوار (",
									kpis.guestCount,
									")"
								]
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "results-search-input",
						className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
						children: "بحث باسم الطالب أو الامتحان"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "results-search-input",
							type: "text",
							value: searchQuery,
							onChange: (e) => setSearchQuery(e.target.value),
							placeholder: "اكتب اسم الطالب أو المادة...",
							className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})]
					})] })
				]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
				children: errorMsg
			}),
			noticeMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
				children: noticeMsg
			}),
			filteredAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: "لا توجد نتائج مطابقة لعوامل التصفية الحالية."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredAttempts.map((att) => {
					const isExt = isExternalLaunchAttempt(att, customExams);
					const hasEssays = (att.essaySubmissions?.length ?? 0) > 0 || att.reviewStatus === "pending" || att.reviewStatus === "reviewed";
					const isGuest = !(att.studentUid ?? "").trim();
					const isInspecting = inspectAttemptId === att.id;
					const confirmingDelete = confirmDeleteId === att.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-4 p-4 lg:flex-row lg:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: att.studentName
										}),
										isGuest ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserX, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "· زائر بدون حساب" })]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "· حساب مسجل" })]
										}),
										att.reviewStatus === "pending" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "· بانتظار تصحيح المقالي" })]
										}),
										att.reviewStatus === "reviewed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "· تم التصحيح والمراجعة" })]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1 font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: att.subjectTitle })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatArabicDate$1(att.completedAt) }),
										!isExt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono tabular-nums",
												children: ["الزمن: ", formatCountdown(att.durationSeconds)]
											}),
											(att.tabSwitches ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "·"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-rose-600 dark:text-rose-400",
												children: ["تبديل التبويب: ", att.tabSwitches]
											})] })
										] })
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2.5",
								children: [
									isExt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400",
										children: "تم فتح الامتحان الخارجي / HTML"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-mono font-bold tabular-nums dark:border-slate-800 dark:bg-[#111827]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#0F172A] dark:text-[#F1F5F9]",
												dir: "ltr",
												children: [
													att.score,
													" / ",
													att.maxScore
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mx-1.5 text-slate-400",
												children: "|"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[#1D4ED8] dark:text-[#60A5FA]",
												children: [att.percentage, "%"]
											})
										]
									}),
									hasEssays && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onJumpToEssayReview(att.id),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: att.reviewStatus === "pending" ? "تصحيح المقالي الآن" : "تعديل درجة المقالي" })]
									}),
									!isGuest && onInspectStudent && att.studentUid && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onInspectStudent(att.studentUid),
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
											className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إدارة الحساب" })]
									}),
									!isExt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setInspectAttemptId(isInspecting ? null : att.id),
										"aria-expanded": isInspecting,
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isInspecting ? "إخفاء الورقة" : "ورقة الإجابة" })]
									}),
									confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busyDeleteId === att.id,
											onClick: () => handleDeleteAttempt(att),
											className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
											children: "تأكيد الحذف"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setConfirmDeleteId(null),
											className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
											children: "إلغاء"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setConfirmDeleteId(att.id),
										"aria-label": `حذف نتيجة ${att.studentName}`,
										className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-rose-300 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
											className: "h-3.5 w-3.5",
											"aria-hidden": "true"
										})
									})
								]
							})]
						}), isInspecting && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#111827]",
							children: [att.essaySubmissions && att.essaySubmissions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
									children: [
										"إجابات الأسئلة المقالية (",
										att.essaySubmissions.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: att.essaySubmissions.map((essay, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2 rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#090E1A]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
													children: [
														"مقالي ",
														idx + 1,
														": ",
														essay.prompt || "سؤال مصور"
													]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "font-mono font-bold text-amber-700 dark:text-amber-300",
													children: [
														"الدرجة:",
														" ",
														typeof essay.awardedPoints === "number" ? essay.awardedPoints : "قيد المراجعة",
														" ",
														"/ ",
														essay.maxPoints
													]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-wrap text-slate-700 dark:text-slate-300",
												children: essay.answerText || "لم يكتب الطالب نصاً (اعتمد على الصورة المرفقة أو تركها فارغة)."
											}),
											essay.answerImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
												src: essay.answerImageUrl,
												alt: `إجابة مقالي ${idx + 1}`,
												className: "max-h-48 rounded-lg border border-slate-200 object-contain dark:border-slate-700"
											})
										]
									}, essay.questionId))
								})]
							}), att.questionReviews && att.questionReviews.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
									className: "text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
									children: [
										"تفاصيل إجابات الأسئلة (",
										att.questionReviews.length,
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid grid-cols-1 gap-2 md:grid-cols-2",
									children: att.questionReviews.map((qr, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-lg border border-slate-200 bg-white p-3 text-xs dark:border-slate-800 dark:bg-[#090E1A]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-start justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
												children: [
													idx + 1,
													". ",
													qr.prompt || "سؤال مصور"
												]
											}), qr.type === "essay" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "shrink-0 font-mono text-amber-700 dark:text-amber-300",
												children: [
													"مقالي (",
													qr.maxPoints,
													" د)"
												]
											}) : qr.isCorrect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["+", qr.earnedPoints] })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex shrink-0 items-center gap-1 font-semibold text-rose-600 dark:text-rose-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0/", qr.maxPoints] })]
											})]
										}), qr.type !== "essay" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1.5 space-y-0.5 text-[11px] text-slate-600 dark:text-slate-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "إجابة الطالب: " }), qr.selectedText || "لم يُجب"] }), !qr.isCorrect && qr.correctText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-emerald-700 dark:text-emerald-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "الصحيحة: " }), qr.correctText]
											})]
										})]
									}, qr.questionId))
								})]
							}) : !att.essaySubmissions?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 dark:text-slate-400",
								children: "هذه المحاولة محفوظة بدرجتها الإجمالية دون تفاصيل الأسئلة الفردية."
							})]
						})]
					}, att.id);
				})
			})
		]
	});
}
// src/components/StudentsDirectoryTab.tsx
function formatArabicDate(ms) {
	if (!ms) return "غير محدد";
	const date = typeof ms === "number" ? new Date(ms) : new Date(ms);
	if (Number.isNaN(date.getTime())) return "غير محدد";
	return date.toLocaleDateString("ar-EG", {
		year: "numeric",
		month: "short",
		day: "numeric"
	});
}
function formatArabicDateTime(ms) {
	if (!ms || ms <= 0) return "لحين إشعار آخر";
	const d = new Date(ms);
	if (Number.isNaN(d.getTime())) return "لحين إشعار آخر";
	return d.toLocaleString("ar-EG", {
		dateStyle: "medium",
		timeStyle: "short"
	});
}
function msToLocalDateTimeInput$1(ms) {
	if (!ms || ms <= 0) return "";
	const d = new Date(ms);
	if (Number.isNaN(d.getTime())) return "";
	const pad = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function computeSuspendedUntilMs(draft, nowMs) {
	if (draft.status !== "suspended") return 0;
	switch (draft.preset) {
		case "24h": return nowMs + 864e5;
		case "3d": return nowMs + 2592e5;
		case "7d": return nowMs + 6048e5;
		case "30d": return nowMs + 2592e6;
		case "custom": {
			const parsed = Date.parse(draft.customUntilLocal.trim());
			return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
		}
		default: return 0;
	}
}
function StudentsDirectoryTab({ studentsList, allAttempts, customExams, baseCatalog, examUnlocks, staffUid, focusStudentUid, onClearFocusStudent }) {
	const [searchQuery, setSearchQuery] = (0, import_react.useState)("");
	const [statusFilter, setStatusFilter] = (0, import_react.useState)("all");
	const [gradeFilter, setGradeFilter] = (0, import_react.useState)("all");
	const [expandedUid, setExpandedUid] = (0, import_react.useState)(null);
	const [moderatingUid, setModeratingUid] = (0, import_react.useState)(null);
	const [moderationDraft, setModerationDraft] = (0, import_react.useState)({
		status: "suspended",
		preset: "7d",
		customUntilLocal: "",
		reason: ""
	});
	const [moderationBusyUid, setModerationBusyUid] = (0, import_react.useState)(null);
	const [confirmDeleteStudentUid, setConfirmDeleteStudentUid] = (0, import_react.useState)(null);
	const [deletingStudentUid, setDeletingStudentUid] = (0, import_react.useState)(null);
	const [selectedUids, setSelectedUids] = (0, import_react.useState)(/* @__PURE__ */ new Set());
	const [bulkBusy, setBulkBusy] = (0, import_react.useState)(false);
	const [editingProfileUid, setEditingProfileUid] = (0, import_react.useState)(null);
	const [editProfileDraft, setEditProfileDraft] = (0, import_react.useState)({
		displayName: "",
		phone: "",
		governorate: "القاهرة",
		grade: "الثاني الثانوي (علمي)"
	});
	const [savingProfileUid, setSavingProfileUid] = (0, import_react.useState)(null);
	const [copiedUid, setCopiedUid] = (0, import_react.useState)(null);
	const [busyAttemptId, setBusyAttemptId] = (0, import_react.useState)(null);
	const [selectedExamForUnlock, setSelectedExamForUnlock] = (0, import_react.useState)({});
	const [unlockBusyKey, setUnlockBusyKey] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const [noticeMsg, setNoticeMsg] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!focusStudentUid) return;
		setStatusFilter("all");
		setGradeFilter("all");
		setSearchQuery("");
		setExpandedUid(focusStudentUid);
		const target = studentsList.find((s) => s.uid === focusStudentUid);
		if (target) {
			const current = evaluateStudentAccountRestriction(target);
			setModeratingUid(target.uid);
			setModerationDraft({
				status: current.status === "active" ? "suspended" : current.status,
				preset: current.untilMs ? "custom" : "7d",
				customUntilLocal: current.untilMs ? msToLocalDateTimeInput$1(current.untilMs) : "",
				reason: target.statusReason ?? ""
			});
		}
		onClearFocusStudent?.();
	}, [
		focusStudentUid,
		studentsList,
		onClearFocusStudent
	]);
	const roster = (0, import_react.useMemo)(() => buildStudentRosterSummaries(studentsList, allAttempts, customExams), [
		studentsList,
		allAttempts,
		customExams
	]);
	const uniqueGrades = (0, import_react.useMemo)(() => {
		const set = /* @__PURE__ */ new Set();
		for (const s of studentsList) if (s.grade?.trim()) set.add(s.grade.trim());
		return [...set];
	}, [studentsList]);
	const statusCounts = (0, import_react.useMemo)(() => {
		let active = 0;
		let suspended = 0;
		let banned = 0;
		for (const student of studentsList) {
			const effective = evaluateStudentAccountRestriction(student).status;
			if (effective === "banned") banned += 1;
			else if (effective === "suspended") suspended += 1;
			else active += 1;
		}
		return {
			active,
			suspended,
			banned
		};
	}, [studentsList]);
	const filteredRoster = (0, import_react.useMemo)(() => {
		const byStatusAndQuery = filterStudentRoster(roster, searchQuery, statusFilter);
		if (gradeFilter === "all") return byStatusAndQuery;
		return byStatusAndQuery.filter((row) => row.profile.grade.trim() === gradeFilter);
	}, [
		roster,
		searchQuery,
		statusFilter,
		gradeFilter
	]);
	const registeredUids = (0, import_react.useMemo)(() => new Set(studentsList.map((s) => s.uid)), [studentsList]);
	const unlinkedAttempts = (0, import_react.useMemo)(() => {
		const q = searchQuery.trim().toLowerCase();
		return allAttempts.filter((a) => {
			if (a.status === "in_progress") return false;
			const uid = (a.studentUid ?? "").trim();
			if (uid && registeredUids.has(uid)) return false;
			if (!q) return true;
			return `${a.studentName} ${a.subjectTitle}`.toLowerCase().includes(q);
		}).sort((a, b) => b.completedAt.localeCompare(a.completedAt));
	}, [
		allAttempts,
		registeredUids,
		searchQuery
	]);
	const gradedAttempts = allAttempts.filter((a) => a.status !== "in_progress").filter((a) => !isExternalLaunchAttempt(a, customExams));
	const testedStudentsCount = roster.filter((r) => r.attemptsCount > 0).length;
	const overallAvg = gradedAttempts.length > 0 ? Math.round(gradedAttempts.reduce((acc, a) => acc + a.percentage, 0) / gradedAttempts.length) : 0;
	const handleCopyText = async (uid, val) => {
		if (!val) return;
		try {
			await navigator.clipboard.writeText(val);
			setCopiedUid(uid);
			window.setTimeout(() => setCopiedUid(null), 1800);
		} catch {}
	};
	const handleExportCsv = () => {
		const csv = buildStudentsCsv(filteredRoster);
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `royal-portal-students-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.csv`;
		link.click();
		URL.revokeObjectURL(url);
	};
	const toggleSelectStudent = (uid) => {
		if (uid === staffUid) return;
		setSelectedUids((prev) => {
			const next = new Set(prev);
			if (next.has(uid)) next.delete(uid);
			else next.add(uid);
			return next;
		});
	};
	const selectableFilteredUids = (0, import_react.useMemo)(() => filteredRoster.map((r) => r.profile.uid).filter((uid) => uid !== staffUid), [filteredRoster, staffUid]);
	const allFilteredSelected = selectableFilteredUids.length > 0 && selectableFilteredUids.every((uid) => selectedUids.has(uid));
	const handleToggleSelectAllFiltered = () => {
		setSelectedUids((prev) => {
			const next = new Set(prev);
			if (allFilteredSelected) for (const uid of selectableFilteredUids) next.delete(uid);
			else for (const uid of selectableFilteredUids) next.add(uid);
			return next;
		});
	};
	const handleBulkModeration = async (targetStatus, durationHours = 0) => {
		const targets = [...selectedUids].filter((uid) => uid !== staffUid);
		if (targets.length === 0) return;
		setErrorMsg(null);
		setNoticeMsg(null);
		setBulkBusy(true);
		const suspendedUntilMs = targetStatus === "suspended" && durationHours > 0 ? Date.now() + durationHours * 60 * 60 * 1e3 : 0;
		const statusReason = targetStatus === "active" ? "" : targetStatus === "banned" ? "حظر جماعي من لوحة إدارة الحسابات" : `إيقاف مؤقت (${durationHours >= 24 ? `${Math.round(durationHours / 24)} يوم` : `${durationHours} ساعة`})`;
		try {
			const results = await Promise.allSettled(targets.map((uid) => updateDoc(doc(db, "students", uid), {
				accountStatus: targetStatus,
				statusReason,
				suspendedUntilMs,
				statusUpdatedBy: staffUid,
				statusUpdatedAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			})));
			const okCount = results.filter((r) => r.status === "fulfilled").length;
			const failCount = results.length - okCount;
			setSelectedUids(/* @__PURE__ */ new Set());
			if (failCount === 0) setNoticeMsg(`تم تنفيذ الإجراء الجماعي على ${okCount} حساب بنجاح.`);
			else setErrorMsg(`تم تحديث ${okCount} حساب وتعذّر تحديث ${failCount} حساب.`);
		} finally {
			setBulkBusy(false);
		}
	};
	const openEditProfilePanel = (profile) => {
		if (editingProfileUid === profile.uid) {
			setEditingProfileUid(null);
			return;
		}
		setErrorMsg(null);
		setNoticeMsg(null);
		setModeratingUid(null);
		setEditingProfileUid(profile.uid);
		setEditProfileDraft({
			displayName: profile.displayName,
			phone: profile.phone ?? "",
			governorate: profile.governorate || "القاهرة",
			grade: profile.grade || "الثاني الثانوي (علمي)"
		});
	};
	const handleSaveEditedProfile = async (profile) => {
		setErrorMsg(null);
		setNoticeMsg(null);
		const validated = validateStudentProfileInput(editProfileDraft.displayName, editProfileDraft.grade, editProfileDraft.phone, editProfileDraft.governorate, false);
		if (!validated.valid) {
			setErrorMsg(validated.errors[0] ?? "البيانات المدخلة غير صالحة.");
			return;
		}
		setSavingProfileUid(profile.uid);
		try {
			await updateDoc(doc(db, "students", profile.uid), {
				displayName: validated.displayName,
				phone: validated.phone,
				governorate: validated.governorate,
				grade: validated.grade,
				updatedAt: serverTimestamp()
			});
			setEditingProfileUid(null);
			setNoticeMsg(`تم تحديث بيانات الطالب «${validated.displayName}» بنجاح.`);
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تعديل بيانات الطالب: ${msg}`);
		} finally {
			setSavingProfileUid(null);
		}
	};
	const openModerationPanel = (profile) => {
		if (profile.uid === staffUid) {
			setErrorMsg("لا يمكنك إيقاف أو حظر حسابك الإداري الحالي.");
			return;
		}
		if (moderatingUid === profile.uid) {
			setModeratingUid(null);
			return;
		}
		const effective = evaluateStudentAccountRestriction(profile);
		setErrorMsg(null);
		setNoticeMsg(null);
		setEditingProfileUid(null);
		setModeratingUid(profile.uid);
		setModerationDraft({
			status: effective.status === "active" ? "suspended" : effective.status,
			preset: effective.untilMs ? "custom" : "7d",
			customUntilLocal: effective.untilMs ? msToLocalDateTimeInput$1(effective.untilMs) : "",
			reason: profile.statusReason ?? ""
		});
	};
	const applyAccountModeration = async (profile, targetStatus, reasonInput, untilMsInput) => {
		if (profile.uid === staffUid && targetStatus !== "active") {
			setErrorMsg("لا يمكنك إيقاف أو حظر حسابك الإداري الحالي.");
			return;
		}
		setErrorMsg(null);
		setNoticeMsg(null);
		const validation = validateAccountModerationInput({
			accountStatus: targetStatus,
			statusReason: reasonInput,
			suspendedUntilMs: untilMsInput
		});
		if (!validation.valid) {
			setErrorMsg(validation.errors[0] ?? "بيانات الإجراء غير صالحة.");
			return;
		}
		setModerationBusyUid(profile.uid);
		try {
			await updateDoc(doc(db, "students", profile.uid), {
				accountStatus: validation.sanitized.accountStatus,
				statusReason: validation.sanitized.statusReason,
				suspendedUntilMs: validation.sanitized.suspendedUntilMs,
				statusUpdatedBy: staffUid,
				statusUpdatedAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			if (validation.sanitized.accountStatus === "active") setNoticeMsg(`تم تفعيل حساب الطالب «${profile.displayName}» ورفع التقييد بنجاح.`);
			else if (validation.sanitized.accountStatus === "banned") setNoticeMsg(`تم حظر حساب الطالب «${profile.displayName}» نهائياً بنجاح.`);
			else setNoticeMsg(`تم إيقاف حساب الطالب «${profile.displayName}» مؤقتاً${validation.sanitized.suspendedUntilMs > 0 ? ` حتى ${formatArabicDateTime(validation.sanitized.suspendedUntilMs)}` : " لحين إشعار آخر"}.`);
			setModeratingUid(null);
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر تحديث حالة حساب الطالب: ${msg}`);
		} finally {
			setModerationBusyUid(null);
		}
	};
	const handleSaveModeration = async (profile) => {
		const untilMs = computeSuspendedUntilMs(moderationDraft, Date.now());
		if (moderationDraft.status === "suspended" && moderationDraft.preset === "custom" && untilMs === 0) {
			setErrorMsg("يرجى تحديد تاريخ ووقت انتهاء الإيقاف المؤقت بشكل صحيح.");
			return;
		}
		await applyAccountModeration(profile, moderationDraft.status, moderationDraft.reason, untilMs);
	};
	const handleDeleteStudentProfile = async (profile) => {
		if (profile.uid === staffUid) {
			setErrorMsg("لا يمكنك حذف سجل حسابك الإداري الحالي.");
			return;
		}
		setDeletingStudentUid(profile.uid);
		setErrorMsg(null);
		setNoticeMsg(null);
		try {
			await deleteDoc(doc(db, "students", profile.uid));
			setConfirmDeleteStudentUid(null);
			if (expandedUid === profile.uid) setExpandedUid(null);
			if (moderatingUid === profile.uid) setModeratingUid(null);
			setNoticeMsg(`تم حذف سجل الطالب «${profile.displayName}» من الدليل.`);
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر حذف سجل الطالب: ${msg}`);
		} finally {
			setDeletingStudentUid(null);
		}
	};
	const handleDeleteAttempt = async (attemptId) => {
		setBusyAttemptId(attemptId);
		setErrorMsg(null);
		try {
			await deleteDoc(doc(db, "exam_attempts", attemptId));
		} catch (error) {
			const msg = error instanceof Error ? error.message : String(error);
			setErrorMsg(`تعذّر حذف المحاولة المحددة: ${msg}`);
		} finally {
			setBusyAttemptId(null);
		}
	};
	const handleGrantAttempt = async (studentUid, examId, delta) => {
		if (!examId) return;
		const unlockId = `${examId}__${studentUid}`;
		setUnlockBusyKey(unlockId);
		setErrorMsg(null);
		setNoticeMsg(null);
		const existing = examUnlocks.find((u) => u.id === unlockId);
		const nextExtra = Math.max(0, (existing?.extraAttempts ?? 0) + delta);
		try {
			await setDoc(doc(db, "exam_unlocks", unlockId), {
				examId,
				studentUid,
				extraAttempts: nextExtra,
				isBlocked: false,
				note: `تعديل المحاولات إلى +${nextExtra}`,
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setNoticeMsg("تم تحديث صلاحية محاولات الطالب بنجاح.");
		} catch (error) {
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setUnlockBusyKey(null);
		}
	};
	const handleToggleStudentBlock = async (studentUid, examId, nextBlocked) => {
		if (!examId) return;
		const unlockId = `${examId}__${studentUid}`;
		setUnlockBusyKey(unlockId);
		setErrorMsg(null);
		setNoticeMsg(null);
		const existing = examUnlocks.find((u) => u.id === unlockId);
		try {
			await setDoc(doc(db, "exam_unlocks", unlockId), {
				examId,
				studentUid,
				extraAttempts: existing?.extraAttempts ?? 0,
				isBlocked: nextBlocked,
				note: nextBlocked ? "تم التقييد من لوحة الطلاب" : "تم فك التقييد",
				updatedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setNoticeMsg(nextBlocked ? "تم إغلاق هذا الامتحان للطالب." : "تم فتح الامتحان للطالب.");
		} catch (error) {
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setUnlockBusyKey(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إجمالي الطلاب" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-mono text-2xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
								children: studentsList.length
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
								children: [
									"اختبروا فعلياً: ",
									testedStudentsCount,
									" · متوسط ",
									overallAvg,
									"%"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حسابات نشطة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-mono text-2xl font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
								children: statusCounts.active
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400",
								children: "مسموح لهم بالدخول للامتحانات"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "موقوفون مؤقتاً" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-4 w-4 text-amber-600 dark:text-amber-400" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-mono text-2xl font-bold text-amber-600 tabular-nums dark:text-amber-400",
								children: statusCounts.suspended
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400",
								children: "يمكنهم مراسلة الدعم فقط"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محظورون نهائياً" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-4 w-4 text-rose-600 dark:text-rose-400" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 font-mono text-2xl font-bold text-rose-600 tabular-nums dark:text-rose-400",
								children: statusCounts.banned
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400",
								children: "تقييد كامل من الامتحانات والدعم"
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						className: "text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: [
							"إدارة حسابات الطلاب والحظر (",
							filteredRoster.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "تحكم مباشر في تفعيل أو إيقاف أو حظر حسابات الطلاب ومتابعة نتائجهم ومحاولاتهم."
					})] }), filteredRoster.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleExportCsv,
						className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تصدير CSV" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "تصفية حسب حالة الحساب",
							className: "inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-[#111827]",
							children: [
								{
									id: "all",
									label: `الكل (${studentsList.length})`
								},
								{
									id: "active",
									label: `نشط (${statusCounts.active})`
								},
								{
									id: "suspended",
									label: `موقوف (${statusCounts.suspended})`
								},
								{
									id: "banned",
									label: `محظور (${statusCounts.banned})`
								}
							].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": statusFilter === opt.id,
								onClick: () => setStatusFilter(opt.id),
								className: `min-h-[32px] cursor-pointer rounded-md px-3 text-xs font-semibold transition-colors tabular-nums ${statusFilter === opt.id ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "text-slate-600 hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
								children: opt.label
							}, opt.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [uniqueGrades.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								"aria-label": "تصفية حسب الصف الدراسي",
								value: gradeFilter,
								onChange: (e) => setGradeFilter(e.target.value),
								className: "min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "all",
									children: "جميع الصفوف"
								}), uniqueGrades.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: g,
									children: g
								}, g))]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "students-directory-search",
										className: "sr-only",
										children: "بحث عن طالب بالاسم أو الهاتف أو المحافظة أو الإيميل"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
										className: "pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "students-directory-search",
										type: "search",
										value: searchQuery,
										onChange: (e) => setSearchQuery(e.target.value),
										placeholder: "ابحث بالاسم، الهاتف، الإيميل، أو UID...",
										className: "min-h-[38px] w-64 rounded-lg border border-slate-300 bg-white pr-9 pl-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})
								]
							})]
						}),
						selectableFilteredUids.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: allFilteredSelected,
									onChange: handleToggleSelectAllFiltered,
									className: "h-4 w-4 accent-[#1D4ED8]"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"تحديد الحسابات الظاهرة (",
									selectableFilteredUids.length,
									")"
								] })]
							}), selectedUids.size > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-xs font-bold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
										children: ["محدد: ", selectedUids.size]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: bulkBusy,
										onClick: () => void handleBulkModeration("active"),
										className: "min-h-[32px] cursor-pointer rounded-md border border-emerald-500/40 bg-emerald-500/10 px-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 disabled:opacity-50 dark:text-emerald-300",
										children: "تفعيل المحددين"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: bulkBusy,
										onClick: () => void handleBulkModeration("suspended", 24),
										className: "min-h-[32px] cursor-pointer rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 text-xs font-bold text-amber-800 hover:bg-amber-500/20 disabled:opacity-50 dark:text-amber-300",
										children: "إيقاف 24س"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: bulkBusy,
										onClick: () => void handleBulkModeration("suspended", 168),
										className: "min-h-[32px] cursor-pointer rounded-md border border-amber-500/40 bg-amber-500/10 px-2.5 text-xs font-bold text-amber-800 hover:bg-amber-500/20 disabled:opacity-50 dark:text-amber-300",
										children: "إيقاف 7 أيام"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: bulkBusy,
										onClick: () => void handleBulkModeration("banned"),
										className: "min-h-[32px] cursor-pointer rounded-md border border-rose-500/40 bg-rose-500/10 px-2.5 text-xs font-bold text-rose-700 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300",
										children: "حظر المحددين"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelectedUids(/* @__PURE__ */ new Set()),
										className: "min-h-[32px] cursor-pointer rounded-md border border-slate-300 px-2 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300",
										children: "إلغاء"
									})
								]
							})]
						})
					]
				})]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-700 dark:text-rose-300",
				children: errorMsg
			}),
			noticeMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "status",
				className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
				children: noticeMsg
			}),
			filteredRoster.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
				children: studentsList.length === 0 ? "لا يوجد طلاب مسجلون في قاعدة البيانات حتى الآن." : "لا توجد حسابات طلاب مطابقة لعوامل التصفية الحالية."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-3",
				children: filteredRoster.map((row) => {
					const { profile, attemptsCount, averagePercentage, bestPercentage, attempts } = row;
					const restriction = evaluateStudentAccountRestriction(profile);
					const isSelfStaff = profile.uid === staffUid;
					const isExpanded = expandedUid === profile.uid;
					const isModerating = moderatingUid === profile.uid;
					const isEditingProfile = editingProfileUid === profile.uid;
					const isBusyModeration = moderationBusyUid === profile.uid;
					const studentUnlocks = examUnlocks.filter((u) => u.studentUid === profile.uid && (u.isBlocked || u.extraAttempts > 0));
					const chosenExamId = selectedExamForUnlock[profile.uid] ?? customExams[0]?.id ?? baseCatalog[0]?.id ?? "";
					const unlockObj = examUnlocks.find((u) => u.examId === chosenExamId && u.studentUid === profile.uid);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `overflow-hidden rounded-xl border bg-white dark:bg-[#090E1A] ${restriction.status === "banned" ? "border-rose-300 dark:border-rose-500/40" : restriction.status === "suspended" ? "border-amber-300 dark:border-amber-500/40" : "border-slate-200 dark:border-slate-800"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col justify-between gap-4 p-4 lg:flex-row lg:items-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												!isSelfStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: selectedUids.has(profile.uid),
													onChange: () => toggleSelectStudent(profile.uid),
													"aria-label": `تحديد حساب ${profile.displayName}`,
													className: "h-4 w-4 cursor-pointer accent-[#1D4ED8]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
													children: profile.displayName
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]",
													children: ["· ", profile.grade]
												}),
												isSelfStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-[11px] font-bold text-emerald-700 dark:text-emerald-400",
													children: "· حسابك الإداري"
												}),
												restriction.status === "banned" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محظور نهائياً" })]
												}) : restriction.status === "suspended" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-bold text-amber-600 dark:text-amber-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
														"موقوف مؤقتاً (",
														formatArabicDateTime(restriction.untilMs),
														")"
													] })]
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حساب نشط" })]
												})
											]
										}),
										restriction.restricted && restriction.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-medium text-rose-700 dark:text-rose-300",
											children: ["السبب المسجل: ", restriction.reason]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400",
											children: [
												profile.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 font-mono",
													dir: "ltr",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.phone })]
												}),
												profile.governorate && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-3 w-3 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.governorate })]
												}),
												profile.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1.5 font-mono",
													dir: "ltr",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
															className: "h-3.5 w-3.5 shrink-0",
															"aria-hidden": "true"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: profile.email }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => handleCopyText(profile.uid, profile.email),
															"aria-label": `نسخ بريد الطالب ${profile.displayName}`,
															className: "cursor-pointer rounded p-0.5 hover:bg-slate-200 dark:hover:bg-slate-800",
															children: copiedUid === profile.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" })
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													"aria-hidden": "true",
													children: "·"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["انضم في ", formatArabicDate(profile.createdAtMs)] })
											]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-3 gap-2 text-center text-[11px] tabular-nums",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-800 dark:bg-[#111827]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "font-mono font-bold text-[#0F172A] dark:text-[#F1F5F9]",
														children: attemptsCount
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-slate-500 dark:text-slate-400",
														children: "اختبار"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-800 dark:bg-[#111827]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
														children: [averagePercentage, "%"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-slate-500 dark:text-slate-400",
														children: "متوسط"
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 dark:border-slate-800 dark:bg-[#111827]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "font-mono font-bold text-emerald-700 dark:text-emerald-400",
														children: [bestPercentage, "%"]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-slate-500 dark:text-slate-400",
														children: "أعلى"
													})]
												})
											]
										}),
										restriction.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: isBusyModeration,
											onClick: () => applyAccountModeration(profile, "active", "", 0),
											className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 disabled:opacity-50 dark:text-emerald-300",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: restriction.status === "banned" ? "فك الحظر" : "رفع الإيقاف" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openEditProfilePanel(profile),
											"aria-expanded": isEditingProfile,
											className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${isEditingProfile ? "border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]" : "border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعديل البيانات" })]
										}),
										!isSelfStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => openModerationPanel(profile),
											"aria-expanded": isModerating,
											className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${isModerating ? "border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]" : "border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-500/35 dark:text-rose-300 dark:hover:bg-rose-500/10"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: restriction.restricted ? "تعديل العقوبة" : "إيقاف / حظر" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setExpandedUid(isExpanded ? null : profile.uid),
											"aria-expanded": isExpanded,
											className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isExpanded ? "إخفاء" : "التفاصيل" }), isExpanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											})]
										})
									]
								})]
							}),
							isEditingProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#111827]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-center justify-between gap-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PenLine, {
												className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"تعديل بيانات الطالب «",
												profile.displayName,
												"»"
											] })]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
												children: "الاسم الكامل"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "text",
												maxLength: BLUEPRINT_LIMITS.displayName.max,
												value: editProfileDraft.displayName,
												onChange: (e) => setEditProfileDraft((p) => ({
													...p,
													displayName: e.target.value
												})),
												className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
												children: "رقم الهاتف / واتساب"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												type: "tel",
												dir: "ltr",
												maxLength: BLUEPRINT_LIMITS.phone.max,
												value: editProfileDraft.phone,
												onChange: (e) => setEditProfileDraft((p) => ({
													...p,
													phone: e.target.value
												})),
												className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
												children: "المحافظة"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: editProfileDraft.governorate,
												onChange: (e) => setEditProfileDraft((p) => ({
													...p,
													governorate: e.target.value
												})),
												className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]",
												children: [!EGYPT_GOVERNORATES.includes(editProfileDraft.governorate) && editProfileDraft.governorate && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: editProfileDraft.governorate,
													children: editProfileDraft.governorate
												}), EGYPT_GOVERNORATES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: g,
													children: g
												}, g))]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-300",
												children: "السنة الدراسية"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												value: editProfileDraft.grade,
												onChange: (e) => setEditProfileDraft((p) => ({
													...p,
													grade: e.target.value
												})),
												className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]",
												children: [!STUDENT_GRADES.includes(editProfileDraft.grade) && editProfileDraft.grade && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: editProfileDraft.grade,
													children: editProfileDraft.grade
												}), STUDENT_GRADES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: g,
													children: g
												}, g))]
											})] })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setEditingProfileUid(null),
											className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300",
											children: "إلغاء"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											disabled: savingProfileUid === profile.uid,
											onClick: () => void handleSaveEditedProfile(profile),
											className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savingProfileUid === profile.uid ? "جارٍ الحفظ..." : "حفظ تعديلات الطالب" })]
										})]
									})
								]
							}),
							isModerating && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#111827]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
											className: "flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-4 w-4 text-rose-600 dark:text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"إجراء إداري على حساب «",
												profile.displayName,
												"»"
											] })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500 dark:text-slate-400",
											children: "يُطبق فوراً في قاعدة البيانات ويمنع الطالب من أداء أي امتحان"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 gap-2 sm:grid-cols-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setModerationDraft((prev) => ({
													...prev,
													status: "suspended"
												})),
												className: `flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-bold ${moderationDraft.status === "suspended" ? "border-amber-500 bg-amber-500/15 text-amber-800 dark:text-amber-300" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إيقاف مؤقت" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setModerationDraft((prev) => ({
													...prev,
													status: "banned"
												})),
												className: `flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-bold ${moderationDraft.status === "banned" ? "border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-300" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حظر نهائي" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setModerationDraft((prev) => ({
													...prev,
													status: "active"
												})),
												className: `flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-bold ${moderationDraft.status === "active" ? "border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300"}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل (نشط)" })]
											})
										]
									}),
									moderationDraft.status === "suspended" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
												children: "مدة الإيقاف المؤقت"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "flex flex-wrap gap-1.5",
												children: [
													{
														id: "24h",
														label: "24 ساعة"
													},
													{
														id: "3d",
														label: "3 أيام"
													},
													{
														id: "7d",
														label: "7 أيام"
													},
													{
														id: "30d",
														label: "30 يوماً"
													},
													{
														id: "indefinite",
														label: "مفتوح حتى الرفع يدوياً"
													},
													{
														id: "custom",
														label: "تاريخ ووقت محدد"
													}
												].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => setModerationDraft((prev) => ({
														...prev,
														preset: opt.id
													})),
													className: `min-h-[32px] cursor-pointer rounded-md border px-2.5 text-xs font-semibold ${moderationDraft.preset === opt.id ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#3B82F6] dark:bg-[#2563EB]" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300"}`,
													children: opt.label
												}, opt.id))
											}),
											moderationDraft.preset === "custom" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "max-w-xs",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: `suspend-until-${profile.uid}`,
													className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
													children: "تاريخ ووقت انتهاء الإيقاف"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													id: `suspend-until-${profile.uid}`,
													type: "datetime-local",
													dir: "ltr",
													value: moderationDraft.customUntilLocal,
													onChange: (e) => setModerationDraft((prev) => ({
														...prev,
														customUntilLocal: e.target.value
													})),
													className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
												})]
											})
										]
									}),
									moderationDraft.status !== "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: `moderation-reason-${profile.uid}`,
										className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
										children: "سبب الإيقاف أو الحظر (يظهر للطالب داخل حسابه — اختياري)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: `moderation-reason-${profile.uid}`,
										type: "text",
										maxLength: BLUEPRINT_LIMITS.statusReason.max,
										value: moderationDraft.reason,
										onChange: (e) => setModerationDraft((prev) => ({
											...prev,
											reason: e.target.value
										})),
										placeholder: "مثال: تكرار تبديل التبويبات أثناء الامتحان الرسمي أو بيانات غير حقيقية",
										className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-end gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setModeratingUid(null),
											className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-300",
											children: "إلغاء"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: isBusyModeration,
											onClick: () => void handleSaveModeration(profile),
											className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg px-4 text-xs font-bold text-white disabled:opacity-60 ${moderationDraft.status === "banned" ? "bg-rose-600 hover:bg-rose-700" : moderationDraft.status === "suspended" ? "bg-amber-600 hover:bg-amber-700" : "bg-emerald-600 hover:bg-emerald-700"}`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isBusyModeration ? "جارٍ التنفيذ..." : moderationDraft.status === "banned" ? "تأكيد الحظر النهائي" : moderationDraft.status === "suspended" ? "تنفيذ الإيقاف المؤقت" : "إعادة تفعيل الحساب" })
										})]
									})
								]
							}),
							isExpanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-4 border-t border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#111827]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["معرّف الحساب: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-mono",
											dir: "ltr",
											children: profile.uid
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3",
											children: [profile.statusUpdatedAtMs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["آخر إجراء إداري: ", formatArabicDateTime(profile.statusUpdatedAtMs)] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["آخر تحديث للبيانات: ", formatArabicDate(profile.updatedAtMs)] })]
										})]
									}),
									(customExams.length > 0 || baseCatalog.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-[#090E1A]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-2 text-xs font-bold text-[#0F172A] dark:text-[#F1F5F9]",
												children: "فتح محاولة إضافية أو تقييد امتحان محدد لهذا الطالب"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														value: chosenExamId,
														onChange: (e) => setSelectedExamForUnlock((prev) => ({
															...prev,
															[profile.uid]: e.target.value
														})),
														className: "min-h-[36px] flex-1 rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
														children: [customExams.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
															label: "الامتحانات المخصصة",
															children: customExams.map((ex) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
																value: ex.id,
																children: [
																	ex.title,
																	" (",
																	ex.maxAttempts > 0 ? `حد ${ex.maxAttempts}` : "مفتوح",
																	")"
																]
															}, ex.id))
														}), baseCatalog.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
															label: "المواد الأساسية",
															children: baseCatalog.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
																value: subj.id,
																children: [
																	subj.title,
																	" (",
																	(subj.maxAttempts ?? 0) > 0 ? `حد ${subj.maxAttempts}` : "مفتوح",
																	")"
																]
															}, subj.id))
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: !chosenExamId || unlockBusyKey === `${chosenExamId}__${profile.uid}`,
														onClick: () => handleGrantAttempt(profile.uid, chosenExamId, 1),
														className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg bg-[#1D4ED8] px-3 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"+1 محاولة (الحالي: ",
															unlockObj?.extraAttempts ?? 0,
															")"
														] })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: !chosenExamId || unlockBusyKey === `${chosenExamId}__${profile.uid}`,
														onClick: () => handleToggleStudentBlock(profile.uid, chosenExamId, !unlockObj?.isBlocked),
														className: `inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-lg border px-3 text-xs font-semibold ${unlockObj?.isBlocked ? "border-emerald-500/40 text-emerald-700 dark:text-emerald-400" : "border-rose-500/40 text-rose-700 dark:text-rose-400"}`,
														children: unlockObj?.isBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح هذا الامتحان للطالب" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل هذا الامتحان للطالب" })] })
													})
												]
											}),
											studentUnlocks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-2.5 text-[11px] dark:border-slate-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-slate-500 dark:text-slate-400",
													children: "أذونات نشطة:"
												}), studentUnlocks.map((u) => {
													const title = customExams.find((ex) => ex.id === u.examId)?.title ?? baseCatalog.find((s) => s.id === u.examId)?.title ?? u.examId;
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `font-semibold tabular-nums ${u.isBlocked ? "text-rose-600 dark:text-rose-400" : "text-emerald-700 dark:text-emerald-400"}`,
														children: [
															title,
															": ",
															u.isBlocked ? "مقيد" : `+${u.extraAttempts} محاولة`
														]
													}, u.id);
												})]
											})
										]
									}),
									attempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-slate-500 dark:text-slate-400",
										children: "لم يُسلم هذا الطالب أي امتحان سحابي بعد."
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#090E1A]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
											className: "w-full text-right text-xs",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
												className: "border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "المادة / الامتحان"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "حالة التصحيح"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "الدرجة"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "النسبة"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "الزمن"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "التاريخ"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
														className: "px-3 py-2 font-semibold",
														children: "إجراء"
													})
												] })
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
												className: "divide-y divide-slate-200 dark:divide-slate-800",
												children: attempts.map((att) => {
													const isExt = isExternalLaunchAttempt(att, customExams);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
															children: att.subjectTitle
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 text-slate-500 dark:text-slate-400",
															children: isExt ? "امتحان خارجي / HTML" : att.reviewStatus === "pending" ? "بانتظار مراجعة المقالي" : att.reviewStatus === "reviewed" ? `معتمد (${att.essayScore ?? 0} مقالي)` : "مكتمل"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 font-mono tabular-nums text-[#0F172A] dark:text-[#F1F5F9]",
															children: isExt ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																className: "font-sans text-slate-500 dark:text-slate-400",
																children: "تم الفتح"
															}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																dir: "ltr",
																children: [
																	att.score,
																	" / ",
																	att.maxScore
																]
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
															children: isExt ? "—" : `${att.percentage}%`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 font-mono text-slate-500 dark:text-slate-400",
															children: isExt ? "—" : formatCountdown(att.durationSeconds)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2 text-slate-500 dark:text-slate-400",
															children: formatArabicDate(att.completedAt)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
															className: "px-3 py-2",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busyAttemptId === att.id,
																onClick: () => handleDeleteAttempt(att.id),
																"aria-label": `حذف نتيجة ${att.subjectTitle}`,
																className: "cursor-pointer rounded p-1 text-rose-600 hover:bg-rose-50 disabled:opacity-50 dark:text-rose-400 dark:hover:bg-rose-500/10",
																children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
																	className: "h-3.5 w-3.5",
																	"aria-hidden": "true"
																})
															})
														})
													] }, att.id);
												})
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-3 dark:border-slate-800",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-slate-500 dark:text-slate-400",
											children: "حذف سجل الطالب يزيل بياناته من الدليل فقط ولا يحذف محاولاته المؤرشفة."
										}), confirmDeleteStudentUid === profile.uid ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: deletingStudentUid === profile.uid,
												onClick: () => void handleDeleteStudentProfile(profile),
												className: "min-h-[34px] cursor-pointer rounded-lg bg-rose-600 px-3 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
												children: deletingStudentUid === profile.uid ? "جارٍ الحذف..." : "تأكيد حذف السجل نهائياً"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setConfirmDeleteStudentUid(null),
												className: "min-h-[34px] cursor-pointer rounded-lg border border-slate-300 bg-white px-2.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-[#090E1A] dark:text-slate-400",
												children: "إلغاء"
											})]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setConfirmDeleteStudentUid(profile.uid),
											className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#090E1A] dark:text-rose-300 dark:hover:bg-rose-500/10",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف سجل الطالب" })]
										})]
									})
								]
							})
						]
					}, profile.uid);
				})
			}),
			unlinkedAttempts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#090E1A]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
						children: [
							"تسليمات الطلاب بدون حساب مسجل (",
							unlinkedAttempts.length,
							")"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-slate-500 dark:text-slate-400",
						children: "محاولات أداها زوار دون إنشاء ملف شخصي وتصل تلقائياً للإدارة."
					})] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#111827]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full text-right text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
							className: "border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "اسم الطالب"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "المادة / الامتحان"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "الدرجة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "النسبة"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "التاريخ"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-3 py-2 font-semibold",
									children: "حذف"
								})
							] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
							className: "divide-y divide-slate-200 dark:divide-slate-800",
							children: unlinkedAttempts.map((att) => {
								const isExt = isExternalLaunchAttempt(att, customExams);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
										children: att.studentName
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-slate-600 dark:text-slate-300",
										children: att.subjectTitle
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 font-mono tabular-nums",
										dir: "ltr",
										children: isExt ? "—" : `${att.score} / ${att.maxScore}`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
										children: isExt ? "—" : `${att.percentage}%`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2 text-slate-500 dark:text-slate-400",
										children: formatArabicDate(att.completedAt)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "px-3 py-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											disabled: busyAttemptId === att.id,
											onClick: () => handleDeleteAttempt(att.id),
											"aria-label": `حذف نتيجة ${att.studentName}`,
											className: "cursor-pointer rounded p-1 text-rose-600 hover:bg-rose-50 disabled:opacity-50 dark:text-rose-400 dark:hover:bg-rose-500/10",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											})
										})
									})
								] }, att.id);
							})
						})]
					})
				})]
			})
		]
	});
}
// src/components/SubjectContentEditor.tsx
function SubjectContentEditor({ baseCatalog, overrides, userUid, onOpenAnalytics }) {
	const [selectedId, setSelectedId] = (0, import_react.useState)(baseCatalog[0].id);
	const [title, setTitle] = (0, import_react.useState)("");
	const [subtitle, setSubtitle] = (0, import_react.useState)("");
	const [grade, setGrade] = (0, import_react.useState)("");
	const [scopeLabel, setScopeLabel] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [durationMinutes, setDurationMinutes] = (0, import_react.useState)(45);
	const [totalMarks, setTotalMarks] = (0, import_react.useState)(50);
	const [isHidden, setIsHidden] = (0, import_react.useState)(false);
	const [isLocked, setIsLocked] = (0, import_react.useState)(false);
	const [lockReason, setLockReason] = (0, import_react.useState)("");
	const [requiresAccessCode, setRequiresAccessCode] = (0, import_react.useState)(false);
	const [accessCode, setAccessCode] = (0, import_react.useState)("");
	const [accessCodeHash, setAccessCodeHash] = (0, import_react.useState)("");
	const [maxAttempts, setMaxAttempts] = (0, import_react.useState)(0);
	const [antiCopyEnabled, setAntiCopyEnabled] = (0, import_react.useState)(true);
	const [tabSwitchLimit, setTabSwitchLimit] = (0, import_react.useState)(3);
	const [shuffleQuestions, setShuffleQuestions] = (0, import_react.useState)(false);
	const [shuffleOptions, setShuffleOptions] = (0, import_react.useState)(false);
	const [passingPercentage, setPassingPercentage] = (0, import_react.useState)(50);
	const [showResultsImmediately, setShowResultsImmediately] = (0, import_react.useState)(true);
	const [unitsText, setUnitsText] = (0, import_react.useState)("");
	const [questions, setQuestions] = (0, import_react.useState)([]);
	const [uploadingCover, setUploadingCover] = (0, import_react.useState)(false);
	const [uploadingQImgs, setUploadingQImgs] = (0, import_react.useState)(false);
	const [showCoverUrlInput, setShowCoverUrlInput] = (0, import_react.useState)(false);
	const [coverUrlDraft, setCoverUrlDraft] = (0, import_react.useState)("");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [confirmReset, setConfirmReset] = (0, import_react.useState)(false);
	const [confirmDeleteSubject, setConfirmDeleteSubject] = (0, import_react.useState)(false);
	const [isDirty, setIsDirty] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [copiedCode, setCopiedCode] = (0, import_react.useState)(false);
	const prevSelectedIdRef = (0, import_react.useRef)(null);
	const loadSubjectIntoForm = (targetId, clearFeedback = true) => {
		const base = baseCatalog.find((s) => s.id === targetId) ?? baseCatalog[0];
		const ov = overrides[targetId];
		setTitle(ov?.title ?? base.title);
		setSubtitle(ov?.subtitle ?? base.subtitle);
		setGrade(ov?.grade ?? base.grade);
		setScopeLabel(ov?.scopeLabel ?? base.scopeLabel);
		setImageUrl(ov?.imageUrl ?? base.imageUrl ?? "");
		setDurationMinutes(ov?.durationMinutes ?? base.durationMinutes);
		setTotalMarks(ov?.totalMarks ?? base.totalMarks);
		setIsHidden(ov?.isHidden ?? false);
		setIsLocked(Boolean(ov?.isLocked));
		setLockReason(ov?.lockReason ?? "");
		setRequiresAccessCode(Boolean(ov?.requiresAccessCode));
		setAccessCode("");
		setAccessCodeHash(ov?.accessCodeHash ?? "");
		setMaxAttempts(Number(ov?.maxAttempts ?? 0));
		setAntiCopyEnabled(ov?.antiCopyEnabled ?? true);
		setTabSwitchLimit(Number(ov?.tabSwitchLimit ?? 3));
		setShuffleQuestions(Boolean(ov?.shuffleQuestions));
		setShuffleOptions(Boolean(ov?.shuffleOptions));
		setPassingPercentage(typeof ov?.passingPercentage === "number" ? ov.passingPercentage : 50);
		setShowResultsImmediately(ov?.showResultsImmediately !== false);
		setUnitsText((ov?.units ?? base.units).join("\n"));
		setQuestions(ov?.questions ? ov.questions.map((q) => ({ ...q })) : base.questions.map((q) => ({ ...q })));
		setConfirmReset(false);
		setConfirmDeleteSubject(false);
		if (clearFeedback) {
			setErrors([]);
			setNotice(null);
		}
	};
	const currentOverride = overrides[selectedId];
	(0, import_react.useEffect)(() => {
		if (prevSelectedIdRef.current !== selectedId) {
			prevSelectedIdRef.current = selectedId;
			setIsDirty(false);
			loadSubjectIntoForm(selectedId, true);
			if (overrides[selectedId]?.requiresAccessCode) loadStaffSubjectAccessCode(selectedId).then((plain) => {
				if (plain && prevSelectedIdRef.current === selectedId) setAccessCode(plain);
			});
			return;
		}
		if (!isDirty) {
			loadSubjectIntoForm(selectedId, false);
			if (currentOverride?.requiresAccessCode) loadStaffSubjectAccessCode(selectedId).then((plain) => {
				if (plain && prevSelectedIdRef.current === selectedId) setAccessCode(plain);
			});
		}
	}, [selectedId, currentOverride]);
	const parsedUnits = unitsText.split("\n").map((u) => u.trim()).filter((u) => u.length > 0);
	const uploadCoverFile = async (file) => {
		setUploadingCover(true);
		setErrors([]);
		try {
			const refUrl = await uploadImageAssetUnlimited({
				file,
				ownerUid: userUid,
				visibility: "public"
			});
			setIsDirty(true);
			setImageUrl(refUrl);
		} catch (err) {
			setErrors([err instanceof Error ? err.message : "فشل رفع صورة المادة."]);
		} finally {
			setUploadingCover(false);
		}
	};
	const handleUploadSubjectCover = (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		uploadCoverFile(file);
	};
	const handlePasteCover = (e) => {
		const items = e.clipboardData?.items;
		if (!items) return;
		for (const item of items) if (item.kind === "file" && item.type.startsWith("image/")) {
			const blob = item.getAsFile();
			if (blob) {
				e.preventDefault();
				uploadCoverFile(blob);
				return;
			}
		}
	};
	const handleSaveSubject = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validateSubjectOverrideInput({
			subjectId: selectedId,
			title,
			subtitle,
			grade,
			scopeLabel,
			imageUrl,
			durationMinutes,
			totalMarks,
			isHidden,
			isLocked,
			lockReason,
			requiresAccessCode,
			accessCode,
			accessCodeHash,
			maxAttempts,
			antiCopyEnabled,
			tabSwitchLimit,
			shuffleQuestions,
			shuffleOptions,
			passingPercentage,
			showResultsImmediately,
			units: parsedUnits,
			questions
		});
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setSaving(true);
		const subjectRef = doc(db, "subject_overrides", selectedId);
		const hasExistingOverride = Boolean(overrides[selectedId]);
		let finalHash = validated.sanitized.accessCodeHash ?? "";
		const trimmedCode = accessCode.trim();
		if (validated.sanitized.requiresAccessCode) {
			if (trimmedCode.length >= 2) finalHash = await hashExamAccessCode(selectedId, trimmedCode);
			if (!finalHash) {
				setSaving(false);
				setErrors(["عند تفعيل كود الدخول، يرجى كتابة كود سري لا يقل عن حرفين."]);
				return;
			}
		} else finalHash = "";
		const payload = {
			title: validated.sanitized.title,
			subtitle: validated.sanitized.subtitle,
			grade: validated.sanitized.grade,
			scopeLabel: validated.sanitized.scopeLabel,
			imageUrl: validated.sanitized.imageUrl ?? "",
			durationMinutes: validated.sanitized.durationMinutes,
			totalMarks: validated.sanitized.totalMarks,
			isHidden: validated.sanitized.isHidden,
			isLocked: Boolean(validated.sanitized.isLocked),
			lockReason: validated.sanitized.lockReason ?? "",
			requiresAccessCode: Boolean(validated.sanitized.requiresAccessCode),
			accessCodeHash: finalHash,
			maxAttempts: Number(validated.sanitized.maxAttempts ?? 0),
			antiCopyEnabled: validated.sanitized.antiCopyEnabled ?? true,
			tabSwitchLimit: Number(validated.sanitized.tabSwitchLimit ?? 3),
			shuffleQuestions: Boolean(validated.sanitized.shuffleQuestions),
			shuffleOptions: Boolean(validated.sanitized.shuffleOptions),
			passingPercentage: Number(validated.sanitized.passingPercentage ?? 50),
			showResultsImmediately: validated.sanitized.showResultsImmediately !== false,
			isActiveRecord: true,
			units: validated.sanitized.units,
			questions: validated.sanitized.questions,
			updatedBy: userUid,
			updatedAt: serverTimestamp()
		};
		try {
			if (hasExistingOverride) await updateDoc(subjectRef, payload);
			else await setDoc(subjectRef, {
				subjectId: validated.sanitized.subjectId,
				...payload
			});
			await saveSubjectOverrideAccessCode({
				subjectId: selectedId,
				requiresAccessCode: Boolean(validated.sanitized.requiresAccessCode),
				rawAccessCode: trimmedCode,
				authorUid: userUid
			});
			clearExamAccessVerified(selectedId);
			setAccessCodeHash(finalHash);
			setQuestions(validated.sanitized.questions);
			setUnitsText(validated.sanitized.units.join("\n"));
			setIsDirty(false);
			setNotice("تم حفظ تعديلات المادة وإعدادات المحاولات والأمان بنجاح.");
		} catch (error) {
			console.error("Subject override save failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر حفظ تعديلات المادة في قاعدة البيانات. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	const handleDeleteFromLibrary = async () => {
		setSaving(true);
		setErrors([]);
		setNotice(null);
		const base = baseCatalog.find((s) => s.id === selectedId) ?? baseCatalog[0];
		const subjectRef = doc(db, "subject_overrides", selectedId);
		const hasExistingOverride = Boolean(overrides[selectedId]);
		const payload = {
			title: (title || base.title).trim().slice(0, 160),
			subtitle: (subtitle || base.subtitle).trim().slice(0, 1e3),
			grade: (grade || base.grade).trim().slice(0, 100),
			scopeLabel: (scopeLabel || base.scopeLabel).trim().slice(0, 120),
			imageUrl: "",
			durationMinutes: Math.max(1, Number(durationMinutes) || base.durationMinutes),
			totalMarks: Math.max(1, Number(totalMarks) || base.totalMarks),
			isHidden: true,
			isLocked: true,
			lockReason: "تمت إزالة هذه المادة من المكتبة",
			requiresAccessCode: false,
			accessCodeHash: "",
			maxAttempts: 0,
			antiCopyEnabled: true,
			tabSwitchLimit: 3,
			shuffleQuestions: false,
			shuffleOptions: false,
			passingPercentage: 50,
			showResultsImmediately: true,
			isActiveRecord: true,
			units: [],
			questions: [],
			updatedBy: userUid,
			updatedAt: serverTimestamp()
		};
		try {
			if (hasExistingOverride) await updateDoc(subjectRef, payload);
			else await setDoc(subjectRef, {
				subjectId: selectedId,
				...payload
			});
			setIsHidden(true);
			setQuestions([]);
			setUnitsText("");
			setConfirmDeleteSubject(false);
			setIsDirty(false);
			setNotice("تم حذف المادة وإزالتها من مكتبة الطلاب بنجاح.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر إزالة المادة من المكتبة. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	const handleResetDefault = async () => {
		setSaving(true);
		setErrors([]);
		setNotice(null);
		try {
			try {
				await deleteDoc(doc(db, "subject_overrides", selectedId, "secrets", "config"));
			} catch {}
			await deleteDoc(doc(db, "subject_overrides", selectedId));
			const base = baseCatalog.find((s) => s.id === selectedId) ?? baseCatalog[0];
			setTitle(base.title);
			setSubtitle(base.subtitle);
			setGrade(base.grade);
			setScopeLabel(base.scopeLabel);
			setImageUrl(base.imageUrl ?? "");
			setDurationMinutes(base.durationMinutes);
			setTotalMarks(base.totalMarks);
			setIsHidden(false);
			setIsLocked(false);
			setLockReason("");
			setRequiresAccessCode(false);
			setAccessCode("");
			setAccessCodeHash("");
			setMaxAttempts(0);
			setAntiCopyEnabled(true);
			setTabSwitchLimit(3);
			setShuffleQuestions(false);
			setShuffleOptions(false);
			setPassingPercentage(50);
			setShowResultsImmediately(true);
			setUnitsText(base.units.join("\n"));
			setQuestions(base.questions.map((q) => ({ ...q })));
			setIsDirty(false);
			setConfirmReset(false);
			setConfirmDeleteSubject(false);
			setNotice("تمت استعادة المحتوى الأصلي الافتراضي للمادة بنجاح.");
		} catch (error) {
			console.error("Subject reset failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر استعادة المحتوى الافتراضي للمادة. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	const hasOverride = Boolean(overrides[selectedId]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
				children: "تعديل المواد الدراسية وبنوك الأسئلة"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-slate-500 dark:text-slate-400",
				children: "عدّل بيانات أي مادة أو أضف أسئلة وصوراً بأي حجم بدون حدود."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [
					onOpenAnalytics && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onOpenAnalytics({
							id: selectedId,
							title,
							passingPercentage
						}),
						className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#60A5FA] dark:hover:bg-slate-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نتائج وتحليل المادة" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "subject-editor-select",
						className: "sr-only",
						children: "اختر المادة للتعديل"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "subject-editor-select",
						value: selectedId,
						onChange: (e) => setSelectedId(e.target.value),
						className: "min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-semibold text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
						children: baseCatalog.map((subj) => {
							const ov = overrides[subj.id];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
								value: subj.id,
								children: [ov?.title ?? subj.title, ov?.isHidden ? " (محذوفة / مخفية)" : ov ? " (معدّلة)" : ""]
							}, subj.id);
						})
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit: handleSaveSubject,
			className: "space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#090E1A]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "ov-title",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "عنوان المادة"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "ov-title",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.title.max,
							value: title,
							onChange: (e) => {
								setIsDirty(true);
								setTitle(e.target.value);
							},
							className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "ov-grade",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "الصف الدراسي"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "ov-grade",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.grade.max,
							value: grade,
							onChange: (e) => {
								setIsDirty(true);
								setGrade(e.target.value);
							},
							className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "ov-subtitle",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "وصف المادة التفصيلي"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "ov-subtitle",
								rows: 2,
								required: true,
								maxLength: BLUEPRINT_LIMITS.subjectDescription.max,
								value: subtitle,
								onChange: (e) => {
									setIsDirty(true);
									setSubtitle(e.target.value);
								},
								className: "w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "ov-scope",
							className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: "نطاق المنهج"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "ov-scope",
							type: "text",
							required: true,
							maxLength: BLUEPRINT_LIMITS.scopeLabel.max,
							value: scopeLabel,
							onChange: (e) => {
								setIsDirty(true);
								setScopeLabel(e.target.value);
							},
							className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "ov-duration",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "المدة (دقيقة)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "ov-duration",
								type: "number",
								min: 1,
								max: 360,
								value: durationMinutes,
								onChange: (e) => {
									setIsDirty(true);
									setDurationMinutes(Number(e.target.value));
								},
								className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "ov-marks",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "الدرجة الكلية"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "ov-marks",
								type: "number",
								min: 1,
								max: 1e3,
								value: totalMarks,
								onChange: (e) => {
									setIsDirty(true);
									setTotalMarks(Number(e.target.value));
								},
								className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							tabIndex: 0,
							onPaste: handlePasteCover,
							className: "sm:col-span-2 rounded-lg border border-dashed border-slate-300 bg-white p-3.5 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/35 dark:border-slate-700 dark:bg-[#111827] dark:focus:ring-[#60A5FA]/35",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
										children: "صورة غلاف المادة (اختياري — يدعم اللصق بـ Ctrl+V أو رابط مباشر)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => {
													setIsDirty(true);
													setImageUrl("");
												},
												className: "inline-flex cursor-pointer items-center gap-1 rounded border border-rose-300 px-2.5 py-1 text-xs text-rose-600 dark:border-rose-500/30 dark:text-rose-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إزالة" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setShowCoverUrlInput((s) => !s),
												className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رابط صورة" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8]/10 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8]/20 dark:bg-[#2563EB]/20 dark:text-[#60A5FA] dark:hover:bg-[#2563EB]/30",
												children: [
													uploadingCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingCover ? "جارٍ الرفع..." : "تغيير / رفع صورة" }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "file",
														accept: "image/*",
														disabled: uploadingCover,
														onChange: handleUploadSubjectCover,
														className: "sr-only"
													})
												]
											})
										]
									})]
								}),
								showCoverUrlInput && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2.5 flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "url",
										dir: "ltr",
										value: coverUrlDraft,
										onChange: (e) => {
											setCoverUrlDraft(e.target.value);
											if (errors.length > 0) setErrors([]);
										},
										placeholder: "https://... (أو رابط مشاركة Google Drive)",
										className: "min-h-[34px] flex-1 rounded border border-slate-300 bg-slate-50 px-2.5 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											const normalized = normalizeExternalImageUrl(coverUrlDraft);
											if (normalized) {
												setIsDirty(true);
												setImageUrl(normalized);
												setCoverUrlDraft("");
												setShowCoverUrlInput(false);
												setErrors([]);
											} else setErrors(["رابط الصورة غير صالح أو غير آمن. استخدم رابط https:// أو Google Drive أو صورة PNG/JPG/WEBP."]);
										},
										className: "cursor-pointer rounded bg-[#1D4ED8] px-3 py-1 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
										children: "إضافة"
									})]
								}),
								imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
									src: imageUrl,
									alt: title,
									className: "mt-3 max-h-36 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "ov-units",
								className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
								children: "أسماء الوحدات أو الدروس (كل وحدة في سطر)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "ov-units",
								rows: 3,
								value: unitsText,
								onChange: (e) => {
									setIsDirty(true);
									setUnitsText(e.target.value);
								},
								className: "w-full rounded-lg border border-slate-300 bg-white p-3 text-xs leading-relaxed text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعدادات الحماية والأكواد والمحاولات" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: isHidden,
										onChange: (e) => {
											setIsDirty(true);
											setIsHidden(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء هذه المادة عن الطلاب مؤقتاً" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-rose-700 dark:text-rose-300",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: isLocked,
										onChange: (e) => {
											setIsDirty(true);
											setIsLocked(e.target.checked);
										},
										className: "h-4 w-4 accent-rose-600"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل دخول الامتحان مؤقتاً أمام جميع الطلاب" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: requiresAccessCode,
										onChange: (e) => {
											setIsDirty(true);
											setRequiresAccessCode(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل كود دخول سري" })]
								})
							]
						}),
						requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "ov-access-code",
							className: "mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
								className: "h-3.5 w-3.5 text-amber-500",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "كود الدخول السري للمادة (يُحفظ مشفراً للطلاب)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "ov-access-code",
									type: "text",
									dir: "ltr",
									maxLength: 64,
									value: accessCode,
									onChange: (e) => {
										setIsDirty(true);
										setAccessCode(e.target.value);
									},
									placeholder: "مثال: ROYAL2026",
									className: "min-h-[38px] flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setIsDirty(true);
										setAccessCode(generateRandomAccessCode("SUB"));
									},
									className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
										className: "h-3.5 w-3.5 text-amber-500",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "توليد كود عشوائي" })]
								}),
								accessCode.trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										navigator.clipboard?.writeText(accessCode.trim()).then(() => {
											setCopiedCode(true);
											setTimeout(() => setCopiedCode(false), 1800);
										}).catch(() => {});
									},
									className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
									children: copiedCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم النسخ" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسخ" })] })
								})
							]
						})] }),
						isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							htmlFor: "ov-lock-reason",
							className: "mb-1 flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "h-3.5 w-3.5 text-rose-500",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رسالة الإغلاق الظاهرة للطلاب (اختياري)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "ov-lock-reason",
							type: "text",
							maxLength: 280,
							value: lockReason,
							onChange: (e) => {
								setIsDirty(true);
								setLockReason(e.target.value);
							},
							placeholder: "مثال: الامتحان مغلق مؤقتاً حتى موعد المراجعة...",
							className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "ov-max-attempts",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
									children: "الحد الأقصى للمحاولات (0 = مفتوح)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "ov-max-attempts",
									type: "number",
									min: 0,
									max: 1e3,
									value: maxAttempts,
									onChange: (e) => {
										setIsDirty(true);
										setMaxAttempts(Math.max(0, Number(e.target.value) || 0));
									},
									className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "ov-passing-pct",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
									children: "نسبة النجاح المطلوبة (%)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "ov-passing-pct",
									type: "number",
									min: 0,
									max: 100,
									value: passingPercentage,
									onChange: (e) => {
										setIsDirty(true);
										setPassingPercentage(Math.max(0, Math.min(100, Number(e.target.value) || 0)));
									},
									className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "ov-tab-limit",
									className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
									children: "حد تبديل التبويبات (0 = تحذير فقط)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "ov-tab-limit",
									type: "number",
									min: 0,
									max: 50,
									value: tabSwitchLimit,
									onChange: (e) => {
										setIsDirty(true);
										setTabSwitchLimit(Math.max(0, Number(e.target.value) || 0));
									},
									className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
								})] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-4 pt-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: antiCopyEnabled,
										onChange: (e) => {
											setIsDirty(true);
											setAntiCopyEnabled(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "منع النسخ والنقر الأيمن" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: shuffleQuestions,
										onChange: (e) => {
											setIsDirty(true);
											setShuffleQuestions(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ترتيب الأسئلة عشوائياً" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: shuffleOptions,
										onChange: (e) => {
											setIsDirty(true);
											setShuffleOptions(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ترتيب الاختيارات عشوائياً" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "checkbox",
										checked: showResultsImmediately,
										onChange: (e) => {
											setIsDirty(true);
											setShowResultsImmediately(e.target.checked);
										},
										className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار نموذج الإجابة فوراً" })]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveQuestionsBuilder, {
					questions,
					onChange: (next) => {
						setIsDirty(true);
						setQuestions(next);
					},
					staffUid: userUid,
					units: parsedUnits,
					idPrefix: selectedId,
					onUploadingChange: setUploadingQImgs,
					onSyncTotalMarks: (sum) => {
						setIsDirty(true);
						setTotalMarks(Math.max(1, sum));
					}
				}),
				errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					role: "alert",
					className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
					children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
				}),
				notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
					children: notice
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [confirmDeleteSubject ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: saving,
								onClick: handleDeleteFromLibrary,
								className: "min-h-[40px] cursor-pointer rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
								children: "تأكيد حذف المادة من المكتبة"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmDeleteSubject(false),
								className: "min-h-[40px] cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
								children: "إلغاء"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setConfirmReset(false);
								setConfirmDeleteSubject(true);
							},
							className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف المادة من المكتبة" })]
						}), hasOverride ? confirmReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: saving,
								onClick: handleResetDefault,
								className: "min-h-[40px] cursor-pointer rounded-lg bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60",
								children: "تأكيد الاستعادة للأصل"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setConfirmReset(false),
								className: "min-h-[40px] cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
								children: "إلغاء"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								setConfirmDeleteSubject(false);
								setConfirmReset(true);
							},
							className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استعادة المحتوى الافتراضي" })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs text-slate-500 dark:text-slate-400",
							children: "تستخدم المحتوى الافتراضي حالياً."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: saving || uploadingCover || uploadingQImgs,
						className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "جارٍ الحفظ..." : uploadingQImgs || uploadingCover ? "بانتظار رفع الصور..." : "حفظ تعديلات المادة" })]
					})]
				})
			]
		})]
	});
}
// src/components/SupportTicketsAdminTab.tsx
var CATEGORY_LABELS = {
	login_issue: "مشكلة تسجيل دخول",
	exam_issue: "مشكلة في امتحان/صور",
	attempts_request: "طلب محاولة/كود",
	suggestion: "مقترح تطوير",
	other: "استفسار عام"
};
var STATUS_LABELS = {
	open: {
		label: "مفتوحة",
		cls: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
	},
	in_progress: {
		label: "قيد المتابعة",
		cls: "border-blue-500/30 bg-blue-500/10 text-[#1D4ED8] dark:text-[#60A5FA]"
	},
	resolved: {
		label: "تم الحل",
		cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
	}
};
function toWhatsAppDigits(phone) {
	const digits = phone.replace(/[^0-9]/g, "");
	if (digits.startsWith("01") && digits.length === 11) return `2${digits}`;
	return digits;
}
function formatMessageTime(ms) {
	if (!ms) return "الآن";
	try {
		return new Date(ms).toLocaleTimeString("ar-EG", {
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function SupportTicketsAdminTab({ tickets, staffUid }) {
	const [filterStatus, setFilterStatus] = (0, import_react.useState)("all");
	const [queryText, setQueryText] = (0, import_react.useState)("");
	const [selectedId, setSelectedId] = (0, import_react.useState)("");
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [loadingMessages, setLoadingMessages] = (0, import_react.useState)(false);
	const [replyDraft, setReplyDraft] = (0, import_react.useState)("");
	const [replyFiles, setReplyFiles] = (0, import_react.useState)([]);
	const [replyAudio, setReplyAudio] = (0, import_react.useState)(null);
	const [uploadProgressLabel, setUploadProgressLabel] = (0, import_react.useState)(null);
	const [zoomedImage, setZoomedImage] = (0, import_react.useState)(null);
	const [sending, setSending] = (0, import_react.useState)(false);
	const [draggingReply, setDraggingReply] = (0, import_react.useState)(false);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [bulkBusy, setBulkBusy] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const [errorMsg, setErrorMsg] = (0, import_react.useState)(null);
	const chatEndRef = (0, import_react.useRef)(null);
	const normalizedQuery = queryText.trim().toLowerCase();
	const visibleTickets = (0, import_react.useMemo)(() => tickets.filter((t) => {
		if (filterStatus !== "all" && t.status !== filterStatus) return false;
		if (!normalizedQuery) return true;
		return `${t.senderName} ${t.contactPhone} ${t.senderEmail ?? ""} ${t.subject} ${t.message} ${t.lastMessageText ?? ""}`.toLowerCase().includes(normalizedQuery);
	}), [
		tickets,
		filterStatus,
		normalizedQuery
	]);
	(0, import_react.useEffect)(() => {
		if (visibleTickets.length === 0) {
			setSelectedId("");
			return;
		}
		if (!selectedId || !visibleTickets.some((t) => t.id === selectedId)) setSelectedId(visibleTickets[0].id);
	}, [visibleTickets, selectedId]);
	const activeTicket = (0, import_react.useMemo)(() => tickets.find((t) => t.id === selectedId) ?? null, [tickets, selectedId]);
	(0, import_react.useEffect)(() => {
		setReplyFiles([]);
		setReplyAudio(null);
		setUploadProgressLabel(null);
	}, [activeTicket?.id]);
	(0, import_react.useEffect)(() => {
		if (!activeTicket) {
			setMessages([]);
			setLoadingMessages(false);
			return;
		}
		setLoadingMessages(true);
		const q = query(collection(db, "support_tickets", activeTicket.id, "messages"), limit(200));
		const unsub = onSnapshot(q, (snap) => {
			const items = snap.docs.map((d) => {
				const data = d.data();
				return {
					id: d.id,
					ticketId: String(data.ticketId ?? activeTicket.id),
					senderRole: data.senderRole === "staff" ? "staff" : "visitor",
					senderUid: String(data.senderUid ?? ""),
					senderName: String(data.senderName ?? ""),
					text: String(data.text ?? ""),
					attachments: sanitizeSupportAttachmentRefs(data.attachments),
					createdAtMs: typeof data.createdAt?.toMillis === "function" ? data.createdAt.toMillis() : void 0
				};
			});
			items.sort((a, b) => (a.createdAtMs ?? Number.MAX_SAFE_INTEGER) - (b.createdAtMs ?? Number.MAX_SAFE_INTEGER));
			setMessages(items);
			setLoadingMessages(false);
		}, () => {
			setMessages([]);
			setLoadingMessages(false);
		});
		return () => unsub();
	}, [activeTicket?.id]);
	const renderedMessages = (0, import_react.useMemo)(() => {
		if (!activeTicket) return [];
		const list = [];
		if (!messages.some((m) => m.senderRole === "visitor" && m.text.trim() === activeTicket.message.trim()) && (activeTicket.message.trim() || (activeTicket.attachments?.length ?? 0) > 0)) list.push({
			id: "initial-visitor",
			ticketId: activeTicket.id,
			senderRole: "visitor",
			senderUid: activeTicket.studentUid,
			senderName: activeTicket.senderName,
			text: activeTicket.message,
			attachments: activeTicket.attachments,
			createdAtMs: activeTicket.createdAtMs
		});
		list.push(...messages);
		if (activeTicket.adminReply && !messages.some((m) => m.senderRole === "staff" && m.text.trim() === activeTicket.adminReply?.trim())) list.push({
			id: "legacy-staff",
			ticketId: activeTicket.id,
			senderRole: "staff",
			senderUid: activeTicket.repliedBy || staffUid,
			senderName: "إدارة المنصة",
			text: activeTicket.adminReply,
			createdAtMs: activeTicket.updatedAtMs
		});
		return list;
	}, [
		activeTicket,
		messages,
		staffUid
	]);
	(0, import_react.useEffect)(() => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [activeTicket?.id, renderedMessages.length]);
	const openCount = tickets.filter((t) => t.status === "open").length;
	const inProgressCount = tickets.filter((t) => t.status === "in_progress").length;
	const resolvedCount = tickets.filter((t) => t.status === "resolved").length;
	const deleteTicketAndMessages = async (ticketId) => {
		await deleteTicketAttachmentsCascade(ticketId);
		const msgsSnap = await getDocs(collection(db, "support_tickets", ticketId, "messages"));
		if (!msgsSnap.empty) for (let i = 0; i < msgsSnap.docs.length; i += 200) {
			const batch = writeBatch(db);
			msgsSnap.docs.slice(i, i + 200).forEach((d) => batch.delete(d.ref));
			await batch.commit();
		}
		await deleteDoc(doc(db, "support_tickets", ticketId));
	};
	const queueFiles = (incoming) => {
		if (incoming.length === 0) return;
		const next = [...replyFiles];
		const errs = [];
		for (const file of incoming) {
			if (next.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage) {
				errs.push(`الحد الأقصى هو ${SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage} ملفات في الرد الواحد.`);
				break;
			}
			const check = validateSupportFileCandidate({
				fileName: file.name,
				mimeType: file.type,
				byteSize: file.size
			}, { allowStaffAudio: true });
			if (!check.valid) {
				errs.push(`${file.name}: ${check.error}`);
				continue;
			}
			next.push(file);
		}
		setReplyFiles(next);
		setErrorMsg(errs.length > 0 ? errs.join(" · ") : null);
	};
	const handleFileInputChange = (e) => {
		const picked = Array.from(e.target.files ?? []);
		e.target.value = "";
		queueFiles(picked);
	};
	const handlePasteFiles = (e) => {
		const items = Array.from(e.clipboardData?.items ?? []);
		const pasted = [];
		for (const item of items) if (item.kind === "file") {
			const blob = item.getAsFile();
			if (blob) {
				const ext = blob.type.split("/")[1]?.replace("jpeg", "jpg") || "png";
				pasted.push(blob.name ? blob : new File([blob], `staff_clipboard_${Date.now()}.${ext}`, { type: blob.type || "image/png" }));
			}
		}
		if (pasted.length > 0) {
			e.preventDefault();
			queueFiles(pasted);
		}
	};
	const handleDragOverReply = (e) => {
		e.preventDefault();
		e.stopPropagation();
		if (!draggingReply) setDraggingReply(true);
	};
	const handleDragLeaveReply = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDraggingReply(false);
	};
	const handleDropReply = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDraggingReply(false);
		const dropped = Array.from(e.dataTransfer?.files ?? []);
		if (dropped.length > 0) queueFiles(dropped);
	};
	const handleSendLiveReply = async () => {
		if (!activeTicket || sending) return;
		const allFilesToUpload = [...replyAudio ? [replyAudio.file] : [], ...replyFiles];
		if (allFilesToUpload.length > SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage) {
			setErrorMsg(`الحد الأقصى للمرفقات مع الرسالة الصوتية هو ${SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage} ملفات في الرد الواحد.`);
			return;
		}
		const placeholderRefs = allFilesToUpload.map((f, idx) => ({
			attachmentId: `pending_${idx}`,
			fileName: f.name,
			mimeType: f.type || "application/octet-stream",
			byteSize: f.size,
			isImage: f.type.startsWith("image/")
		}));
		const check = validateSupportMessageInput(replyDraft, placeholderRefs);
		if (!check.valid) {
			setErrorMsg(check.error || "يرجى كتابة نص الرد أو إرفاق ملف أولاً.");
			return;
		}
		setSending(true);
		setErrorMsg(null);
		const textCopy = check.sanitizedText;
		const filesCopy = [...replyFiles];
		const audioCopy = replyAudio;
		setReplyDraft("");
		setReplyFiles([]);
		setReplyAudio(null);
		try {
			const uploadedRefs = [];
			for (let i = 0; i < allFilesToUpload.length; i++) {
				const f = allFilesToUpload[i];
				setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${allFilesToUpload.length} (${f.name})...`);
				const ref = await uploadSupportAttachment({
					ticketId: activeTicket.id,
					file: f,
					uploaderUid: staffUid,
					allowStaffAudio: true,
					onProgress: (done, total) => {
						setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${allFilesToUpload.length} (${f.name}) — ${done}/${total} جزء...`);
					}
				});
				uploadedRefs.push(ref);
			}
			setUploadProgressLabel(null);
			const msgId = generateValidSupportMessageId();
			await setDoc(doc(db, "support_tickets", activeTicket.id, "messages", msgId), {
				ticketId: activeTicket.id,
				senderRole: "staff",
				senderUid: staffUid,
				senderName: "فريق الدعم الفني",
				text: textCopy,
				...uploadedRefs.length > 0 ? { attachments: uploadedRefs } : {},
				createdAt: serverTimestamp()
			});
			const nextStatus = activeTicket.status === "open" ? "in_progress" : activeTicket.status;
			const hasVoice = uploadedRefs.some((r) => isSupportAudioMime(r.mimeType));
			const summaryText = textCopy || (hasVoice ? "رسالة صوتية من فريق الدعم الفني" : `مرفق من الدعم (${uploadedRefs.length}): ${uploadedRefs[0]?.fileName ?? ""}`);
			await updateDoc(doc(db, "support_tickets", activeTicket.id), {
				status: nextStatus,
				adminReply: summaryText.slice(0, 2e3),
				lastMessageText: summaryText.slice(0, 2e3),
				repliedBy: staffUid,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			setUploadProgressLabel(null);
			setReplyDraft(textCopy);
			setReplyFiles(filesCopy);
			setReplyAudio(audioCopy);
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setSending(false);
		}
	};
	const handleChangeStatus = async (ticket, nextStatus) => {
		setBusyId(ticket.id);
		setErrorMsg(null);
		setNotice(null);
		try {
			await updateDoc(doc(db, "support_tickets", ticket.id), {
				status: nextStatus,
				repliedBy: staffUid,
				updatedAt: serverTimestamp()
			});
			setNotice(`تم تحديث حالة المحادثة «${ticket.subject}».`);
		} catch (error) {
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setBusyId(null);
		}
	};
	const handleDeleteOne = async (ticketId) => {
		setBusyId(ticketId);
		setNotice(null);
		setErrorMsg(null);
		try {
			await deleteTicketAndMessages(ticketId);
			setNotice("تم حذف المحادثة ورسائلها ومرفقاتها بالكامل.");
		} catch (error) {
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setBusyId(null);
		}
	};
	const handleDeleteResolved = async () => {
		const targets = tickets.filter((t) => t.status === "resolved");
		if (targets.length === 0) return;
		setBulkBusy(true);
		setNotice(null);
		setErrorMsg(null);
		try {
			for (const t of targets) await deleteTicketAndMessages(t.id);
			setNotice(`تم حذف ${targets.length} محادثة منتهية بمرفقاتها بنجاح.`);
		} catch (error) {
			setErrorMsg(error instanceof Error ? error.message : String(error));
		} finally {
			setBulkBusy(false);
		}
	};
	const handleReplyKeyDown = (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSendLiveReply();
		}
	};
	const canSendReply = Boolean(replyDraft.trim() || replyFiles.length > 0 || replyAudio);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "flex items-center gap-2 text-base font-bold text-[#0B1324] dark:text-[#F1F5F9]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"منصة الدعم الفني المباشر (",
						tickets.length,
						")"
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 dark:text-slate-400",
					children: "محادثة فورية متزامنة مع الطلاب المسجلين مع دعم الصور والملفات أو الرد عبر واتساب."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [[
						{
							id: "all",
							label: `الكل (${tickets.length})`
						},
						{
							id: "open",
							label: `جديدة (${openCount})`
						},
						{
							id: "in_progress",
							label: `متابعة (${inProgressCount})`
						},
						{
							id: "resolved",
							label: `منتهية (${resolvedCount})`
						}
					].map((tab) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setFilterStatus(tab.id),
						className: `cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${filterStatus === tab.id ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300"}`,
						children: tab.label
					}, tab.id)), resolvedCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: bulkBusy,
						onClick: () => void handleDeleteResolved(),
						className: "inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-500/20 disabled:opacity-50 dark:text-rose-300",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مسح المنتهية" })]
					})]
				})]
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notice })]
			}),
			errorMsg && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
				children: errorMsg
			}),
			tickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-10 text-center text-sm text-slate-500 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-400",
				children: "لا توجد محادثات دعم فني حالياً."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 lg:col-span-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "search",
							value: queryText,
							onChange: (e) => setQueryText(e.target.value),
							placeholder: "بحث بالاسم أو الهاتف...",
							className: "min-h-[38px] w-full rounded-xl border border-slate-300 bg-[#F4F6FA] pr-9 pl-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-[480px] space-y-2 overflow-y-auto pl-1",
						children: visibleTickets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-dashed border-slate-300 bg-[#F4F6FA] p-6 text-center text-xs text-slate-500 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-400",
							children: "لا توجد محادثات مطابقة للتصفية أو البحث الحالي."
						}) : visibleTickets.map((t) => {
							const st = STATUS_LABELS[t.status] ?? STATUS_LABELS.open;
							const isSelected = t.id === activeTicket?.id;
							const attCount = t.attachments?.length ?? 0;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelectedId(t.id),
								className: `w-full cursor-pointer rounded-xl border p-3 text-right transition-colors ${isSelected ? "border-[#1D4ED8] bg-blue-50/70 shadow-xs dark:border-[#60A5FA] dark:bg-blue-950/30" : "border-slate-200/80 bg-[#F4F6FA] hover:bg-white dark:border-white/[0.08] dark:bg-[#060A14] dark:hover:bg-[#111B33]"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate text-xs font-bold text-[#0B1324] dark:text-white",
											children: t.senderName
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex shrink-0 items-center gap-1.5",
											children: [attCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												title: `${attCount} مرفق`,
												className: "inline-flex items-center gap-0.5 rounded bg-blue-500/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, { className: "h-2.5 w-2.5" }), attCount]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `rounded border px-1.5 py-0.5 text-[10px] font-bold ${st.cls}`,
												children: st.label
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 truncate text-xs font-semibold text-slate-700 dark:text-slate-200",
										children: t.subject
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400",
										children: t.lastMessageText || t.message
									})
								]
							}, t.id);
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex h-[560px] flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#060A14] lg:col-span-8",
					children: activeTicket ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-[#F4F6FA] px-4 py-3 dark:border-white/[0.08] dark:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-sm font-bold text-[#0B1324] dark:text-white",
											children: activeTicket.senderName
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-300",
											children: activeTicket.contactPhone
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
											children: CATEGORY_LABELS[activeTicket.category] ?? activeTicket.category
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 truncate text-xs text-slate-600 dark:text-slate-300",
									children: [activeTicket.subject, activeTicket.studentUid ? "" : " · (زائر غير مسجل — التواصل عبر واتساب)"]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										"aria-label": "تحديث حالة المحادثة",
										disabled: busyId === activeTicket.id,
										value: activeTicket.status,
										onChange: (e) => void handleChangeStatus(activeTicket, e.target.value),
										className: "min-h-[34px] rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-semibold text-[#0B1324] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-white",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "open",
												children: "مفتوحة"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "in_progress",
												children: "قيد المتابعة"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
												value: "resolved",
												children: "تم الحل"
											})
										]
									}),
									toWhatsAppDigits(activeTicket.contactPhone) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `https://wa.me/${toWhatsAppDigits(activeTicket.contactPhone)}?text=${encodeURIComponent(`مرحباً ${activeTicket.senderName}، بخصوص استفسارك (${activeTicket.subject}): `)}`,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "واتساب" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: busyId === activeTicket.id,
										onClick: () => void handleDeleteOne(activeTicket.id),
										title: "حذف المحادثة",
										className: "cursor-pointer rounded-lg border border-rose-300 p-1.5 text-rose-600 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-400 dark:hover:bg-rose-500/10",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" })
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 space-y-3 overflow-y-auto p-4",
							children: [loadingMessages ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center py-10 text-xs text-slate-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "ml-2 h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل الرسائل..." })]
							}) : renderedMessages.map((msg) => {
								const isStaffMsg = msg.senderRole === "staff";
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `flex flex-col ${isStaffMsg ? "items-start" : "items-end"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${isStaffMsg ? "rounded-tr-sm bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "rounded-tl-sm border border-slate-200/90 bg-[#F4F6FA] text-[#0B1324] dark:border-white/[0.1] dark:bg-[#111B33] dark:text-[#F1F5F9]"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mb-1 text-[10px] font-bold opacity-80",
												children: isStaffMsg ? "رد الدعم الفني" : activeTicket.senderName
											}),
											msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "whitespace-pre-line",
												children: msg.text
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportAttachmentsView, {
												ticketId: activeTicket.id,
												attachments: msg.attachments,
												onDarkBubble: isStaffMsg,
												onZoomImage: (src, title) => setZoomedImage({
													src,
													title
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: `mt-1 text-left text-[10px] tabular-nums ${isStaffMsg ? "text-blue-100" : "text-slate-400"}`,
												children: formatMessageTime(msg.createdAtMs)
											})
										]
									})
								}, msg.id);
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: chatEndRef })]
						}),
						(replyFiles.length > 0 || uploadProgressLabel) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-slate-200/80 bg-[#F4F6FA] px-3.5 py-2 dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [uploadProgressLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadProgressLabel })]
							}), replyFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5",
								children: replyFiles.map((file, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex max-w-[210px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] text-[#0B1324] dark:border-white/[0.1] dark:bg-[#111B33] dark:text-[#F1F5F9]",
									children: [
										file.type.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : isSupportAudioMime(file.type) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3 w-3 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "truncate font-medium",
											children: file.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 font-mono text-[10px] text-slate-400",
											children: formatSupportFileSize(file.size)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setReplyFiles((prev) => prev.filter((_, i) => i !== idx)),
											className: "cursor-pointer text-slate-400 hover:text-rose-500",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
										})
									]
								}, `${file.name}-${idx}`))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onDragOver: handleDragOverReply,
							onDragLeave: handleDragLeaveReply,
							onDrop: handleDropReply,
							className: `border-t p-3 transition-colors ${draggingReply ? "border-[#1D4ED8] bg-blue-50/90 dark:border-[#60A5FA] dark:bg-blue-950/35" : "border-slate-200/80 bg-[#F4F6FA] dark:border-white/[0.08] dark:bg-[#111B33]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mb-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VoiceRecorderControl, {
									value: replyAudio,
									onChange: setReplyAudio,
									disabled: sending,
									compact: true,
									title: "رسالة صوتية معالجة للطالب (للإدارة والمشرفين فقط)"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										title: "إرفاق صورة أو ملف أو صوت للرد",
										"aria-label": "إرفاق صورة أو ملف أو صوت للرد",
										className: `relative inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-700 transition-colors dark:border-white/[0.1] dark:bg-[#060A14] dark:text-slate-200 ${sending || replyFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-slate-100 dark:hover:bg-[#111B33]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											multiple: true,
											disabled: sending || replyFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
											accept: STAFF_SUPPORT_ATTACHMENT_ACCEPT,
											onChange: handleFileInputChange,
											className: "sr-only"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										maxLength: 2e3,
										value: replyDraft,
										onChange: (e) => setReplyDraft(e.target.value),
										onKeyDown: handleReplyKeyDown,
										onPaste: handlePasteFiles,
										placeholder: draggingReply ? "أفلت الصور أو الملفات هنا لإرفاقها بالرد..." : activeTicket.studentUid ? "اكتب ردك المباشر للطالب أو اسحب/الصق صورة واضغط Enter..." : "اكتب ملاحظة/رداً (تظهر للتوثيق، وللزائر يفضل واتساب)...",
										className: "flex-1 resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-white"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: sending || !canSendReply,
										onClick: () => void handleSendLiveReply(),
										className: "inline-flex h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [sending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إرسال" })]
									})
								]
							})]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-1 items-center justify-center p-8 text-xs text-slate-500",
						children: "اختر محادثة من القائمة لعرض الرسائل والمرفقات والرد المباشر."
					})
				})]
			}),
			zoomedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				onClick: () => setZoomedImage(null),
				className: "fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					onClick: (e) => e.stopPropagation(),
					className: "relative max-h-[92dvh] max-w-[92vw] space-y-2 text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: zoomedImage.src,
						alt: zoomedImage.title,
						className: "max-h-[85dvh] max-w-[90vw] rounded-xl object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-center gap-3 text-xs text-slate-200",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: zoomedImage.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setZoomedImage(null),
							className: "cursor-pointer rounded-lg border border-white/20 bg-white/10 px-3 py-1 font-semibold text-white hover:bg-white/20",
							children: "إغلاق"
						})]
					})]
				})
			})
		]
	});
}
// src/components/AdminDashboardModal.tsx
var EMPTY_FORM = {
	title: "",
	subtitle: "",
	grade: "الصف الثاني الثانوي",
	scopeLabel: "اختبار تفاعلي شامل",
	track: "scientific",
	subjectId: "",
	sourceType: "interactive",
	externalUrl: "",
	htmlContent: "",
	chunkCount: 0,
	questions: [],
	questionCount: 0,
	questionChunkCount: 0,
	coverImageUrl: "",
	requiresAccessCode: false,
	accessCode: "",
	accessCodeHash: "",
	isLocked: false,
	lockReason: "",
	maxAttempts: 0,
	antiCopyEnabled: true,
	tabSwitchLimit: 3,
	shuffleQuestions: false,
	shuffleOptions: false,
	passingPercentage: 50,
	availableFromMs: 0,
	availableUntilMs: 0,
	showResultsImmediately: true,
	durationMinutes: 45,
	totalMarks: 50,
	isPublished: true
};
function msToLocalDateTimeInput(ms) {
	if (!ms || ms <= 0) return "";
	const d = new Date(ms);
	if (Number.isNaN(d.getTime())) return "";
	const pad = (n) => String(n).padStart(2, "0");
	return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function localDateTimeInputToMs(val) {
	const trimmed = val.trim();
	if (!trimmed) return 0;
	const parsed = Date.parse(trimmed);
	return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}
function formatByteSize(bytes) {
	if (bytes >= 1048576) return `${(bytes / 1048576).toFixed(2)} ميجابايت`;
	return `${Math.max(1, Math.round(bytes / 1024))} كيلوبايت`;
}
function AdminDashboardModal({ open, user, authReady, isOwner, isStaff, customSubjects, customExams, portalSettings, baseCatalog, subjectOverrides, coAdmins, studentsList, allAttempts, faqs, examUnlocks, supportTickets, forumPosts, initialTab, onClose, onPreviewExam }) {
	const [activeTab, setActiveTab] = (0, import_react.useState)(initialTab ?? "overview");
	const [authBusy, setAuthBusy] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [form, setForm] = (0, import_react.useState)(EMPTY_FORM);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [editingPreviousChunks, setEditingPreviousChunks] = (0, import_react.useState)(0);
	const [editingPreviousQChunks, setEditingPreviousQChunks] = (0, import_react.useState)(0);
	const [htmlTouched, setHtmlTouched] = (0, import_react.useState)(false);
	const [uploadedFileName, setUploadedFileName] = (0, import_react.useState)(null);
	const [uploadedFileSizeBytes, setUploadedFileSizeBytes] = (0, import_react.useState)(0);
	const [uploadingCover, setUploadingCover] = (0, import_react.useState)(false);
	const [coverUrlOpen, setCoverUrlOpen] = (0, import_react.useState)(false);
	const [coverUrlDraft, setCoverUrlDraft] = (0, import_react.useState)("");
	const [uploadingQuestionImages, setUploadingQuestionImages] = (0, import_react.useState)(false);
	const [loadingQuestions, setLoadingQuestions] = (0, import_react.useState)(false);
	const [analyticsExam, setAnalyticsExam] = (0, import_react.useState)(null);
	const [focusEssayAttemptId, setFocusEssayAttemptId] = (0, import_react.useState)(null);
	const [focusStudentUid, setFocusStudentUid] = (0, import_react.useState)(null);
	const [copiedExamCode, setCopiedExamCode] = (0, import_react.useState)(false);
	const editRequestIdRef = (0, import_react.useRef)(0);
	const mainScrollRef = (0, import_react.useRef)(null);
	const [uploadProgress, setUploadProgress] = (0, import_react.useState)(null);
	const [formErrors, setFormErrors] = (0, import_react.useState)([]);
	const [formNotice, setFormNotice] = (0, import_react.useState)(null);
	const [listNotice, setListNotice] = (0, import_react.useState)(null);
	const [listError, setListError] = (0, import_react.useState)(null);
	const [savingExam, setSavingExam] = (0, import_react.useState)(false);
	const [confirmDeleteId, setConfirmDeleteId] = (0, import_react.useState)(null);
	const [busyExamId, setBusyExamId] = (0, import_react.useState)(null);
	const [bulkBusy, setBulkBusy] = (0, import_react.useState)(null);
	const [confirmBulkAction, setConfirmBulkAction] = (0, import_react.useState)(null);
	const pendingEssayAttempts = allAttempts.filter((a) => a.status !== "in_progress" && a.reviewStatus === "pending").sort((a, b) => b.completedAt.localeCompare(a.completedAt));
	const pendingEssayCount = pendingEssayAttempts.length;
	const completedAttempts = allAttempts.filter((a) => a.status !== "in_progress").sort((a, b) => b.completedAt.localeCompare(a.completedAt));
	const completedAttemptsCount = completedAttempts.length;
	const todayDateStr = (/* @__PURE__ */ new Date()).toDateString();
	const todaySubmissionsCount = completedAttempts.filter((a) => {
		const d = new Date(a.completedAt);
		return !Number.isNaN(d.getTime()) && d.toDateString() === todayDateStr;
	}).length;
	const openTicketsList = supportTickets.filter((t) => t.status === "open");
	const openTicketsCount = openTicketsList.length;
	const restrictedStudentsList = studentsList.filter((s) => evaluateStudentAccountRestriction(s).restricted);
	const restrictedStudentsCount = restrictedStudentsList.length;
	const publishedCustomExamsCount = customExams.filter((e) => e.isPublished).length;
	const lockedCustomExamsCount = customExams.filter((e) => e.isLocked).length;
	(0, import_react.useEffect)(() => {
		if (open && initialTab) setActiveTab(initialTab);
	}, [open, initialTab]);
	(0, import_react.useEffect)(() => {
		if (!isOwner && (activeTab === "coadmins" || activeTab === "students")) setActiveTab("overview");
	}, [isOwner, activeTab]);
	const navigateToTab = (tab) => {
		setActiveTab(tab);
		mainScrollRef.current?.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	if (!open) return null;
	const handleGoogleLogin = async () => {
		setAuthError(null);
		setAuthBusy(true);
		try {
			await signInWithPopup(auth, googleProvider);
		} catch (error) {
			const code = typeof error === "object" && error !== null && "code" in error ? String(error.code) : "";
			if (code === "auth/popup-closed-by-user") setAuthError("تم إغلاق نافذة تسجيل الدخول قبل إتمام المصادقة.");
			else if (code === "auth/unauthorized-domain") setAuthError("هذا النطاق غير مضاف في قائمة النطاقات المصرح بها داخل إعدادات Firebase Authentication.");
			else setAuthError("تعذّر تسجيل الدخول بحساب جوجل. يرجى المحاولة مرة أخرى.");
		} finally {
			setAuthBusy(false);
		}
	};
	const handleLogout = async () => {
		setAuthError(null);
		await signOut(auth);
	};
	const handleHtmlFileUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setFormErrors([]);
		setFormNotice(null);
		try {
			const text = await file.text();
			setHtmlTouched(true);
			setForm((prev) => ({
				...prev,
				sourceType: "html",
				htmlContent: text,
				chunkCount: 0,
				title: prev.title || file.name.replace(/\.(html?|HTML?)$/, "")
			}));
			setUploadedFileName(file.name);
			setUploadedFileSizeBytes(file.size);
		} catch {
			setFormErrors(["تعذّر قراءة ملف HTML المحدد."]);
		}
	};
	const uploadCoverFile = async (file) => {
		if (!user) return;
		setUploadingCover(true);
		setFormErrors([]);
		try {
			const refUrl = await uploadImageAssetUnlimited({
				file,
				ownerUid: user.uid,
				visibility: "public"
			});
			setForm((p) => ({
				...p,
				coverImageUrl: refUrl
			}));
		} catch (err) {
			setFormErrors([err instanceof Error ? err.message : "فشل رفع صورة الامتحان."]);
		} finally {
			setUploadingCover(false);
		}
	};
	const handleExamCoverUpload = async (e) => {
		const file = e.target.files?.[0];
		e.target.value = "";
		if (!file) return;
		await uploadCoverFile(file);
	};
	const handleApplyCoverUrl = () => {
		const normalized = normalizeExternalImageUrl(coverUrlDraft);
		if (!normalized) {
			setFormErrors(["يرجى إدخال رابط صورة صحيح يبدأ بـ https:// أو رابط Google Drive صالح."]);
			return;
		}
		setFormErrors([]);
		setForm((p) => ({
			...p,
			coverImageUrl: normalized
		}));
		setCoverUrlDraft("");
		setCoverUrlOpen(false);
	};
	const resetExamForm = () => {
		setForm(EMPTY_FORM);
		setEditingId(null);
		setEditingPreviousChunks(0);
		setEditingPreviousQChunks(0);
		setHtmlTouched(false);
		setUploadedFileName(null);
		setUploadedFileSizeBytes(0);
		setCoverUrlOpen(false);
		setCoverUrlDraft("");
		setUploadingQuestionImages(false);
		setUploadProgress(null);
		setFormErrors([]);
	};
	const handleAddExamToSubject = (subject) => {
		resetExamForm();
		setForm((prev) => ({
			...prev,
			subjectId: subject.id,
			track: subject.track,
			grade: subject.grade
		}));
		setFormNotice(`تم ربط النموذج بمادة «${subject.title}». أدخل بيانات الامتحان واضغط حفظ لإضافته بداخلها.`);
		setActiveTab("exams");
	};
	const handleSaveExam = async (e) => {
		e.preventDefault();
		if (!user || !isStaff) return;
		setFormErrors([]);
		setFormNotice(null);
		const keepExistingChunks = Boolean(editingId && !htmlTouched && form.sourceType === "html" && editingPreviousChunks > 0);
		const validation = validateCustomExamInput(form, {
			keepExistingChunks,
			keepExistingQuestionChunks: false
		});
		if (!validation.valid) {
			setFormErrors(validation.errors);
			return;
		}
		setSavingExam(true);
		setUploadProgress(null);
		const targetId = editingId ?? generateValidExamId();
		try {
			await saveCustomExamWithChunks({
				examId: targetId,
				isEdit: Boolean(editingId),
				previousChunkCount: editingId ? editingPreviousChunks : 0,
				previousQuestionChunkCount: editingId ? editingPreviousQChunks : 0,
				sanitized: validation.sanitized,
				chunks: validation.chunks,
				questionChunks: validation.questionChunks,
				authorUid: user.uid,
				onProgress: (done, total) => setUploadProgress({
					done,
					total
				})
			});
			clearExamAccessVerified(targetId);
			setFormNotice(editingId ? "تم تحديث بيانات الامتحان وإعدادات الأمان بنجاح." : "تمت إضافة الامتحان الجديد ونشره بنجاح.");
			resetExamForm();
		} catch (error) {
			console.error("Custom exam save failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setFormErrors([`تعذّر حفظ بيانات الامتحان. (${rawMsg})`]);
		} finally {
			setSavingExam(false);
			setUploadProgress(null);
		}
	};
	const handleStartEdit = async (exam) => {
		setActiveTab("exams");
		setEditingId(exam.id);
		const prevChunks = Number(exam.chunkCount ?? 0);
		const prevQChunks = Number(exam.questionChunkCount ?? 0);
		setEditingPreviousChunks(prevChunks);
		setEditingPreviousQChunks(prevQChunks);
		setHtmlTouched(false);
		setFormErrors([]);
		setFormNotice(null);
		setForm({
			title: exam.title,
			subtitle: exam.subtitle,
			grade: exam.grade,
			scopeLabel: exam.scopeLabel,
			track: exam.track,
			subjectId: exam.subjectId ?? "",
			sourceType: exam.sourceType,
			externalUrl: exam.externalUrl,
			htmlContent: exam.htmlContent,
			chunkCount: prevChunks,
			questions: [],
			questionCount: exam.questionCount ?? 0,
			questionChunkCount: prevQChunks,
			coverImageUrl: exam.coverImageUrl ?? "",
			requiresAccessCode: Boolean(exam.requiresAccessCode),
			accessCode: "",
			accessCodeHash: exam.accessCodeHash ?? "",
			isLocked: Boolean(exam.isLocked),
			lockReason: exam.lockReason ?? "",
			maxAttempts: Number(exam.maxAttempts ?? 0),
			antiCopyEnabled: Boolean(exam.antiCopyEnabled ?? true),
			tabSwitchLimit: Number(exam.tabSwitchLimit ?? 0),
			shuffleQuestions: Boolean(exam.shuffleQuestions),
			shuffleOptions: Boolean(exam.shuffleOptions),
			passingPercentage: typeof exam.passingPercentage === "number" ? exam.passingPercentage : 50,
			availableFromMs: Number(exam.availableFromMs ?? 0),
			availableUntilMs: Number(exam.availableUntilMs ?? 0),
			showResultsImmediately: typeof exam.showResultsImmediately === "boolean" ? exam.showResultsImmediately : true,
			durationMinutes: exam.durationMinutes,
			totalMarks: exam.totalMarks,
			isPublished: exam.isPublished
		});
		setUploadedFileName(exam.sourceType === "html" ? prevChunks > 0 ? `ملف HTML محفوظ (${prevChunks} أجزاء)` : "محتوى HTML محفوظ" : null);
		setUploadedFileSizeBytes(0);
		const reqId = ++editRequestIdRef.current;
		setLoadingQuestions(true);
		try {
			const [plainCode, loadedQuestions] = await Promise.all([exam.requiresAccessCode ? loadStaffExamAccessCode(exam.id) : Promise.resolve(""), exam.sourceType === "interactive" ? loadCustomExamQuestions(exam) : Promise.resolve([])]);
			if (editRequestIdRef.current !== reqId) return;
			setForm((prev) => ({
				...prev,
				accessCode: prev.accessCode ? prev.accessCode : plainCode,
				questions: loadedQuestions
			}));
		} catch {} finally {
			if (editRequestIdRef.current === reqId) setLoadingQuestions(false);
		}
	};
	const handleTogglePublish = async (exam) => {
		if (!isStaff) return;
		setBusyExamId(exam.id);
		setListNotice(null);
		setListError(null);
		const nextPub = !exam.isPublished;
		try {
			await updateDoc(doc(db, "custom_exams", exam.id), {
				isPublished: nextPub,
				updatedAt: serverTimestamp()
			});
			setListNotice(nextPub ? `تم نشر امتحان «${exam.title}» للطلاب.` : `تم إخفاء امتحان «${exam.title}» إلى المسودة.`);
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر تغيير حالة النشر. (${rawMsg})`);
		} finally {
			setBusyExamId(null);
		}
	};
	const handleToggleExamLock = async (exam) => {
		if (!isStaff) return;
		setBusyExamId(exam.id);
		setListNotice(null);
		setListError(null);
		const nextLocked = !exam.isLocked;
		try {
			await updateDoc(doc(db, "custom_exams", exam.id), {
				isLocked: nextLocked,
				updatedAt: serverTimestamp()
			});
			if (nextLocked) clearExamAccessVerified(exam.id);
			setListNotice(nextLocked ? `تم قفل امتحان «${exam.title}» عن جميع الطلاب مؤقتاً.` : `تم فتح امتحان «${exam.title}» للطلاب بنجاح.`);
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر تبديل قفل الامتحان. (${rawMsg})`);
		} finally {
			setBusyExamId(null);
		}
	};
	const handleDeleteExam = async (exam) => {
		if (!isStaff) return;
		setBusyExamId(exam.id);
		setListNotice(null);
		setListError(null);
		try {
			await deleteCustomExamWithChunks(exam);
			setConfirmDeleteId(null);
			if (editingId === exam.id) resetExamForm();
			setListNotice(`تم حذف امتحان «${exam.title}» بنجاح.`);
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر حذف الامتحان. (${rawMsg})`);
		} finally {
			setBusyExamId(null);
		}
	};
	const handleDeleteAllCustomExams = async () => {
		if (!isStaff || customExams.length === 0) return;
		setBulkBusy("exams");
		setListNotice(null);
		setListError(null);
		try {
			for (const exam of customExams) await deleteCustomExamWithChunks(exam);
			resetExamForm();
			setConfirmBulkAction(null);
			setListNotice("تم حذف جميع الامتحانات المخصصة بالكامل.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر حذف جميع الامتحانات المخصصة. (${rawMsg})`);
		} finally {
			setBulkBusy(null);
		}
	};
	const handleClearAllLibraryContent = async () => {
		if (!isStaff || !user) return;
		setBulkBusy("library");
		setListNotice(null);
		setListError(null);
		try {
			for (const exam of customExams) await deleteCustomExamWithChunks(exam);
			for (const subj of customSubjects) await deleteDoc(doc(db, "custom_subjects", subj.id));
			for (const faq of faqs) await deleteDoc(doc(db, "faqs", faq.id));
			const validatedSettings = validatePortalSettingsInput({
				...portalSettings,
				useCustomFaqsOnly: true
			});
			await setDoc(doc(db, "portal_settings", "main"), {
				...validatedSettings.sanitized,
				updatedBy: user.uid,
				updatedAt: serverTimestamp()
			});
			for (const base of baseCatalog) {
				const subjectRef = doc(db, "subject_overrides", base.id);
				const existing = subjectOverrides[base.id];
				try {
					await deleteDoc(doc(db, "subject_overrides", base.id, "secrets", "config"));
				} catch {}
				const payload = {
					title: (existing?.title ?? base.title).trim().slice(0, 160),
					subtitle: (existing?.subtitle ?? base.subtitle).trim().slice(0, 1e3),
					grade: (existing?.grade ?? base.grade).trim().slice(0, 100),
					scopeLabel: (existing?.scopeLabel ?? base.scopeLabel).trim().slice(0, 120),
					imageUrl: "",
					durationMinutes: Math.max(1, Number(existing?.durationMinutes ?? base.durationMinutes)),
					totalMarks: Math.max(1, Number(existing?.totalMarks ?? base.totalMarks)),
					isHidden: true,
					isLocked: true,
					lockReason: "تم إفراغ المكتبة",
					requiresAccessCode: false,
					accessCodeHash: "",
					maxAttempts: 0,
					antiCopyEnabled: true,
					tabSwitchLimit: 3,
					shuffleQuestions: false,
					shuffleOptions: false,
					passingPercentage: 50,
					showResultsImmediately: true,
					isActiveRecord: true,
					units: [],
					questions: [],
					updatedBy: user.uid,
					updatedAt: serverTimestamp()
				};
				if (existing) await updateDoc(subjectRef, payload);
				else await setDoc(subjectRef, {
					subjectId: base.id,
					...payload
				});
			}
			resetExamForm();
			setConfirmBulkAction(null);
			setListNotice("تم حذف جميع المحتوى على المكتبة بالكامل وإخفاء المواد الافتراضية والأسئلة الشائعة.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر إفراغ المكتبة بالكامل. (${rawMsg})`);
		} finally {
			setBulkBusy(null);
		}
	};
	const handleRestoreDefaultLibrary = async () => {
		if (!isStaff || !user) return;
		setBulkBusy("restore");
		setListNotice(null);
		setListError(null);
		try {
			for (const base of baseCatalog) if (subjectOverrides[base.id]) {
				try {
					await deleteDoc(doc(db, "subject_overrides", base.id, "secrets", "config"));
				} catch {}
				await deleteDoc(doc(db, "subject_overrides", base.id));
			}
			const validatedSettings = validatePortalSettingsInput({
				...portalSettings,
				useCustomFaqsOnly: false
			});
			await setDoc(doc(db, "portal_settings", "main"), {
				...validatedSettings.sanitized,
				updatedBy: user.uid,
				updatedAt: serverTimestamp()
			});
			setConfirmBulkAction(null);
			setListNotice("تمت استعادة جميع المواد الأساسية والأسئلة الشائعة الافتراضية بنجاح.");
		} catch (error) {
			const rawMsg = error instanceof Error ? error.message : String(error);
			setListError(`تعذّر استعادة المكتبة الافتراضية. (${rawMsg})`);
		} finally {
			setBulkBusy(null);
		}
	};
	const navSections = [
		{
			title: "لوحة المتابعة",
			items: [{
				id: "overview",
				label: "نظرة عامة",
				icon: LayoutDashboard
			}]
		},
		{
			title: "الامتحانات والمناهج",
			items: [
				{
					id: "exams",
					label: "بناء الامتحانات",
					icon: ClipboardCheck,
					count: customExams.length
				},
				{
					id: "customSubjects",
					label: "المواد المخصصة",
					icon: FolderPlus,
					count: customSubjects.length
				},
				{
					id: "subjects",
					label: "المواد الأساسية",
					icon: BookOpen
				},
				{
					id: "codes",
					label: "الأكواد والأقفال",
					icon: KeyRound
				}
			]
		},
		{
			title: "التصحيح والنتائج",
			items: [{
				id: "results",
				label: "النتائج والتحليلات",
				icon: ChartColumn,
				count: completedAttemptsCount
			}, {
				id: "essayReview",
				label: "مراجعة المقالي",
				icon: Pencil,
				count: pendingEssayCount > 0 ? pendingEssayCount : void 0,
				tone: pendingEssayCount > 0 ? "amber" : void 0
			}]
		},
		{
			title: "الحسابات والدعم",
			items: [
				...isOwner ? [{
					id: "students",
					label: "الطلاب والحظر",
					icon: GraduationCap,
					count: restrictedStudentsCount > 0 ? restrictedStudentsCount : studentsList.length,
					tone: restrictedStudentsCount > 0 ? "rose" : void 0
				}, {
					id: "coadmins",
					label: "المشرفون المساعدون",
					icon: Users,
					count: coAdmins.length
				}] : [],
				{
					id: "support",
					label: "الدعم الفني",
					icon: Headphones,
					count: openTicketsCount > 0 ? openTicketsCount : void 0,
					tone: openTicketsCount > 0 ? "amber" : void 0
				},
				{
					id: "forum",
					label: "المنتدى الطلابي",
					icon: MessagesSquare,
					count: forumPosts.length,
					tone: portalSettings.forumOpen === false ? "amber" : void 0
				}
			]
		},
		{
			title: "إعدادات البوابة",
			items: [{
				id: "faqs",
				label: "الأسئلة الشائعة",
				icon: CircleQuestionMark,
				count: faqs.length
			}, {
				id: "settings",
				label: "إعدادات المنصة",
				icon: SlidersVertical
			}]
		}
	];
	const flatNavItems = navSections.flatMap((section) => section.items);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "admin-dashboard-title",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-2 backdrop-blur-sm sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-[94dvh] w-full max-w-[92rem] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6FA] shadow-2xl dark:border-slate-800 dark:bg-[#060A14]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 dark:border-slate-800 dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#1D4ED8] dark:border-slate-800 dark:bg-[#090E1A] dark:text-[#60A5FA]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "h-5 w-5",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "admin-dashboard-title",
							className: "truncate text-base font-bold text-[#0F172A] sm:text-lg dark:text-[#F1F5F9]",
							children: "مركز الإدارة والتحكم"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-slate-500 dark:text-slate-400",
							children: user && isStaff ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
									children: isOwner ? "المالك الرئيسي" : "مشرف مساعد"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mx-1.5",
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono",
									dir: "ltr",
									children: user.email
								})
							] }) : "بوابة الصلاحيات وإدارة الامتحانات والطلاب"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [
						user && isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								resetExamForm();
								navigateToTab("exams");
							},
							className: "hidden min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white hover:bg-[#1E40AF] sm:inline-flex dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "امتحان جديد" })]
						}),
						user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleLogout,
							className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "تسجيل الخروج"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							"aria-label": "إغلاق لوحة التحكم",
							className: "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
						})
					]
				})]
			}), !authReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-1 items-center justify-center p-6 text-sm text-slate-500 dark:text-slate-400",
				children: "جارٍ التحقق من حالة الحساب..."
			}) : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-1 items-center justify-center overflow-y-auto p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-[#1D4ED8] dark:border-slate-800 dark:bg-[#090E1A] dark:text-[#60A5FA]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
								className: "h-7 w-7",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-xl font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: "تسجيل دخول الإدارة"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400",
							children: "هذه اللوحة محمية بقواعد أمان صارمة لحساب المالك والمشرفين المعتمدين فقط."
						}),
						authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs leading-relaxed text-rose-700 dark:text-rose-300",
							children: authError
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: authBusy,
							onClick: handleGoogleLogin,
							className: "mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: authBusy ? "جارٍ فتح نافذة المصادقة..." : "دخول بحساب Google" })]
						})
					]
				})
			}) : !isStaff ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-1 items-center justify-center overflow-y-auto p-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-[#0C1324]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
								className: "h-7 w-7",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-xl font-bold text-[#0F172A] dark:text-[#F1F5F9]",
							children: "غير مصرح بالوصول"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400",
							children: "الحساب المسجّل حالياً حساب طالب ولا يملك صلاحية الوصول إلى أدوات الإدارة."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: handleLogout,
							className: "mt-6 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تسجيل الخروج والتبديل لحساب آخر" })]
						})
					]
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col lg:flex-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
						"aria-label": "أقسام لوحة التحكم",
						className: "hidden w-64 shrink-0 overflow-y-auto border-l border-slate-200 bg-white p-4 lg:block dark:border-slate-800 dark:bg-[#0C1324]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "space-y-5",
							children: navSections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "px-2.5 text-[11px] font-bold text-slate-400 dark:text-slate-500",
									children: section.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-0.5",
									children: section.items.map((item) => {
										const Icon = item.icon;
										const active = activeTab === item.id;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => navigateToTab(item.id),
											className: `flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${active ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "text-slate-700 hover:bg-slate-100 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-[#111827] dark:hover:text-[#F1F5F9]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "flex min-w-0 items-center gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													className: "h-4 w-4 shrink-0",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "truncate",
													children: item.label
												})]
											}), typeof item.count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: `shrink-0 font-mono text-[11px] tabular-nums ${active ? "text-white/90" : item.tone === "rose" ? "font-bold text-rose-600 dark:text-rose-400" : item.tone === "amber" ? "font-bold text-amber-600 dark:text-amber-400" : "text-slate-400 dark:text-slate-500"}`,
												children: item.count
											})]
										}, item.id);
									})
								})]
							}, section.title))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						"aria-label": "أقسام لوحة التحكم",
						className: "flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2.5 lg:hidden dark:border-slate-800 dark:bg-[#0C1324]",
						children: flatNavItems.map((item) => {
							const Icon = item.icon;
							const active = activeTab === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigateToTab(item.id),
								className: `inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap transition-colors ${active ? "border-[#1D4ED8] bg-[#1D4ED8] text-white dark:border-[#2563EB] dark:bg-[#2563EB]" : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-300"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "h-3.5 w-3.5 shrink-0",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.label }),
									typeof item.count === "number" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono text-[11px] tabular-nums opacity-85",
										children: [
											"(",
											item.count,
											")"
										]
									})
								]
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: mainScrollRef,
						className: "min-h-0 flex-1 overflow-y-auto p-4 sm:p-6",
						children: [
							activeTab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#0C1324]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2 text-xs font-semibold",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {
														className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[#0F172A] dark:text-[#F1F5F9]",
														children: "حالة المنصة الآن:"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: portalSettings.maintenanceMode ? "font-bold text-amber-600 dark:text-amber-400" : "font-bold text-emerald-700 dark:text-emerald-400",
														children: portalSettings.maintenanceMode ? "وضع الصيانة مفعّل" : "تعمل بشكل طبيعي"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-slate-400",
														"aria-hidden": "true",
														children: "·"
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-slate-600 tabular-nums dark:text-slate-400",
														children: [
															"الامتحانات المنشورة: ",
															publishedCustomExamsCount,
															" من ",
															customExams.length,
															lockedCustomExamsCount > 0 ? ` (${lockedCustomExamsCount} مغلق)` : ""
														]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-500 dark:text-slate-400",
												children: "ملخص فوري للتسليمات، الأسئلة المقالية، وحالة الحسابات والتذاكر."
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToTab("students"),
													className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, { className: "h-3.5 w-3.5 text-rose-600 dark:text-rose-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إدارة الطلاب والحظر" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToTab("forum"),
													className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessagesSquare, { className: `h-3.5 w-3.5 ${portalSettings.forumOpen === false ? "text-rose-500" : "text-emerald-600 dark:text-emerald-400"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: portalSettings.forumOpen === false ? "المنتدى مقفل (فتح)" : "إدارة وقفل المنتدى" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToTab("settings"),
													className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersVertical, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعدادات المنصة" })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														resetExamForm();
														navigateToTab("exams");
													},
													className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3.5 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إنشاء امتحان" })]
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => navigateToTab(isOwner ? "students" : "exams"),
												className: "cursor-pointer rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-[#1D4ED8]/50 dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isOwner ? "الطلاب المسجلون" : "الامتحانات المخصصة" }), isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardCheck, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-2 font-mono text-2xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
														children: isOwner ? studentsList.length : customExams.length
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
														children: isOwner ? restrictedStudentsCount > 0 ? `${restrictedStudentsCount} حساب مقيد (موقوف أو محظور)` : "جميع الحسابات نشطة" : `${publishedCustomExamsCount} منشور للطلاب`
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => navigateToTab("results"),
												className: "cursor-pointer rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-[#1D4ED8]/50 dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تسليمات الامتحانات" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "h-4 w-4 text-emerald-600 dark:text-emerald-400" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "mt-2 font-mono text-2xl font-bold text-[#0F172A] tabular-nums dark:text-[#F1F5F9]",
														children: completedAttemptsCount
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-1 text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
														children: ["تسليمات اليوم: ", todaySubmissionsCount]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => navigateToTab("essayReview"),
												className: "cursor-pointer rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-[#1D4ED8]/50 dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مقالي بانتظار التصحيح" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4 text-amber-600 dark:text-amber-400" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `mt-2 font-mono text-2xl font-bold tabular-nums ${pendingEssayCount > 0 ? "text-amber-600 dark:text-amber-400" : "text-[#0F172A] dark:text-[#F1F5F9]"}`,
														children: pendingEssayCount
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
														className: "mt-1 text-[11px] text-slate-500 dark:text-slate-400",
														children: pendingEssayCount > 0 ? "يتطلب مراجعة وإعتماد الدرجة" : "لا توجد أوراق معلّقة"
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => navigateToTab("support"),
												className: "cursor-pointer rounded-xl border border-slate-200 bg-white p-4 text-right transition-colors hover:border-[#1D4ED8]/50 dark:border-slate-800 dark:bg-[#0C1324] dark:hover:border-[#60A5FA]/50",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تذاكر الدعم المفتوحة" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, { className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: `mt-2 font-mono text-2xl font-bold tabular-nums ${openTicketsCount > 0 ? "text-amber-600 dark:text-amber-400" : "text-[#0F172A] dark:text-[#F1F5F9]"}`,
														children: openTicketsCount
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "mt-1 text-[11px] text-slate-500 tabular-nums dark:text-slate-400",
														children: ["إجمالي التذاكر: ", supportTickets.length]
													})
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid grid-cols-1 gap-5 xl:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1324]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
														children: "أحدث التسليمات وطابور التصحيح"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => navigateToTab("results"),
														className: "inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "كل النتائج" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														})]
													})]
												}),
												pendingEssayAttempts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-bold text-amber-700 dark:text-amber-300",
														children: [
															"بانتظار تصحيح المقالي (",
															pendingEssayAttempts.length,
															")"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "space-y-2",
														children: pendingEssayAttempts.slice(0, 3).map((att) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#090E1A]",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "min-w-0",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "truncate font-bold text-[#0F172A] dark:text-[#F1F5F9]",
																	children: att.studentName
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																	className: "truncate text-[11px] text-slate-500 dark:text-slate-400",
																	children: att.subjectTitle
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	setFocusEssayAttemptId(att.id);
																	navigateToTab("essayReview");
																},
																className: "min-h-[30px] cursor-pointer rounded-md bg-[#1D4ED8] px-3 text-[11px] font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB]",
																children: "تصحيح الآن"
															})]
														}, att.id))
													})]
												}),
												completedAttempts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "rounded-lg border border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
													children: "لا توجد تسليمات امتحانات مسجلة بعد."
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800",
													children: completedAttempts.slice(0, 5).map((att) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "truncate font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
																children: att.studentName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "truncate text-[11px] text-slate-500 dark:text-slate-400",
																children: att.subjectTitle
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex shrink-0 items-center gap-3 tabular-nums",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																className: "font-mono font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
																children: [att.percentage, "%"]
															}), isOwner && att.studentUid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	setFocusStudentUid(att.studentUid ?? null);
																	navigateToTab("students");
																},
																className: "cursor-pointer text-[11px] font-semibold text-slate-600 hover:text-[#1D4ED8] dark:text-slate-400 dark:hover:text-[#60A5FA]",
																children: "الحساب"
															})]
														})]
													}, att.id))
												})
											]
										}), isOwner ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1324]",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
														children: "الرقابة على الحسابات وأحدث الطلاب"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														onClick: () => navigateToTab("students"),
														className: "inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "دليل الطلاب" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														})]
													})]
												}),
												restrictedStudentsList.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "space-y-2 rounded-lg border border-rose-500/30 bg-rose-500/5 p-3",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "text-xs font-bold text-rose-700 dark:text-rose-300",
														children: [
															"حسابات مقيدة حالياً (",
															restrictedStudentsList.length,
															")"
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "space-y-2",
														children: restrictedStudentsList.slice(0, 4).map((student) => {
															const res = evaluateStudentAccountRestriction(student);
															return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#090E1A]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "min-w-0",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "flex items-center gap-1.5 font-bold text-[#0F172A] dark:text-[#F1F5F9]",
																		children: [res.status === "banned" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, { className: "h-3.5 w-3.5 text-rose-600 dark:text-rose-400" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "h-3.5 w-3.5 text-amber-600 dark:text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																			className: "truncate",
																			children: student.displayName
																		})]
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																		className: "truncate text-[11px] text-slate-500 dark:text-slate-400",
																		children: [res.status === "banned" ? "محظور نهائياً" : "موقوف مؤقتاً", res.reason ? ` · ${res.reason}` : ""]
																	})]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: () => {
																		setFocusStudentUid(student.uid);
																		navigateToTab("students");
																	},
																	className: "min-h-[30px] cursor-pointer rounded-md border border-slate-300 bg-white px-2.5 text-[11px] font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9]",
																	children: "مراجعة / رفع الحظر"
																})]
															}, student.uid);
														})
													})]
												}),
												studentsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "rounded-lg border border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
													children: "لا توجد حسابات طلاب مسجلة حتى الآن."
												}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800",
													children: studentsList.slice(0, 5).map((student) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "min-w-0",
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
																className: "truncate font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
																children: student.displayName
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: "truncate text-[11px] text-slate-500 dark:text-slate-400",
																children: [student.grade, student.phone ? ` · ${student.phone}` : ""]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => {
																setFocusStudentUid(student.uid);
																navigateToTab("students");
															},
															className: "shrink-0 cursor-pointer rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:bg-slate-50 dark:border-slate-700 dark:text-[#60A5FA] dark:hover:bg-slate-800",
															children: "إدارة"
														})]
													}, student.uid))
												})
											]
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
											className: "space-y-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1324]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
													className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
													children: "تذاكر الدعم المفتوحة وآخر الامتحانات"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => navigateToTab("support"),
													className: "inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "الدعم الفني" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
														className: "h-3.5 w-3.5",
														"aria-hidden": "true"
													})]
												})]
											}), openTicketsList.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "rounded-lg border border-slate-200 bg-slate-50 p-5 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
												children: "لا توجد تذاكر دعم مفتوحة حالياً."
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "divide-y divide-slate-200 rounded-lg border border-slate-200 dark:divide-slate-800 dark:border-slate-800",
												children: openTicketsList.slice(0, 5).map((ticket) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "truncate font-semibold text-[#0F172A] dark:text-[#F1F5F9]",
															children: ticket.subject
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
															className: "truncate text-[11px] text-slate-500 dark:text-slate-400",
															children: ticket.senderName
														})]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
														type: "button",
														onClick: () => navigateToTab("support"),
														className: "shrink-0 cursor-pointer rounded-md border border-slate-200 px-2.5 py-1 text-[11px] font-semibold text-[#1D4ED8] hover:bg-slate-50 dark:border-slate-700 dark:text-[#60A5FA]",
														children: "الرد"
													})]
												}, ticket.id))
											})]
										})]
									})
								]
							}),
							activeTab === "results" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResultsGradingTab, {
								allAttempts,
								customExams,
								baseCatalog,
								subjectOverrides,
								onJumpToEssayReview: (attemptId) => {
									setFocusEssayAttemptId(attemptId);
									navigateToTab("essayReview");
								},
								onOpenAnalytics: (examTarget) => setAnalyticsExam(examTarget),
								onInspectStudent: isOwner ? (studentUid) => {
									setFocusStudentUid(studentUid);
									navigateToTab("students");
								} : void 0
							}),
							activeTab === "essayReview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EssayReviewTab, {
								attempts: allAttempts,
								staffUid: user.uid,
								focusAttemptId: focusEssayAttemptId,
								onClearFocusAttempt: () => setFocusEssayAttemptId(null)
							}),
							activeTab === "codes" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessCodesHubTab, {
								customExams,
								baseCatalog,
								subjectOverrides,
								staffUid: user.uid
							}),
							activeTab === "support" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportTicketsAdminTab, {
								tickets: supportTickets,
								staffUid: user.uid
							}),
							activeTab === "forum" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ForumAdminTab, {
								posts: forumPosts,
								portalSettings,
								staffUid: user.uid,
								staffName: user.displayName || (isOwner ? "المالك الرئيسي" : "مشرف المنصة")
							}),
							activeTab === "customSubjects" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CustomSubjectsManager, {
								customSubjects,
								customExams,
								userUid: user.uid,
								onAddExamToSubject: handleAddExamToSubject
							}),
							activeTab === "subjects" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SubjectContentEditor, {
								baseCatalog,
								overrides: subjectOverrides,
								userUid: user.uid,
								onOpenAnalytics: (examTarget) => setAnalyticsExam(examTarget)
							}),
							activeTab === "faqs" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FaqManagerTab, {
								faqs,
								staffUid: user.uid,
								portalSettings
							}),
							activeTab === "settings" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PortalControlSettingsTab, {
								settings: portalSettings,
								staffUid: user.uid
							}),
							activeTab === "coadmins" && isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoAdminsManager, {
								coAdmins,
								ownerUid: user.uid
							}),
							activeTab === "students" && isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentsDirectoryTab, {
								studentsList,
								allAttempts,
								customExams,
								baseCatalog,
								examUnlocks,
								staffUid: user.uid,
								focusStudentUid,
								onClearFocusStudent: () => setFocusStudentUid(null)
							}),
							activeTab === "exams" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-8",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										onSubmit: handleSaveExam,
										className: "space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0C1324]",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
													className: "flex items-center gap-2 text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
														className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: editingId ? "تعديل الامتحان وإعداداته" : "إنشاء امتحان جديد (تفاعلي / ملف HTML / رابط)" })]
												}), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: resetExamForm,
													className: "cursor-pointer text-xs font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
													children: "إلغاء التعديل وإضافة جديد"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-title",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "اسم الامتحان"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exam-title",
														type: "text",
														required: true,
														maxLength: BLUEPRINT_LIMITS.title.max,
														value: form.title,
														onChange: (e) => setForm((p) => ({
															...p,
															title: e.target.value
														})),
														placeholder: "مثال: الاختبار الشامل الأول بالصور",
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-grade",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "الصف الدراسي"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exam-grade",
														type: "text",
														required: true,
														maxLength: BLUEPRINT_LIMITS.grade.max,
														value: form.grade,
														onChange: (e) => setForm((p) => ({
															...p,
															grade: e.target.value
														})),
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															htmlFor: "exam-subtitle",
															className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
															children: "وصف الامتحان"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															id: "exam-subtitle",
															type: "text",
															required: true,
															maxLength: BLUEPRINT_LIMITS.subtitle.max,
															value: form.subtitle,
															onChange: (e) => setForm((p) => ({
																...p,
																subtitle: e.target.value
															})),
															placeholder: "توضيح موضوعات الامتحان أو تعليمات سريعة",
															className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-scope",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "نطاق المنهج"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exam-scope",
														type: "text",
														required: true,
														maxLength: BLUEPRINT_LIMITS.scopeLabel.max,
														value: form.scopeLabel,
														onChange: (e) => setForm((p) => ({
															...p,
															scopeLabel: e.target.value
														})),
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-track",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "القسم الأكاديمي"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
														id: "exam-track",
														value: form.track,
														onChange: (e) => setForm((p) => ({
															...p,
															track: e.target.value
														})),
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "scientific",
															children: "العلمي والمالي"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
															value: "literary",
															children: "الأدبي واللغات"
														})]
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "sm:col-span-2",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
															htmlFor: "exam-parent-subject",
															className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
															children: "المادة التابع لها الامتحان (اختياري)"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
															id: "exam-parent-subject",
															value: form.subjectId,
															onChange: (e) => setForm((p) => ({
																...p,
																subjectId: e.target.value
															})),
															className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
																	value: "",
																	children: "امتحان مستقل (يظهر كبطاقة منفردة في الصفحة الرئيسية)"
																}),
																customSubjects.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
																	label: "المواد المخصصة المنشأة",
																	children: customSubjects.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
																		value: subj.id,
																		children: [
																			subj.title,
																			" (",
																			subj.grade,
																			")"
																		]
																	}, subj.id))
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("optgroup", {
																	label: "المواد الأساسية بالمنصة",
																	children: baseCatalog.map((subj) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
																		value: subj.id,
																		children: [
																			subj.title,
																			" (",
																			subj.grade,
																			")"
																		]
																	}, subj.id))
																})
															]
														})]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-duration",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "المدة (بالدقائق)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exam-duration",
														type: "number",
														min: BLUEPRINT_LIMITS.durationMinutes.min,
														max: BLUEPRINT_LIMITS.durationMinutes.max,
														required: true,
														value: form.durationMinutes,
														onChange: (e) => setForm((p) => ({
															...p,
															durationMinutes: Number(e.target.value)
														})),
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														htmlFor: "exam-marks",
														className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "الدرجة الكلية"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														id: "exam-marks",
														type: "number",
														min: BLUEPRINT_LIMITS.totalMarks.min,
														max: BLUEPRINT_LIMITS.totalMarks.max,
														required: true,
														value: form.totalMarks,
														onChange: (e) => setForm((p) => ({
															...p,
															totalMarks: Number(e.target.value)
														})),
														className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														tabIndex: 0,
														onPaste: (e) => {
															const items = e.clipboardData?.items;
															if (!items) return;
															for (const item of items) if (item.type.startsWith("image/")) {
																const file = item.getAsFile();
																if (file) {
																	e.preventDefault();
																	uploadCoverFile(file);
																	return;
																}
															}
														},
														onDragOver: (e) => e.preventDefault(),
														onDrop: (e) => {
															e.preventDefault();
															const file = e.dataTransfer.files?.[0];
															if (file) uploadCoverFile(file);
														},
														className: "sm:col-span-2 rounded-lg border border-dashed border-slate-300 bg-white p-3.5 outline-none focus:border-[#1D4ED8] dark:border-slate-700 dark:bg-[#111827] dark:focus:border-[#60A5FA]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex flex-wrap items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: "text-xs font-semibold text-slate-600 dark:text-slate-400",
																	children: "صورة غلاف للامتحان (اختياري — رفع، سحب، لصق Ctrl+V، أو رابط مباشر)"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center gap-2",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			onClick: () => setCoverUrlOpen((v) => !v),
																			className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رابط صورة" })]
																		}),
																		form.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																			type: "button",
																			onClick: () => setForm((p) => ({
																				...p,
																				coverImageUrl: ""
																			})),
																			className: "inline-flex cursor-pointer items-center gap-1 rounded border border-rose-300 px-2.5 py-1 text-xs text-rose-600 dark:border-rose-500/30 dark:text-rose-400",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إزالة" })]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																			className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8]/10 px-3 py-1.5 text-xs font-bold text-[#1D4ED8] hover:bg-[#1D4ED8]/20 dark:bg-[#2563EB]/20 dark:text-[#60A5FA] dark:hover:bg-[#2563EB]/30",
																			children: [
																				uploadingCover ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5" }),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadingCover ? "جارٍ الرفع..." : form.coverImageUrl ? "تغيير الصورة" : "رفع صورة للامتحان" }),
																				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																					type: "file",
																					accept: "image/*",
																					disabled: uploadingCover,
																					onChange: handleExamCoverUpload,
																					className: "sr-only"
																				})
																			]
																		})
																	]
																})]
															}),
															coverUrlOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "mt-2.5 flex gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "url",
																	dir: "ltr",
																	value: coverUrlDraft,
																	onChange: (e) => setCoverUrlDraft(e.target.value),
																	placeholder: "https://... أو رابط Google Drive",
																	className: "min-h-[36px] flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	onClick: handleApplyCoverUrl,
																	className: "cursor-pointer rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
																	children: "اعتماد"
																})]
															}),
															form.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
																src: form.coverImageUrl,
																alt: "غلاف الامتحان",
																className: "mt-3 max-h-40 rounded-lg border border-slate-200 object-cover dark:border-slate-800"
															})
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827]",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
														className: "flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إعدادات الحماية والأكواد والمحاولات" })]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: form.requiresAccessCode,
																	onChange: (e) => setForm((p) => ({
																		...p,
																		requiresAccessCode: e.target.checked
																	})),
																	className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تفعيل كود دخول سري" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: form.isLocked,
																	onChange: (e) => setForm((p) => ({
																		...p,
																		isLocked: e.target.checked
																	})),
																	className: "h-4 w-4 accent-rose-600"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل الامتحان افتراضياً" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: form.antiCopyEnabled,
																	onChange: (e) => setForm((p) => ({
																		...p,
																		antiCopyEnabled: e.target.checked
																	})),
																	className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "منع النسخ والنقر الأيمن" })]
															})
														]
													}),
													form.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "كود الدخول السري للامتحان (يُخزن مشفراً للطلاب ولا يراه إلا المشرف)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "text",
																dir: "ltr",
																maxLength: 64,
																value: form.accessCode ?? "",
																onChange: (e) => setForm((p) => ({
																	...p,
																	accessCode: e.target.value
																})),
																placeholder: "مثال: PHYS2026",
																className: "min-h-[40px] flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																onClick: () => setForm((p) => ({
																	...p,
																	accessCode: generateRandomAccessCode("EXM")
																})),
																className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
																	className: "h-3.5 w-3.5 text-amber-500",
																	"aria-hidden": "true"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "توليد كود عشوائي" })]
															}),
															(form.accessCode ?? "").trim().length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																type: "button",
																onClick: () => {
																	navigator.clipboard?.writeText((form.accessCode ?? "").trim()).then(() => {
																		setCopiedExamCode(true);
																		setTimeout(() => setCopiedExamCode(false), 1800);
																	}).catch(() => {});
																},
																className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																children: copiedExamCode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3.5 w-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تم النسخ" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نسخ" })] })
															})
														]
													})] }),
													form.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
														className: "mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300",
														children: "رسالة سبب الإغلاق للطلاب (يمكنك فتح الامتحان لطالب محدد من تبويب الطلاب)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "text",
														maxLength: 280,
														value: form.lockReason ?? "",
														onChange: (e) => setForm((p) => ({
															...p,
															lockReason: e.target.value
														})),
														placeholder: "مثال: الامتحان مغلق حالياً حتى موعد الحصة القادمة...",
														className: "min-h-[40px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
													})] }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 gap-3 sm:grid-cols-3",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
																children: "الحد الأقصى للمحاولات (0 = مفتوح)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																max: 1e3,
																value: form.maxAttempts,
																onChange: (e) => setForm((p) => ({
																	...p,
																	maxAttempts: Math.max(0, Number(e.target.value) || 0)
																})),
																className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
																children: "حد تبديل التبويبات (0 = تحذير فقط)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																max: 50,
																value: form.tabSwitchLimit,
																onChange: (e) => setForm((p) => ({
																	...p,
																	tabSwitchLimit: Math.max(0, Number(e.target.value) || 0)
																})),
																className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 self-end rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: form.shuffleQuestions,
																	onChange: (e) => setForm((p) => ({
																		...p,
																		shuffleQuestions: e.target.checked
																	})),
																	className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ترتيب الأسئلة عشوائياً" })]
															})
														]
													}),
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "grid grid-cols-1 gap-3 sm:grid-cols-4",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 self-end rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: Boolean(form.shuffleOptions),
																	onChange: (e) => setForm((p) => ({
																		...p,
																		shuffleOptions: e.target.checked
																	})),
																	className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ترتيب الاختيارات عشوائياً" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
																className: "flex cursor-pointer items-center gap-2 self-end rounded-lg border border-slate-200 p-2.5 text-xs font-semibold text-[#0F172A] dark:border-slate-800 dark:text-[#F1F5F9]",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: form.showResultsImmediately !== false,
																	onChange: (e) => setForm((p) => ({
																		...p,
																		showResultsImmediately: e.target.checked
																	})),
																	className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إظهار نموذج الإجابة فوراً" })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
																children: "نسبة النجاح المطلوبة (%)"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "number",
																min: 0,
																max: 100,
																value: form.passingPercentage ?? 50,
																onChange: (e) => setForm((p) => ({
																	...p,
																	passingPercentage: Math.max(0, Math.min(100, Number(e.target.value) || 0))
																})),
																className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
															})] }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "grid grid-cols-2 gap-2 sm:col-span-4",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																	className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
																	children: "موعد فتح الامتحان (اختياري)"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "datetime-local",
																	dir: "ltr",
																	value: msToLocalDateTimeInput(form.availableFromMs),
																	onChange: (e) => setForm((p) => ({
																		...p,
																		availableFromMs: localDateTimeInputToMs(e.target.value)
																	})),
																	className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
																})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
																	className: "mb-1 block text-[11px] font-semibold text-slate-600 dark:text-slate-400",
																	children: "موعد إغلاق الامتحان (اختياري)"
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																	type: "datetime-local",
																	dir: "ltr",
																	value: msToLocalDateTimeInput(form.availableUntilMs),
																	onChange: (e) => setForm((p) => ({
																		...p,
																		availableUntilMs: localDateTimeInputToMs(e.target.value)
																	})),
																	className: "min-h-[38px] w-full rounded-lg border border-slate-300 bg-slate-50 px-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#090E1A] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
																})] })]
															})
														]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "pt-1",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-300",
													children: "نوع محتوى الامتحان"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-1 gap-2.5 sm:grid-cols-3",
													children: [
														{
															id: "interactive",
															label: "امتحان تفاعلي (اختياري / مقالي / صور)",
															icon: ClipboardCheck
														},
														{
															id: "html",
															label: "رفع ملف HTML (بدون حد للحجم)",
															icon: FileCode2
														},
														{
															id: "link",
															label: "رابط خارجي (URL)",
															icon: Link2
														}
													].map((opt) => {
														const Icon = opt.icon;
														const active = form.sourceType === opt.id;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															onClick: () => setForm((p) => ({
																...p,
																sourceType: opt.id
															})),
															className: `flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${active ? "border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]" : "border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-400 dark:hover:bg-slate-800"}`,
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
																className: "h-4 w-4 shrink-0",
																"aria-hidden": "true"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: opt.label })]
														}, opt.id);
													})
												})]
											}),
											form.sourceType === "interactive" ? loadingQuestions ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white p-8 text-xs text-slate-500 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-400",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل أسئلة الامتحان..." })]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InteractiveQuestionsBuilder, {
												questions: form.questions ?? [],
												onChange: (next) => setForm((p) => ({
													...p,
													questions: next
												})),
												staffUid: user.uid,
												idPrefix: "ex",
												onUploadingChange: setUploadingQuestionImages,
												onSyncTotalMarks: (sum) => setForm((p) => ({
													...p,
													totalMarks: sum
												}))
											}) : form.sourceType === "link" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
												htmlFor: "exam-url",
												className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
												children: "رابط الامتحان (https://...)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												id: "exam-url",
												type: "url",
												dir: "ltr",
												maxLength: BLUEPRINT_LIMITS.externalUrl.max,
												value: form.externalUrl,
												onChange: (e) => setForm((p) => ({
													...p,
													externalUrl: e.target.value
												})),
												placeholder: "https://example.com/exam",
												className: "min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
											})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-3 rounded-lg border border-dashed border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-[#111827]",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
														className: "text-xs text-slate-600 dark:text-slate-400",
														children: uploadedFileName ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
															className: "font-semibold text-emerald-700 dark:text-emerald-400",
															children: [uploadedFileName, uploadedFileSizeBytes > 0 ? ` (${formatByteSize(uploadedFileSizeBytes)})` : form.htmlContent.length > 0 ? ` (${form.htmlContent.length.toLocaleString("en-US")} حرف)` : " — ارفع ملفاً جديداً فقط إذا أردت استبداله"]
														}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
															"اختر ملف امتحان بصيغة ",
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																dir: "ltr",
																children: ".html"
															}),
															" بدون أي حد أقصى لحجم الملف (يُقسم ويُرفع تلقائياً بالكامل)."
														] })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
														className: "inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, {
																className: "h-3.5 w-3.5",
																"aria-hidden": "true"
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اختيار ملف HTML" }),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "file",
																accept: ".html,.htm,text/html",
																onChange: handleHtmlFileUpload,
																className: "sr-only"
															})
														]
													})]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
													htmlFor: "exam-html-raw",
													className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300",
													children: "أو الصق كود HTML مباشرة"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													id: "exam-html-raw",
													rows: 4,
													dir: "ltr",
													value: form.htmlContent,
													onChange: (e) => {
														setHtmlTouched(true);
														setForm((p) => ({
															...p,
															htmlContent: e.target.value
														}));
													},
													placeholder: editingId && !htmlTouched && editingPreviousChunks > 0 ? "المحتوى محفوظ على الخادم في أجزاء؛ اتركه فارغاً للإبقاء عليه أو الصق كوداً جديداً لاستبداله." : "<!doctype html><html>...</html>",
													className: "w-full rounded-lg border border-slate-300 bg-white p-3 font-mono text-xs text-[#0F172A] focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/35 focus:outline-none dark:border-slate-700 dark:bg-[#111827] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA] dark:focus:ring-[#60A5FA]/35"
												})] })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-4 pt-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: "inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: form.isPublished,
														onChange: (e) => setForm((p) => ({
															...p,
															isPublished: e.target.checked
														})),
														className: "h-4 w-4 accent-[#1D4ED8] dark:accent-[#3B82F6]"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نشر الامتحان للطلاب فور الحفظ" })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "submit",
													disabled: savingExam || uploadingCover || uploadingQuestionImages || loadingQuestions,
													className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:text-white dark:hover:bg-[#3B82F6]",
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: loadingQuestions ? "جارٍ تحميل الأسئلة..." : uploadingQuestionImages || uploadingCover ? "بانتظار اكتمال رفع الصور..." : savingExam ? uploadProgress ? `جارٍ رفع الأجزاء (${uploadProgress.done}/${uploadProgress.total})...` : "جارٍ الحفظ..." : editingId ? "حفظ التعديلات" : "حفظ وإضافة الامتحان" })
												})]
											}),
											formErrors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												role: "alert",
												className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
													className: "list-disc space-y-1 pr-4",
													children: formErrors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: err }, err))
												})
											}),
											formNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
												children: formNotice
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "space-y-3 rounded-xl border border-rose-500/25 bg-rose-500/5 p-4 dark:bg-rose-950/15",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-sm font-bold text-[#0F172A] dark:text-[#F1F5F9]",
												children: "إدارة وإفراغ محتوى المكتبة بالكامل"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs text-slate-600 dark:text-slate-400",
												children: "حذف جميع الامتحانات والمواد المخصصة وإخفاء المواد الافتراضية والأسئلة الشائعة لبناء مكتبة جديدة من الصفر."
											})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													customExams.length > 0 && (confirmBulkAction === "exams" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: bulkBusy !== null,
															onClick: handleDeleteAllCustomExams,
															className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
															children: bulkBusy === "exams" ? "جارٍ الحذف..." : "تأكيد حذف الامتحانات"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setConfirmBulkAction(null),
															className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
															children: "إلغاء"
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: bulkBusy !== null,
														onClick: () => setConfirmBulkAction("exams"),
														className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#111827] dark:text-rose-300 dark:hover:bg-rose-500/10",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف جميع الامتحانات المخصصة" })]
													})),
													confirmBulkAction === "library" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: bulkBusy !== null,
															onClick: handleClearAllLibraryContent,
															className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-800 disabled:opacity-60",
															children: bulkBusy === "library" ? "جارٍ الإفراغ..." : "تأكيد حذف كل محتوى المكتبة"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setConfirmBulkAction(null),
															className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
															children: "إلغاء"
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: bulkBusy !== null,
														onClick: () => setConfirmBulkAction("library"),
														className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-60",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف جميع المحتوى على المكتبة" })]
													}),
													confirmBulkAction === "restore" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "inline-flex items-center gap-1.5",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															disabled: bulkBusy !== null,
															onClick: handleRestoreDefaultLibrary,
															className: "min-h-[36px] cursor-pointer rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E40AF] disabled:opacity-60",
															children: bulkBusy === "restore" ? "جارٍ الاستعادة..." : "تأكيد الاستعادة"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setConfirmBulkAction(null),
															className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-400",
															children: "إلغاء"
														})]
													}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
														type: "button",
														disabled: bulkBusy !== null,
														onClick: () => setConfirmBulkAction("restore"),
														className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "استعادة المواد الافتراضية" })]
													})
												]
											})]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
												className: "text-base font-bold text-[#0F172A] dark:text-[#F1F5F9]",
												children: [
													"الامتحانات المضافة عبر لوحة التحكم (",
													customExams.length,
													")"
												]
											}),
											listError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												role: "alert",
												className: "rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
												children: listError
											}),
											listNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												role: "status",
												className: "rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-semibold text-emerald-700 dark:text-emerald-400",
												children: listNotice
											}),
											customExams.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "rounded-xl border border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#090E1A] dark:text-slate-400",
												children: "لم تُضف امتحانات مخصصة بعد. استخدم النموذج أعلاه لإضافة امتحان تفاعلي أو رابط أو ملف HTML."
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "space-y-3",
												children: customExams.map((exam) => {
													const isBusy = busyExamId === exam.id;
													const confirmingDelete = confirmDeleteId === exam.id;
													const parentSubjectTitle = exam.subjectId ? customSubjects.find((s) => s.id === exam.subjectId)?.title ?? baseCatalog.find((s) => s.id === exam.subjectId)?.title ?? "" : "";
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: "flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-[#090E1A]",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex items-start gap-3",
															children: [exam.coverImageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResolvedImage, {
																src: exam.coverImageUrl,
																alt: exam.title,
																className: "h-12 w-16 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "space-y-1",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "flex flex-wrap items-center gap-2",
																	children: [
																		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
																			className: "font-bold text-[#0F172A] dark:text-[#F1F5F9]",
																			children: exam.title
																		}),
																		parentSubjectTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-[11px] font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
																			children: ["· داخل مادة: ", parentSubjectTitle]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "text-xs font-semibold text-slate-500 dark:text-slate-400",
																			children: [
																				"(",
																				exam.sourceType === "interactive" ? `تفاعلي · ${exam.questionCount ?? 0} سؤال` : exam.sourceType === "html" ? (exam.chunkCount ?? 0) > 0 ? `ملف HTML · ${exam.chunkCount} أجزاء` : "ملف HTML" : "رابط خارجي",
																				")"
																			]
																		}),
																		exam.requiresAccessCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-3 w-3" }), "كود سري"]
																		}),
																		exam.isLocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: "inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400",
																			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3 w-3" }), "مغلق"]
																		}),
																		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																			className: `text-xs font-semibold ${exam.isPublished ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"}`,
																			children: ["· ", exam.isPublished ? "منشور" : "مسودة"]
																		})
																	]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																	className: "text-xs text-slate-600 dark:text-slate-400",
																	children: [
																		exam.grade,
																		" · ",
																		exam.scopeLabel,
																		" ·",
																		" ",
																		exam.durationMinutes,
																		" دقيقة",
																		exam.maxAttempts > 0 ? ` · حد ${exam.maxAttempts} محاولة` : " · محاولات مفتوحة"
																	]
																})]
															})]
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
															className: "flex flex-wrap items-center gap-2",
															children: [
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => setAnalyticsExam(exam),
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#1D4ED8] hover:bg-slate-100 dark:border-slate-700 dark:text-[#60A5FA] dark:hover:bg-slate-800",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التحليل" })]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => onPreviewExam(exam),
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "معاينة" })]
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	disabled: isBusy,
																	onClick: () => handleToggleExamLock(exam),
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																	children: exam.isLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockOpen, { className: "h-3.5 w-3.5 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "h-3.5 w-3.5 text-rose-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "قفل" })] })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																	type: "button",
																	disabled: isBusy,
																	onClick: () => handleTogglePublish(exam),
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																	children: exam.isPublished ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إخفاء" })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "نشر" })] })
																}),
																/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => void handleStartEdit(exam),
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-100 dark:border-slate-700 dark:text-[#F1F5F9] dark:hover:bg-slate-800",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تعديل" })]
																}),
																confirmingDelete ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																	className: "inline-flex items-center gap-1.5",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		disabled: isBusy,
																		onClick: () => handleDeleteExam(exam),
																		className: "min-h-[36px] cursor-pointer rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700",
																		children: "تأكيد الحذف"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
																		type: "button",
																		onClick: () => setConfirmDeleteId(null),
																		className: "min-h-[36px] cursor-pointer rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800",
																		children: "إلغاء"
																	})]
																}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																	type: "button",
																	onClick: () => setConfirmDeleteId(exam.id),
																	"aria-label": `حذف امتحان ${exam.title}`,
																	className: "inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-300 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:text-rose-300 dark:hover:bg-rose-500/10",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {
																		className: "h-3.5 w-3.5",
																		"aria-hidden": "true"
																	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حذف" })]
																})
															]
														})]
													}, exam.id);
												})
											})
										]
									})
								]
							})
						]
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExamAnalyticsModal, {
			exam: analyticsExam,
			allAttempts,
			customExams,
			onClose: () => setAnalyticsExam(null),
			onReviewEssayAttempt: (attemptId) => {
				setFocusEssayAttemptId(attemptId);
				setActiveTab("essayReview");
			}
		})]
	});
}
export { AdminDashboardModal };
