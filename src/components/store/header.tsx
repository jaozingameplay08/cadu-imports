import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Minus, Plus, Search, ShoppingBag, Trash2 } from "lucide-react";
import { Logo } from "./logo";
import { useCart } from "./cart-context";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl, INSTAGRAM_URL } from "@/lib/store-info";
import { buildWhatsAppOrderMessage } from "@/lib/whatsapp-order";
import { WhatsAppIcon } from "./whatsapp-icon";

const productLinks = [
  { label: "Tênis", category: "tenis" },
  { label: "Camisetas", category: "camisetas" },
  { label: "Blusas de frio", category: "blusas" },
  { label: "Shorts", category: "shorts" },
  { label: "Calças", category: "calcas" },
  { label: "Camisas de times", category: "camisas-times" },
  { label: "Futebol", category: "futebol" },
  { label: "Acessórios", category: "acessorios" },
];

function SearchForm({ mobile = false }: { mobile?: boolean }) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const q = query.trim();
    void navigate({ to: "/produtos", search: q ? { q } : {} });
  };

  return (
    <form
      onSubmit={submit}
      role="search"
      className={mobile ? "relative w-full lg:hidden" : "relative hidden w-full max-w-72 lg:block"}
    >
      <label htmlFor={mobile ? "busca-mobile" : "busca-desktop"} className="sr-only">
        Buscar produtos
      </label>
      <input
        id={mobile ? "busca-mobile" : "busca-desktop"}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Buscar na loja"
        className="h-11 w-full rounded-none border border-hero-border bg-transparent pl-3 pr-11 text-sm text-hero-foreground placeholder:text-hero-muted focus:outline-hidden focus:ring-1 focus:ring-hero-foreground"
      />
      <button
        type="submit"
        aria-label="Buscar"
        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}

