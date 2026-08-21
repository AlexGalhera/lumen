import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { getActiveSubscription } from "@/lib/subscription";
import { AppHeader } from "@/components/header";
import { formatBRL } from "@/lib/utils";
import { SubscribeButton } from "./ui";

export const metadata = { title: "Assinatura" };

export default async function AssinaturaPage({
  searchParams,
}: {
  searchParams: Promise<{ plano?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;
  const [plans, sub] = await Promise.all([
    prisma.plan.findMany({ where: { active: true }, orderBy: { priceCents: "asc" } }),
    getActiveSubscription(session!.user.id),
  ]);
  const demo = !process.env.STRIPE_SECRET_KEY;

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Assinar a Lumen</h1>
        <p className="mt-2 text-zinc-400">
          {demo
            ? "Modo demonstração: a assinatura é ativada na hora, sem cobrança."
            : "Pagamento seguro via Stripe Checkout."}
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {plans.map((plan) => {
            const current = sub?.valid && sub.planId === plan.id;
            const highlight = params.plano === plan.slug || plan.interval === "year";
            return (
              <article
                key={plan.id}
                className={`rounded-2xl border p-6 ${
                  highlight
                    ? "border-lumen-red/50 bg-lumen-red/10"
                    : "border-white/10 bg-lumen-card"
                }`}
              >
                <h2 className="text-xl font-semibold">{plan.name}</h2>
                <p className="mt-1 text-sm text-zinc-400">{plan.description}</p>
                <p className="mt-4 text-3xl font-semibold">
                  {formatBRL(plan.priceCents)}
                  <span className="text-sm font-normal text-zinc-400">
                    /{plan.interval === "year" ? "ano" : "mês"}
                  </span>
                </p>
                {current ? (
                  <p className="mt-6 text-sm text-emerald-300">Plano atual</p>
                ) : (
                  <SubscribeButton planId={plan.id} demo={demo} />
                )}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}
