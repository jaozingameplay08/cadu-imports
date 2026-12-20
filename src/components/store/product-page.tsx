import { useEffect, useState } from "react";
import { getRouteApi, Link } from "@tanstack/react-router";
import { Check, ChevronRight, Package, RefreshCw, ShoppingBag, Truck } from "lucide-react";
import { getCategoryInfo } from "@/data/categories";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "./cart-context";
import { ProductCard } from "./product-card";
import { SectionHeading } from "./section-heading";

const routeApi = getRouteApi("/produto/$id");

export function ProductPage() {
  const { product } = routeApi.useLoaderData();
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(product.image);
  const images = [product.image, product.hoverImage].filter((image): image is string => Boolean(image));
  const category = getCategoryInfo(product.category);

  useEffect(() => {
    setSelectedSize(null);
    setSelectedImage(product.image);
  }, [product.id, product.image]);

  const related = products
    .filter((item) => item.id !== product.id && item.category === product.category)
    .filter((item, index, list) => list.findIndex((candidate) => candidate.collection === item.collection) === index)
    .slice(0, 4);

  return (
    <main>
      <div className="mx-auto max-w-[1440px] px-5 py-6 sm:px-8 lg:px-12">
        <nav className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground" aria-label="Navegação estrutural">
          <Link to="/" className="hover:text-foreground hover:underline">Início</Link><ChevronRight className="h-3 w-3" />
          <Link to="/produtos" search={{ categoria: product.category }} className="hover:text-foreground hover:underline">{category.name}</Link><ChevronRight className="h-3 w-3" />
          <span className="max-w-64 truncate text-foreground">{product.name}</span>
        </nav>
      </div>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:pb-24">
        <div className="grid gap-3 sm:grid-cols-[88px_minmax(0,1fr)]">
          <div className="order-2 flex gap-3 sm:order-1 sm:flex-col">
            {images.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={`Ver foto ${index + 1} de ${product.name}`}
                className={`aspect-square w-20 overflow-hidden border-2 bg-muted sm:w-full ${selectedImage === image ? "border-foreground" : "border-transparent"}`}
              >
                <img src={image} alt="" className="h-full w-full object-contain" />
              </button>
            ))}
          </div>
          <div className="order-1 aspect-square overflow-hidden bg-muted sm:order-2">
            <img src={selectedImage} alt={product.name} fetchPriority="high" className="h-full w-full object-contain" />
          </div>
        </div>

        <div className="lg:pt-4">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">{product.brand} / {product.collection}</p>
            <span className="border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider">{category.shortName}</span>
          </div>
          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{product.name}</h1>
          <div className="mt-6 border-b pb-6">
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-bold">{formatPrice(product.price)}</span>
              {product.originalPrice && product.originalPrice > product.price ? (
                <span className="text-sm text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Pagamento e entrega combinados pelo WhatsApp.</p>
          </div>

          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em]">Escolha o tamanho</h2>
              {selectedSize ? <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Check className="h-3 w-3" /> {selectedSize}</span> : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={selectedSize === size}
                  className={`min-w-12 border px-3 py-3 text-sm font-semibold transition ${selectedSize === size ? "border-foreground bg-foreground text-background" : "hover:bg-muted"}`}
                >
                  {size}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">Numerações de referência. A disponibilidade é confirmada no fechamento do pedido.</p>
          </div>

          <button
            type="button"
            disabled={!selectedSize}
            onClick={() => selectedSize && addItem(product.id, selectedSize)}
            className="mt-7 flex h-14 w-full items-center justify-center gap-3 bg-primary text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="h-5 w-5" />
            {selectedSize ? "Adicionar ao carrinho" : "Selecione um tamanho"}
          </button>
          <Link to="/produtos" search={{ categoria: product.category }} className="mt-3 flex h-12 w-full items-center justify-center border border-foreground text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-muted">
            Continuar comprando
          </Link>

          <div className="mt-8 divide-y border-y">
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-semibold">Detalhes do produto</summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {product.name}, da seleção {category.name.toLowerCase()} Cadu Imports. Consulte as fotos para conferir cores, acabamento e detalhes do modelo.
              </p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-semibold">Entrega e disponibilidade</summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Envio para todo o Brasil. Prazo, frete e estoque da numeração escolhida são confirmados no atendimento.</p>
            </details>
            <details className="group py-4">
              <summary className="cursor-pointer list-none text-sm font-semibold">Trocas e devoluções</summary>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Consulte as orientações e solicite atendimento pela página de trocas e devoluções.</p>
              <Link to="/trocas" className="mt-3 inline-block text-xs font-bold uppercase tracking-wider hover:underline">Ver orientações</Link>
            </details>
          </div>

          <div className="mt-7 grid grid-cols-3 gap-2 text-center">
            <div className="bg-muted p-3"><Truck className="mx-auto mb-2 h-5 w-5" /><span className="text-[10px] font-semibold uppercase tracking-wider">Todo o Brasil</span></div>
            <div className="bg-muted p-3"><Package className="mx-auto mb-2 h-5 w-5" /><span className="text-[10px] font-semibold uppercase tracking-wider">A partir de 1 peça</span></div>
            <div className="bg-muted p-3"><RefreshCw className="mx-auto mb-2 h-5 w-5" /><span className="text-[10px] font-semibold uppercase tracking-wider">Troca consultada</span></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <SectionHeading eyebrow="Você também pode gostar" title="MAIS ESCOLHAS" category={product.category} />
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 lg:gap-x-5">
          {related.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
    </main>
  );
}
