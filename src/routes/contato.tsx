import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/store/info-page";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e atendimento | Cadu Imports" },
      { name: "description", content: "Entenda como montar seu pedido, consultar tamanhos e falar com o atendimento da Cadu Imports." },
      { property: "og:title", content: "Fale com a Cadu Imports" },
      { property: "og:description", content: "Atendimento para pedidos, tamanhos, entrega e dúvidas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});
