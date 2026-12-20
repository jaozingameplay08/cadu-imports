import type { Product, ProductCategory } from "./products";

export type CatalogCategory = ProductCategory | "todos" | "futebol" | "roupas";

export type CategoryInfo = {
  slug: CatalogCategory;
  name: string;
  shortName: string;
  description: string;
  image: string;
};

export const categoryFilters: CategoryInfo[] = [
  {
    slug: "todos",
    name: "Todos os produtos",
    shortName: "Todos",
    description: "Explore o catálogo completo da Cadu Imports.",
    image: "https://acdn-us.mitiendanube.com/stores/006/733/177/products/e6745807-5723-491d-b01c-8756e5bcd58c-7a40af6f5cdfa3174317873186060224-1024-1024.webp",
  },
  {
    slug: "tenis",
    name: "Tênis",
    shortName: "Tênis",
    description: "473 modelos do catálogo do fornecedor, com opções para todos os estilos.",
    image: "https://acdn-us.mitiendanube.com/stores/006/733/177/products/e6745807-5723-491d-b01c-8756e5bcd58c-7a40af6f5cdfa3174317873186060224-1024-1024.webp",
  },
  {
    slug: "camisetas",
    name: "Camisetas",
    shortName: "Camisetas",
    description: "Camisetas e camisas para compor looks casuais e marcantes.",
    image: "https://acdn-us.mitiendanube.com/stores/003/247/820/products/a099c416-33a9-4d6c-a2bb-791e4bc63eae-e5a5d78bc8237accdd17971116620681-480-0.webp",
  },
  {
    slug: "blusas",
    name: "Blusas de frio",
    shortName: "Blusas",
    description: "Jaquetas, suéteres e moletom para os dias mais frios.",
    image: "https://acdn-us.mitiendanube.com/stores/003/247/820/products/7b8b24c0-fb5e-4457-a906-7b99cac8a4e9-882fac79a31461904c17800080520320-480-0.webp",
  },
  {
    slug: "acessorios",
    name: "Acessórios",
    shortName: "Acessórios",
    description: "Bonés e detalhes que completam o seu estilo.",
    image: "https://acdn-us.mitiendanube.com/stores/003/247/820/products/img_0987-9ddee1b2cf3865162d17864915709510-480-0.webp",
  },
  {
    slug: "futebol",
    name: "Futebol",
    shortName: "Futebol",
    description: "Chuteiras para campo, society e futsal.",
    image: "https://acdn-us.mitiendanube.com/stores/004/317/806/products/d6233685-d480804ecda37be60b17173575575978-480-0.webp",
  },
  {
    slug: "campo",
    name: "Chuteiras de campo",
    shortName: "Campo",
    description: "Modelos com travas para gramados e partidas de campo.",
    image: "https://acdn-us.mitiendanube.com/stores/004/317/806/products/d6233685-d480804ecda37be60b17173575575978-480-0.webp",
  },
  {
    slug: "society",
    name: "Chuteiras society",
    shortName: "Society",
    description: "Tração e estabilidade para gramados sintéticos.",
    image: "https://acdn-us.mitiendanube.com/stores/004/317/806/products/45bc3c26-405bf3c0081dd32e8917101761891146-1024-1024.webp",
  },
  {
    slug: "futsal",
    name: "Chuteiras e tênis de futsal",
    shortName: "Futsal",
    description: "Modelos indoor para quadras, toques rápidos e controle de bola.",
    image: "https://acdn-us.mitiendanube.com/stores/004/317/806/products/48a770ec-eaf9b89b6c147f256417112452536252-480-0.webp",
  },
{
  "slug": "shorts",
  "name": "Shorts e bermudas",
  "shortName": "Shorts",
  "description": "Shorts e bermudas para o dia a dia e para completar seu look.",
  "image": "https://acdn-us.mitiendanube.com/stores/003/247/820/products/conjunto-ea7-c5b8c2a3c514ba8cc817962707140007-480-0.webp"
},
{
  "slug": "calcas",
  "name": "Calças",
  "shortName": "Calças",
  "description": "Jeans e alfaiataria para diferentes estilos e ocasiões.",
  "image": "https://acdn-us.mitiendanube.com/stores/003/247/820/products/img_0107-0f40e5ae050beb599617976670307679-480-0.webp"
},
{
  "slug": "camisas-times",
  "name": "Camisas de times",
  "shortName": "Camisas de times",
  "description": "Vista a paixão pelo futebol com as camisas da nossa seleção.",
  "image": "https://acdn-us.mitiendanube.com/stores/003/247/820/products/17c4f62b-eaf6-49cd-b57b-431984d1a9ac-1f2000707d9f7e881517818822423139-480-0.webp"
},
{
  "slug": "cintos",
  "name": "Cintos",
  "shortName": "Cintos",
  "description": "Cintos para dar o toque final ao seu look.",
  "image": "https://acdn-us.mitiendanube.com/stores/003/247/820/products/img_8118-5b8e6b43bcfbf95e6b17965275574546-480-0.webp"
},
{
  "slug": "bags",
  "name": "Bags",
  "shortName": "Bags",
  "description": "Praticidade e estilo para levar seus essenciais.",
  "image": "https://acdn-us.mitiendanube.com/stores/003/247/820/products/c05070d1-7f0b-47ec-9f7e-5a1cbfa59f53-79b2612aaa6b4fbe7817843107978641-480-0.webp"
},
];

export const homeCategories = categoryFilters.filter((category) =>
  ["tenis", "camisetas", "blusas", "acessorios", "shorts", "calcas", "camisas-times", "cintos", "bags"].includes(category.slug),
);

export const footballCategories = categoryFilters.filter((category) =>
  ["campo", "society", "futsal"].includes(category.slug),
);

export function getCategoryInfo(slug: string): CategoryInfo {
  return categoryFilters.find((category) => category.slug === slug) ?? categoryFilters[0]!;
}

export function matchesCategory(product: Product, category: string) {
  if (category === "todos" || category === "") return true;
  if (category === "futebol") return ["campo", "society", "futsal"].includes(product.category);
  if (category === "roupas") return ["camisetas", "blusas", "shorts", "calcas", "camisas-times"].includes(product.category);
  if (category === "acessorios") return ["acessorios", "cintos", "bags"].includes(product.category);
  return product.category === category;
}
