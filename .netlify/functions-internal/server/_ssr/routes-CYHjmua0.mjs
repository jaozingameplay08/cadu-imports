import { r as __toESM } from "../_runtime.mjs";
import { a as getProduct, l as products, n as footballCategories, o as homeCategories } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { i as STORE_MAP_URL, n as INSTAGRAM_URL, r as STORE_ADDRESS, s as buildWhatsAppUrl, t as INSTAGRAM_HANDLE } from "./store-info-DfCt4SeJ.mjs";
import { t as WhatsAppIcon } from "./whatsapp-icon-CoPlwPWu.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { i as ArrowDownRight, n as Play, r as Pause, t as ShieldCheck } from "../_libs/lucide-react2.mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { t as ArrowUpRight } from "../_libs/lucide-react5.mjs";
import { n as Instagram, t as MapPin } from "../_libs/lucide-react9.mjs";
import { n as Package, t as Truck } from "../_libs/lucide-react13.mjs";
import { t as ProductCard } from "./product-card-D0o2JEMe.mjs";
import { t as SectionHeading } from "./section-heading-CXRu6EZV.mjs";
import { t as cadu_imports_loja_png_asset_default } from "./cadu-imports-loja.png.asset-C-bE-k41.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CYHjmua0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var heroProducts = [
	"tenis-air-jordan-loow-panda-verniz",
	"tenis-air-force-on-branco",
	"tenis-new-balance-9060-copia-1c956"
].map((id) => getProduct(id)).filter((product) => Boolean(product));
var sneakerPicks = products.filter((product) => product.category === "tenis").filter((product, index, list) => list.findIndex((candidate) => candidate.collection === product.collection) === index).slice(0, 8);
var stylePicks = [...[
	"camisetas",
	"blusas",
	"shorts",
	"calcas",
	"camisas-times",
	"acessorios",
	"cintos",
	"bags"
].flatMap((category) => products.filter((product) => product.category === category).slice(0, 1))];
var footballPicks = [
	products.find((product) => product.category === "campo"),
	products.find((product) => product.category === "society"),
	products.find((product) => product.category === "futsal"),
	products.filter((product) => product.category === "campo")[1]
].filter((product) => Boolean(product));
function Marquee({ inverted = false }) {
	const [paused, setPaused] = (0, import_react.useState)(false);
	const content = inverted ? "CADU IMPORTS • ENVIO PARA TODO O BRASIL • COMPRE A PARTIR DE 1 PEÇA • " : "NOVOS MODELOS • SEU ESTILO, SUAS REGRAS • CADU IMPORTS • ";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative overflow-hidden border-y ${inverted ? "border-hero-border bg-hero text-hero-foreground" : "border-foreground bg-background text-foreground"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex w-max whitespace-nowrap py-3",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `marquee-track flex shrink-0 ${paused ? "is-paused" : ""}`,
				children: Array.from({ length: 4 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "pr-8 text-xs font-bold tracking-[0.2em]",
					"aria-hidden": index > 0,
					children: content.repeat(3)
				}, index))
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: () => setPaused((current) => !current),
			className: `absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center border ${inverted ? "border-hero-border bg-hero text-hero-foreground" : "border-foreground bg-background text-foreground"}`,
			"aria-label": paused ? "Retomar faixa de anúncios" : "Pausar faixa de anúncios",
			children: paused ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "h-3 w-3" })
		})]
	});
}
function CategoryCard({ category, index }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/produtos",
		search: { categoria: category.slug },
		className: "group relative block aspect-[4/5] overflow-hidden bg-muted",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: category.image,
				alt: category.name,
				loading: "lazy",
				className: "h-full w-full object-contain grayscale transition duration-700 group-hover:grayscale-0"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-hero/85 via-transparent to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "absolute left-4 top-4 text-[10px] font-bold tracking-[0.2em] text-hero-foreground",
				children: ["0", index + 1]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-hero-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-2xl font-normal uppercase sm:text-3xl",
					children: category.shortName
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center border border-hero-foreground/50 transition group-hover:bg-hero-foreground group-hover:text-hero",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
				})]
			})
		]
	});
}
function HomePage() {
	const mainHero = heroProducts[0];
	const secondaryHero = heroProducts[1];
	const thirdHero = heroProducts[2];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative overflow-hidden bg-hero text-hero-foreground",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-[52%] top-16 h-[480px] w-[480px] rounded-full border border-hero-border opacity-60" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-[62%] top-32 h-[360px] w-[360px] rounded-full border border-hero-border opacity-60" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto grid min-h-[620px] max-w-[1440px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10 max-w-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-6 inline-flex items-center gap-2 border border-hero-border px-3 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-hero-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-1.5 w-1.5 rounded-full bg-hero-foreground" }), "Mais de 500 produtos no catálogo"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "font-display text-[clamp(4.6rem,9vw,8.8rem)] font-normal uppercase leading-[0.83] tracking-tight",
								children: [
									"O estilo",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"começa",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"nos pés."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-7 max-w-md text-sm leading-6 text-hero-muted sm:text-base",
								children: "Tênis, roupas e chuteiras para você montar seu look e entrar em campo com a sua identidade."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/produtos",
									search: { categoria: "tenis" },
									className: "inline-flex h-12 items-center gap-5 bg-hero-foreground px-6 text-xs font-bold uppercase tracking-[0.14em] text-hero transition hover:opacity-90",
									children: ["Comprar tênis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/produtos",
									search: { categoria: "roupas" },
									className: "inline-flex h-12 items-center border border-hero-border px-6 text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-hero-foreground hover:text-hero",
									children: "Ver roupas"
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto h-[390px] w-full max-w-[650px] sm:h-[500px]",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute left-[4%] top-[12%] z-20 w-[37%] rotate-[-8deg] border border-hero-border bg-background p-2 shadow-2xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: secondaryHero.image,
									alt: secondaryHero.name,
									className: "aspect-square w-full object-contain"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute bottom-4 left-4 bg-hero px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-hero-foreground",
									children: "Clássico"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute right-[2%] top-0 z-10 w-[45%] rotate-[7deg] border border-hero-border bg-background p-2 shadow-2xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: thirdHero.image,
									alt: thirdHero.name,
									className: "aspect-square w-full object-contain"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/produto/$id",
								params: { id: mainHero.id },
								className: "group absolute bottom-0 left-[22%] z-30 block w-[59%] rotate-[-2deg] border border-hero-border bg-background p-3 shadow-2xl sm:p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: mainHero.image,
									alt: mainHero.name,
									fetchPriority: "high",
									className: "aspect-square w-full object-contain transition duration-500"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute bottom-5 left-5 right-5 flex items-center justify-between bg-hero px-4 py-3 text-hero-foreground sm:bottom-7 sm:left-7 sm:right-7",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-bold uppercase tracking-[0.18em]",
										children: "Escolha o seu"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDownRight, { className: "h-5 w-5" })]
								})]
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-hidden py-1",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "rotate-[-1deg] scale-[1.02]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, { inverted: true })
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Encontre o seu",
				title: "COMPRE POR CATEGORIA"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5",
				children: homeCategories.map((category, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryCard, {
					category,
					index
				}, category.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					eyebrow: "O catálogo do fornecedor",
					title: "TÊNIS EM DESTAQUE",
					category: "tenis"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5",
					children: sneakerPicks.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/produtos",
					search: { categoria: "tenis" },
					className: "mt-8 flex h-12 items-center justify-center gap-2 border border-foreground text-xs font-bold uppercase tracking-wider sm:hidden",
					children: ["Ver todos os tênis ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero py-16 text-hero-foreground lg:py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-12 grid gap-6 lg:grid-cols-[1fr_0.65fr] lg:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-hero-muted",
							children: "Do gramado à quadra"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "font-display text-6xl font-normal leading-[0.9] sm:text-8xl",
							children: [
								"DOMINE",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"O JOGO."
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-md text-sm leading-6 text-hero-muted lg:justify-self-end",
							children: "A chuteira certa muda o seu jogo. Escolha o modelo ideal para campo, society ou futsal."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid gap-4 md:grid-cols-3",
						children: footballCategories.map((category, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/produtos",
							search: { categoria: category.slug },
							className: "group relative overflow-hidden border border-hero-border bg-background text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "aspect-[4/3] overflow-hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: category.image,
									alt: category.name,
									loading: "lazy",
									className: "h-full w-full object-contain transition duration-700"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-[9px] font-bold tracking-[0.2em] text-muted-foreground",
									children: [
										"0",
										index + 1,
										" / FUTEBOL"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-1 font-display text-3xl font-normal uppercase",
									children: category.shortName
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-6 w-6 transition group-hover:-translate-y-1 group-hover:translate-x-1" })]
							})]
						}, category.slug))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-14",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
							eyebrow: "Seleção para jogar",
							title: "CHUTEIRAS EM DESTAQUE",
							category: "futebol",
							inverted: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 lg:gap-x-5",
							children: footballPicks.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "bg-background p-2 text-foreground sm:p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product })
							}, product.id))
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Complete o look",
				title: "ROUPAS & ACESSÓRIOS",
				category: "roupas"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-5",
				children: stylePicks.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y bg-muted/60",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-[1440px] md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4 border-b px-5 py-8 md:border-b-0 md:border-r lg:px-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
							className: "h-7 w-7 shrink-0",
							strokeWidth: 1.5
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider",
							children: "Compre a partir de 1 peça"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-muted-foreground",
							children: "Escolha seus favoritos e monte o pedido do seu jeito."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4 border-b px-5 py-8 md:border-b-0 md:border-r lg:px-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {
							className: "h-7 w-7 shrink-0",
							strokeWidth: 1.5
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider",
							children: "Envio para todo o Brasil"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-muted-foreground",
							children: "A entrega é combinada e confirmada no fechamento do pedido."
						})] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-4 px-5 py-8 lg:px-10",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
							className: "h-7 w-7 shrink-0",
							strokeWidth: 1.5
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider",
							children: "Pedido transparente"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-6 text-muted-foreground",
							children: "Revise itens, tamanhos, quantidades e valores antes de enviar."
						})] })]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: cadu_imports_loja_png_asset_default.url,
				alt: "Cadu na loja física Cadu Imports",
				width: 900,
				height: 1600,
				loading: "lazy",
				className: "aspect-[4/5] max-h-[640px] w-full object-cover object-top"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
					children: "Sobre a loja / Nossa história"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mt-4 font-display text-5xl font-normal leading-[0.95] sm:text-7xl",
					children: [
						"UM SONHO.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"MUITA CORAGEM.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"CADU IMPORTS."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-base leading-7 text-muted-foreground",
					children: "A CADU IMPORTS nasceu de um sonho: ter minha própria loja física e construir algo que fosse meu."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm leading-7 text-muted-foreground",
					children: "Um espaço pequeno, mas com um sonho enorme. Conheça a história por trás da nossa loja."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/sobre",
					className: "mt-7 inline-flex h-12 items-center gap-3 bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
					children: ["Conheça nossa história ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: STORE_MAP_URL,
					target: "_blank",
					rel: "noreferrer",
					className: "mt-7 flex items-start gap-3 text-sm leading-6 hover:underline",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-1 h-5 w-5 shrink-0" }), STORE_ADDRESS]
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-hero text-hero-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[10px] font-bold uppercase tracking-[0.2em] text-hero-muted",
					children: "Acompanhe a Cadu Imports"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-4xl font-normal sm:text-5xl",
					children: "SEU ESTILO TAMBÉM ESTÁ NO FEED."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: INSTAGRAM_URL,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-12 items-center gap-3 bg-hero-foreground px-5 text-xs font-bold text-hero",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-5 w-5" }),
							" ",
							INSTAGRAM_HANDLE
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: buildWhatsAppUrl("Olá! Quero fazer um pedido na Cadu Imports."),
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex h-12 items-center gap-3 border border-hero-border px-5 text-xs font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, { className: "h-5 w-5" }), " Fale pelo WhatsApp"]
					})]
				})]
			})
		})
	] });
}
var SplitComponent = HomePage;
//#endregion
export { SplitComponent as component };
