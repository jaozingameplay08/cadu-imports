import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, MapPin } from "lucide-react";
import { Logo } from "./logo";
import { buildWhatsAppUrl, INSTAGRAM_HANDLE, INSTAGRAM_URL, STORE_ADDRESS, STORE_MAP_URL, WHATSAPP_DISPLAY } from "@/lib/store-info";
import { WhatsAppIcon } from "./whatsapp-icon";

const categories = [
  { label: "Tênis", value: "tenis" },
  { label: "Camisetas", value: "camisetas" },
  { label: "Blusas de frio", value: "blusas" },
  { label: "Shorts", value: "shorts" },
  { label: "Calças", value: "calcas" },
  { label: "Camisas de times", value: "camisas-times" },
  { label: "Acessórios", value: "acessorios" },
  { label: "Cintos", value: "cintos" },
  { label: "Bags", value: "bags" },
  { label: "Futebol", value: "futebol" },
];

export function Footer() {
  return (
    <footer className="bg-hero text-hero-foreground">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-12 lg:py-20">
        <div>
          <Logo className="items-start" />
          <p className="mt-6 max-w-xs text-sm leading-6 text-hero-muted">
            Estilo para todos os momentos. Tênis, roupas, acessórios e futebol em um só lugar.
          </p>
          <Link
            to="/produtos"
            search={{}}
            className="mt-6 inline-flex items-center gap-2 border-b border-hero-foreground pb-1 text-xs font-bold uppercase tracking-wider"
          >
            Explorar catálogo <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">Categorias</h3>
          <nav className="mt-5 flex flex-col gap-3" aria-label="Categorias no rodapé">
            {categories.map((category) => (
              <Link
                key={category.value}
                to="/produtos"
                search={{ categoria: category.value }}
                className="text-sm text-hero-muted transition hover:text-hero-foreground"
              >
                {category.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">Ajuda</h3>
          <nav className="mt-5 flex flex-col gap-3" aria-label="Ajuda no rodapé">
            <Link to="/sobre" className="text-sm text-hero-muted transition hover:text-hero-foreground">Sobre a loja</Link>
            <Link to="/contato" className="text-sm text-hero-muted transition hover:text-hero-foreground">Fale com a gente</Link>
            <Link to="/trocas" className="text-sm text-hero-muted transition hover:text-hero-foreground">Trocas e devoluções</Link>
            <Link to="/carrinho" className="text-sm text-hero-muted transition hover:text-hero-foreground">Meu carrinho</Link>
          </nav>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em]">Atendimento</h3>
          <div className="mt-5 space-y-4 text-sm text-hero-muted">
            <a href={buildWhatsAppUrl("Olá! Quero falar com a Cadu Imports.")} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-hero-foreground"><WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0" />WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={STORE_MAP_URL} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-hero-foreground"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{STORE_ADDRESS}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-start gap-3 hover:text-hero-foreground"><Instagram className="mt-0.5 h-4 w-4 shrink-0" />{INSTAGRAM_HANDLE} — siga nossa loja</a>
          </div>
        </div>
      </div>
      <div className="border-t border-hero-border">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[10px] uppercase tracking-wider text-hero-muted sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <span>© {new Date().getFullYear()} Cadu Imports. Todos os direitos reservados.</span>
          <span>Feito para quem vive o próprio estilo.</span>
        </div>
      </div>
    </footer>
  );
}
