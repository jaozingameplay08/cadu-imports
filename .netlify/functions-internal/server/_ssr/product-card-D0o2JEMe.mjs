import { i as getCategoryInfo, r as formatPrice } from "./categories-DlO_eok9.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { t as ArrowUpRight } from "../_libs/lucide-react5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-D0o2JEMe.js
var import_jsx_runtime = require_jsx_runtime();
function ProductCard({ product }) {
	const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex min-w-0 flex-col bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/produto/$id",
			params: { id: product.id },
			className: "relative block aspect-square overflow-hidden bg-muted",
			"aria-label": `Ver ${product.name}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image,
					alt: product.name,
					loading: "lazy",
					className: "h-full w-full object-contain transition duration-500"
				}),
				product.hoverImage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.hoverImage,
					alt: "",
					loading: "lazy",
					"aria-hidden": "true",
					className: "absolute inset-0 h-full w-full object-contain opacity-0 transition duration-500 group-hover:opacity-100"
				}) : null,
				discount > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "absolute left-3 top-3 bg-foreground px-2.5 py-1 text-[11px] font-bold text-background",
					children: [
						"-",
						discount,
						"%"
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center bg-background text-foreground opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col px-1 pb-5 pt-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
					children: [
						product.brand,
						" · ",
						getCategoryInfo(product.category).shortName
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/produto/$id",
					params: { id: product.id },
					className: "line-clamp-2 min-h-10 text-sm font-medium leading-5 transition hover:underline",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-lg font-bold",
						children: formatPrice(product.price)
					}), product.originalPrice && product.originalPrice > product.price ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs text-muted-foreground line-through",
						children: formatPrice(product.originalPrice)
					}) : null]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: ["12x de ", formatPrice(product.price / 12)]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/produto/$id",
					params: { id: product.id },
					className: "mt-4 inline-flex h-10 items-center justify-center border border-foreground text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-foreground hover:text-background",
					children: "Comprar"
				})
			]
		})]
	});
}
//#endregion
export { ProductCard as t };
