import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/components/store/cart-page";

export const Route = createFileRoute("/carrinho")({
  head: () => ({
    meta: [
      { title: "Seu carrinho | Cadu Imports" },
      { name: "description", content: "Revise produtos, tamanhos e quantidades e envie seu pedido pelo WhatsApp na Cadu Imports." },
      { property: "og:title", content: "Seu carrinho | Cadu Imports" },
      { property: "og:description", content: "Revise sua seleção e organize seu pedido." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});
