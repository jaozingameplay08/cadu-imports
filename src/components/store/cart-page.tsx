import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Clipboard, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "./cart-context";
import { formatPrice } from "@/lib/format";
import { products } from "@/data/products";
import { ProductCard } from "./product-card";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp-order";
import { buildWhatsAppUrl } from "@/lib/store-info";
import { WhatsAppIcon } from "./whatsapp-icon";

export function CartPage() {
  const { items, count, total, updateQuantity, removeItem, clearCart } = useCart();
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const orderMessage = buildWhatsAppOrderMessage(items, name);

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      toast.success("Resumo do pedido copiado");
    } catch {
      toast.error("Não foi possível copiar. Selecione os itens e tente novamente.");
    }
  };

  if (items.length === 0) {
    return (
      <main>
        <section className="mx-auto max-w-[1440px] px-5 py-16 text-center sm:px-8 lg:py-24">
          <ShoppingBag className="mx-auto h-14 w-14 text-muted-foreground" strokeWidth={1.2} />
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Seu pedido</p>
          <h1 className="mt-2 font-display text-5xl font-normal sm:text-7xl">CARRINHO VAZIO</h1>
          <p className="mx-auto mt-5 max-w-md text-sm leading-6 text-muted-foreground">Seu próximo favorito está no catálogo. Escolha o modelo e o tamanho para começar.</p>
          <Link to="/produtos" search={{}} className="mt-8 inline-flex h-12 items-center bg-primary px-7 text-xs font-bold uppercase tracking-wider text-primary-foreground">Explorar produtos</Link>
        </section>
        <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <h2 className="mb-8 font-display text-4xl font-normal">COMECE POR AQUI</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {products.filter((product) => product.category === "tenis").slice(0, 4).map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
      <Link to="/produtos" search={{}} className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Continuar comprando</Link>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b pb-6">
        <div><p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Revise seu pedido</p><h1 className="mt-2 font-display text-5xl font-normal sm:text-7xl">SEU CARRINHO</h1></div>
        <button type="button" onClick={clearCart} className="text-xs text-muted-foreground hover:text-foreground hover:underline">Limpar carrinho</button>
      </div>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
        <div>
          <p className="mb-4 text-sm text-muted-foreground">{count} {count === 1 ? "item" : "itens"}</p>
          {items.map((item) => (
            <article key={`${item.productId}-${item.size}`} className="grid grid-cols-[100px_minmax(0,1fr)] gap-4 border-t py-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6">
              <Link to="/produto/$id" params={{ id: item.product.id }} className="aspect-square bg-muted"><img src={item.product.image} alt={item.product.name} className="h-full w-full object-contain" /></Link>
              <div className="flex min-w-0 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{item.product.brand}</p><Link to="/produto/$id" params={{ id: item.product.id }} className="mt-1 block text-sm font-semibold leading-5 hover:underline sm:text-base">{item.product.name}</Link></div>
                  <button type="button" aria-label={`Remover ${item.product.name}`} onClick={() => removeItem(item.productId, item.size)} className="p-1 text-muted-foreground hover:text-foreground"><Trash2 className="h-4 w-4" /></button>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">Tamanho: <strong className="text-foreground">{item.size}</strong></p>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
                  <div className="flex h-10 items-center border">
                    <button type="button" aria-label={`Diminuir quantidade de ${item.product.name}`} onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)} className="flex h-full w-10 items-center justify-center"><Minus className="h-4 w-4" /></button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button type="button" aria-label={`Aumentar quantidade de ${item.product.name}`} onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)} className="flex h-full w-10 items-center justify-center"><Plus className="h-4 w-4" /></button>
                  </div>
                  <div className="text-right"><span className="block text-[10px] text-muted-foreground">{item.quantity > 1 ? `${formatPrice(item.product.price)} cada` : "Valor"}</span><strong className="text-lg">{formatPrice(item.product.price * item.quantity)}</strong></div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <aside className="h-fit bg-muted/60 p-6 lg:sticky lg:top-6">
          <h2 className="font-display text-3xl font-normal">RESUMO DO PEDIDO</h2>
          <div className="mt-6 space-y-3 border-b pb-5 text-sm"><div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(total)}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Entrega</span><span className="text-xs">A confirmar</span></div></div>
          <div className="flex items-center justify-between py-5"><span className="font-semibold">Total dos produtos</span><span className="text-2xl font-bold">{formatPrice(total)}</span></div>
          <label htmlFor="nome-pedido" className="text-xs font-semibold">Seu nome (opcional)</label>
          <input id="nome-pedido" value={name} onChange={(event) => setName(event.target.value)} placeholder="Como podemos chamar você?" className="mt-2 h-11 w-full border bg-background px-3 text-sm focus:outline-hidden focus:ring-2 focus:ring-ring" />
          <a href={buildWhatsAppUrl(orderMessage)} target="_blank" rel="noreferrer" className="mt-5 flex min-h-13 w-full items-center justify-center gap-2 bg-primary px-3 py-4 text-center text-xs font-bold uppercase tracking-[0.1em] text-primary-foreground">
            <WhatsAppIcon className="h-5 w-5 shrink-0" /> Finalizar pelo WhatsApp
          </a>
          <button type="button" onClick={copyOrder} className="mt-3 flex h-11 w-full items-center justify-center gap-2 border border-foreground text-xs font-bold uppercase tracking-wider">
            {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}{copied ? "Resumo copiado" : "Copiar resumo do pedido"}
          </button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">Todos os pedidos são finalizados pelo WhatsApp da Cadu Imports. O resumo será preenchido na conversa; toque em enviar para confirmar estoque, entrega e pagamento. Nenhuma cobrança é feita nesta página.</p>
        </aside>
      </div>
    </main>
  );
}
