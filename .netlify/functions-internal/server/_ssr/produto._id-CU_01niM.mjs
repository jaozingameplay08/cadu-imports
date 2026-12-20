import { r as __toESM } from "../_runtime.mjs";
import { i as getCategoryInfo, l as products, r as formatPrice } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as useCart } from "./cart-context-BHzTyBXF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { r as getRouteApi } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produtos-CBIBrMhT+[...].mjs";
import { t as Check } from "../_libs/lucide-react6.mjs";
import { t as ChevronRight } from "../_libs/lucide-react8.mjs";
import { n as Package, t as Truck } from "../_libs/lucide-react13.mjs";
import { t as RefreshCw } from "../_libs/lucide-react14.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react16.mjs";
import { t as ProductCard } from "./product-card-D0o2JEMe.mjs";
import { t as SectionHeading } from "./section-heading-CXRu6EZV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._id-CU_01niM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var routeApi = getRouteApi("/produto/$id");
function ProductPage() {
	const { product } = routeApi.useLoaderData();
	const { addItem } = useCart();
	const [selectedSize, setSelectedSize] = (0, import_react.useState)(null);
	const [selectedImage, setSelectedImage] = (0, import_react.useState)(product.image);
	const images = [product.image, product.hoverImage].filter((image) => Boolean(image));
	const category = getCategoryInfo(product.category);
	(0, import_react.useEffect)(() => {
		setSelectedSize(null);
		setSelectedImage(product.image);
	}, [product.id, product.image]);
	const related = products.filter((item) => item.id !== product.id && item.category === product.category).filter((item, index, list) => list.findIndex((candidate) => candidate.collection === item.collection) === index).slice(0, 4);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground",
				"aria-label": "Navegação estrutural",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "hover:text-foreground hover:underline",
						children: "Início"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produtos",
						search: { categoria: product.category },
						className: "hover:text-foreground hover:underline",
						children: category.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-3 w-3" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "max-w-64 truncate text-foreground",
						children: product.name
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:pb-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-[88px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "order-2 flex gap-3 sm:order-1 sm:flex-col",
					children: images.map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setSelectedImage(image),
						"aria-label": `Ver foto ${index + 1} de ${product.name}`,
						className: `aspect-square w-20 overflow-hidden border-2 bg-muted sm:w-full ${selectedImage === image ? "border-foreground" : "border-transparent"}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: image,
							alt: "",
							className: "h-full w-full object-contain"
						})
					}, image))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "order-1 aspect-square overflow-hidden bg-muted sm:order-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: selectedImage,
						alt: product.name,
						fetchPriority: "high",
						className: "h-full w-full object-contain"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "lg:pt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
							children: [
								product.brand,
								" / ",
								product.collection
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
							children: category.shortName
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 border-b pb-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-3xl font-bold",
								children: formatPrice(product.price)
							}), product.originalPrice && product.originalPrice > product.price ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground line-through",
								children: formatPrice(product.originalPrice)
							}) : null]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground",
							children: "Pagamento e entrega combinados pelo WhatsApp."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mb-3 flex items-center justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-xs font-bold uppercase tracking-[0.16em]",
									children: "Escolha o tamanho"
								}), selectedSize ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-3 w-3" }),
										" ",
										selectedSize
									]
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-2",
								children: product.sizes.map((size) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setSelectedSize(size),
									"aria-pressed": selectedSize === size,
									className: `min-w-12 border px-3 py-3 text-sm font-semibold transition ${selectedSize === size ? "border-foreground bg-foreground text-background" : "hover:bg-muted"}`,
									children: size
								}, size))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-xs leading-5 text-muted-foreground",
								children: "Numerações de referência. A disponibilidade é confirmada no fechamento do pedido."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						disabled: !selectedSize,
						onClick: () => selectedSize && addItem(product.id, selectedSize),
						className: "mt-7 flex h-14 w-full items-center justify-center gap-3 bg-primary text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "h-5 w-5" }), selectedSize ? "Adicionar ao carrinho" : "Selecione um tamanho"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/produtos",
						search: { categoria: product.category },
						className: "mt-3 flex h-12 w-full items-center justify-center border border-foreground text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-muted",
						children: "Continuar comprando"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 divide-y border-y",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer list-none text-sm font-semibold",
									children: "Detalhes do produto"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-sm leading-6 text-muted-foreground",
									children: [
										product.name,
										", da seleção ",
										category.name.toLowerCase(),
										" Cadu Imports. Consulte as fotos para conferir cores, acabamento e detalhes do modelo."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
									className: "cursor-pointer list-none text-sm font-semibold",
									children: "Entrega e disponibilidade"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-6 text-muted-foreground",
									children: "Envio para todo o Brasil. Prazo, frete e estoque da numeração escolhida são confirmados no atendimento."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group py-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer list-none text-sm font-semibold",
										children: "Trocas e devoluções"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 text-sm leading-6 text-muted-foreground",
										children: "Consulte as orientações e solicite atendimento pela página de trocas e devoluções."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/trocas",
										className: "mt-3 inline-block text-xs font-bold uppercase tracking-wider hover:underline",
										children: "Ver orientações"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-7 grid grid-cols-3 gap-2 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "mx-auto mb-2 h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold uppercase tracking-wider",
									children: "Todo o Brasil"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, { className: "mx-auto mb-2 h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold uppercase tracking-wider",
									children: "A partir de 1 peça"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: "mx-auto mb-2 h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-semibold uppercase tracking-wider",
									children: "Troca consultada"
								})]
							})
						]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				eyebrow: "Você também pode gostar",
				title: "MAIS ESCOLHAS",
				category: product.category
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 lg:gap-x-5",
				children: related.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: item }, item.id))
			})]
		})
	] });
}
var SplitComponent = ProductPage;
//#endregion
export { SplitComponent as component };
