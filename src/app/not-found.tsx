import Link from "next/link";
import { Logo } from "@/components/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4">
      <div className="text-center">
        <Logo />
        <h1 className="mt-8 text-3xl font-semibold">Essa página não existe.</h1>
        <p className="mt-2 text-zinc-400">O título saiu do catálogo ou o endereço está errado.</p>
        <Link href="/browse" className="mt-6 inline-block text-sm text-white underline">
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
