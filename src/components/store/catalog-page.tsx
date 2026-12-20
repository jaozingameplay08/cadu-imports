import { useEffect, useMemo, useState, type FormEvent } from "react";
import { getRouteApi, Link, useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { products } from "@/data/products";
import { categoryFilters, getCategoryInfo, matchesCategory } from "@/data/categories";
import { normalizeText } from "@/lib/format";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const routeApi = getRouteApi("/produtos");
const PAGE_SIZE = 24;

type FilterValues = {
  q?: string | undefined;
  categoria?: string | undefined;
  marca?: string | undefined;
  ordem?: string | undefined;
  pagina?: number | undefined;
};

export function CatalogPage() {
  const search = routeApi.useSearch();
  const navigate = useNavigate({ from: "/produtos" });
  const [query, setQuery] = useState(search.q ?? "");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const category = getCategoryInfo(search.categoria ?? "todos");

  useEffect(() => setQuery(search.q ?? ""), [search.q]);

  const updateSearch = (changes: FilterValues) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, ...changes, pagina: changes.pagina ?? 1 }),
    });
  };

  const categoryProducts = useMemo(
    () => products.filter((product) => matchesCategory(product, search.categoria ?? "todos")),
    [search.categoria],
  );

  const brands = useMemo(
    () => [...new Set(categoryProducts.map((product) => product.brand))].sort((a, b) => a.localeCompare(b)),
    [categoryProducts],
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = normalizeText(search.q ?? "");
    const result = categoryProducts.filter((product) => {
      const matchesQuery =
        !normalizedQuery ||
        normalizeText(`${product.name} ${product.brand} ${product.collection}`).includes(normalizedQuery);
      const matchesBrand = !search.marca || product.brand === search.marca;
      return matchesQuery && matchesBrand;
    });

    return [...result].sort((a, b) => {
      if (search.ordem === "menor-preco") return a.price - b.price;
      if (search.ordem === "maior-preco") return b.price - a.price;
      if (search.ordem === "nome") return a.name.localeCompare(b.name);
      if (search.ordem === "desconto") {
        const discountA = a.originalPrice ? 1 - a.price / a.originalPrice : 0;
        const discountB = b.originalPrice ? 1 - b.price / b.originalPrice : 0;
        return discountB - discountA;
      }
      return 0;
    });
  }, [categoryProducts, search.q, search.marca, search.ordem]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(search.pagina, 1), totalPages);
  const visibleProducts = filteredProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const hasFilters = Boolean(search.q || search.marca || (search.categoria && search.categoria !== "todos"));

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    updateSearch({ q: query.trim() || undefined });
  };

  const selectCategory = (value: string) => {
    updateSearch({ categoria: value === "todos" ? undefined : value, marca: undefined });
    setFiltersOpen(false);
  };

  const filterControls = (mobile = false) => (
    <div className="space-y-8">
      <div>
        <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em]">Categorias</h3>
        <div className="flex flex-col gap-1">
          {categoryFilters.filter((item) => item.slug !== "roupas").map((item) => {
            const active = category.slug === item.slug;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => selectCategory(item.slug)}
                className={`flex items-center justify-between px-3 py-2.5 text-left text-sm transition ${active ? "bg-foreground font-semibold text-background" : "hover:bg-muted"}`}
              >
                {item.shortName}
                <span className={`text-[10px] ${active ? "text-background" : "text-muted-foreground"}`}>
                  {products.filter((product) => matchesCategory(product, item.slug)).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.16em]">Marcas</h3>
        <div className={`flex flex-wrap gap-2 ${mobile ? "" : "max-h-80 overflow-y-auto"}`}>
          {search.marca ? (
            <button
              type="button"
              onClick={() => updateSearch({ marca: undefined })}
              className="inline-flex items-center gap-1 bg-foreground px-3 py-2 text-xs text-background"
            >
              {search.marca} <X className="h-3 w-3" />
            </button>
          ) : null}
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => {
                updateSearch({ marca: brand === search.marca ? undefined : brand });
                if (mobile) setFiltersOpen(false);
              }}
              className={`border px-3 py-2 text-xs transition ${brand === search.marca ? "border-foreground bg-foreground text-background" : "hover:bg-muted"}`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const pageNumbers = Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
    const start = Math.min(Math.max(1, currentPage - 2), Math.max(1, totalPages - 4));
    return start + index;
  });

  return (
    <main>
      <section className="border-b bg-muted/60">
        <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-5 py-10 sm:px-8 md:grid-cols-[1fr_240px] lg:px-12 lg:py-14">
          <div>
            <nav className="mb-5 flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground" aria-label="Navegação estrutural">
              <Link to="/" className="hover:underline">Início</Link><span>/</span><span>Produtos</span>
            </nav>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Cadu Imports / Catálogo</p>
            <h1 className="font-display text-5xl font-normal uppercase sm:text-7xl">{category.name}</h1>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{category.description}</p>
          </div>
          <img src={category.image} alt="" className="hidden aspect-square w-full bg-background object-contain md:block" />
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <form onSubmit={submitSearch} role="search" className="relative mb-8 max-w-2xl">
          <label htmlFor="busca-catalogo" className="sr-only">Buscar no catálogo</label>
          <input
            id="busca-catalogo"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busque por modelo, marca ou coleção"
            className="h-13 w-full border border-foreground bg-background py-3 pl-4 pr-28 text-sm focus:outline-hidden focus:ring-2 focus:ring-ring"
          />
          <button type="submit" className="absolute inset-y-0 right-0 flex w-24 items-center justify-center gap-2 bg-foreground text-xs font-bold uppercase tracking-wider text-background">
            <Search className="h-4 w-4" /> Buscar
          </button>
        </form>

        <div className="mb-8 flex items-center justify-between gap-3 border-b pb-5">
          <div className="flex items-center gap-3">
            <Sheet open={filtersOpen} onOpenChange={setFiltersOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="rounded-none lg:hidden"><Filter className="h-4 w-4" /> Filtros</Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[90%] overflow-y-auto sm:max-w-sm">
                <SheetHeader className="mb-6 border-b pb-5 text-left">
                  <SheetTitle className="font-display text-3xl font-normal">FILTRAR PRODUTOS</SheetTitle>
                  <SheetDescription>Escolha uma categoria ou marca.</SheetDescription>
                </SheetHeader>
                {filterControls(true)}
              </SheetContent>
            </Sheet>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{filteredProducts.length}</strong> {filteredProducts.length === 1 ? "produto" : "produtos"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="hidden h-4 w-4 text-muted-foreground sm:block" />
            <Select value={search.ordem ?? "relevancia"} onValueChange={(ordem) => updateSearch({ ordem })}>
              <SelectTrigger aria-label="Ordenar produtos" className="w-[170px] rounded-none sm:w-[190px]"><SelectValue placeholder="Ordenar" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevancia">Mais relevantes</SelectItem>
                <SelectItem value="menor-preco">Menor preço</SelectItem>
                <SelectItem value="maior-preco">Maior preço</SelectItem>
                <SelectItem value="desconto">Maiores descontos</SelectItem>
                <SelectItem value="nome">Nome: A–Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-5">{filterControls()}</div>
          </aside>
          <div>
            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-5">
                {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
              </div>
            ) : (
              <div className="flex min-h-96 flex-col items-center justify-center border bg-muted/40 px-6 text-center">
                <Search className="mb-5 h-10 w-10 text-muted-foreground" strokeWidth={1.4} />
                <h2 className="font-display text-3xl font-normal">NENHUM PRODUTO ENCONTRADO</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">Tente buscar outro modelo ou remova os filtros para ver mais opções.</p>
                <Button className="mt-6 rounded-none" onClick={() => void navigate({ to: ".", search: {} })}>Limpar filtros</Button>
              </div>
            )}

            {totalPages > 1 ? (
              <nav className="mt-12 flex items-center justify-center gap-1" aria-label="Páginas do catálogo">
                <button type="button" aria-label="Página anterior" disabled={currentPage === 1} onClick={() => updateSearch({ pagina: currentPage - 1 })} className="flex h-10 w-10 items-center justify-center border disabled:opacity-30">
                  <ChevronLeft className="h-4 w-4" />
                </button>
                {pageNumbers.map((page) => (
                  <button key={page} type="button" aria-label={`Página ${page}`} aria-current={page === currentPage ? "page" : undefined} onClick={() => updateSearch({ pagina: page })} className={`h-10 w-10 border text-sm ${page === currentPage ? "bg-foreground text-background" : "hover:bg-muted"}`}>
                    {page}
                  </button>
                ))}
                <button type="button" aria-label="Próxima página" disabled={currentPage === totalPages} onClick={() => updateSearch({ pagina: currentPage + 1 })} className="flex h-10 w-10 items-center justify-center border disabled:opacity-30">
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            ) : null}
          </div>
        </div>

        {hasFilters ? (
          <button type="button" onClick={() => void navigate({ to: ".", search: {} })} className="mx-auto mt-10 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground hover:underline">
            <X className="h-4 w-4" /> Limpar todos os filtros
          </button>
        ) : null}
      </div>
    </main>
  );
}
