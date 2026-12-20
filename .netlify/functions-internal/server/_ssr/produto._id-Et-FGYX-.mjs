import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-BuJxobo4~produto._id-CU_01niM~produto._id-DOYaMK3s~prod~om4sy9c0+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/produto._id-Et-FGYX-.js
var import_jsx_runtime = require_jsx_runtime();
function ProductError({ error }) {
	console.error(error);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-normal",
				children: "NÃO FOI POSSÍVEL ABRIR O PRODUTO"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: "Volte ao catálogo e tente abrir o item novamente."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/produtos",
				search: {},
				className: "mt-7 inline-flex h-12 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground",
				children: "Voltar ao catálogo"
			})
		]
	});
}
//#endregion
export { ProductError as errorComponent };
