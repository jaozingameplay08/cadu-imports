import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/cadu-imports-logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="Cadu Imports — página inicial" className={cn("inline-flex items-center", className)}>
      <img src={logoAsset.url} alt="Cadu Imports" width={64} height={64} className="h-14 w-14 rounded-sm object-cover" />
    </Link>
  );
}
