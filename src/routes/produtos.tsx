import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogPage } from "@/components/store/catalog-page";
import { getCategoryInfo } from "@/data/categories";

const catalogSearchSchema = z.object({
  q: z.string().optional(),
  categoria: z.string().optional(),
  marca: z.string().optional(),
  ordem: z.string().optional(),
  pagina: z.number().default(1).catch(1),
});

export const Route = createFileRoute("/produtos")({
  validateSearch: catalogSearchSchema,
  head: () => {
    const category = getCategoryInfo("todos");
    return {
      meta: [
        { title: "Catálogo de produtos | Cadu Imports" },
        { name: "description", content: `${category.description} Busque por modelo, filtre marcas e monte seu pedido.` },
        { property: "og:title", content: "Catálogo de produtos | Cadu Imports" },
        { property: "og:description", content: category.description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: category.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: category.image },
      ],
    };
  },
  component: CatalogPage,
});
