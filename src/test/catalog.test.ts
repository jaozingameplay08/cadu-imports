import { describe, expect, it } from "vitest";
import { matchesCategory } from "@/data/categories";
import type { Product } from "@/data/products";
import { calculateCartCount, calculateCartTotal } from "@/lib/cart";

function product(category: Product["category"]): Product {
  return {
    id: category,
    slug: category,
    name: category,
    brand: "Nike",
    collection: "Mercurial",
    category,
    image: "https://example.com/product.webp",
    price: 100,
    sourceUrl: "https://example.com/product",
    sizes: ["40"],
    featured: false,
  };
}

describe("Categorias do catálogo", () => {
  it("reúne campo, society e futsal dentro de futebol", () => {
    expect(matchesCategory(product("campo"), "futebol")).toBe(true);
    expect(matchesCategory(product("society"), "futebol")).toBe(true);
    expect(matchesCategory(product("futsal"), "futebol")).toBe(true);
    expect(matchesCategory(product("tenis"), "futebol")).toBe(false);
  });

  it("mantém cada tipo de chuteira em seu próprio filtro", () => {
    expect(matchesCategory(product("campo"), "campo")).toBe(true);
    expect(matchesCategory(product("campo"), "society")).toBe(false);
    expect(matchesCategory(product("futsal"), "futsal")).toBe(true);
  });
});

describe("Resumo do carrinho", () => {
  it("multiplica o preço de cada produto pela quantidade escolhida", () => {
    const items = [
      { quantity: 2, product: { price: 150 } },
      { quantity: 1, product: { price: 99.9 } },
    ];
    expect(calculateCartTotal(items)).toBeCloseTo(399.9);
    expect(calculateCartCount(items)).toBe(3);
  });
});
