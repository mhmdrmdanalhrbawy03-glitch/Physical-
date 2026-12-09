import { Et as FileSpreadsheet, Nt as Download, Tt as FileText, ct as LoaderCircle, fn as require_react, ht as Image, kt as FileArchive, t as ZoomIn } from "./icons-BD1LnNaI.js";
import { E as AudioMessagePlayer, I as downloadSupportAttachment, L as formatSupportFileSize, dt as isSupportAudioMime, z as resolveSupportAttachmentDataUrl } from "./index-DaPhdXBx.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/SupportAttachmentsView.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function AttachmentAudioTile({ ticketId, attachment, onDarkBubble }) {
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const handleDownload = async () => {
		if (downloading) return;
		setDownloading(true);
		try {
			await downloadSupportAttachment(ticketId, attachment);
		} catch {} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-1",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AudioMessagePlayer, {
			supportAttachment: {
				ticketId,
				attachmentId: attachment.attachmentId,
				mimeType: attachment.mimeType,
				fileName: attachment.fileName
			},
			label: "رسالة صوتية من الدعم الفني",
			onDarkBubble,
			compact: true
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 px-1 text-[10px] opacity-80",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-medium",
				dir: "auto",
				children: attachment.fileName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono tabular-nums",
					children: formatSupportFileSize(attachment.byteSize)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: downloading,
					onClick: () => void handleDownload(),
					"aria-label": `تحميل ${attachment.fileName}`,
					className: "inline-flex cursor-pointer items-center gap-1 underline hover:opacity-100 disabled:opacity-50",
					children: [downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3 w-3 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "حفظ" })]
				})]
			})]
		})]
	});
}
function AttachmentImageTile({ ticketId, attachment, onDarkBubble, onZoomImage }) {
	const [src, setSrc] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let active = true;
		setLoading(true);
		setFailed(false);
		resolveSupportAttachmentDataUrl(ticketId, attachment.attachmentId).then((url) => {
			if (active) {
				setSrc(url);
				setLoading(false);
			}
		}).catch(() => {
			if (active) {
				setFailed(true);
				setLoading(false);
			}
		});
		return () => {
			active = false;
		};
	}, [ticketId, attachment.attachmentId]);
	const handleDownload = async () => {
		if (downloading) return;
		setDownloading(true);
		try {
			await downloadSupportAttachment(ticketId, attachment);
		} catch {} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `overflow-hidden rounded-xl border ${onDarkBubble ? "border-white/20 bg-white/10 text-white" : "border-slate-200/90 bg-[#F4F6FA] text-[#0B1324] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9]"}`,
		children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-32 w-48 items-center justify-center gap-2 text-xs opacity-80",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "جارٍ تحميل الصورة..." })]
		}) : failed || !src ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 px-3 py-2.5 text-xs",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "inline-flex items-center gap-1.5 truncate",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate",
					children: attachment.fileName
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => void handleDownload(),
				className: "shrink-0 cursor-pointer underline",
				children: "تحميل"
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "group relative",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src,
				alt: attachment.fileName,
				onClick: () => onZoomImage(src, attachment.fileName),
				className: "max-h-56 w-full cursor-zoom-in bg-black/5 object-contain"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onZoomImage(src, attachment.fileName),
				"aria-label": `تكبير ${attachment.fileName}`,
				className: "absolute bottom-2 left-2 inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-950/75 px-2 py-1 text-[10px] font-bold text-white opacity-90 backdrop-blur-xs hover:opacity-100",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { className: "h-3 w-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تكبير" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "truncate font-medium opacity-90",
				dir: "auto",
				children: attachment.fileName
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex shrink-0 items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-mono text-[10px] opacity-75 tabular-nums",
					children: formatSupportFileSize(attachment.byteSize)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					disabled: downloading,
					onClick: () => void handleDownload(),
					"aria-label": `تحميل ${attachment.fileName}`,
					className: "cursor-pointer rounded p-1 opacity-85 hover:opacity-100",
					children: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-3.5 w-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-3.5 w-3.5" })
				})]
			})]
		})] })
	});
}
function AttachmentDocumentTile({ ticketId, attachment, onDarkBubble }) {
	const [downloading, setDownloading] = (0, import_react.useState)(false);
	const [err, setErr] = (0, import_react.useState)(false);
	const ext = attachment.fileName.split(".").pop()?.toLowerCase() ?? "";
	const isSheet = ext === "xls" || ext === "xlsx" || ext === "csv";
	const isArchive = ext === "zip" || ext === "rar";
	const handleDownload = async () => {
		if (downloading) return;
		setDownloading(true);
		setErr(false);
		try {
			await downloadSupportAttachment(ticketId, attachment);
		} catch {
			setErr(true);
		} finally {
			setDownloading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => void handleDownload(),
		disabled: downloading,
		className: `flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-right text-xs transition-colors ${onDarkBubble ? "border-white/25 bg-white/10 text-white hover:bg-white/15" : "border-slate-200/90 bg-[#F4F6FA] text-[#0B1324] hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#060A14] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex min-w-0 items-center gap-2.5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${onDarkBubble ? "bg-white/15 text-white" : "bg-blue-500/10 text-[#1D4ED8] dark:bg-blue-500/15 dark:text-[#60A5FA]"}`,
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
					className: "font-mono text-[10px] opacity-75 tabular-nums",
					children: err ? "تعذر التحميل، أعد المحاولة" : formatSupportFileSize(attachment.byteSize)
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "shrink-0",
			children: downloading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
				className: "h-4 w-4",
				"aria-hidden": "true"
			})
		})]
	});
}
function SupportAttachmentsView({ ticketId, attachments, onDarkBubble = false, onZoomImage }) {
	if (!attachments || attachments.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-2.5 space-y-2",
		children: attachments.map((att) => isSupportAudioMime(att.mimeType) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttachmentAudioTile, {
			ticketId,
			attachment: att,
			onDarkBubble
		}, att.attachmentId) : att.isImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttachmentImageTile, {
			ticketId,
			attachment: att,
			onDarkBubble,
			onZoomImage
		}, att.attachmentId) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AttachmentDocumentTile, {
			ticketId,
			attachment: att,
			onDarkBubble
		}, att.attachmentId))
	});
}
export { SupportAttachmentsView as t };
