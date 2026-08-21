import Link from "next/link";
import { auth } from "@/auth";
import { getActiveSubscription } from "@/lib/subscription";
import { AppHeader } from "@/components/header";
import { formatBRL, formatDate } from "@/lib/utils";
import { cancelSubscription } from "@/actions/subscription";
import { prisma } from "@/lib/prisma";
import { ProfileForms } from "./profile-forms";

export const metadata = { title: "Conta" };

export default async function ContaPage({
  searchParams,
}: {
  searchParams: Promise<{ sucesso?: string; cancelado?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;
  const user = await prisma.user.findUnique({ where: { id: session!.user.id } });
  const sub = await getActiveSubscription(session!.user.id);

  return (
    <div className="min-h-screen">
      <AppHeader />
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Minha conta</h1>
        {params.sucesso && (
          <p className="mt-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            Assinatura ativada. Bom estudo.
          </p>
        )}
        {params.cancelado && (
          <p className="mt-4 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm">
            Assinatura cancelada. Você ainda pode voltar quando quiser.
          </p>
        )}

        <section className="mt-8 rounded-2xl border border-white/10 bg-lumen-card p-6">
          <p className="text-xs uppercase tracking-wide text-zinc-500">Perfil</p>
          <p className="mt-2 text-sm text-zinc-400">{session!.user.email}</p>
          <ProfileForms name={user?.name ?? session!.user.name ?? ""} />
        </section>

        <section className="mt-6 rounded-2xl border border-white/10 bg-lumen-card p-6">
          <p className="text-xs uppercase tracking-wide text-zinc-500">Assinatura</p>
          {session!.user.role === "ADMIN" ? (
            <p className="mt-3 text-sm text-zinc-300">
              Administradores têm acesso completo sem assinatura.
            </p>
          ) : sub?.valid ? (
            <>
              <p className="mt-3 text-lg font-medium">{sub.plan.name}</p>
              <p className="text-sm text-zinc-400">
                {formatBRL(sub.plan.priceCents)} / {sub.plan.interval === "year" ? "ano" : "mês"}
              </p>
              <p className="mt-1 text-sm text-zinc-500">
                Renova em {formatDate(sub.currentPeriodEnd)}
              </p>
              <div className="mt-5 flex gap-3">
                <Link
                  href="/assinatura"
                  className="rounded bg-white/10 px-4 py-2 text-sm hover:bg-white/15"
                >
                  Trocar plano
                </Link>
                <form action={cancelSubscription}>
                  <button className="rounded px-4 py-2 text-sm text-zinc-400 hover:text-white">
                    Cancelar
                  </button>
                </form>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 text-sm text-zinc-300">Nenhuma assinatura ativa.</p>
              <Link
                href="/assinatura"
                className="mt-4 inline-block rounded bg-lumen-red px-4 py-2 text-sm font-semibold hover:bg-lumen-red-hover"
              >
                Assinar agora
              </Link>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
