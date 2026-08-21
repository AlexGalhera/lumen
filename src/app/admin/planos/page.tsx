import { prisma } from "@/lib/prisma";
import { upsertPlan } from "@/actions/admin";
import { formatBRL } from "@/lib/utils";

export const metadata = { title: "Planos" };

export default async function PlanosAdmin() {
  const plans = await prisma.plan.findMany({ orderBy: { priceCents: "asc" } });

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-semibold tracking-tight">Planos</h1>
      <ul className="mt-8 space-y-4">
        {plans.map((p) => (
          <li key={p.id} className="rounded-xl border border-white/10 bg-lumen-card p-5">
            <form action={upsertPlan} className="grid gap-3 sm:grid-cols-2">
              <input type="hidden" name="id" value={p.id} />
              <label className="text-sm">
                Nome
                <input name="name" defaultValue={p.name} className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2" />
              </label>
              <label className="text-sm">
                Preço (R$)
                <input
                  name="price"
                  type="number"
                  step="0.01"
                  defaultValue={(p.priceCents / 100).toFixed(2)}
                  className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2"
                />
              </label>
              <label className="text-sm sm:col-span-2">
                Descrição
                <textarea name="description" defaultValue={p.description} rows={2} className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2" />
              </label>
              <label className="text-sm">
                Intervalo
                <select name="interval" defaultValue={p.interval} className="mt-1 w-full rounded-md border border-white/10 bg-black px-3 py-2">
                  <option value="month">Mensal</option>
                  <option value="year">Anual</option>
                </select>
              </label>
              <label className="flex items-center gap-2 self-end text-sm">
                <input type="checkbox" name="active" defaultChecked={p.active} />
                Ativo · {formatBRL(p.priceCents)}
              </label>
              <button className="rounded bg-white/10 px-4 py-2 text-sm hover:bg-white/15">Salvar</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
