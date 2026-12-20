import { r as __toESM } from "../_runtime.mjs";
import { c as normalizeText, i as getCategoryInfo, l as products, s as matchesCategory, t as categoryFilters } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { i as useNavigate, r as getRouteApi } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produtos-CBIBrMhT+[...].mjs";
import { t as Check } from "../_libs/lucide-react6.mjs";
import { a as ChevronDown, i as ChevronLeft, n as Funnel, r as ChevronUp, t as SlidersHorizontal } from "../_libs/lucide-react7.mjs";
import { t as ChevronRight } from "../_libs/lucide-react8.mjs";
import { t as Search } from "../_libs/lucide-react15.mjs";
import { t as X } from "../_libs/lucide-react17.mjs";
import { t as ProductCard } from "./product-card-D0o2JEMe.mjs";
import { a as SheetDescription, c as SheetTrigger, i as SheetContent, l as cn, n as Sheet, o as SheetHeader, s as SheetTitle, t as Button } from "./sheet-DPKSD41C.mjs";
import { a as SelectItemIndicator, c as SelectPortal, d as SelectSeparator$1, f as SelectTrigger$1, i as SelectItem$1, l as SelectScrollDownButton$1, m as SelectViewport, n as SelectContent$1, o as SelectItemText, p as SelectValue$1, r as SelectIcon, s as SelectLabel$1, t as Select$1, u as SelectScrollUpButton$1 } from "../_libs/@radix-ui/react-select~produtos-CBIBrMhT+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produtos-CBIBrMhT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Select = Select$1;
var SelectValue = SelectValue$1;
var SelectTrigger = import_react.forwardRef(({ className, size = "default", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger$1, {
	ref,
	"data-size": size,
	className: cn("flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background cursor-pointer data-[size=sm]:h-8 data-[placeholder]:text-muted-foreground focus:outline-hidden focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectIcon, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 opacity-50" })
	})]
}));
SelectTrigger.displayName = SelectTrigger$1.displayName;
var SelectScrollUpButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-4 w-4" })
}));
SelectScrollUpButton.displayName = SelectScrollUpButton$1.displayName;
var SelectScrollDownButton = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton$1, {
	ref,
	className: cn("flex cursor-default items-center justify-center py-1", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4" })
}));
SelectScrollDownButton.displayName = SelectScrollDownButton$1.displayName;
var SelectContent = import_react.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent$1, {
	ref,
	className: cn("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-select-content-transform-origin)", position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", className),
	position,
	...props,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollUpButton, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectViewport, {
			className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
			children
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectScrollDownButton, {})
	]
}) }));
SelectContent.displayName = SelectContent$1.displayName;
var SelectLabel = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", className),
	...props
}));
SelectLabel.displayName = SelectLabel$1.displayName;
var SelectItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem$1, {
	ref,
	className: cn("relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm focus:outline-hidden focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItemText, { children })]
}));
SelectItem.displayName = SelectItem$1.displayName;
var SelectSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
SelectSeparator.displayName = SelectSeparator$1.displayName;
var routeApi = getRouteApi("/produtos");
var PAGE_SIZE = 24;
function CatalogPage() {
	const search = routeApi.useSearch();
	const navigate = useNavigate({ from: "/produtos" });
	const [query, setQuery] = (0, import_react.useState)(search.q ?? "");
	const [filtersOpen, setFiltersOpen] = (0, import_react.useState)(false);
	const category = getCategoryInfo(search.categoria ?? "todos");
	(0, import_react.useEffect)(() => setQuery(search.q ?? ""), [search.q]);
	const updateSearch = (changes) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				...changes,
				pagina: changes.pagina ?? 1
			})
		});
	};
	const categoryProducts = (0, import_react.useMemo)(() => products.filter((product) => matchesCategory(product, search.categoria ?? "todos")), [search.categoria]);
	const brands = (0, import_react.useMemo)(() => [...new Set(categoryProducts.map((product) => product.brand))].sort((a, b) => a.localeCompare(b)), [categoryProducts]);
	const filteredProducts = (0, import_react.useMemo)(() => {
		const normalizedQuery = normalizeText(search.q ?? "");
		return [...categoryProducts.filter((product) => {
			const matchesQuery = !normalizedQuery || normalizeText(`${product.name} ${product.brand} ${product.collection}`).includes(normalizedQuery);
			const matchesBrand = !search.marca || product.brand === search.marca;
			return matchesQuery && matchesBrand;
		})].sort((a, b) => {
			if (search.ordem === "menor-preco") return a.price - b.price;
			if (search.ordem === "maior-preco") return b.price - a.price;
			if (search.ordem === "nome") return a.name.localeCompare(b.name);
			if (search.ordem === "desconto") {
				const discountA = a.originalPrice ? 1 - a.price / a.originalPrice : 0;
				return (b.originalPrice ? 1 - b.price / b.originalPrice : 0) - discountA;
			}
			return 0;
		});
	}, [
		categoryProducts,
		search.q,
		search.marca,
		search.ordem
	]);
	const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
	const currentPage = Math.min(Math.max(search.pagina, 1), totalPages);
	const visibleProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
	const hasFilters = Boolean(search.q || search.marca || search.categoria && search.categoria !== "todos");
	const submitSearch = (event) => {
		event.preventDefault();
		updateSearch({ q: query.trim() || void 0 });
	};
	const selectCategory = (value) => {
		updateSearch({
			categoria: value === "todos" ? void 0 : value,
			marca: void 0
		});
		setFiltersOpen(false);
	};
	const filterControls = (mobile = false) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-4 text-xs font-bold uppercase tracking-[0.16em]",
			children: "Categorias"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-col gap-1",
			children: categoryFilters.filter((item) => item.slug !== "roupas").map((item) => {
				const active = category.slug === item.slug;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => selectCategory(item.slug),
					className: `flex items-center justify-between px-3 py-2.5 text-left text-sm transition ${active ? "bg-foreground font-semibold text-background" : "hover:bg-muted"}`,
					children: [item.shortName, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `text-[10px] ${active ? "text-background" : "text-muted-foreground"}`,
						children: products.filter((product) => matchesCategory(product, item.slug)).length
					})]
				}, item.slug);
			})
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "mb-4 text-xs font-bold uppercase tracking-[0.16em]",
			children: "Marcas"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `flex flex-wrap gap-2 ${mobile ? "" : "max-h-80 overflow-y-auto"}`,
			children: [search.marca ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => updateSearch({ marca: void 0 }),
				className: "inline-flex items-center gap-1 bg-foreground px-3 py-2 text-xs text-background",
				children: [
					search.marca,
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-3 w-3" })
				]
			}) : null, brands.map((brand) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => {
					updateSearch({ marca: brand === search.marca ? void 0 : brand });
					if (mobile) setFiltersOpen(false);
				},
				className: `border px-3 py-2 text-xs transition ${brand === search.marca ? "border-foreground bg-foreground text-background" : "hover:bg-muted"}`,
				children: brand
			}, brand))]
		})] })]
	});
	const pageNumbers = Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
		return Math.min(Math.max(1, currentPage - 2), Math.max(1, totalPages - 4)) + index;
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b bg-muted/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-[1440px] items-center gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1fr_240px] lg:px-12 lg:py-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mb-5 flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground",
					"aria-label": "Navegação estrutural",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "hover:underline",
							children: "Início"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "/" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Produtos" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
					children: "Cadu Imports / Catálogo"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-5xl font-normal uppercase sm:text-7xl",
					children: category.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-xl text-sm leading-6 text-muted-foreground",
					children: category.description
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: category.image,
				alt: "",
				className: "hidden aspect-square w-full bg-background object-contain md:block"
			})]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submitSearch,
				role: "search",
				className: "relative mb-8 max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "busca-catalogo",
						className: "sr-only",
						children: "Buscar no catálogo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "busca-catalogo",
						value: query,
						onChange: (event) => setQuery(event.target.value),
						placeholder: "Busque por modelo, marca ou coleção",
						className: "h-13 w-full border border-foreground bg-background py-3 pl-4 pr-28 text-sm focus:outline-hidden focus:ring-2 focus:ring-ring"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						className: "absolute inset-y-0 right-0 flex w-24 items-center justify-center gap-2 bg-foreground text-xs font-bold uppercase tracking-wider text-background",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), " Buscar"]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-8 flex items-center justify-between gap-3 border-b pb-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
						open: filtersOpen,
						onOpenChange: setFiltersOpen,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								className: "rounded-none lg:hidden",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Funnel, { className: "h-4 w-4" }), " Filtros"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
							side: "left",
							className: "w-[90%] overflow-y-auto sm:max-w-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
								className: "mb-6 border-b pb-5 text-left",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
									className: "font-display text-3xl font-normal",
									children: "FILTRAR PRODUTOS"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: "Escolha uma categoria ou marca." })]
							}), filterControls(true)]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: filteredProducts.length
							}),
							" ",
							filteredProducts.length === 1 ? "produto" : "produtos"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "hidden h-4 w-4 text-muted-foreground sm:block" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						value: search.ordem ?? "relevancia",
						onValueChange: (ordem) => updateSearch({ ordem }),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							"aria-label": "Ordenar produtos",
							className: "w-[170px] rounded-none sm:w-[190px]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: "Ordenar" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "relevancia",
								children: "Mais relevantes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "menor-preco",
								children: "Menor preço"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "maior-preco",
								children: "Maior preço"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "desconto",
								children: "Maiores descontos"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "nome",
								children: "Nome: A–Z"
							})
						] })]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "sticky top-5",
						children: filterControls()
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [visibleProducts.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-5",
					children: visibleProducts.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product }, product.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-96 flex-col items-center justify-center border bg-muted/40 px-6 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "mb-5 h-10 w-10 text-muted-foreground",
							strokeWidth: 1.4
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl font-normal",
							children: "NENHUM PRODUTO ENCONTRADO"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-md text-sm leading-6 text-muted-foreground",
							children: "Tente buscar outro modelo ou remova os filtros para ver mais opções."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-6 rounded-none",
							onClick: () => void navigate({
								to: ".",
								search: {}
							}),
							children: "Limpar filtros"
						})
					]
				}), totalPages > 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "mt-12 flex items-center justify-center gap-1",
					"aria-label": "Páginas do catálogo",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Página anterior",
							disabled: currentPage === 1,
							onClick: () => updateSearch({ pagina: currentPage - 1 }),
							className: "flex h-10 w-10 items-center justify-center border disabled:opacity-30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "h-4 w-4" })
						}),
						pageNumbers.map((page) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": `Página ${page}`,
							"aria-current": page === currentPage ? "page" : void 0,
							onClick: () => updateSearch({ pagina: page }),
							className: `h-10 w-10 border text-sm ${page === currentPage ? "bg-foreground text-background" : "hover:bg-muted"}`,
							children: page
						}, page)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": "Próxima página",
							disabled: currentPage === totalPages,
							onClick: () => updateSearch({ pagina: currentPage + 1 }),
							className: "flex h-10 w-10 items-center justify-center border disabled:opacity-30",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "h-4 w-4" })
						})
					]
				}) : null] })]
			}),
			hasFilters ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => void navigate({
					to: ".",
					search: {}
				}),
				className: "mx-auto mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), " Limpar todos os filtros"]
			}) : null
		]
	})] });
}
var SplitComponent = CatalogPage;
//#endregion
export { SplitComponent as component };
