import { Link } from "@tanstack/react-router";
import { ArrowRight, Instagram, MapPin, MessageCircle, PackageCheck, Search, ShoppingBag } from "lucide-react";
import { buildWhatsAppUrl, INSTAGRAM_HANDLE, INSTAGRAM_URL, STORE_ADDRESS, STORE_MAP_URL, WHATSAPP_DISPLAY } from "@/lib/store-info";
import { WhatsAppIcon } from "./whatsapp-icon";

export function ContactPage() {
  return (
    <main>
      <section className="bg-hero text-hero-foreground">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-hero-muted">Cadu Imports / Atendimento</p>
          <h1 className="mt-3 font-display text-6xl font-normal sm:text-8xl">FALE COM<br />A GENTE.</h1>
          <p className="mt-6 max-w-lg text-sm leading-6 text-hero-muted">Tire dúvidas sobre modelos e tamanhos. Todos os pedidos são finalizados pelo nosso WhatsApp.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={buildWhatsAppUrl("Olá! Quero falar com a Cadu Imports.")} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 bg-hero-foreground px-5 py-3 text-xs font-bold uppercase tracking-wider text-hero"><WhatsAppIcon className="h-5 w-5" /> WhatsApp {WHATSAPP_DISPLAY}</a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 border border-hero-border px-5 py-3 text-xs font-bold uppercase tracking-wider"><Instagram className="h-5 w-5" /> {INSTAGRAM_HANDLE}</a>
          </div>
          <a href={STORE_MAP_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-start gap-2 text-sm leading-6 text-hero-muted hover:text-hero-foreground"><MapPin className="mt-1 h-4 w-4 shrink-0" /> Loja física: {STORE_ADDRESS}</a>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:py-20">
        <div>
          <h2 className="font-display text-4xl font-normal">COMO FAZER SEU PEDIDO</h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Você revisa tudo antes de falar com o atendimento. Nenhuma cobrança acontece dentro do site.</p>
          <Link to="/produtos" search={{}} className="mt-6 inline-flex h-12 items-center gap-3 bg-primary px-6 text-xs font-bold uppercase tracking-wider text-primary-foreground">Ir ao catálogo <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="border p-5"><Search className="h-6 w-6" /><span className="mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground">PASSO 01</span><h3 className="mt-2 font-semibold">Escolha os produtos</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Use a busca e os filtros para encontrar seu modelo.</p></div>
          <div className="border p-5"><ShoppingBag className="h-6 w-6" /><span className="mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground">PASSO 02</span><h3 className="mt-2 font-semibold">Monte o carrinho</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Selecione tamanhos e quantidades de cada item.</p></div>
          <div className="border p-5"><WhatsAppIcon className="h-6 w-6" /><span className="mt-6 block text-[10px] font-bold tracking-wider text-muted-foreground">PASSO 03</span><h3 className="mt-2 font-semibold">Finalize pelo WhatsApp</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Abra a conversa com o resumo preenchido e envie para confirmar estoque, entrega e pagamento.</p></div>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-12 lg:pb-24">
        <div><h2 className="font-display text-4xl font-normal">DÚVIDAS FREQUENTES</h2><MessageCircle className="mt-6 h-8 w-8 text-muted-foreground" /></div>
        <div className="divide-y border-y">
          <details className="py-5"><summary className="cursor-pointer text-sm font-semibold">Como confirmar se meu tamanho está disponível?</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">Adicione a numeração desejada ao carrinho e envie o resumo para consulta. A disponibilidade será confirmada antes do pagamento.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-sm font-semibold">Vocês enviam para minha cidade?</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">O catálogo do fornecedor atende envios para todo o Brasil. Prazo e valor do frete são calculados no atendimento.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-sm font-semibold">O site já cobra o pedido?</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">Não. O site organiza seu pedido; pagamento e entrega são combinados com a loja.</p></details>
          <details className="py-5"><summary className="cursor-pointer text-sm font-semibold">Onde vejo as orientações de troca?</summary><p className="mt-3 text-sm leading-6 text-muted-foreground">Acesse a página de trocas e devoluções para preparar sua solicitação.</p><Link to="/trocas" className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider hover:underline"><PackageCheck className="h-4 w-4" /> Ver orientações</Link></details>
        </div>
      </section>
    </main>
  );
}

export function ReturnsPage() {
  return (
    <main>
      <section className="border-b bg-muted/60">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Ajuda / Pós-venda</p>
          <h1 className="mt-3 font-display text-5xl font-normal sm:text-7xl">TROCAS E DEVOLUÇÕES</h1>
          <p className="mt-5 max-w-2xl text-sm leading-6 text-muted-foreground">Consulte as condições com o atendimento antes de enviar qualquer produto. As instruções abaixo ajudam a agilizar a análise da solicitação.</p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1100px] gap-5 px-5 py-14 sm:px-8 md:grid-cols-3 lg:py-20">
        <article className="border p-6"><span className="font-display text-5xl text-muted-foreground">01</span><h2 className="mt-5 text-lg font-semibold">Informe o pedido</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Tenha em mãos os produtos, tamanhos e dados usados no fechamento da compra.</p></article>
        <article className="border p-6"><span className="font-display text-5xl text-muted-foreground">02</span><h2 className="mt-5 text-lg font-semibold">Preserve o produto</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Mantenha embalagem, etiquetas e acessórios. Evite sinais de uso enquanto a solicitação é avaliada.</p></article>
        <article className="border p-6"><span className="font-display text-5xl text-muted-foreground">03</span><h2 className="mt-5 text-lg font-semibold">Aguarde a orientação</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">O atendimento informará as condições, o prazo e o procedimento antes de qualquer envio.</p></article>
      </section>
      <section className="mx-auto max-w-[1100px] px-5 pb-16 sm:px-8 lg:pb-24">
        <div className="bg-hero p-7 text-hero-foreground sm:p-10"><h2 className="font-display text-4xl font-normal">PRECISA DE ATENDIMENTO?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-hero-muted">Fale com a Cadu Imports pelo WhatsApp para solicitar atendimento sobre troca ou devolução.</p><a href={buildWhatsAppUrl("Olá! Preciso de atendimento sobre troca ou devolução.")} target="_blank" rel="noreferrer" className="mt-6 inline-flex h-12 items-center gap-3 bg-hero-foreground px-6 text-xs font-bold uppercase tracking-wider text-hero">Falar pelo WhatsApp <WhatsAppIcon className="h-5 w-5" /></a></div>
      </section>
    </main>
  );
}
