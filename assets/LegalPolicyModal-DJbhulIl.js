import { O as Scale, Ot as FileCheck2, S as ShieldCheck, fn as require_react, ot as Lock, r as X, vt as Headphones, z as Phone } from "./icons-BD1LnNaI.js";
import { t as require_jsx_runtime } from "./react-vendor-DLuzIZ53.js";
// src/components/LegalPolicyModal.tsx
var import_react = require_react();
var import_jsx_runtime = require_jsx_runtime();
function LegalPolicyModal({ activeTab, siteTitle, supportPhone, footerAttribution, onChangeTab, onOpenSupport, onClose }) {
	(0, import_react.useEffect)(() => {
		if (!activeTab) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [activeTab, onClose]);
	if (!activeTab) return null;
	const displayPhone = supportPhone.trim() || "01500492203";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "legal-policy-modal-title",
		onClick: (e) => {
			if (e.target === e.currentTarget) onClose();
		},
		className: "fixed inset-0 z-50 flex items-center justify-center bg-[#060A14]/80 p-3 backdrop-blur-sm sm:p-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#0C1324]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-3 border-b border-slate-200/80 px-5 py-4 sm:px-6 dark:border-white/[0.08]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "./pwa-192x192.png",
							alt: "",
							"aria-hidden": "true",
							className: "h-9 w-9 shrink-0 rounded-xl border border-amber-400/50 bg-[#081236] object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-xs font-extrabold text-[#1D4ED8] dark:text-[#60A5FA]",
								children: siteTitle
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								id: "legal-policy-modal-title",
								className: "truncate text-base font-extrabold text-[#0B1324] sm:text-lg dark:text-[#F1F5F9]",
								children: activeTab === "privacy" ? "سياسة الخصوصية وحماية البيانات" : "شروط الاستخدام والنزاهة الأكاديمية"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "إغلاق نافذة السياسات والشروط",
						className: "inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 dark:border-white/[0.1] dark:text-slate-400 dark:hover:bg-[#111B33]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-slate-200/80 bg-[#F4F6FA] px-5 py-3 sm:px-6 dark:border-white/[0.08] dark:bg-[#060A14]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "tablist",
						"aria-label": "أقسام سياسة الخصوصية وشروط الاستخدام",
						className: "grid grid-cols-2 gap-1 rounded-xl border border-slate-200/90 bg-white p-1 dark:border-white/[0.08] dark:bg-[#0C1324]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": activeTab === "privacy",
							onClick: () => onChangeTab("privacy"),
							className: `flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${activeTab === "privacy" ? "bg-[#1D4ED8] text-white shadow-xs dark:bg-[#2563EB]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "سياسة الخصوصية" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": activeTab === "terms",
							onClick: () => onChangeTab("terms"),
							className: `flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-bold transition-colors ${activeTab === "terms" ? "bg-[#1D4ED8] text-white shadow-xs dark:bg-[#2563EB]" : "text-slate-600 hover:text-[#0B1324] dark:text-slate-400 dark:hover:text-[#F1F5F9]"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, {
								className: "h-4 w-4 shrink-0",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "شروط الاستخدام" })]
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 space-y-5 overflow-y-auto p-5 sm:p-6",
					children: activeTab === "privacy" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 dark:border-white/[0.08] dark:bg-[#060A14]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "التزامنا الكامل بخصوصية بيانات الطلاب" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-xs text-slate-600 dark:text-slate-400",
									children: [
										"تلتزم ",
										siteTitle,
										" بحماية جميع البيانات الشخصية والأكاديمية للطلاب وعدم بيعها أو مشاركتها مع أي جهات إعلانية أو أطراف خارجية غير مصرح لها."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "01. البيانات التي نجمعها أثناء التسجيل والدراسة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "عند إنشاء حساب طالب أو الدخول عبر Google، يتم حفظ البيانات الأساسية اللازمة لتنظيم الاختبارات ومتابعة الطالب: الاسم الكامل، البريد الإلكتروني، رقم الهاتف، المحافظة، السنة الدراسية، بالإضافة إلى إجابات الاختبارات والدرجات والمرفقات التي يرفعها الطالب طوعاً في الأسئلة المقالية أو محادثات الدعم الفني المباشر."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "02. الغرض من استخدام البيانات ومزامنتها"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "تُستخدم البيانات حصرياً لتشغيل الامتحانات الإلكترونية، حساب الدرجات تلقائياً ويدوياً، تمكين الطالب من استكمال محاولته الجارية ومزامنة نتائجه عبر الهاتف والكمبيوتر، والتحقق من عدد المحاولات المسموحة لكل اختبار، والرد على استفساراته في الدعم المباشر."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "03. أمان التخزين السحابي وعزل الحسابات"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "تتم إدارة المصادقة عبر Firebase Authentication وتُحفظ البيانات السحابية وفق قواعد أمان صارمة تمنع أي طالب من الاطلاع على ملف أو نتائج أو تذاكر دعم طالب آخر، ويقتصر الوصول الإداري للمراجعة والتصحيح على مالك المنصة والمشرفين المعتمدين فقط."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "04. التخزين المحلي وذاكرة المتصفح (Local Storage & PWA)"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "تعتمد المنصة على التخزين المحلي في متصفحك لأغراض وظيفية بحتة تشمل: تذكر الوضع النهاري أو الليلي، حفظ مسودة إجاباتك مؤقتاً أثناء الامتحان لتفادي فقدانها عند انقطاع الإنترنت، وتوفير تشغيل أسرع عند تثبيت المنصة كتطبيق ويب."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "05. حقوق الطالب في التعديل والاستفسار"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "يمكن للطالب تعديل بيانات ملفه الشخصي (الاسم، الهاتف، المحافظة، السنة الدراسية) في أي وقت من نافذة «حسابي»، كما يمكنه طلب مراجعة بياناته أو حذف حسابه عبر التواصل المباشر مع الدعم الفني."
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-slate-200/80 bg-[#F4F6FA] p-4 dark:border-white/[0.08] dark:bg-[#060A14]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-2 text-xs font-bold text-[#0B1324] dark:text-[#F1F5F9]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheck2, {
										className: "h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ضوابط الاستخدام العادل والانضباط الامتحاني" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs text-slate-600 dark:text-slate-400",
									children: "باستخدامك للمنصة أو إنشائك حساب طالب فيها، فإنك تقر بموافقتك على الالتزام الكامل بالشروط والتعليمات التالية لضمان تكافؤ الفرص بين جميع الطلاب."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "01. دقة البيانات وصلاحية الحساب"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "يلتزم الطالب بتسجيل اسمه الحقيقي وبيانات تواصل صحيحة وتأكيد بريده الإلكتروني، ويُحظر إنشاء حسابات وهمية متكررة بغرض التحايل على الحد الأقصى لعدد محاولات الامتحانات."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "02. قواعد أداء الامتحانات والنزاهة الأكاديمية"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "يُمنع نسخ الأسئلة أو تصويرها أو مشاركة أكواد دخول الامتحانات مع أطراف أخرى. كما يلتزم الطالب بالمؤقت الزمني الرسمي للاختبار؛ وعند تجاوز الحد المسموح لمغادرة نافذة الامتحان في الاختبارات المحمية، يتم تسليم المحاولة تلقائياً وفق إعدادات الاختبار."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "03. المرفقات والدردشة المباشرة"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "تُستخدم ميزة رفع الصور والملفات في الأسئلة المقالية والدعم الفني المباشر للأغراض التعليمية وحل المشكلات التقنية فقط، ويُحظر رفع أي ملفات ضارة أو محتوى غير لائق أو مخالف للقوانين والآداب العامة."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5 border-b border-slate-200/70 pb-4 dark:border-white/[0.06]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "04. حقوق الملكية الفكرية"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: [
										"جميع بنوك الأسئلة والنماذج التفاعلية والشروحات والهوية البصرية مملوكة لإدارة ",
										siteTitle,
										" (",
										footerAttribution,
										") ولا يجوز إعادة بيعها أو نشرها خارج المنصة دون إذن مسبق."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-sm font-extrabold text-[#0B1324] dark:text-[#F1F5F9]",
									children: "05. تحديث الخدمة والإجراءات الإدارية"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-relaxed text-slate-600 dark:text-slate-300",
									children: "تحتفظ إدارة المنصة بحق تحديث هذه السياسات، تفعيل وضع الصيانة المؤقت للتطوير، أو تقييد دخول أي حساب يثبت إساءة استخدامه للخدمة أو محاولة تجاوز ضوابط الحماية والأكواد."
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-[#F4F6FA] px-5 py-3.5 sm:px-6 dark:border-white/[0.08] dark:bg-[#060A14]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								onClose();
								onOpenSupport();
							},
							className: "inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1E40AF] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Headphones, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تواصل مع الدعم الفني" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: `tel:${displayPhone}`,
							dir: "ltr",
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-semibold text-[#0B1324] transition-colors hover:bg-[#EAEFF6] dark:border-white/[0.1] dark:bg-[#0C1324] dark:text-[#F1F5F9] dark:hover:bg-[#111B33]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								className: "h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: displayPhone })]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "min-h-[40px] cursor-pointer rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-white/[0.12] dark:bg-[#0C1324] dark:text-slate-200 dark:hover:bg-[#111B33]",
						children: "إغلاق"
					})]
				})
			]
		})
	});
}
export { LegalPolicyModal };
