import Link from "next/link";
import { redirect } from "next/navigation";
import { Play, BookOpen, Headphones, Shield } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PublicHeader } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlanCards } from "@/components/plan-cards";

export default async function LandingPage() {
  const session = await auth();
  if (session?.user) redirect("/browse");

  const [plans, featured, count] = await Promise.all([
    prisma.plan.findMany({ where: { active: true }, orderBy: { priceCents: "asc" } }),
    prisma.course.findFirst({
      where: { published: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.course.count({ where: { published: true } }),
  ]);

  const backdrop = featured?.backdropUrl ?? "https://picsum.photos/seed/lumen-hero/1600/900";

  return (
    <div className="min-h-screen">
      <PublicHeader />
      <section className="relative min-h-[92vh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="hero-mask absolute inset-0" />
        <div className="relative mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-4 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-lumen-red">
            Área de membros
          </p>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            Cursos que iluminam
            <br />a sua carreira.
          </h1>
          <p className="mt-6 max-w-xl text-base text-zinc-200 sm:text-lg">
            Vídeo, áudio e apostilas num só lugar. Assista no seu ritmo,
            com a cara de um streaming — feito para quem estuda de verdade.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/cadastro"
              className="rounded bg-lumen-red px-6 py-3 text-sm font-semibold hover:bg-lumen-red-hover"
            >
              Começar agora
            </Link>
            <Link
              href="/planos"
              className="rounded bg-white/10 px-6 py-3 text-sm font-semibold ring-1 ring-white/15 hover:bg-white/20"
            >
              Ver planos
            </Link>
          </div>
          <p className="mt-6 text-sm text-zinc-400">{count} cursos no catálogo</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Play,
              title: "Vídeo com cara de cinema",
              text: "Aulas longas e curtas, player nativo e progresso salvo automaticamente.",
            },
            {
              icon: Headphones,
              title: "Áudio para o caminho",
              text: "Escute no trânsito ou na caminhada. O mesmo conteúdo, outro formato.",
            },
            {
              icon: BookOpen,
              title: "Apostilas em PDF",
              text: "Material para imprimir, anotar e voltar depois — sem sumir no drive.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-lumen-card p-6"
            >
              <item.icon className="h-6 w-6 text-lumen-red" />
              <h2 className="mt-4 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-24 sm:px-6">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Escolha o seu plano</h2>
            <p className="mt-2 text-zinc-400">Acesso completo. Sem anúncio. Sem surpresa.</p>
          </div>
          <Shield className="hidden h-8 w-8 text-zinc-600 sm:block" />
        </div>
        <PlanCards plans={plans} ctaHref="/cadastro" ctaLabel="Assinar agora" />
      </section>
      <Footer />
    </div>
  );
}
