import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { getProduct } from "@/data/products";
import { ProductPage } from "@/components/store/product-page";

export const Route = createFileRoute("/produto/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    const title = product ? `${product.name} | Cadu Imports` : "Produto | Cadu Imports";
    const description = product
      ? `${product.name} por ${new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(product.price)}. Escolha o tamanho e monte seu pedido na Cadu Imports.`
      : "Veja os detalhes do produto na Cadu Imports.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        ...(product ? [{ property: "og:image", content: product.image }] : []),
        { name: "twitter:card", content: "summary_large_image" },
        ...(product ? [{ name: "twitter:image", content: product.image }] : []),
      ],
    };
  },
  component: ProductPage,
  notFoundComponent: ProductNotFound,
  errorComponent: ProductError,
});

function ProductNotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Erro 404</p>
      <h1 className="mt-3 font-display text-5xl font-normal sm:text-7xl">PRODUTO NÃO ENCONTRADO</h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">Este item não está disponível neste endereço, mas há muitas outras escolhas no catálogo.</p>
      <Link to="/produtos" search={{}} className="mt-7 inline-flex h-12 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground">Ver catálogo</Link>
    </main>
  );
}

function ProductError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
      <h1 className="font-display text-5xl font-normal">NÃO FOI POSSÍVEL ABRIR O PRODUTO</h1>
      <p className="mt-4 text-sm text-muted-foreground">Volte ao catálogo e tente abrir o item novamente.</p>
      <Link to="/produtos" search={{}} className="mt-7 inline-flex h-12 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground">Voltar ao catálogo</Link>
    </main>
  );
}
