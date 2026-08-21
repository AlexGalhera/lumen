import Link from "next/link";
import { Logo } from "@/components/logo";

const links = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/cursos", label: "Cursos" },
  { href: "/admin/categorias", label: "Categorias" },
  { href: "/admin/alunos", label: "Alunos" },
  { href: "/admin/planos", label: "Planos" },
];

export function AdminNav() {
  return (
    <aside className="flex w-full shrink-0 flex-col border-b border-white/10 bg-black/40 md:w-56 md:border-b-0 md:border-r">
      <div className="flex h-16 items-center px-5">
        <Logo href="/browse" />
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:px-3">
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-zinc-300 hover:bg-white/5 hover:text-white"
          >
            {l.label}
          </Link>
        ))}
        <Link
          href="/browse"
          className="whitespace-nowrap rounded-md px-3 py-2 text-sm text-zinc-500 hover:text-white"
        >
          ← Voltar ao app
        </Link>
      </nav>
    </aside>
  );
}