function CartSheet() {
  const { items, count, total, isOpen, setIsOpen, updateQuantity, removeItem } = useCart();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="relative flex h-11 items-center gap-2 px-2 text-sm"
          aria-label={`Abrir carrinho com ${count} itens`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="hidden text-xs uppercase tracking-wider sm:inline">Carrinho</span>
          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-hero-foreground px-1 text-[10px] font-bold text-hero">
            {count}
          </span>
        </button>
      </SheetTrigger>
      <SheetContent className="flex w-full flex-col p-0 sm:max-w-md">
        <SheetHeader className="border-b px-6 py-6 text-left">
          <SheetTitle className="font-display text-3xl font-normal">SEU CARRINHO</SheetTitle>
          <SheetDescription>
            {count === 0 ? "Nenhum produto adicionado" : `${count} ${count === 1 ? "item" : "itens"} no pedido`}
          </SheetDescription>
        </SheetHeader>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="mb-5 h-12 w-12 text-muted-foreground" strokeWidth={1.2} />
            <h3 className="font-semibold">Seu carrinho está vazio</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Explore o catálogo e escolha seu próximo favorito.
            </p>
            <SheetClose asChild>
              <Link
                to="/produtos"
                search={{}}
                className="mt-6 inline-flex h-11 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground"
              >
                Ver produtos
              </Link>
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="grid grid-cols-[80px_minmax(0,1fr)] gap-4 border-b py-5">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="aspect-square h-20 w-20 bg-muted object-contain"
                  />
                  <div className="min-w-0">
                    <SheetClose asChild>
                      <Link
                        to="/produto/$id"
                        params={{ id: item.product.id }}
                        className="line-clamp-2 text-sm font-medium hover:underline"
                      >
                        {item.product.name}
                      </Link>
                    </SheetClose>
                    <p className="mt-1 text-xs text-muted-foreground">Tamanho: {item.size}</p>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="flex h-8 items-center border">
                        <button
                          type="button"
                          aria-label={`Diminuir quantidade de ${item.product.name}`}
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          className="flex h-full w-8 items-center justify-center"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Aumentar quantidade de ${item.product.name}`}
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          className="flex h-full w-8 items-center justify-center"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId, item.size)}
                      className="mt-3 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <Trash2 className="h-3 w-3" /> Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t bg-muted/50 p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm">Subtotal</span>
                <span className="text-xl font-bold">{formatPrice(total)}</span>
              </div>
              <SheetClose asChild>
                <Link
                  to="/carrinho"
                  className="flex h-12 items-center justify-center bg-primary text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground"
                >
                  Revisar pedido
                </Link>
              </SheetClose>
              <a href={buildWhatsAppUrl(buildWhatsAppOrderMessage(items))} target="_blank" rel="noreferrer" className="mt-3 flex min-h-12 items-center justify-center gap-2 border border-foreground px-2 text-center text-xs font-bold uppercase tracking-wider">
                <WhatsAppIcon className="h-5 w-5" /> Finalizar pelo WhatsApp
              </a>
              <p className="mt-3 text-center text-[11px] text-muted-foreground">
                Entrega e disponibilidade confirmadas no atendimento.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  return (
    <header className="relative z-40 bg-hero text-hero-foreground">
      <div className="border-b border-hero-border px-4 py-2 text-center text-[9px] font-semibold uppercase tracking-[0.22em] text-hero-muted sm:text-[10px]">
        Compre a partir de 1 peça <span className="mx-2">•</span> Envio para todo o Brasil
      </div>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid h-[76px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 lg:grid-cols-[1fr_auto_1fr]">
          <div className="flex items-center lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Abrir menu" className="text-hero-foreground hover:bg-hero-foreground/10 hover:text-hero-foreground">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88%] overflow-y-auto sm:max-w-sm">
                <SheetHeader className="border-b pb-6 text-left">
                  <SheetTitle><Logo className="items-start" /></SheetTitle>
                  <SheetDescription>Compre por categoria</SheetDescription>
                </SheetHeader>
                <nav className="mt-4 flex flex-col" aria-label="Menu para celular">
                  <SheetClose asChild>
                    <Link to="/" className="border-b py-4 text-sm font-semibold uppercase tracking-wider">Início</Link>
                  </SheetClose>
                  {productLinks.map((item) => (
                    <SheetClose asChild key={item.category}>
                      <Link
                        to="/produtos"
                        search={{ categoria: item.category }}
                        className="border-b py-4 text-sm font-semibold uppercase tracking-wider"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link to="/sobre" className="border-b py-4 text-sm font-semibold uppercase tracking-wider">Sobre a loja</Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Link to="/contato" className="border-b py-4 text-sm font-semibold uppercase tracking-wider">Contato</Link>
                  </SheetClose>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="border-t py-4 text-sm font-semibold">Instagram @caduimports23</a>
                  <SheetClose asChild>
                    <Link to="/trocas" className="py-4 text-sm font-semibold uppercase tracking-wider">Trocas e devoluções</Link>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
          <SearchForm />
          <Logo className="justify-self-start lg:justify-self-center" />
          <div className="flex items-center justify-end gap-1">
            <CartSheet />
          </div>
        </div>
        <div className="pb-3 lg:hidden"><SearchForm mobile /></div>
        <nav className="hidden min-h-11 flex-wrap items-center justify-center gap-x-4 gap-y-3 py-3 lg:flex" aria-label="Navegação principal">
          <Link to="/" className="text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground">Início</Link>
          <Link to="/produtos" search={{}} className="text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground">Produtos</Link>
          {productLinks.map((item) => (
            <Link
              key={item.category}
              to="/produtos"
              search={{ categoria: item.category }}
              className="text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contato" className="text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground">Contato</Link>
          <Link to="/sobre" className="text-[11px] uppercase tracking-[0.08em] text-hero-muted transition hover:text-hero-foreground">Sobre a loja</Link>
        </nav>
      </div>
    </header>
  );
}
