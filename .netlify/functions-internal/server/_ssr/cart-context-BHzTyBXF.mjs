import { r as __toESM } from "../_runtime.mjs";
import { a as getProduct } from "./categories-DlO_eok9.mjs";
import { t as require_react } from "../_libs/react.mjs";
import { t as require_jsx_runtime } from "../_libs/react2.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-context-BHzTyBXF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function calculateCartTotal(items) {
	return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
function calculateCartCount(items) {
	return items.reduce((total, item) => total + item.quantity, 0);
}
var CartContext = (0, import_react.createContext)(void 0);
var STORAGE_KEY = "jp-imports-cart";
function CartProvider({ children }) {
	const [storedItems, setStoredItems] = (0, import_react.useState)([]);
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const value = window.localStorage.getItem(STORAGE_KEY);
			if (value) {
				const parsed = JSON.parse(value);
				if (Array.isArray(parsed)) setStoredItems(parsed.filter((item) => getProduct(item.productId) && typeof item.size === "string" && Number.isFinite(item.quantity) && item.quantity > 0));
			}
		} catch {
			window.localStorage.removeItem(STORAGE_KEY);
		} finally {
			setLoaded(true);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedItems));
	}, [loaded, storedItems]);
	const items = (0, import_react.useMemo)(() => storedItems.flatMap((item) => {
		const product = getProduct(item.productId);
		return product ? [{
			...item,
			product
		}] : [];
	}), [storedItems]);
	const addItem = (productId, size) => {
		setStoredItems((current) => {
			const existing = current.find((item) => item.productId === productId && item.size === size);
			if (existing) return current.map((item) => item === existing ? {
				...item,
				quantity: item.quantity + 1
			} : item);
			return [...current, {
				productId,
				size,
				quantity: 1
			}];
		});
		setIsOpen(true);
		toast.success("Produto adicionado ao carrinho");
	};
	const updateQuantity = (productId, size, quantity) => {
		if (quantity <= 0) {
			setStoredItems((current) => current.filter((item) => !(item.productId === productId && item.size === size)));
			return;
		}
		setStoredItems((current) => current.map((item) => item.productId === productId && item.size === size ? {
			...item,
			quantity
		} : item));
	};
	const removeItem = (productId, size) => {
		setStoredItems((current) => current.filter((item) => !(item.productId === productId && item.size === size)));
	};
	const value = {
		items,
		count: calculateCartCount(items),
		total: calculateCartTotal(items),
		isOpen,
		setIsOpen,
		addItem,
		updateQuantity,
		removeItem,
		clearCart: () => setStoredItems([])
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartContext.Provider, {
		value,
		children
	});
}
function useCart() {
	const context = (0, import_react.useContext)(CartContext);
	if (!context) throw new Error("useCart precisa estar dentro de CartProvider");
	return context;
}
//#endregion
export { useCart as n, CartProvider as t };
