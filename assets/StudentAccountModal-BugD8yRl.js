import { At as Eye, It as Cloud, Lt as CloudUpload, M as RefreshCw, S as ShieldCheck, Wt as CircleCheck, ct as LoaderCircle, fn as require_react, it as LogOut, jt as EyeOff, l as UserPlus, mt as KeyRound, nt as Mail, ot as Lock, r as X, rt as MailCheck, tn as Ban, v as Sparkles, vt as Headphones, y as Smartphone } from "./icons-BD1LnNaI.js";
import { A as updatePassword, D as signInWithEmailAndPassword, E as sendPasswordResetEmail, O as signInWithPopup, T as sendEmailVerification, d as updateDoc, h as doc, j as updateProfile, k as signOut, n as getDoc, u as setDoc, v as serverTimestamp, w as reauthenticateWithCredential, x as createUserWithEmailAndPassword, y as EmailAuthProvider } from "./firebase-Ca9r56rI.js";
import { H as BLUEPRINT_LIMITS, Mt as db, Nt as googleProvider, Tt as validateStudentProfileInput, U as EGYPT_GOVERNORATES, W as STUDENT_GRADES, jt as auth } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/StudentAccountModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function mapFirebaseAuthError(error) {
	switch (typeof error === "object" && error !== null && "code" in error ? String(error.code) : "") {
		case "auth/popup-closed-by-user": return "تم إغلاق نافذة تسجيل الدخول قبل إتمام المصادقة.";
		case "auth/cancelled-popup-request": return "تم إلغاء الطلب السابق؛ اضغط مجدداً للمتابعة بحساب Google.";
		case "auth/unauthorized-domain": return "هذا النطاق غير مضاف في النطاقات المصرح بها داخل إعدادات Firebase Authentication.";
		case "auth/popup-blocked": return "قام المتصفح بحظر النافذة المنبثقة. اسمح بالنوافذ المنبثقة أو سجّل الدخول بالبريد وكلمة المرور.";
		case "auth/operation-not-allowed": return "تسجيل الدخول بالبريد وكلمة المرور غير مفعّل في Firebase Authentication بعد؛ استخدم الدخول بحساب Google أو فعّل مزود البريد من لوحة Firebase.";
		case "auth/email-already-in-use": return "هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول أو استعادة كلمة المرور.";
		case "auth/invalid-email": return "صيغة البريد الإلكتروني غير صحيحة.";
		case "auth/weak-password": return "كلمة المرور ضعيفة جداً (يجب أن تتكون من 6 أحرف على الأقل).";
		case "auth/invalid-credential":
		case "auth/wrong-password":
		case "auth/user-not-found": return "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
		case "auth/requires-recent-login": return "لأسباب أمنية يرجى إدخال كلمة المرور الحالية أو إعادة تسجيل الدخول أولاً.";
		case "auth/too-many-requests": return "تم إرسال محاولات كثيرة متتالية؛ يرجى الانتظار قليلاً ثم المحاولة.";
		case "auth/network-request-failed": return "تعذّر الاتصال بالشبكة أثناء تسجيل الدخول. تأكد من اتصالك بالإنترنت.";
		default: return "تعذّر إتمام عملية المصادقة. يرجى التحقق من البيانات والمحاولة مجدداً.";
	}
}
function getStudentInitials(name, email) {
	const trimmed = name.trim();
	if (trimmed) {
		const parts = trimmed.split(/\s+/);
		if (parts.length >= 2) return `${parts[0][0] ?? ""}${parts[1][0] ?? ""}`;
		return trimmed.slice(0, 2);
	}
	return (email ?? "ط").trim().slice(0, 1).toUpperCase();
}
function GoogleMarkIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 24 24",
		className: "h-4 w-4 shrink-0",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
			})
		]
	});
}
function StudentAccountModal({ open, user, authReady, isStaff, isOwner, allowRegistration, studentProfile, accountRestriction, syncedAttemptsCount = 0, guestLocalAttemptsCount = 0, examUnlocks = [], examTitlesById = {}, onSyncGuestAttempts, onClose, onOpenAdmin, onOpenSupport, onOpenPolicy }) {
	const [authTab, setAuthTab] = (0, import_react.useState)("login");
	const [authBusy, setAuthBusy] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [authNotice, setAuthNotice] = (0, import_react.useState)(null);
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [checkingVerify, setCheckingVerify] = (0, import_react.useState)(false);
	const [resendingVerify, setResendingVerify] = (0, import_react.useState)(false);
	const [resendCooldownSec, setResendCooldownSec] = (0, import_react.useState)(0);
	const [verifiedOverride, setVerifiedOverride] = (0, import_react.useState)(false);
	const [avatarFailed, setAvatarFailed] = (0, import_react.useState)(false);
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [displayName, setDisplayName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [governorate, setGovernorate] = (0, import_react.useState)("القاهرة");
	const [grade, setGrade] = (0, import_react.useState)("الثاني الثانوي (علمي)");
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [saveErrors, setSaveErrors] = (0, import_react.useState)([]);
	const [saveNotice, setSaveNotice] = (0, import_react.useState)(null);
	const [syncingLocalAttempts, setSyncingLocalAttempts] = (0, import_react.useState)(false);
	const [passwordPanelOpen, setPasswordPanelOpen] = (0, import_react.useState)(false);
	const [currentPassword, setCurrentPassword] = (0, import_react.useState)("");
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmNewPassword, setConfirmNewPassword] = (0, import_react.useState)("");
	const [changingPassword, setChangingPassword] = (0, import_react.useState)(false);
	const [passwordError, setPasswordError] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (studentProfile) {
			setDisplayName(studentProfile.displayName);
			setPhone(studentProfile.phone ?? "");
			setGovernorate(studentProfile.governorate || "القاهرة");
			setGrade(studentProfile.grade || "الثاني الثانوي (علمي)");
		} else if (user) {
			setDisplayName(user.displayName ?? "");
			setPhone("");
			setGovernorate("القاهرة");
			setGrade("الثاني الثانوي (علمي)");
		}
		setVerifiedOverride(Boolean(user?.emailVerified));
		setSaveErrors([]);
		setSaveNotice(null);
		setAuthError(null);
		setAuthNotice(null);
		setShowPassword(false);
		setAvatarFailed(false);
		setPasswordPanelOpen(false);
		setCurrentPassword("");
		setNewPassword("");
		setConfirmNewPassword("");
		setPasswordError(null);
	}, [
		studentProfile,
		user,
		open
	]);
	(0, import_react.useEffect)(() => {
		if (resendCooldownSec <= 0) return;
		const timer = window.setInterval(() => {
			setResendCooldownSec((prev) => prev <= 1 ? 0 : prev - 1);
		}, 1e3);
		return () => window.clearInterval(timer);
	}, [resendCooldownSec]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);
	if (!open) return null;
	const isPasswordProvider = Boolean(user?.providerData.some((p) => p.providerId === "password"));
	const effectiveEmailVerified = Boolean(user?.emailVerified || verifiedOverride);
	const needsProfileCompletion = Boolean(user && (!studentProfile?.phone?.trim() || !studentProfile?.governorate?.trim()));
	const avatarUrl = (studentProfile?.photoUrl || user?.photoURL || "").trim();
	const completionCheckpoints = user ? [
		displayName.trim().length >= 2,
		phone.replace(/[^0-9+]/g, "").length >= 8,
		governorate.trim().length >= 2,
		grade.trim().length >= 2,
		effectiveEmailVerified
	] : [];
	const profileCompletionPct = completionCheckpoints.length > 0 ? Math.round(completionCheckpoints.filter(Boolean).length / completionCheckpoints.length * 100) : 0;
	const activeExamOverrides = examUnlocks.filter((u) => u.isBlocked || (u.extraAttempts ?? 0) > 0);
	const handleGoogleSignIn = async () => {
		setAuthError(null);
		setAuthNotice(null);
		setAuthBusy(true);
		try {
			await signInWithPopup(auth, googleProvider);
		} catch (error) {
			setAuthError(mapFirebaseAuthError(error));
		} finally {
			setAuthBusy(false);
		}
	};
	const handleEmailLogin = async (e) => {
		e.preventDefault();
		setAuthError(null);
		setAuthNotice(null);
		if (!email.trim() || password.length < 6) {
			setAuthError("يرجى إدخال البريد الإلكتروني وكلمة المرور (6 أحرف على الأقل).");
			return;
		}
		setAuthBusy(true);
		try {
			await signInWithEmailAndPassword(auth, email.trim(), password);
		} catch (error) {
			setAuthError(mapFirebaseAuthError(error));
		} finally {
			setAuthBusy(false);
		}
	};
	const handleRegisterAccount = async (e) => {
		e.preventDefault();
		setAuthError(null);
		setAuthNotice(null);
		if (!allowRegistration) {
			setAuthError("تم إغلاق إنشاء الحسابات الجديدة مؤقتاً من قِبل الإدارة.");
			return;
		}
		const validated = validateStudentProfileInput(displayName, grade, phone, governorate, true);
		if (!validated.valid) {
			setAuthError(validated.errors[0]);
			return;
		}
		if (!email.trim() || password.length < 6) {
			setAuthError("يرجى إدخال بريد إلكتروني صحيح وكلمة مرور لا تقل عن 6 أحرف.");
			return;
		}
		setAuthBusy(true);
		try {
			const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
			await updateProfile(cred.user, { displayName: validated.displayName });
			await setDoc(doc(db, "students", cred.user.uid), {
				uid: cred.user.uid,
				displayName: validated.displayName,
				phone: validated.phone,
				governorate: validated.governorate,
				grade: validated.grade,
				email: (cred.user.email ?? email.trim()).slice(0, 160),
				photoUrl: "",
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			try {
				await sendEmailVerification(cred.user);
			} catch {}
			setSaveNotice("تم إنشاء حسابك وحفظ بياناتك السحابية بنجاح!");
		} catch (error) {
			setAuthError(mapFirebaseAuthError(error));
		} finally {
			setAuthBusy(false);
		}
	};
	const handlePasswordReset = async (targetEmail) => {
		setAuthError(null);
		setAuthNotice(null);
		setSaveErrors([]);
		setSaveNotice(null);
		const trimmed = (targetEmail ?? email).trim();
		if (!trimmed) {
			setAuthError("اكتب بريدك الإلكتروني أولاً ثم اضغط على استعادة كلمة المرور.");
			return;
		}
		setAuthBusy(true);
		try {
			await sendPasswordResetEmail(auth, trimmed);
			const msg = "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.";
			if (user) setSaveNotice(msg);
			else setAuthNotice(msg);
		} catch (error) {
			const msg = mapFirebaseAuthError(error);
			if (user) setSaveErrors([msg]);
			else setAuthError(msg);
		} finally {
			setAuthBusy(false);
		}
	};
	const handleResendVerification = async () => {
		if (!user || resendCooldownSec > 0) return;
		setSaveErrors([]);
		setSaveNotice(null);
		setResendingVerify(true);
		try {
			await sendEmailVerification(user);
			setResendCooldownSec(60);
			setSaveNotice("تم إرسال رسالة تأكيد البريد الإلكتروني، تفقد صندوق الوارد أو الرسائل غير المرغوب فيها.");
		} catch (error) {
			setSaveErrors([mapFirebaseAuthError(error)]);
		} finally {
			setResendingVerify(false);
		}
	};
	const handleRefreshVerificationStatus = async () => {
		if (!user) return;
		setSaveErrors([]);
		setSaveNotice(null);
		setCheckingVerify(true);
		try {
			await user.reload();
			if (auth.currentUser?.emailVerified) {
				setVerifiedOverride(true);
				setSaveNotice("تم التحقق من تأكيد بريدك الإلكتروني بنجاح.");
			} else setSaveErrors(["لم يتم تأكيد البريد الإلكتروني بعد. افتح الرابط المرسل لبريدك ثم أعد المحاولة."]);
		} catch (error) {
			setSaveErrors([mapFirebaseAuthError(error)]);
		} finally {
			setCheckingVerify(false);
		}
	};
	const handleSyncGuestAttemptsNow = async () => {
		if (!onSyncGuestAttempts) return;
		setSaveErrors([]);
		setSaveNotice(null);
		setSyncingLocalAttempts(true);
		try {
			const migratedCount = await onSyncGuestAttempts();
			if (migratedCount > 0) setSaveNotice(`تم ترحيل وحفظ ${migratedCount} محاولة محلية إلى حسابك السحابي بنجاح.`);
			else setSaveNotice("جميع محاولاتك المحلية محفوظة بالفعل.");
		} catch (error) {
			setSaveErrors([error instanceof Error ? error.message : "تعذّر مزامنة المحاولات المحلية حالياً."]);
		} finally {
			setSyncingLocalAttempts(false);
		}
	};
	const handleChangePassword = async () => {
		if (!user || !user.email) return;
		setPasswordError(null);
		setSaveNotice(null);
		if (!currentPassword) {
			setPasswordError("أدخل كلمة المرور الحالية أولاً.");
			return;
		}
		if (newPassword.length < 6) {
			setPasswordError("كلمة المرور الجديدة يجب أن تتكون من 6 أحرف على الأقل.");
			return;
		}
		if (newPassword !== confirmNewPassword) {
			setPasswordError("كلمتا المرور الجديدتان غير متطابقتين.");
			return;
		}
		setChangingPassword(true);
		try {
			const credential = EmailAuthProvider.credential(user.email, currentPassword);
			await reauthenticateWithCredential(user, credential);
			await updatePassword(user, newPassword);
			setPasswordPanelOpen(false);
			setCurrentPassword("");
			setNewPassword("");
			setConfirmNewPassword("");
			setSaveNotice("تم تحديث كلمة المرور بنجاح.");
		} catch (error) {
			setPasswordError(mapFirebaseAuthError(error));
		} finally {
			setChangingPassword(false);
		}
	};
	const handleLogout = async () => {
		setAuthError(null);
		await signOut(auth);
	};
	const handleSaveProfile = async (e) => {
		e.preventDefault();
		if (!user) return;
		if (!isStaff && accountRestriction?.restricted) {
			setSaveErrors([accountRestriction.message || "لا يمكن تعديل بيانات الحساب أثناء الإيقاف أو الحظر."]);
			return;
		}
		setSaveErrors([]);
		setSaveNotice(null);
		const validated = validateStudentProfileInput(displayName, grade, phone, governorate, true);
		if (!validated.valid) {
			setSaveErrors(validated.errors);
			return;
		}
		setSaving(true);
		const profileRef = doc(db, "students", user.uid);
		const safeEmail = (user.email ?? "").trim().slice(0, 160);
		const safePhoto = (user.photoURL ?? "").trim().slice(0, 500);
		try {
			if ((await getDoc(profileRef)).exists()) await updateDoc(profileRef, {
				displayName: validated.displayName,
				phone: validated.phone,
				governorate: validated.governorate,
				grade: validated.grade,
				email: safeEmail,
				photoUrl: safePhoto,
				updatedAt: serverTimestamp()
			});
			else await setDoc(profileRef, {
				uid: user.uid,
				displayName: validated.displayName,
				phone: validated.phone,
				governorate: validated.governorate,
				grade: validated.grade,
				email: safeEmail,
				photoUrl: safePhoto,
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			setSaveNotice("تم حفظ بيانات ملفك الشخصي ومزامنتها عبر أجهزتك بنجاح.");
		} catch (error) {
			console.error("Student profile save failed:", error);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setSaveErrors([`تعذّر حفظ بيانات الحساب. (${rawMsg})`]);
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "student-account-title",
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/75 p-3 backdrop-blur-sm sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "flex max-h-[92dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-6 sm:py-4 dark:border-white/[0.08] dark:bg-[#0C1324]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-w-0 items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "./pwa-192x192.png",
						alt: "شعار البوابة الملكية",
						className: "h-10 w-10 shrink-0 rounded-xl border border-amber-400/50 bg-[#081236] object-cover shadow-xs"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "student-account-title",
							className: "truncate text-base font-extrabold text-[#0B1324] sm:text-lg dark:text-[#F1F5F9]",
							children: user ? "حساب الطالب الشخصي" : "بوابة حسابات الطلاب"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-xs text-slate-500 dark:text-slate-400",
							children: user ? "ملفك الشخصي ومحاولاتك السحابية عبر جميع الأجهزة" : "مزامنة تلقائية للنتائج والامتحانات بين الهاتف والكمبيوتر"
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "إغلاق نافذة الحساب",
					className: "shrink-0 cursor-pointer rounded-xl p-2 text-slate-500 transition-colors hover:bg-[#EAEFF6] dark:text-slate-400 dark:hover:bg-[#111B33]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto p-4 sm:p-6",
				children: !authReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-2.5 py-10 text-sm font-medium text-slate-500 dark:text-slate-400",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin text-[#1D4ED8] dark:text-[#60A5FA]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ التحقق من حالة الحساب..." })]
				}) : !user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-[#F4F6FA] px-4 py-2.5 text-xs text-slate-600 dark:border-white/[0.08] dark:bg-[#060A14] dark:text-slate-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 font-semibold text-[#0B1324] dark:text-[#F1F5F9]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
									className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حساب واحد لجميع أجهزتك" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[11px] text-slate-500 dark:text-slate-400",
								children: "حفظ الدرجات · استئناف المحاولات · متابعة التصحيح"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "tablist",
							"aria-label": "خيارات تسجيل الدخول أو إنشاء حساب",
							className: "grid grid-cols-2 gap-1 rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-1 dark:border-white/[0.08] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": authTab === "login",
								onClick: () => {
									setAuthTab("login");
									setAuthError(null);
									setAuthNotice(null);
								},
								className: `flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition-colors ${authTab === "login" ? "bg-[#1D4ED8] text-white shadow-xs dark:bg-[#2563EB]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تسجيل الدخول" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"aria-selected": authTab === "register",
								onClick: () => {
									setAuthTab("register");
									setAuthError(null);
									setAuthNotice(null);
								},
								className: `flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition-colors ${authTab === "register" ? "bg-[#1D4ED8] text-white shadow-xs dark:bg-[#2563EB]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إنشاء حساب جديد" })]
							})]
						}),
						authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs leading-relaxed font-medium text-rose-700 dark:text-rose-300",
							children: authError
						}),
						authNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs leading-relaxed font-medium text-emerald-700 dark:text-emerald-400",
							children: authNotice
						}),
						authTab === "login" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleEmailLogin,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "login-email",
									className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
									children: "البريد الإلكتروني"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
										className: "pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-email",
										type: "email",
										inputMode: "email",
										autoComplete: "email",
										dir: "ltr",
										required: true,
										value: email,
										onChange: (e) => setEmail(e.target.value),
										placeholder: "student@example.com",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pr-3.5 pl-9 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1.5 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "login-password",
										className: "text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "كلمة المرور"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										disabled: authBusy,
										onClick: () => void handlePasswordReset(),
										className: "cursor-pointer text-[11px] font-semibold text-[#1D4ED8] hover:underline disabled:opacity-60 dark:text-[#60A5FA]",
										children: "نسيت كلمة المرور؟"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-password",
										type: showPassword ? "text" : "password",
										autoComplete: "current-password",
										dir: "ltr",
										required: true,
										value: password,
										onChange: (e) => setPassword(e.target.value),
										placeholder: "••••••••",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pr-3.5 pl-10 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setShowPassword((v) => !v),
										"aria-label": showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور",
										className: "absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#111B33] dark:hover:text-slate-200",
										children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
									})]
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: authBusy,
									className: "inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [authBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-4 w-4 animate-spin",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: authBusy ? "جارٍ الدخول..." : "دخول بالبريد وكلمة المرور" })]
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleRegisterAccount,
							className: "space-y-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-name",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "الاسم الكامل *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "reg-name",
										type: "text",
										autoComplete: "name",
										required: true,
										maxLength: BLUEPRINT_LIMITS.displayName.max,
										value: displayName,
										onChange: (e) => setDisplayName(e.target.value),
										placeholder: "الاسم الثلاثي...",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-phone",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "رقم الهاتف / واتساب *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "reg-phone",
										type: "tel",
										inputMode: "tel",
										autoComplete: "tel",
										dir: "ltr",
										required: true,
										maxLength: BLUEPRINT_LIMITS.phone.max,
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "01000000000",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 font-mono text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-gov",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "المحافظة *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										id: "reg-gov",
										value: governorate,
										onChange: (e) => setGovernorate(e.target.value),
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
										children: EGYPT_GOVERNORATES.map((gov) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: gov,
											children: gov
										}, gov))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-grade",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "السنة الدراسية *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										id: "reg-grade",
										value: grade,
										onChange: (e) => setGrade(e.target.value),
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
										children: STUDENT_GRADES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: g,
											children: g
										}, g))
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-email",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "البريد الإلكتروني *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "reg-email",
										type: "email",
										inputMode: "email",
										autoComplete: "email",
										dir: "ltr",
										required: true,
										value: email,
										onChange: (e) => setEmail(e.target.value),
										placeholder: "student@example.com",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "reg-password",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "كلمة المرور (6 أحرف+) *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "reg-password",
											type: showPassword ? "text" : "password",
											autoComplete: "new-password",
											dir: "ltr",
											required: true,
											minLength: 6,
											value: password,
											onChange: (e) => setPassword(e.target.value),
											placeholder: "••••••••",
											className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white pr-3 pl-10 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setShowPassword((v) => !v),
											"aria-label": showPassword ? "إخفاء كلمة المرور" : "إظهار كلمة المرور",
											className: "absolute top-1/2 left-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#111B33] dark:hover:text-slate-200",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "h-4 w-4" })
										})]
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: authBusy,
									className: "inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [authBusy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
										className: "h-4 w-4 animate-spin",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: authBusy ? "جارٍ إنشاء الحساب..." : "إنشاء حساب الطالب الآن" })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex items-center justify-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-slate-200/90 dark:bg-white/[0.08]" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 bg-white px-3 text-[11px] font-semibold text-slate-400 dark:bg-[#0C1324] dark:text-slate-400",
									children: "أو الدخول السريع"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-full bg-slate-200/90 dark:bg-white/[0.08]" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: authBusy,
							onClick: handleGoogleSignIn,
							className: "inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-slate-300/90 bg-white px-5 py-2.5 text-sm font-bold text-[#0B1324] shadow-2xs transition-colors hover:bg-[#F4F6FA] disabled:opacity-60 dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMarkIcon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المتابعة بحساب Google" })]
						}),
						onOpenPolicy && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400",
							children: [
								"بإنشائك حساباً أو تسجيل الدخول، فإنك توافق على",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onOpenPolicy("privacy");
									},
									className: "cursor-pointer font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
									children: "سياسة الخصوصية"
								}),
								" ",
								"و",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										onClose();
										onOpenPolicy("terms");
									},
									className: "cursor-pointer font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
									children: "شروط الاستخدام"
								}),
								"."
							]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-[#F4F6FA] p-4 sm:flex-row sm:items-center dark:border-white/[0.08] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex min-w-0 items-center gap-3.5",
								children: [avatarUrl && !avatarFailed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: avatarUrl,
									alt: displayName || "صورة الطالب",
									referrerPolicy: "no-referrer",
									onError: () => setAvatarFailed(true),
									className: "h-12 w-12 shrink-0 rounded-full border border-slate-300 object-cover dark:border-white/[0.15]"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] text-sm font-extrabold text-white shadow-xs",
									children: getStudentInitials(displayName, user.email)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 space-y-0.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
												children: displayName || "طالب مسجل"
											}), isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "text-[11px] font-bold text-[#1D4ED8] dark:text-[#60A5FA]",
												children: ["· ", isOwner ? "حساب المالك" : "مشرف مساعد"]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate font-mono text-xs text-slate-500 dark:text-slate-400",
											dir: "ltr",
											children: user.email
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cloud, {
												className: "h-3.5 w-3.5 shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												"مزامنة مفعّلة · ",
												syncedAttemptsCount,
												" محاولة محفوظة سحابياً"
											] })]
										})
									]
								})]
							}), effectiveEmailVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex shrink-0 items-center gap-1 self-start text-xs font-bold text-emerald-700 sm:self-center dark:text-emerald-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "موثق" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-3.5 dark:border-white/[0.08] dark:bg-[#060A14]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 font-bold text-[#0B1324] dark:text-[#F1F5F9]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {
											className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "اكتمال ملف الطالب" })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-mono font-extrabold text-[#1D4ED8] tabular-nums dark:text-[#60A5FA]",
										children: [profileCompletionPct, "%"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `h-full rounded-full transition-all duration-300 ${profileCompletionPct === 100 ? "bg-emerald-500" : "bg-[#1D4ED8] dark:bg-[#3B82F6]"}`,
										style: { width: `${profileCompletionPct}%` }
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-[11px] text-slate-500 dark:text-slate-400",
									children: profileCompletionPct === 100 ? "حسابك مكتمل وجاهز للمشاركة في جميع الاختبارات والمنتدى بدون قيود." : "استكمل البيانات الأساسية وتأكد من توثيق بريدك الإلكتروني لاكتمال ملفك."
								})
							]
						}),
						user.email && !effectiveEmailVerified && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs text-amber-900 sm:flex-row sm:items-center dark:text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بريدك الإلكتروني غير مؤكد بعد. يُرجى تأكيده لحماية حسابك عبر أجهزتك." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: resendingVerify || resendCooldownSec > 0,
									onClick: () => void handleResendVerification(),
									className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg border border-amber-500/40 bg-white/80 px-2.5 py-1 font-bold text-amber-900 hover:bg-white disabled:opacity-60 dark:bg-[#0C1324] dark:text-amber-200",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MailCheck, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: resendingVerify ? "جارٍ الإرسال..." : resendCooldownSec > 0 ? `إعادة الإرسال (${resendCooldownSec}ث)` : "إرسال الرابط" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									disabled: checkingVerify,
									onClick: () => void handleRefreshVerificationStatus(),
									className: "inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-lg bg-amber-600 px-2.5 py-1 font-bold text-white hover:bg-amber-700 disabled:opacity-60",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
										className: `h-3.5 w-3.5 ${checkingVerify ? "animate-spin" : ""}`,
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تحقق الآن" })]
								})]
							})]
						}),
						guestLocalAttemptsCount > 0 && onSyncGuestAttempts && !accountRestriction?.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col justify-between gap-3 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3.5 text-xs text-[#1E3A8A] sm:flex-row sm:items-center dark:text-blue-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
									className: "mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"يوجد ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-mono tabular-nums",
										children: guestLocalAttemptsCount
									}),
									" محاولة أتممتها كزائر على هذا الجهاز قبل تسجيل الدخول."
								] })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: syncingLocalAttempts,
								onClick: () => void handleSyncGuestAttemptsNow(),
								className: "inline-flex min-h-[34px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: syncingLocalAttempts ? "جارٍ الترحيل..." : "ترحيلها لحسابي السحابي" })]
							})]
						}),
						activeExamOverrides.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-3.5 text-xs dark:border-white/[0.08] dark:bg-[#060A14]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: "صلاحيات الامتحانات الممنوحة لحسابك"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5",
								children: activeExamOverrides.map((ov) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 dark:border-white/[0.08] dark:bg-[#0C1324]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate font-semibold text-[#0B1324] dark:text-[#F1F5F9]",
										children: examTitlesById[ov.examId] || ov.examId
									}), ov.isBlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex shrink-0 items-center gap-1 font-bold text-rose-600 dark:text-rose-400",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "h-3 w-3",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مقيد إدارياً" })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 font-mono font-bold text-emerald-700 tabular-nums dark:text-emerald-400",
										children: [
											"+",
											ov.extraAttempts,
											" محاولة إضافية"
										]
									})]
								}, ov.id))
							})]
						}),
						!isStaff && accountRestriction?.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "alert",
							className: `space-y-2.5 rounded-xl border p-4 text-xs ${accountRestriction.status === "banned" ? "border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200" : "border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
									className: "mt-0.5 h-4 w-4 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-bold",
										children: accountRestriction.status === "banned" ? "حالة الحساب: محظور نهائياً" : "حالة الحساب: موقوف مؤقتاً"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "leading-relaxed",
										children: accountRestriction.message
									})]
								})]
							}), accountRestriction.status === "suspended" && onOpenSupport && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									onClose();
									onOpenSupport();
								},
								className: "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#1E40AF]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التواصل مع الدعم الفني للاستفسار" })]
							})]
						}),
						needsProfileCompletion && !accountRestriction?.restricted && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-blue-500/30 bg-blue-500/10 p-3.5 text-xs leading-relaxed font-medium text-[#1E3A8A] dark:text-blue-200",
							children: "استكمل رقم الهاتف والمحافظة والسنة الدراسية بالأسفل واضغط «حفظ بيانات الحساب» لاكتمال ملفك عبر جميع الأجهزة."
						}),
						isStaff && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								onClose();
								onOpenAdmin();
							},
							className: "inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "فتح لوحة التحكم الإدارية" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: handleSaveProfile,
							className: "space-y-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "student-profile-name",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "اسم الطالب الكامل"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "student-profile-name",
										type: "text",
										autoComplete: "name",
										required: true,
										maxLength: BLUEPRINT_LIMITS.displayName.max,
										value: displayName,
										onChange: (e) => setDisplayName(e.target.value),
										placeholder: "اكتب اسمك الثلاثي...",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "student-profile-phone",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "رقم الهاتف / واتساب"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "student-profile-phone",
										type: "tel",
										inputMode: "tel",
										autoComplete: "tel",
										dir: "ltr",
										required: true,
										maxLength: BLUEPRINT_LIMITS.phone.max,
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "01000000000",
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "student-profile-gov",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "المحافظة"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										id: "student-profile-gov",
										value: governorate,
										onChange: (e) => setGovernorate(e.target.value),
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
										children: EGYPT_GOVERNORATES.map((gov) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: gov,
											children: gov
										}, gov))
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "student-profile-grade",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "السنة الدراسية"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										id: "student-profile-grade",
										value: grade,
										onChange: (e) => setGrade(e.target.value),
										className: "min-h-[44px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]",
										children: [!STUDENT_GRADES.includes(grade) && grade && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: grade,
											children: grade
										}), STUDENT_GRADES.map((g) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: g,
											children: g
										}, g))]
									})] })]
								}),
								saveErrors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									role: "alert",
									className: "rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
									children: saveErrors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
								}),
								saveNotice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
									children: saveNotice
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-col-reverse gap-2.5 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-white/[0.08]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: handleLogout,
											className: "inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:flex-none dark:border-white/[0.12] dark:text-slate-300 dark:hover:bg-[#111B33]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {
												className: "h-3.5 w-3.5",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تسجيل الخروج" })]
										}), isPasswordProvider && user.email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setPasswordPanelOpen((v) => !v);
												setPasswordError(null);
											},
											className: "inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F6FA] px-3.5 py-2 text-xs font-semibold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] sm:flex-none dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
												className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: passwordPanelOpen ? "إخفاء تغيير كلمة المرور" : "تغيير كلمة المرور" })]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "submit",
										disabled: saving || Boolean(!isStaff && accountRestriction?.restricted),
										className: "inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-5 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saving ? "جارٍ الحفظ..." : !isStaff && accountRestriction?.restricted ? "الحساب مقيد عن التعديل" : "حفظ بيانات الحساب" })
									})]
								}),
								isPasswordProvider && passwordPanelOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 rounded-xl border border-slate-200/90 bg-[#F4F6FA] p-4 dark:border-white/[0.08] dark:bg-[#060A14]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
												children: "تحديث كلمة المرور مباشرة"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: authBusy,
												onClick: () => void handlePasswordReset(user.email ?? void 0),
												className: "cursor-pointer text-[11px] font-semibold text-[#1D4ED8] hover:underline dark:text-[#60A5FA]",
												children: "أو أرسل رابط تعيين بالبريد"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid grid-cols-1 gap-2.5 sm:grid-cols-3",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "password",
													dir: "ltr",
													value: currentPassword,
													onChange: (e) => setCurrentPassword(e.target.value),
													placeholder: "كلمة المرور الحالية",
													"aria-label": "كلمة المرور الحالية",
													className: "min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "password",
													dir: "ltr",
													value: newPassword,
													onChange: (e) => setNewPassword(e.target.value),
													placeholder: "الجديدة (6 أحرف+)",
													"aria-label": "كلمة المرور الجديدة",
													className: "min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9]"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "password",
													dir: "ltr",
													value: confirmNewPassword,
													onChange: (e) => setConfirmNewPassword(e.target.value),
													placeholder: "تأكيد كلمة المرور الجديدة",
													"aria-label": "تأكيد كلمة المرور الجديدة",
													className: "min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-xs text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-[#F1F5F9]"
												})
											]
										}),
										passwordError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-rose-600 dark:text-rose-400",
											children: passwordError
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "flex justify-end",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												disabled: changingPassword,
												onClick: () => void handleChangePassword(),
												className: "inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 text-xs font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
													className: "h-3.5 w-3.5",
													"aria-hidden": "true"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: changingPassword ? "جارٍ التحديث..." : "حفظ كلمة المرور الجديدة" })]
											})
										})
									]
								})
							]
						})
					]
				})
			})]
		})
	});
}
export { StudentAccountModal };
