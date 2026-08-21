import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { AppHeader, PublicHeader } from "@/components/header";
import { Footer } from "@/components/footer";
import { PlanCards } from "@/components/plan-cards";

export const metadata = { title: "Planos" };

export default async function PlanosPage() {
  const session = await auth();
  const plans = await prisma.plan.findMany({
    where: { active: true },
    orderBy: { priceCents: "asc" },
  });
  const href = session ? "/assinatura" : "/cadastro";

  return (
    <div className="min-h-screen">
      {session ? <AppHeader /> : <PublicHeader />}
      <main className={`mx-auto max-w-4xl px-4 pb-24 sm:px-6 ${session ? "pt-12" : "pt-28"}`}>
        <h1 className="text-4xl font-semibold tracking-tight">Planos Lumen</h1>
        <p className="mt-3 max-w-xl text-zinc-400">
          Um preço, o catálogo inteiro. Sem trilha bloqueada, sem upsell no meio da aula.
        </p>
        <div className="mt-10">
          <PlanCards plans={plans} ctaHref={href} ctaLabel="Assinar agora" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
