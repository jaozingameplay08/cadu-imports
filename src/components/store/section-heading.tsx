import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  category,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  category?: string;
  inverted?: boolean;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-5 border-b border-border pb-5">
      <div className="min-w-0">
        <p className={`mb-2 text-[10px] font-bold uppercase tracking-[0.24em] ${inverted ? "text-hero-muted" : "text-muted-foreground"}`}>
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl font-normal leading-none sm:text-5xl">{title}</h2>
      </div>
      {category ? (
        <Link
          to="/produtos"
          search={{ categoria: category }}
          className="hidden shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider hover:underline sm:inline-flex"
        >
          Ver todos <ArrowRight className="h-4 w-4" />
        </Link>
      ) : null}
    </div>
  );
}
