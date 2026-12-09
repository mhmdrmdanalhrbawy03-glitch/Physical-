import { C as ShieldAlert, E as Send, Gt as CircleAlert, Lt as CloudUpload, Tt as FileText, U as Paperclip, Ut as CircleQuestionMark, Wt as CircleCheck, X as MessageSquarePlus, Z as MessageCircle, at as LogIn, ct as LoaderCircle, fn as require_react, gt as ImagePlus, mt as KeyRound, r as X, v as Sparkles, vt as Headphones, z as Phone, zt as Clock } from "./icons-BD1LnNaI.js";
import { a as limit, d as updateDoc, h as doc, l as query, m as collection, o as onSnapshot, u as setDoc, v as serverTimestamp } from "./firebase-Ca9r56rI.js";
import { B as uploadPreparedSupportAttachment, Dt as validateSupportFileCandidate, G as SUPPORT_ATTACHMENT_LIMITS, L as formatSupportFileSize, Mt as db, Ot as validateSupportMessageInput, P as SUPPORT_ATTACHMENT_ACCEPT, R as prepareSupportAttachment, V as uploadSupportAttachment, _t as sanitizeSupportAttachmentRefs, ct as generateValidSupportTicketId, kt as validateSupportTicketInput, st as generateValidSupportMessageId } from "./index-DaPhdXBx.js";
import { t as SupportAttachmentsView } from "./SupportAttachmentsView-NqYPAUrh.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/SupportModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
var CATEGORY_LABELS = {
	login_issue: "مشكلة في تسجيل الدخول أو الحساب",
	exam_issue: "مشكلة تقنية في امتحان أو صور",
	attempts_request: "طلب فتح محاولة أو كود امتحان",
	suggestion: "مقترح أو ملاحظة لتطوير المنصة",
	other: "استفسار عام آخر"
};
var CATEGORY_CARDS = [
	{
		id: "exam_issue",
		shortLabel: "مشكلة في امتحان",
		desc: "صور أو سؤال لا يظهر أو عطل مؤقت",
		icon: CircleAlert
	},
	{
		id: "attempts_request",
		shortLabel: "فتح محاولة / كود",
		desc: "طلب فرصة إضافية أو استفسار عن الكود",
		icon: KeyRound
	},
	{
		id: "login_issue",
		shortLabel: "الدخول والحساب",
		desc: "مشكلة في الحساب أو تقييد الدخول",
		icon: ShieldAlert
	},
	{
		id: "suggestion",
		shortLabel: "مقترح تطوير",
		desc: "فكرة أو ملاحظة لتحسين البوابة",
		icon: Sparkles
	},
	{
		id: "other",
		shortLabel: "استفسار عام",
		desc: "أي سؤال آخر لفريق الدعم الفني",
		icon: CircleQuestionMark
	}
];
var STATUS_META = {
	open: {
		label: "مباشر · مفتوحة",
		cls: "border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-300"
	},
	in_progress: {
		label: "جاري المتابعة",
		cls: "border-blue-500/30 bg-blue-500/10 text-[#1D4ED8] dark:text-[#60A5FA]"
	},
	resolved: {
		label: "تم الحل",
		cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
	}
};
function toWhatsAppDigits(phone) {
	const digits = phone.replace(/[^0-9]/g, "");
	if (!digits) return "201500492203";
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
function SupportModal({ open, user, studentProfile, supportPhone, tickets, onOpenAccount, onClose }) {
	const [selectedTicketId, setSelectedTicketId] = (0, import_react.useState)("new");
	const [senderName, setSenderName] = (0, import_react.useState)("");
	const [contactPhone, setContactPhone] = (0, import_react.useState)("");
	const [senderEmail, setSenderEmail] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("exam_issue");
	const [subject, setSubject] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [newTicketFiles, setNewTicketFiles] = (0, import_react.useState)([]);
	const [chatMessages, setChatMessages] = (0, import_react.useState)([]);
	const [chatLoading, setChatLoading] = (0, import_react.useState)(false);
	const [chatDraft, setChatDraft] = (0, import_react.useState)("");
	const [chatFiles, setChatFiles] = (0, import_react.useState)([]);
	const [sendingChat, setSendingChat] = (0, import_react.useState)(false);
	const [uploadProgressLabel, setUploadProgressLabel] = (0, import_react.useState)(null);
	const [zoomedImage, setZoomedImage] = (0, import_react.useState)(null);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [draggingTarget, setDraggingTarget] = (0, import_react.useState)(null);
	const [errors, setErrors] = (0, import_react.useState)([]);
	const [notice, setNotice] = (0, import_react.useState)(null);
	const messagesEndRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setSenderName(studentProfile?.displayName || user?.displayName || "");
		setContactPhone(studentProfile?.phone || "");
		setSenderEmail(studentProfile?.email || user?.email || "");
		setErrors([]);
		setNotice(null);
		setNewTicketFiles([]);
		setChatFiles([]);
		setUploadProgressLabel(null);
		setZoomedImage(null);
		if (user && tickets.length > 0) setSelectedTicketId((prev) => prev !== "new" && tickets.some((t) => t.id === prev) ? prev : tickets[0].id);
		else setSelectedTicketId("new");
	}, [
		open,
		studentProfile,
		user,
		tickets
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				if (zoomedImage) setZoomedImage(null);
				else onClose();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		open,
		zoomedImage,
		onClose
	]);
	const activeTicket = (0, import_react.useMemo)(() => tickets.find((t) => t.id === selectedTicketId) ?? null, [tickets, selectedTicketId]);
	(0, import_react.useEffect)(() => {
		if (!open || !user || !activeTicket) {
			setChatMessages([]);
			setChatLoading(false);
			return;
		}
		setChatLoading(true);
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
			setChatMessages(items);
			setChatLoading(false);
		}, () => {
			setChatMessages([]);
			setChatLoading(false);
		});
		return () => unsub();
	}, [
		open,
		user,
		activeTicket?.id
	]);
	const renderedMessages = (0, import_react.useMemo)(() => {
		if (!activeTicket) return [];
		const list = [];
		if (!chatMessages.some((m) => m.senderRole === "visitor" && m.text.trim() === activeTicket.message.trim()) && (activeTicket.message.trim() || (activeTicket.attachments?.length ?? 0) > 0)) list.push({
			id: "initial-visitor",
			ticketId: activeTicket.id,
			senderRole: "visitor",
			senderUid: activeTicket.studentUid,
			senderName: activeTicket.senderName,
			text: activeTicket.message,
			attachments: activeTicket.attachments,
			createdAtMs: activeTicket.createdAtMs
		});
		list.push(...chatMessages);
		if (activeTicket.adminReply && !chatMessages.some((m) => m.senderRole === "staff" && m.text.trim() === activeTicket.adminReply?.trim())) list.push({
			id: "legacy-staff-reply",
			ticketId: activeTicket.id,
			senderRole: "staff",
			senderUid: activeTicket.repliedBy || "staff",
			senderName: "الدعم الفني",
			text: activeTicket.adminReply,
			createdAtMs: activeTicket.updatedAtMs
		});
		return list;
	}, [activeTicket, chatMessages]);
	(0, import_react.useEffect)(() => {
		if (!open || !activeTicket) return;
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [
		open,
		activeTicket?.id,
		renderedMessages.length
	]);
	if (!open) return null;
	const displayPhone = supportPhone.trim() || "01500492203";
	const queueCandidateFiles = (incoming, target) => {
		if (incoming.length === 0) return;
		const next = [...target === "chat" ? chatFiles : newTicketFiles];
		const rejectionErrors = [];
		for (const file of incoming) {
			if (next.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage) {
				rejectionErrors.push(`الحد الأقصى للمرفقات في الرسالة الواحدة هو ${SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage} ملفات.`);
				break;
			}
			const check = validateSupportFileCandidate({
				fileName: file.name,
				mimeType: file.type,
				byteSize: file.size
			});
			if (!check.valid) {
				rejectionErrors.push(`${file.name}: ${check.error}`);
				continue;
			}
			next.push(file);
		}
		if (target === "chat") setChatFiles(next);
		else setNewTicketFiles(next);
		if (rejectionErrors.length > 0) setErrors(rejectionErrors);
		else setErrors([]);
	};
	const handleFileInputChange = (e, target) => {
		const selected = Array.from(e.target.files ?? []);
		e.target.value = "";
		queueCandidateFiles(selected, target);
	};
	const handlePasteFiles = (e, target) => {
		const items = Array.from(e.clipboardData?.items ?? []);
		const pastedFiles = [];
		for (const item of items) if (item.kind === "file") {
			const blob = item.getAsFile();
			if (blob) {
				const ext = blob.type.split("/")[1]?.replace("jpeg", "jpg") || "png";
				const named = blob.name ? blob : new File([blob], `clipboard_${Date.now()}.${ext}`, { type: blob.type || "image/png" });
				pastedFiles.push(named);
			}
		}
		if (pastedFiles.length > 0) {
			e.preventDefault();
			queueCandidateFiles(pastedFiles, target);
		}
	};
	const handleDragOverZone = (e, target) => {
		e.preventDefault();
		e.stopPropagation();
		if (draggingTarget !== target) setDraggingTarget(target);
	};
	const handleDragLeaveZone = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDraggingTarget(null);
	};
	const handleDropZone = (e, target) => {
		e.preventDefault();
		e.stopPropagation();
		setDraggingTarget(null);
		const dropped = Array.from(e.dataTransfer?.files ?? []);
		if (dropped.length > 0) queueCandidateFiles(dropped, target);
	};
	const uploadBatchFiles = async (ticketId, filesToUpload) => {
		if (!user || filesToUpload.length === 0) return [];
		const uploaded = [];
		for (let i = 0; i < filesToUpload.length; i++) {
			const f = filesToUpload[i];
			setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${filesToUpload.length} (${f.name})...`);
			const ref = await uploadSupportAttachment({
				ticketId,
				file: f,
				uploaderUid: user.uid,
				onProgress: (done, total) => {
					setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${filesToUpload.length} (${f.name}) — ${done}/${total} جزء...`);
				}
			});
			uploaded.push(ref);
		}
		setUploadProgressLabel(null);
		return uploaded;
	};
	const handleCreateConversation = async (e) => {
		e.preventDefault();
		setErrors([]);
		setNotice(null);
		const validated = validateSupportTicketInput({
			senderName,
			contactPhone,
			senderEmail,
			category,
			subject,
			message
		}, { hasAttachments: newTicketFiles.length > 0 });
		if (!validated.valid) {
			setErrors(validated.errors);
			return;
		}
		setSubmitting(true);
		try {
			const preparedList = [];
			for (let i = 0; i < newTicketFiles.length; i++) {
				const file = newTicketFiles[i];
				setUploadProgressLabel(`جارٍ فحص وتجهيز المرفق ${i + 1} من ${newTicketFiles.length} (${file.name})...`);
				preparedList.push(await prepareSupportAttachment(file));
			}
			const uploadedRefs = preparedList.map((p) => p.ref);
			const ticketId = generateValidSupportTicketId();
			await setDoc(doc(db, "support_tickets", ticketId), {
				studentUid: user?.uid ?? "",
				...validated.sanitized,
				...uploadedRefs.length > 0 ? { attachments: uploadedRefs } : {},
				lastMessageText: validated.sanitized.message,
				status: "open",
				createdAt: serverTimestamp(),
				updatedAt: serverTimestamp()
			});
			const safeUploaderUid = user?.uid || "guest";
			for (let i = 0; i < preparedList.length; i++) {
				const prepared = preparedList[i];
				setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${preparedList.length} (${prepared.ref.fileName})...`);
				await uploadPreparedSupportAttachment({
					ticketId,
					prepared,
					uploaderUid: safeUploaderUid,
					onProgress: (done, total) => {
						setUploadProgressLabel(`جارٍ رفع المرفق ${i + 1} من ${preparedList.length} (${prepared.ref.fileName}) — ${done}/${total} جزء...`);
					}
				});
			}
			setUploadProgressLabel(null);
			if (user) {
				const msgId = generateValidSupportMessageId();
				await setDoc(doc(db, "support_tickets", ticketId, "messages", msgId), {
					ticketId,
					senderRole: "visitor",
					senderUid: user.uid,
					senderName: validated.sanitized.senderName,
					text: validated.sanitized.message,
					...uploadedRefs.length > 0 ? { attachments: uploadedRefs } : {},
					createdAt: serverTimestamp()
				});
				setSelectedTicketId(ticketId);
			}
			const uploadedCount = uploadedRefs.length;
			setSubject("");
			setMessage("");
			setNewTicketFiles([]);
			setNotice(user ? "تم فتح المحادثة المباشرة ورفع مرفقاتك! يمكنك المتابعة أدناه." : uploadedCount > 0 ? `تم إرسال رسالتك مع (${uploadedCount}) مرفق/صورة لفريق الدعم بنجاح! يمكنك أيضاً استخدام «واتساب مباشر» للمتابعة اللحظية.` : "تم إرسال رسالتك لفريق الدعم بنجاح! يمكنك أيضاً الضغط على «واتساب مباشر» للدردشة الفورية.");
		} catch (error) {
			setUploadProgressLabel(null);
			const rawMsg = error instanceof Error ? error.message : String(error);
			setErrors([`تعذّر إرسال الطلب أو المرفقات. (${rawMsg})`]);
		} finally {
			setSubmitting(false);
		}
	};
	const handleSendChatMessage = async () => {
		if (!user || !activeTicket || sendingChat) return;
		const placeholderRefs = chatFiles.map((f, idx) => ({
			attachmentId: `pending_${idx}`,
			fileName: f.name,
			mimeType: f.type || "application/octet-stream",
			byteSize: f.size,
			isImage: f.type.startsWith("image/")
		}));
		const check = validateSupportMessageInput(chatDraft, placeholderRefs);
		if (!check.valid) {
			setErrors([check.error || "يرجى كتابة نص الرسالة أو إرفاق ملف/صورة أولاً."]);
			return;
		}
		setSendingChat(true);
		setErrors([]);
		const draftCopy = check.sanitizedText;
		const filesCopy = [...chatFiles];
		setChatDraft("");
		setChatFiles([]);
		try {
			const uploadedRefs = await uploadBatchFiles(activeTicket.id, filesCopy);
			const msgId = generateValidSupportMessageId();
			await setDoc(doc(db, "support_tickets", activeTicket.id, "messages", msgId), {
				ticketId: activeTicket.id,
				senderRole: "visitor",
				senderUid: user.uid,
				senderName: studentProfile?.displayName || user.displayName || activeTicket.senderName,
				text: draftCopy,
				...uploadedRefs.length > 0 ? { attachments: uploadedRefs } : {},
				createdAt: serverTimestamp()
			});
			const summaryText = draftCopy || `مرفق (${uploadedRefs.length}): ${uploadedRefs[0]?.fileName ?? ""}`;
			await updateDoc(doc(db, "support_tickets", activeTicket.id), {
				lastMessageText: summaryText.slice(0, 2e3),
				status: activeTicket.status === "resolved" ? "open" : activeTicket.status,
				updatedAt: serverTimestamp()
			});
		} catch (error) {
			setUploadProgressLabel(null);
			setChatDraft(draftCopy);
			setChatFiles(filesCopy);
			setErrors([`تعذّر إرسال الرسالة الفورية: ${error instanceof Error ? error.message : String(error)}`]);
		} finally {
			setSendingChat(false);
		}
	};
	const handleChatKeyDown = (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSendChatMessage();
		}
	};
	const whatsappPrefillUrl = `https://wa.me/${toWhatsAppDigits(displayPhone)}?text=${encodeURIComponent(`مرحباً، أحتاج دعماً فنياً مباشراً في البوابة الملكية:\nالاسم: ${senderName || "طالب"}\nالموضوع: ${activeTicket?.subject || subject || CATEGORY_LABELS[category]}`)}`;
	const canSendChat = Boolean(chatDraft.trim() || chatFiles.length > 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "support-modal-title",
		onClick: onClose,
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/80 p-3 backdrop-blur-sm sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			onClick: (e) => e.stopPropagation(),
			className: "flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex flex-wrap items-center justify-between gap-3 overflow-hidden border-b border-slate-200/80 bg-gradient-to-l from-[#1D4ED8]/[0.08] via-white to-amber-500/[0.06] px-4 py-4 sm:px-5 dark:border-white/[0.08] dark:from-[#1D4ED8]/25 dark:via-[#0C1324] dark:to-amber-500/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-amber-300/60 bg-gradient-to-br from-[#1D4ED8] via-[#1E3A8A] to-[#0B1324] text-white shadow-[0_8px_22px_-4px_rgba(29,78,216,0.6),0_0_16px_rgba(251,191,36,0.28),inset_0_1px_1px_rgba(255,255,255,0.45)]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute -inset-1 rounded-2xl border border-amber-300/45 opacity-60 motion-safe:animate-ping",
									style: { animationDuration: "2.6s" }
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute inset-x-1 top-0.5 h-3.5 rounded-t-xl bg-gradient-to-b from-white/30 to-transparent"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
									className: "relative h-5 w-5 text-amber-200",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									"aria-hidden": "true",
									className: "absolute -top-1 -left-1 flex h-3 w-3 items-center justify-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80 motion-safe:animate-ping" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "relative inline-flex h-2 w-2 rounded-full border border-[#0B1324] bg-emerald-400" })]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "support-modal-title",
								className: "text-base font-extrabold text-[#0B1324] sm:text-lg dark:text-[#F1F5F9]",
								children: "الدعم الفني المباشر"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-emerald-500" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "متاح الآن" })]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-xs text-slate-600 dark:text-slate-300",
							children: "دردشة فورية مع إمكانية سحب وإفلات الصور والملفات مباشرة بدون قيود أو عبر واتساب"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${displayPhone}`,
								className: "hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F4F6FA] px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:inline-flex dark:border-white/[0.1] dark:bg-[#111B33] dark:text-slate-200",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									dir: "ltr",
									className: "font-mono tabular-nums",
									children: displayPhone
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: whatsappPrefillUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-700",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
									className: "h-3.5 w-3.5",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "واتساب مباشر" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								"aria-label": "إغلاق نافذة الدعم الفني",
								className: "cursor-pointer rounded-lg border border-slate-200/80 p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-400 dark:hover:bg-[#111B33]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
							})
						]
					})]
				}),
				user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 overflow-x-auto border-b border-slate-200/80 bg-[#F4F6FA] px-5 py-2.5 dark:border-white/[0.08] dark:bg-[#060A14]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setSelectedTicketId("new"),
						className: `inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${selectedTicketId === "new" ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-300"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquarePlus, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "محادثة جديدة" })]
					}), tickets.map((t) => {
						const isActive = t.id === selectedTicketId;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setSelectedTicketId(t.id),
							className: `inline-flex max-w-[210px] shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${isActive ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-slate-300"}`,
							children: [t.status === "resolved" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								className: `h-3.5 w-3.5 shrink-0 ${isActive ? "text-emerald-200" : "text-emerald-600 dark:text-emerald-400"}`,
								"aria-hidden": "true"
							}) : t.status === "in_progress" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: `h-3.5 w-3.5 shrink-0 ${isActive ? "text-amber-200" : "text-amber-600 dark:text-amber-400"}`,
								"aria-hidden": "true"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: `h-3.5 w-3.5 shrink-0 ${isActive ? "text-sky-100" : "text-[#1D4ED8] dark:text-[#60A5FA]"}`,
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "truncate",
								children: t.subject
							})]
						}, t.id);
					})]
				}),
				!user && onOpenAccount && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-b border-blue-200/70 bg-blue-50/70 px-5 py-3 text-xs dark:border-blue-500/20 dark:bg-blue-950/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-slate-700 dark:text-slate-300",
						children: [
							"يمكنك ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "font-bold",
								children: "إرسال طلبك مع الصور والملفات فوراً"
							}),
							" من هنا بدون تسجيل دخول، أو تسجيل الدخول لمتابعة الردود لحظياً في المحادثة."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => {
							onClose();
							onOpenAccount();
						},
						className: "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogIn, {
							className: "h-3.5 w-3.5",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "دخول لحفظ المحادثات" })]
					})]
				}),
				user && activeTicket ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-[390px] flex-1 flex-col overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white px-5 py-3 dark:border-white/[0.08] dark:bg-[#0C1324]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-bold text-[#0B1324] dark:text-[#F1F5F9]",
								children: activeTicket.subject
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-slate-500 dark:text-slate-400",
								children: CATEGORY_LABELS[activeTicket.category] ?? activeTicket.category
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded-lg border px-2.5 py-1 text-[11px] font-bold ${(STATUS_META[activeTicket.status] ?? STATUS_META.open).cls}`,
								children: (STATUS_META[activeTicket.status] ?? STATUS_META.open).label
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative flex-1 space-y-3 overflow-y-auto bg-[#F4F6FA] p-5 dark:bg-[#060A14]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045] dark:opacity-[0.06]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 180 180",
										className: "h-56 w-56 text-[#1D4ED8] dark:text-amber-300",
										fill: "none",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "90",
												cy: "90",
												r: "80",
												stroke: "currentColor",
												strokeWidth: "2.5",
												strokeDasharray: "6 6"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: "90",
												cy: "90",
												r: "62",
												stroke: "currentColor",
												strokeWidth: "1.5"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M52 72L64 52L90 66L116 52L128 72H52Z",
												fill: "currentColor"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M46 84C46 79 50 75 55 75H83C87 75 90 78 90 82V124C84 120 75 118 64 118H55C50 118 46 114 46 109V84Z",
												stroke: "currentColor",
												strokeWidth: "3"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M134 84C134 79 130 75 125 75H97C93 75 90 78 90 82V124C96 120 105 118 116 118H125C130 118 134 114 134 109V84Z",
												stroke: "currentColor",
												strokeWidth: "3"
											})
										]
									})
								}),
								chatLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-center py-12 text-xs text-slate-500",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "ml-2 h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل المحادثة المباشرة..." })]
								}) : renderedMessages.map((msg) => {
									const isMine = msg.senderRole === "visitor";
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `flex flex-col ${isMine ? "items-start" : "items-end"}`,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: `max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-xs ${isMine ? "rounded-tr-sm bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "rounded-tl-sm border border-slate-200/90 bg-white text-[#0B1324] dark:border-white/[0.1] dark:bg-[#111B33] dark:text-[#F1F5F9]"}`,
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mb-1 text-[11px] font-bold opacity-80",
													children: isMine ? msg.senderName || "أنت" : "فريق الدعم الفني"
												}),
												msg.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "whitespace-pre-line",
													children: msg.text
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SupportAttachmentsView, {
													ticketId: activeTicket.id,
													attachments: msg.attachments,
													onDarkBubble: isMine,
													onZoomImage: (src, title) => setZoomedImage({
														src,
														title
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: `mt-1.5 text-left text-[10px] tabular-nums ${isMine ? "text-blue-100" : "text-slate-400"}`,
													children: formatMessageTime(msg.createdAtMs)
												})
											]
										})
									}, msg.id);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: messagesEndRef })
							]
						}),
						errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "alert",
							className: "border-t border-rose-500/30 bg-rose-500/10 px-5 py-2 text-xs text-rose-700 dark:text-rose-300",
							children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
						}),
						(chatFiles.length > 0 || uploadProgressLabel) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-slate-200/80 bg-[#F4F6FA] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#090F1E]",
							children: [uploadProgressLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-2 flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadProgressLabel })]
							}), chatFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: chatFiles.map((file, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "inline-flex max-w-[230px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-[#0B1324] dark:border-white/[0.1] dark:bg-[#111B33] dark:text-[#F1F5F9]",
									children: [
										file.type.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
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
											onClick: () => setChatFiles((prev) => prev.filter((_, i) => i !== idx)),
											"aria-label": `إزالة ${file.name}`,
											className: "cursor-pointer rounded p-0.5 text-slate-400 hover:text-rose-500",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
										})
									]
								}, `${file.name}-${idx}`))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onDragOver: (e) => handleDragOverZone(e, "chat"),
							onDragLeave: handleDragLeaveZone,
							onDrop: (e) => handleDropZone(e, "chat"),
							className: `border-t p-3.5 transition-colors ${draggingTarget === "chat" ? "border-[#1D4ED8] bg-blue-50/90 dark:border-[#60A5FA] dark:bg-blue-950/35" : "border-slate-200/80 bg-white dark:border-white/[0.08] dark:bg-[#0C1324]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-end gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										title: "إرفاق صورة أو ملف (PDF, Word, Excel, ZIP...)",
										"aria-label": "إرفاق صورة أو ملف",
										className: `relative inline-flex h-[46px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FA] text-slate-700 transition-colors dark:border-white/[0.1] dark:bg-[#111B33] dark:text-slate-200 ${sendingChat || chatFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-slate-100 dark:hover:bg-[#182544]"}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "file",
											multiple: true,
											disabled: sendingChat || chatFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
											accept: SUPPORT_ATTACHMENT_ACCEPT,
											onChange: (e) => handleFileInputChange(e, "chat"),
											className: "sr-only"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, {
											className: "h-4 w-4",
											"aria-hidden": "true"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										rows: 2,
										maxLength: 2e3,
										value: chatDraft,
										onChange: (e) => setChatDraft(e.target.value),
										onKeyDown: handleChatKeyDown,
										onPaste: (e) => handlePasteFiles(e, "chat"),
										placeholder: draggingTarget === "chat" ? "أفلت الصور أو الملفات هنا لإرفاقها فوراً..." : "اكتب رسالتك أو اسحب/الصق صورة هنا (Ctrl+V) واضغط Enter للإرسال...",
										className: "flex-1 resize-none rounded-xl border border-slate-300 bg-[#F4F6FA] px-3.5 py-2.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:bg-white focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										disabled: sendingChat || !canSendChat,
										onClick: () => void handleSendChatMessage(),
										className: "inline-flex h-[46px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#1D4ED8] px-5 text-sm font-bold text-white hover:bg-[#1E40AF] disabled:opacity-50 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
										children: [sendingChat ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "إرسال" })]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "المسموح: صور ومستندات (PDF, Word, Excel, PowerPoint, ZIP) بلا حد أقصى لحجم الملف." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono tabular-nums",
									children: [chatDraft.length, "/2000"]
								})]
							})]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleCreateConversation,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "sup-name",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "الاسم الكامل *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "sup-name",
										type: "text",
										required: true,
										maxLength: 100,
										value: senderName,
										onChange: (e) => setSenderName(e.target.value),
										placeholder: "اكتب اسمك...",
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "sup-phone",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "رقم الهاتف / الواتساب *"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "sup-phone",
										type: "tel",
										dir: "ltr",
										required: true,
										maxLength: 25,
										value: contactPhone,
										onChange: (e) => setContactPhone(e.target.value),
										placeholder: "01012345678",
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "sup-email",
										className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
										children: "البريد الإلكتروني (اختياري)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "sup-email",
										type: "email",
										dir: "ltr",
										maxLength: 160,
										value: senderEmail,
										onChange: (e) => setSenderEmail(e.target.value),
										placeholder: "name@example.com",
										className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mb-2 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
											children: "اختر نوع الاستفسار أو المشكلة *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "grid grid-cols-2 gap-2 sm:grid-cols-3",
											children: CATEGORY_CARDS.map((item) => {
												const IconComp = item.icon;
												const selected = category === item.id;
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													"aria-pressed": selected,
													onClick: () => setCategory(item.id),
													className: `flex cursor-pointer items-start gap-2.5 rounded-xl border p-2.5 text-right transition-all ${selected ? "border-[#1D4ED8] bg-blue-50/90 shadow-xs ring-1 ring-[#1D4ED8]/30 dark:border-[#60A5FA] dark:bg-blue-950/35 dark:ring-[#60A5FA]/30" : "border-slate-200/90 bg-[#F4F6FA] hover:border-slate-300 hover:bg-white dark:border-white/[0.1] dark:bg-[#060A14] dark:hover:bg-[#111B33]"}`,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: `mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${selected ? "bg-[#1D4ED8] text-white dark:bg-[#2563EB]" : "bg-white text-[#1D4ED8] dark:bg-[#111B33] dark:text-[#60A5FA]"}`,
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconComp, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "min-w-0",
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "block text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
															children: item.shortLabel
														}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "mt-0.5 block text-[10px] leading-snug text-slate-500 dark:text-slate-400",
															children: item.desc
														})]
													})]
												}, item.id);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "sup-subject",
											className: "mb-1.5 block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
											children: "عنوان المحادثة *"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "sup-subject",
											type: "text",
											required: true,
											maxLength: 160,
											value: subject,
											onChange: (e) => setSubject(e.target.value),
											placeholder: "مثال: أريد فتح محاولة إضافية لامتحان الفيزياء...",
											className: "min-h-[42px] w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "sm:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mb-1.5 flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												htmlFor: "sup-message",
												className: "block text-xs font-semibold text-slate-700 dark:text-[#F1F5F9]",
												children: ["اكتب رسالتك أو وصف المشكلة ", newTicketFiles.length > 0 ? "(اختياري عند إرفاق ملف)" : "*"]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-mono text-[10px] text-slate-400 tabular-nums",
												children: [message.length, "/2000"]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											id: "sup-message",
											rows: 4,
											required: newTicketFiles.length === 0,
											maxLength: 2e3,
											value: message,
											onChange: (e) => setMessage(e.target.value),
											onPaste: (e) => handlePasteFiles(e, "new_ticket"),
											placeholder: "اكتب التفاصيل أو الصق لقطة شاشة مباشرة (Ctrl+V) وسيتابع فريق الدعم طلبك...",
											className: "w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-[#0B1324] focus:border-[#1D4ED8] focus:outline-none dark:border-white/[0.12] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:focus:border-[#60A5FA]"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sm:col-span-2",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											onDragOver: (e) => handleDragOverZone(e, "new_ticket"),
											onDragLeave: handleDragLeaveZone,
											onDrop: (e) => handleDropZone(e, "new_ticket"),
											className: `rounded-xl border border-dashed p-4 transition-colors ${draggingTarget === "new_ticket" ? "border-[#1D4ED8] bg-blue-50/90 dark:border-[#60A5FA] dark:bg-blue-950/35" : "border-blue-400/50 bg-[#F4F6FA] dark:border-blue-500/30 dark:bg-[#060A14]"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center justify-between gap-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-start gap-2.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-[#1D4ED8] dark:bg-blue-500/20 dark:text-[#60A5FA]",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CloudUpload, {
															className: "h-4 w-4",
															"aria-hidden": "true"
														})
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
														children: draggingTarget === "new_ticket" ? "أفلت الملفات هنا لإضافتها فوراً" : "اسحب وأفلت أو اختر صوراً وملفات (حتى 5 ملفات — بدون تسجيل دخول)"
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "mt-0.5 block text-[10px] text-slate-500 dark:text-slate-400",
														children: "الصيغ المتاحة: PNG, JPG, WEBP, GIF, PDF, Word, Excel, PowerPoint, ZIP (رفع مباشر بلا حد 10 ميجا)"
													})] })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
													className: `relative inline-flex min-h-[38px] items-center gap-1.5 overflow-hidden rounded-lg border border-blue-200 bg-white px-3.5 py-2 text-xs font-bold text-[#1D4ED8] shadow-2xs transition-colors dark:border-blue-500/30 dark:bg-[#111B33] dark:text-[#60A5FA] ${submitting || newTicketFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage ? "pointer-events-none opacity-50" : "cursor-pointer hover:bg-blue-50 dark:hover:bg-[#182544]"}`,
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "file",
															multiple: true,
															disabled: submitting || newTicketFiles.length >= SUPPORT_ATTACHMENT_LIMITS.maxFilesPerMessage,
															accept: SUPPORT_ATTACHMENT_ACCEPT,
															onChange: (e) => handleFileInputChange(e, "new_ticket"),
															className: "sr-only"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Paperclip, {
															className: "h-3.5 w-3.5",
															"aria-hidden": "true"
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "رفع صور / ملفات" })
													]
												})]
											}), newTicketFiles.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-3 flex flex-wrap gap-2",
												children: newTicketFiles.map((file, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "inline-flex max-w-[230px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs dark:border-white/[0.1] dark:bg-[#111B33]",
													children: [
														file.type.startsWith("image/") ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-3.5 w-3.5 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "truncate font-medium text-[#0B1324] dark:text-[#F1F5F9]",
															children: file.name
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "shrink-0 font-mono text-[10px] text-slate-400",
															children: formatSupportFileSize(file.size)
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															onClick: () => setNewTicketFiles((prev) => prev.filter((_, i) => i !== idx)),
															"aria-label": `إزالة ${file.name}`,
															className: "cursor-pointer text-slate-400 hover:text-rose-500",
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3.5 w-3.5" })
														})
													]
												}, `${file.name}-${idx}`))
											})]
										})
									})
								]
							}),
							uploadProgressLabel && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-500/10 p-3 text-xs font-semibold text-[#1D4ED8] dark:text-[#60A5FA]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: uploadProgressLabel })]
							}),
							errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "alert",
								className: "rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300",
								children: errors.map((err) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: err }, err))
							}),
							notice && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								role: "status",
								className: "flex items-start gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-700 dark:text-emerald-400",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "mt-0.5 h-4 w-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: notice })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-[11px] text-slate-500 dark:text-slate-400",
									children: [
										"الاتصال المباشر:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-mono font-bold tabular-nums",
											children: displayPhone
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "submit",
									disabled: submitting,
									className: "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-2 text-sm font-bold text-white hover:bg-[#1E40AF] disabled:opacity-60 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
									children: [submitting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: submitting ? "جارٍ الفتح والرفع..." : user ? "بدء المحادثة المباشرة" : "إرسال للدعم الفني" })]
								})]
							})
						]
					})
				})
			]
		}), zoomedImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			onClick: () => setZoomedImage(null),
			className: "fixed inset-0 z-[70] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-xs",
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
		})]
	});
}
export { SupportModal };
