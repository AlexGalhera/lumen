import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Alunos" };

export default async function AlunosPage() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      subscriptions: { orderBy: { createdAt: "desc" }, take: 1, include: { plan: true } },
    },
  });

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Alunos</h1>
      <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-medium">Nome</th>
              <th className="px-4 py-3 font-medium">E-mail</th>
              <th className="px-4 py-3 font-medium">Papel</th>
              <th className="px-4 py-3 font-medium">Assinatura</th>
              <th className="px-4 py-3 font-medium">Desde</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((u) => {
              const sub = u.subscriptions[0];
              const valid =
                sub &&
                (sub.status === "active" || sub.status === "trialing") &&
                sub.currentPeriodEnd.getTime() > Date.now();
              return (
                <tr key={u.id}>
                  <td className="px-4 py-3">{u.name}</td>
                  <td className="px-4 py-3 text-zinc-400">{u.email}</td>
                  <td className="px-4 py-3">{u.role === "ADMIN" ? "Admin" : "Aluno"}</td>
                  <td className="px-4 py-3">
                    {u.role === "ADMIN"
                      ? "Acesso total"
                      : valid
                        ? `${sub.plan.name} · até ${formatDate(sub.currentPeriodEnd)}`
                        : sub
                          ? sub.status
                          : "Sem plano"}
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{formatDate(u.createdAt)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
