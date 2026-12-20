import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { i as STORE_MAP_URL, n as INSTAGRAM_URL, o as WHATSAPP_DISPLAY, r as STORE_ADDRESS, s as buildWhatsAppUrl, t as INSTAGRAM_HANDLE } from "./store-info-DfCt4SeJ.mjs";
import { t as WhatsAppIcon } from "./whatsapp-icon-CoPlwPWu.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { n as Instagram, t as MapPin } from "../_libs/lucide-react9.mjs";
import { n as MessageCircle, t as PackageCheck } from "../_libs/lucide-react11.mjs";
import { t as Search } from "../_libs/lucide-react15.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react16.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/info-page-CC-rvShr.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero text-hero-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-[0.22em] text-hero-muted",
						children: "Cadu Imports / Atendimento"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-3 font-display text-6xl font-normal sm:text-8xl",
						children: [
							"FALE COM",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"A GENTE."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-lg text-sm leading-6 text-hero-muted",
						children: "Tire dúvidas sobre modelos e tamanhos. Todos os pedidos são finalizados pelo nosso WhatsApp."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: buildWhatsAppUrl("Olá! Quero falar com a Cadu Imports."),
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex min-h-12 items-center gap-2 bg-hero-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider text-hero",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" }),
								" WhatsApp ",
								WHATSAPP_DISPLAY
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: INSTAGRAM_URL,
							target: "_blank",
							rel: "noreferrer",
							className: "inline-flex min-h-12 items-center gap-2 border border-hero-border px-5 py-3 text-xs font-bold uppercase tracking-wider",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" }),
								" ",
								INSTAGRAM_HANDLE
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: STORE_MAP_URL,
						target: "_blank",
						rel: "noreferrer",
						className: "mt-6 inline-flex items-start gap-2 text-sm leading-6 text-hero-muted hover:text-hero-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-1 h-4 w-4 shrink-0" }),
							" Loja física: ",
							STORE_ADDRESS
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl font-normal",
					children: "COMO FAZER SEU PEDIDO"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-6 text-muted-foreground",
					children: "Você revisa tudo antes de falar com o atendimento. Nenhuma cobrança acontece dentro do site."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/produtos",
					search: {},
					className: "mt-6 inline-flex h-12 items-center gap-3 bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
					children: ["Ir ao catálogo ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-6 w-6" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground",
								children: "PASSO 01"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-semibold",
								children: "Escolha os produtos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-6 text-muted-foreground",
								children: "Use a busca e os filtros para encontrar seu modelo."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-6 w-6" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground",
								children: "PASSO 02"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-semibold",
								children: "Monte o carrinho"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-6 text-muted-foreground",
								children: "Selecione tamanhos e quantidades de cada item."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-6 w-6" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground",
								children: "PASSO 03"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-2 font-semibold",
								children: "Finalize pelo WhatsApp"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-6 text-muted-foreground",
								children: "Abra a conversa com o resumo preenchido e envie para confirmar estoque, entrega e pagamento."
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:pb-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl font-normal",
				children: "DÚVIDAS FREQUENTES"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "mt-6 h-8 w-8 text-muted-foreground" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "divide-y border-y",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer text-sm font-semibold",
							children: "Como confirmar se meu tamanho está disponível?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "Adicione a numeração desejada ao carrinho e envie o resumo para consulta. A disponibilidade será confirmada antes do pagamento."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer text-sm font-semibold",
							children: "Vocês enviam para minha cidade?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "O catálogo do fornecedor atende envios para todo o Brasil. Prazo e valor do frete são calculados no atendimento."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer text-sm font-semibold",
							children: "O site já cobra o pedido?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "Não. O site organiza seu pedido; pagamento e entrega são combinados com a loja."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
						className: "py-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
								className: "cursor-pointer text-sm font-semibold",
								children: "Onde vejo as orientações de troca?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-6 text-muted-foreground",
								children: "Acesse a página de trocas e devoluções para preparar sua solicitação."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/trocas",
								className: "mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:underline",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageCheck, { className: "h-4 w-4" }), " Ver orientações"]
							})
						]
					})
				]
			})]
		})
	] });
}
function ReturnsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b bg-muted/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
						children: "Ajuda / Pós-venda"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 font-display text-5xl font-normal sm:text-7xl",
						children: "TROCAS E DEVOLUÇÕES"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-2xl text-sm leading-6 text-muted-foreground",
						children: "Consulte as condições com o atendimento antes de enviar qualquer produto. As instruções abaixo ajudam a agilizar a análise da solicitação."
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-[1100px] gap-5 px-5 py-14 sm:px-8 md:grid-cols-3 lg:py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl text-muted-foreground",
							children: "01"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-lg font-semibold",
							children: "Informe o pedido"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "Tenha em mãos os produtos, tamanhos e dados usados no fechamento da compra."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl text-muted-foreground",
							children: "02"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-lg font-semibold",
							children: "Preserve o produto"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "Mantenha embalagem, etiquetas e acessórios. Evite sinais de uso enquanto a solicitação é avaliada."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl text-muted-foreground",
							children: "03"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-lg font-semibold",
							children: "Aguarde a orientação"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-6 text-muted-foreground",
							children: "O atendimento informará as condições, o prazo e o procedimento antes de qualquer envio."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-[1100px] px-5 pb-16 sm:px-8 lg:pb-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-hero p-7 text-hero-foreground sm:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-4xl font-normal",
						children: "PRECISA DE ATENDIMENTO?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-sm leading-6 text-hero-muted",
						children: "Fale com a Cadu Imports pelo WhatsApp para solicitar atendimento sobre troca ou devolução."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: buildWhatsAppUrl("Olá! Preciso de atendimento sobre troca ou devolução."),
						target: "_blank",
						rel: "noreferrer",
						className: "mt-6 inline-flex h-12 items-center gap-3 bg-hero-foreground px-6 text-xs font-bold uppercase tracking-wider text-hero",
						children: ["Falar pelo WhatsApp ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" })]
					})
				]
			})
		})
	] });
}
//#endregion
export { ReturnsPage as n, ContactPage as t };
