import { createFileRoute } from "@tanstack/react-router";
import { ReturnsPage } from "@/components/store/info-page";

export const Route = createFileRoute("/trocas")({
  head: () => ({
    meta: [
      { title: "Trocas e devoluções | Cadu Imports" },
      { name: "description", content: "Veja como preparar e solicitar atendimento para troca ou devolução de produtos da Cadu Imports." },
      { property: "og:title", content: "Trocas e devoluções | Cadu Imports" },
      { property: "og:description", content: "Orientações para solicitar atendimento pós-venda." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsPage,
});
