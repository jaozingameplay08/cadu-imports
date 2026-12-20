import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { i as STORE_MAP_URL, n as INSTAGRAM_URL, r as STORE_ADDRESS } from "./store-info-DfCt4SeJ.mjs";
import { n as Instagram, t as MapPin } from "../_libs/lucide-react9.mjs";
import { t as cadu_imports_loja_png_asset_default } from "./cadu-imports-loja.png.asset-C-bE-k41.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sobre-DjEoIZBh.js
var import_jsx_runtime = require_jsx_runtime();
var storyParagraphs = [
	"A CADU IMPORTS nasceu de um sonho: ter minha própria loja física e construir algo que fosse meu.",
	"Sempre tive vontade de empreender no ramo de roupas e artigos esportivos. Durante um período em que morei em São Paulo, tive a oportunidade de conhecer fornecedores, aprender mais sobre o mercado e começar a entender como esse sonho poderia se tornar realidade.",
	"Depois de um tempo, quando consegui juntar um dinheiro, decidi que era hora de arriscar. Mesmo sem ter uma grande estrutura ou saber exatamente como tudo iria acontecer, resolvi dar o primeiro passo.",
	"Comecei de maneira simples, trazendo algumas roupas e colocando tudo no quarto do meu filho. Ali foi o início de tudo. Um espaço pequeno, mas com um sonho enorme.",
	"Desde então, venho trabalhando, aprendendo, enfrentando desafios e buscando crescer a cada dia. Nada aconteceu de uma hora para outra, e sei que ainda existe um longo caminho pela frente.",
	"A CADU IMPORTS representa muito mais do que uma loja. Representa coragem para começar, persistência para continuar e a vontade de transformar um sonho em realidade.",
	"Estamos apenas começando. Obrigado a todos que fazem parte dessa história!"
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12 lg:py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:sticky lg:top-6 lg:self-start",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: cadu_imports_loja_png_asset_default.url,
				alt: "Cadu na loja física Cadu Imports",
				width: 900,
				height: 1600,
				fetchPriority: "high",
				className: "aspect-[4/5] w-full object-cover object-top"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground",
				children: "Sobre a loja"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
				className: "mt-3 font-display text-6xl font-normal leading-[0.9] sm:text-8xl",
				children: [
					"UM SONHO",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"QUE VIROU LOJA."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 max-w-2xl space-y-6 text-base leading-8 text-muted-foreground",
				children: storyParagraphs.map((paragraph, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: index === 0 || index === storyParagraphs.length - 1 ? "font-semibold text-foreground" : void 0,
					children: paragraph
				}, paragraph))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: STORE_MAP_URL,
					target: "_blank",
					rel: "noreferrer",
					className: "inline-flex min-h-12 items-center gap-2 bg-primary px-5 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-4 w-4 shrink-0" }),
						" ",
						STORE_ADDRESS
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: INSTAGRAM_URL,
					target: "_blank",
					rel: "noreferrer",
					className: "inline-flex h-12 items-center gap-2 border border-foreground px-5 text-xs font-bold uppercase tracking-wider",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, { className: "h-4 w-4" }), " Siga no Instagram"]
				})]
			})
		] })]
	}) });
}
var SplitComponent = AboutPage;
//#endregion
export { SplitComponent as component };
