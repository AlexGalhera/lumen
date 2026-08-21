import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo href="/" className="opacity-80" />
        <p>© {new Date().getFullYear()} Lumen. Cursos para quem leva o ofício a sério.</p>
      </div>
    </footer>
  );
}
