import { r as __toESM } from "../_runtime.mjs";
import { l as products, r as formatPrice } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useCart } from "./cart-context-BHzTyBXF.mjs";
import { s as buildWhatsAppUrl } from "./store-info-DfCt4SeJ.mjs";
import { t as buildWhatsAppOrderMessage } from "./whatsapp-order-Bgec6Udn.mjs";
import { t as WhatsAppIcon } from "./whatsapp-icon-CoPlwPWu.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { n as ArrowLeft, t as Clipboard } from "../_libs/lucide-react3.mjs";
import { t as Check } from "../_libs/lucide-react6.mjs";
import { n as Plus, r as Minus, t as Trash2 } from "../_libs/lucide-react12.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react16.mjs";
import { t as ProductCard } from "./product-card-D0o2JEMe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/carrinho-C3dGa_xe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CartPage() {
	const { items, count, total, updateQuantity, removeItem, clearCart } = useCart();
	const [name, setName] = (0, import_react.useState)("");
	const [copied, setCopied] = (0, import_react.useState)(false);
	const orderMessage = buildWhatsAppOrderMessage(items, name);
	const copyOrder = async () => {
		try {
			await navigator.clipboard.writeText(orderMessage);
			setCopied(true);
			toast.success("Resumo do pedido copiado");
		} catch {
			toast.error("Não foi possível copiar. Selecione os itens e tente novamente.");
		}
	};
	if (items.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-[1440px] px-5 py-16 text-center sm:px-8 lg:py-24",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, {
				className: "mx-auto h-14 w-14 text-muted-foreground",
				strokeWidth: 1.2
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
				children: "Seu pedido"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 font-display text-5xl font-normal sm:text-7xl",
				children: "CARRINHO VAZIO"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mx-auto mt-5 max-w-md text-sm leading-6 text-muted-foreground",
				children: "Seu próximo favorito está no catálogo. Escolha o modelo e o tamanho para começar."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/produtos",
				search: {},
				className: "mt-8 inline-flex h-12 items-center bg-primary px-7 text-xs font-bold uppercase tracking-wider text-primary-foreground",
				children: "Explorar produtos"
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mb-8 font-display text-4xl font-normal",
			children: "COMECE POR AQUI"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 gap-4 md:grid-cols-4",
			children: products.filter((product) => product.category === "tenis").slice(0, 4).map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
		})]
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/produtos",
				search: {},
				className: "mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }), " Continuar comprando"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-10 flex flex-wrap items-end justify-between gap-4 border-b pb-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
					children: "Revise seu pedido"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 font-display text-5xl font-normal sm:text-7xl",
					children: "SEU CARRINHO"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: clearCart,
					className: "text-xs text-muted-foreground hover:text-foreground hover:underline",
					children: "Limpar carrinho"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-4 text-sm text-muted-foreground",
					children: [
						count,
						" ",
						count === 1 ? "item" : "itens"
					]
				}), items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "grid grid-cols-[100px_minmax(0,1fr)] gap-4 border-t py-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produto/$id",
						params: { id: item.product.id },
						className: "aspect-square bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: item.product.image,
							alt: item.product.name,
							className: "h-full w-full object-contain"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] font-bold uppercase tracking-wider text-muted-foreground",
									children: item.product.brand
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/produto/$id",
									params: { id: item.product.id },
									className: "mt-1 block text-sm font-semibold leading-5 hover:underline sm:text-base",
									children: item.product.name
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `Remover ${item.product.name}`,
									onClick: () => removeItem(item.productId, item.size),
									className: "p-1 text-muted-foreground hover:text-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: ["Tamanho: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-foreground",
									children: item.size
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-auto flex flex-wrap items-end justify-between gap-3 pt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-10 items-center border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Diminuir quantidade de ${item.product.name}`,
											onClick: () => updateQuantity(item.productId, item.size, item.quantity - 1),
											className: "flex h-full w-10 items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "h-4 w-4" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-8 text-center text-sm",
											children: item.quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": `Aumentar quantidade de ${item.product.name}`,
											onClick: () => updateQuantity(item.productId, item.size, item.quantity + 1),
											className: "flex h-full w-10 items-center justify-center",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" })
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-right",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-[10px] text-muted-foreground",
										children: item.quantity > 1 ? `${formatPrice(item.product.price)} cada` : "Valor"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-lg",
										children: formatPrice(item.product.price * item.quantity)
									})]
								})]
							})
						]
					})]
				}, `${item.productId}-${item.size}`))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "h-fit bg-muted/60 p-6 lg:sticky lg:top-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-normal",
							children: "RESUMO DO PEDIDO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-3 border-b pb-5 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Subtotal"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatPrice(total) })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: "Entrega"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs",
									children: "A confirmar"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between py-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: "Total dos produtos"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-2xl font-bold",
								children: formatPrice(total)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "nome-pedido",
							className: "text-xs font-semibold",
							children: "Seu nome (opcional)"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "nome-pedido",
							value: name,
							onChange: (event) => setName(event.target.value),
							placeholder: "Como podemos chamar você?",
							className: "mt-2 h-11 w-full border bg-background px-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-ring"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildWhatsAppUrl(orderMessage),
							target: "_blank",
							rel: "noreferrer",
							className: "mt-5 flex min-h-13 w-full items-center justify-center gap-2 bg-primary px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5 shrink-0" }), " Finalizar pelo WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: copyOrder,
							className: "mt-3 flex h-11 w-full items-center justify-center gap-2 border border-foreground text-xs font-bold uppercase tracking-wider",
							children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clipboard, { className: "h-4 w-4" }), copied ? "Resumo copiado" : "Copiar resumo do pedido"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-xs leading-5 text-muted-foreground",
							children: "Todos os pedidos são finalizados pelo WhatsApp da Cadu Imports. O resumo será preenchido na conversa; toque em enviar para confirmar estoque, entrega e pagamento. Nenhuma cobrança é feita nesta página."
						})
					]
				})]
			})
		]
	});
}
var SplitComponent = CartPage;
//#endregion
export { SplitComponent as component };
