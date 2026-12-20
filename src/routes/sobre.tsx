import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/store/about-page";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: "Sobre a loja | Cadu Imports" },
      { name: "description", content: "Conheça a história da Cadu Imports, loja de roupas e artigos esportivos em Penápolis/SP." },
      { property: "og:title", content: "Nossa história | Cadu Imports" },
      { property: "og:description", content: "Coragem para começar, persistência para continuar e um sonho em realidade." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});
