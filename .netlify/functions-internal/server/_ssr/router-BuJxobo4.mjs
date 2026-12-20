import { r as __toESM } from "../_runtime.mjs";
import { a as getProduct, i as getCategoryInfo, r as formatPrice } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { n as useCart, t as CartProvider } from "./cart-context-BHzTyBXF.mjs";
import { i as STORE_MAP_URL, n as INSTAGRAM_URL, o as WHATSAPP_DISPLAY, r as STORE_ADDRESS, s as buildWhatsAppUrl, t as INSTAGRAM_HANDLE } from "./store-info-DfCt4SeJ.mjs";
import { t as buildWhatsAppOrderMessage } from "./whatsapp-order-Bgec6Udn.mjs";
import { t as WhatsAppIcon } from "./whatsapp-icon-CoPlwPWu.mjs";
import { I as notFound, i as useRouter } from "../_libs/@tanstack/react-router~server-CdbB1zwT~router-BuJxobo4~produto._id-CU_01niM~produto._~iz4y9y12+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~server-CdbB1zwT~router-BuJxobo4+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { a as lazyRouteComponent, i as createRouter, n as HeadContent, o as createFileRoute, r as useRouterState, t as Scripts } from "../_libs/@tanstack/react-router~router-BuJxobo4+[...].mjs";
import { i as useNavigate, t as createRootRouteWithContext } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produtos-CBIBrMhT+[...].mjs";
import { t as ArrowUpRight } from "../_libs/lucide-react5.mjs";
import { n as Instagram, t as MapPin } from "../_libs/lucide-react9.mjs";
import { t as Menu } from "../_libs/lucide-react10.mjs";
import { n as Plus, r as Minus, t as Trash2 } from "../_libs/lucide-react12.mjs";
import { t as Search } from "../_libs/lucide-react15.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react16.mjs";
import { a as SheetDescription, c as SheetTrigger, i as SheetContent, l as cn, n as Sheet, o as SheetHeader, r as SheetClose, s as SheetTitle, t as Button } from "./sheet-DPKSD41C.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { n as object, r as string, t as number } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BuJxobo4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-Cp7eppZ_.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var cadu_imports_logo_png_asset_default = {
	version: 1,
	asset_id: "f0483e80-1799-4390-943a-6e8fea622c43",
	project_id: "7e040c67-c70c-4dcb-8556-72466c624760",
	url: "/imagens/cadu-imports-logo.png",
	r2_key: "a/v1/7e040c67-c70c-4dcb-8556-72466c624760/f0483e80-1799-4390-943a-6e8fea622c43/cadu-imports-logo.png",
	original_filename: "cadu-imports-logo.png",
	size: 302933,
	content_type: "image/png",
	created_at: "2026-12-20T02:04:27Z"
};
function Logo({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		"aria-label": "Cadu Imports — página inicial",
		className: cn("inline-flex items-center", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: cadu_imports_logo_png_asset_default.url,
			alt: "Cadu Imports",
			width: 64,
			height: 64,
			className: "h-14 w-14 rounded-sm object-cover"
		})
	});
}
var productLinks = [
	{
		label: "Tênis",
		category: "tenis"
	},
	{
		label: "Camisetas",
		category: "camisetas"
	},
	{
		label: "Blusas de frio",
		category: "blusas"
	},
	{
		label: "Shorts",
		category: "shorts"
	},
	{
		label: "Calças",
		category: "calcas"
	},
	{
		label: "Camisas de times",
		category: "camisas-times"
	},
	{
		label: "Futebol",
		category: "futebol"
	},
	{
		label: "Acessórios",
		category: "acessorios"
	}
];
function SearchForm({ mobile = false }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const navigate = useNavigate();
	const submit = (event) => {
		event.preventDefault();
		const q = query.trim();
		navigate({
			to: "/produtos",
			search: q ? { q } : {}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		role: "search",
		className: mobile ? "relative w-full lg:hidden" : "relative hidden w-full max-w-72 lg:block",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				htmlFor: mobile ? "busca-mobile" : "busca-desktop",
				className: "sr-only",
				children: "Buscar produtos"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: mobile ? "busca-mobile" : "busca-desktop",
				value: query,
				onChange: (event) => setQuery(event.target.value),
				placeholder: "Buscar na loja",
				className: "h-11 w-full rounded-none border border-hero-border bg-transparent pl-3 pr-11 text-sm text-hero-foreground placeholder:text-hero-muted focus:outline-hidden focus:ring-1 focus:ring-hero-foreground"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				"aria-label": "Buscar",
				className: "absolute inset-y-0 right-0 flex w-11 items-center justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" })
			})
		]
	});
}
function CartSheet() {
	const { items, count, total, isOpen, setIsOpen, updateQuantity, removeItem } = useCart();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
		open: isOpen,
		onOpenChange: setIsOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "relative flex h-11 items-center gap-2 px-2 text-sm",
				"aria-label": `Abrir carrinho com ${count} itens`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "hidden text-xs uppercase tracking-wider sm:inline",
						children: "Carrinho"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-5 min-w-5 items-center justify-center rounded-full bg-hero-foreground px-1 text-[10px] font-bold text-hero",
						children: count
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			className: "flex w-full flex-col p-0 sm:max-w-md",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "border-b px-6 py-6 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
					className: "font-display text-3xl font-normal",
					children: "SEU CARRINHO"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: count === 0 ? "Nenhum produto adicionado" : `${count} ${count === 1 ? "item" : "itens"} no pedido` })]
			}), items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
						className: "mb-5 h-12 w-12 text-muted-foreground",
						strokeWidth: 1.2
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-semibold",
						children: "Seu carrinho está vazio"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: "Explore o catálogo e escolha seu próximo favorito."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/produtos",
							search: {},
							className: "mt-6 inline-flex h-11 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
							children: "Ver produtos"
						})
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 overflow-y-auto px-6",
				children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[80px_minmax(0,1fr)] gap-4 border-b py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.product.image,
						alt: item.product.name,
						className: "aspect-square h-20 w-20 bg-muted object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/produto/$id",
									params: { id: item.product.id },
									className: "line-clamp-2 text-sm font-medium hover:underline",
									children: item.product.name
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: ["Tamanho: ", item.size]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-8 items-center border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Diminuir quantidade de ${item.product.name}`,
											onClick: () => updateQuantity(item.productId, item.size, item.quantity - 1),
											className: "flex h-full w-8 items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-3 w-3" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 text-center text-xs",
											children: item.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Aumentar quantidade de ${item.product.name}`,
											onClick: () => updateQuantity(item.productId, item.size, item.quantity + 1),
											className: "flex h-full w-8 items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3 w-3" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-bold",
									children: formatPrice(item.product.price * item.quantity)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => removeItem(item.productId, item.size),
								className: "mt-3 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }), " Remover"]
							})
						]
					})]
				}, `${item.productId}-${item.size}`))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t bg-muted/50 p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-5 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm",
							children: "Subtotal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xl font-bold",
							children: formatPrice(total)
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/carrinho",
							className: "flex h-12 items-center justify-center bg-primary text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground",
							children: "Revisar pedido"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: buildWhatsAppUrl(buildWhatsAppOrderMessage(items)),
						target: "_blank",
						rel: "noreferrer",
						className: "mt-3 flex min-h-12 items-center justify-center gap-2 border border-foreground px-2 text-center text-xs font-bold uppercase tracking-wider",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" }), " Finalizar pelo WhatsApp"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-[11px] text-muted-foreground",
						children: "Entrega e disponibilidade confirmadas no atendimento."
					})
				]
			})] })]
		})]
	});
}
function Header() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "relative z-40 bg-hero text-hero-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border-b border-hero-border px-4 py-2 text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-hero-muted sm:text-[10px]",
			children: [
				"Compre a partir de 1 peça ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-2",
					children: "•"
				}),
				" Envio para todo o Brasil"
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid h-[76px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[1fr_auto_1fr]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center lg:hidden",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									"aria-label": "Abrir menu",
									className: "text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "h-5 w-5" })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
								side: "left",
								className: "w-[88%] overflow-y-auto sm:max-w-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
									className: "border-b pb-6 text-left",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "items-start" }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Compre por categoria" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
									className: "mt-4 flex flex-col",
									"aria-label": "Menu para celular",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/",
												className: "border-b py-4 text-sm font-semibold uppercase tracking-wider",
												children: "Início"
											})
										}),
										productLinks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/produtos",
												search: { categoria: item.category },
												className: "border-b py-4 text-sm font-semibold uppercase tracking-wider",
												children: item.label
											})
										}, item.category)),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/sobre",
												className: "border-b py-4 text-sm font-semibold uppercase tracking-wider",
												children: "Sobre a loja"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/contato",
												className: "border-b py-4 text-sm font-semibold uppercase tracking-wider",
												children: "Contato"
											})
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: INSTAGRAM_URL,
											target: "_blank",
											rel: "noreferrer",
											className: "border-t py-4 text-sm font-semibold",
											children: "Instagram @caduimports23"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetClose, {
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/trocas",
												className: "py-4 text-sm font-semibold uppercase tracking-wider",
												children: "Trocas e devoluções"
											})
										})
									]
								})]
							})] })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchForm, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "justify-self-start lg:justify-self-center" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-end gap-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartSheet, {})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pb-3 lg:hidden",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchForm, { mobile: true })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "hidden min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-3 py-3 lg:flex",
					"aria-label": "Navegação principal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground",
							children: "Início"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/produtos",
							search: {},
							className: "text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground",
							children: "Produtos"
						}),
						productLinks.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/produtos",
							search: { categoria: item.category },
							className: "text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground",
							children: item.label
						}, item.category)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contato",
							className: "text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground",
							children: "Contato"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/sobre",
							className: "text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground",
							children: "Sobre a loja"
						})
					]
				})
			]
		})]
	});
}
var categories = [
	{
		label: "Tênis",
		value: "tenis"
	},
	{
		label: "Camisetas",
		value: "camisetas"
	},
	{
		label: "Blusas de frio",
		value: "blusas"
	},
	{
		label: "Shorts",
		value: "shorts"
	},
	{
		label: "Calças",
		value: "calcas"
	},
	{
		label: "Camisas de times",
		value: "camisas-times"
	},
	{
		label: "Acessórios",
		value: "acessorios"
	},
	{
		label: "Cintos",
		value: "cintos"
	},
	{
		label: "Bags",
		value: "bags"
	},
	{
		label: "Futebol",
		value: "futebol"
	}
];
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-hero text-hero-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-12 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { className: "items-start" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-xs text-sm leading-6 text-hero-muted",
						children: "Estilo para todos os momentos. Tênis, roupas, acessórios e futebol em um só lugar."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/produtos",
						search: {},
						className: "mt-6 inline-flex items-center gap-2 border-b border-hero-foreground pb-1 text-xs font-bold uppercase tracking-wider",
						children: ["Explorar catálogo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-bold uppercase tracking-[0.18em]",
					children: "Categorias"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "mt-5 flex flex-col gap-3",
					"aria-label": "Categorias no rodapé",
					children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produtos",
						search: { categoria: category.value },
						className: "text-sm text-hero-muted transition hover:text-hero-foreground",
						children: category.label
					}, category.value))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-bold uppercase tracking-[0.18em]",
					children: "Ajuda"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mt-5 flex flex-col gap-3",
					"aria-label": "Ajuda no rodapé",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/sobre",
							className: "text-sm text-hero-muted transition hover:text-hero-foreground",
							children: "Sobre a loja"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contato",
							className: "text-sm text-hero-muted transition hover:text-hero-foreground",
							children: "Fale com a gente"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/trocas",
							className: "text-sm text-hero-muted transition hover:text-hero-foreground",
							children: "Trocas e devoluções"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/carrinho",
							className: "text-sm text-hero-muted transition hover:text-hero-foreground",
							children: "Meu carrinho"
						})
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-xs font-bold uppercase tracking-[0.18em]",
					children: "Atendimento"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-4 text-sm text-hero-muted",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildWhatsAppUrl("Olá! Quero falar com a Cadu Imports."),
							target: "_blank",
							rel: "noreferrer",
							className: "flex items-start gap-3 hover:text-hero-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "mt-0.5 h-4 w-4 shrink-0" }),
								"WhatsApp ",
								WHATSAPP_DISPLAY
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: STORE_MAP_URL,
							target: "_blank",
							rel: "noreferrer",
							className: "flex items-start gap-3 hover:text-hero-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 h-4 w-4 shrink-0" }), STORE_ADDRESS]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: INSTAGRAM_URL,
							target: "_blank",
							rel: "noreferrer",
							className: "flex items-start gap-3 hover:text-hero-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "mt-0.5 h-4 w-4 shrink-0" }),
								INSTAGRAM_HANDLE,
								" — siga nossa loja"
							]
						})
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-hero-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[10px] uppercase tracking-wider text-hero-muted sm:flex-row sm:items-center sm:justify-between lg:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Cadu Imports. Todos os direitos reservados."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Feito para quem vive o próprio estilo." })]
			})
		})]
	});
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-[65vh] items-center justify-center px-5 py-16 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
					children: "Erro 404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 font-display text-6xl font-normal sm:text-8xl",
					children: "PÁGINA NÃO ENCONTRADA"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm leading-6 text-muted-foreground",
					children: "O endereço não existe ou foi movido. Volte ao catálogo para continuar explorando."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "mt-7 inline-flex h-12 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
					children: "Voltar ao início"
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "flex min-h-[65vh] items-center justify-center px-5 py-16 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-5xl font-normal sm:text-7xl",
					children: "ALGO NÃO SAIU COMO ESPERADO"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm leading-6 text-muted-foreground",
					children: "Tente carregar a página novamente ou volte para o início."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-7 flex flex-wrap justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "h-12 bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
						children: "Tentar novamente"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex h-12 items-center border border-foreground px-6 text-xs font-bold uppercase tracking-wider",
						children: "Voltar ao início"
					})]
				})
			]
		})
	});
}
var Route$7 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Cadu Imports | Store & Style" },
			{
				name: "description",
				content: "Tênis, roupas, acessórios e futebol para o seu estilo."
			},
			{
				name: "author",
				content: "Cadu Imports"
			},
			{
				property: "og:title",
				content: "Cadu Imports | Store & Style"
			},
			{
				property: "og:description",
				content: "Tênis, roupas, acessórios e futebol para o seu estilo."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "pt-BR",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function ScrollToTop() {
	const href = useRouterState({ select: (state) => state.location.href });
	(0, import_react.useEffect)(() => {
		window.scrollTo(0, 0);
	}, [href]);
	return null;
}
function RootComponent() {
	const { queryClient } = Route$7.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CartProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScrollToTop, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, { position: "bottom-right" })
		] })
	});
}
var $$splitComponentImporter$6 = () => import("./routes-CYHjmua0.mjs");
var homeImage = "https://acdn-us.mitiendanube.com/stores/006/733/177/products/e6745807-5723-491d-b01c-8756e5bcd58c-7a40af6f5cdfa3174317873186060224-1024-1024.webp";
var Route$6 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Cadu Imports | Tênis, roupas, acessórios e futebol" },
		{
			name: "description",
			content: "Encontre tênis, camisetas, blusas de frio, acessórios e chuteiras de campo, society e futsal na Cadu Imports."
		},
		{
			property: "og:title",
			content: "Cadu Imports | O estilo começa nos pés"
		},
		{
			property: "og:description",
			content: "Mais de 500 produtos para seu look e seu jogo. Explore o catálogo completo."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:image",
			content: homeImage
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "twitter:image",
			content: homeImage
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./carrinho-C3dGa_xe.mjs");
var Route$5 = createFileRoute("/carrinho")({
	head: () => ({ meta: [
		{ title: "Seu carrinho | Cadu Imports" },
		{
			name: "description",
			content: "Revise produtos, tamanhos e quantidades e envie seu pedido pelo WhatsApp na Cadu Imports."
		},
		{
			property: "og:title",
			content: "Seu carrinho | Cadu Imports"
		},
		{
			property: "og:description",
			content: "Revise sua seleção e organize seu pedido."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./contato-6pnUP0yM.mjs");
var Route$4 = createFileRoute("/contato")({
	head: () => ({ meta: [
		{ title: "Contato e atendimento | Cadu Imports" },
		{
			name: "description",
			content: "Entenda como montar seu pedido, consultar tamanhos e falar com o atendimento da Cadu Imports."
		},
		{
			property: "og:title",
			content: "Fale com a Cadu Imports"
		},
		{
			property: "og:description",
			content: "Atendimento para pedidos, tamanhos, entrega e dúvidas."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./produtos-CBIBrMhT.mjs");
var catalogSearchSchema = object({
	q: string().optional(),
	categoria: string().optional(),
	marca: string().optional(),
	ordem: string().optional(),
	pagina: number().default(1).catch(1)
});
var Route$3 = createFileRoute("/produtos")({
	validateSearch: catalogSearchSchema,
	head: () => {
		const category = getCategoryInfo("todos");
		return { meta: [
			{ title: "Catálogo de produtos | Cadu Imports" },
			{
				name: "description",
				content: `${category.description} Busque por modelo, filtre marcas e monte seu pedido.`
			},
			{
				property: "og:title",
				content: "Catálogo de produtos | Cadu Imports"
			},
			{
				property: "og:description",
				content: category.description
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:image",
				content: category.image
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: category.image
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./sobre-DjEoIZBh.mjs");
var Route$2 = createFileRoute("/sobre")({
	head: () => ({ meta: [
		{ title: "Sobre a loja | Cadu Imports" },
		{
			name: "description",
			content: "Conheça a história da Cadu Imports, loja de roupas e artigos esportivos em Penápolis/SP."
		},
		{
			property: "og:title",
			content: "Nossa história | Cadu Imports"
		},
		{
			property: "og:description",
			content: "Coragem para começar, persistência para continuar e um sonho em realidade."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./trocas-Bswlec4D.mjs");
var Route$1 = createFileRoute("/trocas")({
	head: () => ({ meta: [
		{ title: "Trocas e devoluções | Cadu Imports" },
		{
			name: "description",
			content: "Veja como preparar e solicitar atendimento para troca ou devolução de produtos da Cadu Imports."
		},
		{
			property: "og:title",
			content: "Trocas e devoluções | Cadu Imports"
		},
		{
			property: "og:description",
			content: "Orientações para solicitar atendimento pós-venda."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitErrorComponentImporter = () => import("./produto._id-Et-FGYX-.mjs");
var $$splitNotFoundComponentImporter = () => import("./produto._id-DOYaMK3s.mjs");
var $$splitComponentImporter = () => import("./produto._id-CU_01niM.mjs");
var Route = createFileRoute("/produto/$id")({
	loader: ({ params }) => {
		const product = getProduct(params.id);
		if (!product) throw notFound();
		return { product };
	},
	head: ({ loaderData }) => {
		const product = loaderData?.product;
		const title = product ? `${product.name} | Cadu Imports` : "Produto | Cadu Imports";
		const description = product ? `${product.name} por ${new Intl.NumberFormat("pt-BR", {
			style: "currency",
			currency: "BRL"
		}).format(product.price)}. Escolha o tamanho e monte seu pedido na Cadu Imports.` : "Veja os detalhes do produto na Cadu Imports.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "website"
			},
			...product ? [{
				property: "og:image",
				content: product.image
			}] : [],
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			...product ? [{
				name: "twitter:image",
				content: product.image
			}] : []
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component"),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent")
});
var rootRouteChildren = {
	IndexRoute: Route$6.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$7
	}),
	CarrinhoRoute: Route$5.update({
		id: "/carrinho",
		path: "/carrinho",
		getParentRoute: () => Route$7
	}),
	ContatoRoute: Route$4.update({
		id: "/contato",
		path: "/contato",
		getParentRoute: () => Route$7
	}),
	ProdutosRoute: Route$3.update({
		id: "/produtos",
		path: "/produtos",
		getParentRoute: () => Route$7
	}),
	SobreRoute: Route$2.update({
		id: "/sobre",
		path: "/sobre",
		getParentRoute: () => Route$7
	}),
	TrocasRoute: Route$1.update({
		id: "/trocas",
		path: "/trocas",
		getParentRoute: () => Route$7
	}),
	ProdutoIdRoute: Route.update({
		id: "/produto/$id",
		path: "/produto/$id",
		getParentRoute: () => Route$7
	})
};
var routeTree = Route$7._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
