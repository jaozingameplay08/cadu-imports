import { formatPrice } from "./format";
import { STORE_NAME } from "./store-info";

export type WhatsAppOrderItem = {
  quantity: number;
  size: string;
  product: { name: string; price: number };
};

export function buildWhatsAppOrderMessage(items: WhatsAppOrderItem[], customerName = "") {
  const name = customerName.trim();
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  return [
    `Olá! Quero finalizar este pedido na ${STORE_NAME}${name ? ` — meu nome é ${name}` : ""}:`,
    "",
    ...items.flatMap((item) => [
      `${item.quantity}x ${item.product.name}`,
      `Tamanho: ${item.size} | Valor: ${formatPrice(item.product.price * item.quantity)}`,
      "",
    ]),
    `Total dos produtos: ${formatPrice(total)}`,
    "",
    "Pode confirmar disponibilidade, entrega e forma de pagamento?",
  ].join("\n");
}
