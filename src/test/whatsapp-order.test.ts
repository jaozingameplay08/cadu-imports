import { describe, expect, it } from "vitest";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp-order";
import { buildWhatsAppUrl } from "@/lib/store-info";
import { matchesCategory } from "@/data/categories";
import { products } from "@/data/products";

 describe("Pedidos da Cadu Imports", () => {
  it("encaminha o resumo completo ao WhatsApp oficial", () => {
    const message = buildWhatsAppOrderMessage([
      { quantity: 2, size: "40", product: { name: "Tênis", price: 150 } },
      { quantity: 1, size: "M", product: { name: "Camisa de time", price: 99.9 } },
    ], "  João  ");
    const url = new URL(buildWhatsAppUrl(message));
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/5518991949189");
    expect(url.searchParams.get("text")).toBe(message);
    expect(message).toContain("Cadu Imports — meu nome é João");
    expect(message).toContain("2x Tênis\nTamanho: 40");
    expect(message).toContain("1x Camisa de time\nTamanho: M");
    expect(message).toContain("399,90");
  });
  it("permite pedido sem nome", () => {
    expect(buildWhatsAppOrderMessage([], " ")).not.toContain("meu nome");
  });
});

describe("Novas categorias", () => {
  it.each(["cintos", "bags"])("reúne %s em acessórios e preserva o filtro próprio", (category) => {
    const item = products.find((product) => product.category === category);
    expect(item).toBeDefined();
    if (!item) throw new Error("Produto ausente");
    expect(matchesCategory(item, "acessorios")).toBe(true);
    expect(matchesCategory(item, category)).toBe(true);
    expect(matchesCategory(item, "roupas")).toBe(false);
  });
  it.each(["shorts", "calcas", "camisas-times"])("reúne %s em roupas sem misturar com chuteiras", (category) => {
    const item = products.find((product) => product.category === category);
    expect(item).toBeDefined();
    if (!item) throw new Error("Produto ausente");
    expect(matchesCategory(item, "roupas")).toBe(true);
    expect(matchesCategory(item, category)).toBe(true);
    expect(matchesCategory(item, "futebol")).toBe(false);
  });
});
