import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/section-heading-CXRu6EZV.js
var import_jsx_runtime = require_jsx_runtime();
function SectionHeading({ eyebrow, title, category, inverted = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-8 flex items-end justify-between gap-5 border-b border-border pb-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mb-2 text-[10px] font-bold uppercase tracking-[0.24em] ${inverted ? "text-hero-muted" : "text-muted-foreground"}`,
				children: eyebrow
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-4xl font-normal leading-none sm:text-5xl",
				children: title
			})]
		}), category ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/produtos",
			search: { categoria: category },
			className: "hidden shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider hover:underline sm:inline-flex",
			children: ["Ver todos ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
		}) : null]
	});
}
//#endregion
export { SectionHeading as t };
