import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/data/products";
import { getCategoryInfo } from "@/data/categories";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <article className="group flex min-w-0 flex-col bg-background">
      <Link
        to="/produto/$id"
        params={{ id: product.id }}
        className="relative block aspect-square overflow-hidden bg-muted"
        aria-label={`Ver ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition duration-500"
        />
        {product.hoverImage ? (
          <img
            src={product.hoverImage}
            alt=""
            loading="lazy"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-contain opacity-0 transition duration-500 group-hover:opacity-100"
          />
        ) : null}
        {discount > 0 ? (
          <span className="absolute left-3 top-3 bg-foreground px-2.5 py-1 text-[11px] font-bold text-background">
            -{discount}%
          </span>
        ) : null}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-2 items-center justify-center bg-background text-foreground opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col px-1 pb-5 pt-4">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {product.brand} · {getCategoryInfo(product.category).shortName}
        </p>
        <Link
          to="/produto/$id"
          params={{ id: product.id }}
          className="line-clamp-2 min-h-10 text-sm font-medium leading-5 transition hover:underline"
        >
          {product.name}
        </Link>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-lg font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && product.originalPrice > product.price ? (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.originalPrice)}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          12x de {formatPrice(product.price / 12)}
        </p>
        <Link
          to="/produto/$id"
          params={{ id: product.id }}
          className="mt-4 inline-flex h-10 items-center justify-center border border-foreground text-xs font-bold uppercase tracking-[0.14em] transition hover:bg-foreground hover:text-background"
        >
          Comprar
        </Link>
      </div>
    </article>
  );
}
