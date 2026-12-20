import { r as formatPrice } from "./categories-DlO_eok9.mjs";
import { a as STORE_NAME } from "./store-info-DfCt4SeJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/whatsapp-order-Bgec6Udn.js
function buildWhatsAppOrderMessage(items, customerName = "") {
	const name = customerName.trim();
	const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
	return [
		`Olá! Quero finalizar este pedido na ${STORE_NAME}${name ? ` — meu nome é ${name}` : ""}:`,
		"",
		...items.flatMap((item) => [
			`${item.quantity}x ${item.product.name}`,
			`Tamanho: ${item.size} | Valor: ${formatPrice(item.product.price * item.quantity)}`,
			""
		]),
		`Total dos produtos: ${formatPrice(total)}`,
		"",
		"Pode confirmar disponibilidade, entrega e forma de pagamento?"
	].join("\n");
}
//#endregion
export { buildWhatsAppOrderMessage as t };
