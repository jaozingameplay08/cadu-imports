import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/store/home-page";

const homeImage = "https://acdn-us.mitiendanube.com/stores/006/733/177/products/e6745807-5723-491d-b01c-8756e5bcd58c-7a40af6f5cdfa3174317873186060224-1024-1024.webp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cadu Imports | Tênis, roupas, acessórios e futebol" },
      { name: "description", content: "Encontre tênis, camisetas, blusas de frio, acessórios e chuteiras de campo, society e futsal na Cadu Imports." },
      { property: "og:title", content: "Cadu Imports | O estilo começa nos pés" },
      { property: "og:description", content: "Mais de 500 produtos para seu look e seu jogo. Explore o catálogo completo." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: homeImage },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: homeImage },
    ],
  }),
  component: HomePage,
});
