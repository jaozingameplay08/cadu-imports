import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/components/store/cart-context";
import { Header } from "@/components/store/header";
import { Footer } from "@/components/store/footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <main className="flex min-h-[65vh] items-center justify-center px-5 py-16 text-center">
      <div className="max-w-lg">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Erro 404</p>
        <h1 className="mt-3 font-display text-6xl font-normal sm:text-8xl">PÁGINA NÃO ENCONTRADA</h1>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">O endereço não existe ou foi movido. Volte ao catálogo para continuar explorando.</p>
        <Link to="/" className="mt-7 inline-flex h-12 items-center bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground">Voltar ao início</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-[65vh] items-center justify-center px-5 py-16 text-center">
      <div className="max-w-lg">
        <h1 className="font-display text-5xl font-normal sm:text-7xl">ALGO NÃO SAIU COMO ESPERADO</h1>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">Tente carregar a página novamente ou volte para o início.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button onClick={() => { void router.invalidate(); reset(); }} className="h-12 bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground">Tentar novamente</button>
          <Link to="/" className="inline-flex h-12 items-center border border-foreground px-6 text-xs font-bold uppercase tracking-wider">Voltar ao início</Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Cadu Imports | Store & Style" },
      { name: "description", content: "Tênis, roupas, acessórios e futebol para o seu estilo." },
      { name: "author", content: "Cadu Imports" },
      { property: "og:title", content: "Cadu Imports | Store & Style" },
      { property: "og:description", content: "Tênis, roupas, acessórios e futebol para o seu estilo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function ScrollToTop() {
  const href = useRouterState({ select: (state) => state.location.href });
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [href]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <ScrollToTop />
        <Header />
        <Outlet />
        <Footer />
        <Toaster position="bottom-right" />
      </CartProvider>
    </QueryClientProvider>
  );
}
