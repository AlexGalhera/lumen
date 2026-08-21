import Link from "next/link";
import { Users } from "lucide-react";

export function CommunityCard() {
  return (
    <section className="relative">
      <h2 className="mb-3 px-4 text-lg font-semibold tracking-tight sm:px-6 md:text-xl">
        Comunidade
      </h2>
      <div className="px-4 pb-6 sm:px-6">
        <Link
          href="/comunidade"
          className="group relative block overflow-hidden rounded-lg ring-1 ring-white/10"
        >
          <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-[#3a1518] via-[#1a0c10] to-black">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(229,9,20,0.35),transparent_55%)]" />
            <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6">
              <span className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                <Users className="h-5 w-5" />
              </span>
              <p className="text-xl font-semibold tracking-tight sm:text-2xl">
                Comunidade LUMEN
              </p>
              <p className="mt-1 max-w-md text-xs text-zinc-300 sm:text-sm">
                Mural, oração, testemunhos e dúvidas. Entre e participe.
              </p>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
