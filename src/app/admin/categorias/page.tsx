import { prisma } from "@/lib/prisma";
import { deleteCategory, upsertCategory } from "@/actions/admin";

export const metadata = { title: "Categorias" };

export default async function CategoriasPage() {
  const cats = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { courses: true } } },
  });

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-semibold tracking-tight">Categorias</h1>
      <form action={upsertCategory} className="mt-8 flex flex-wrap items-end gap-3 rounded-xl border border-white/10 bg-lumen-card p-4">
        <label className="text-sm">
          Nome
          <input name="name" required className="mt-1 block rounded-md border border-white/10 bg-white/5 px-3 py-2" />
        </label>
        <label className="text-sm">
          Ordem
          <input name="sortOrder" type="number" defaultValue={cats.length} className="mt-1 block w-24 rounded-md border border-white/10 bg-white/5 px-3 py-2" />
        </label>
        <button className="rounded bg-lumen-red px-4 py-2 text-sm font-semibold">Adicionar</button>
      </form>

      <ul className="mt-6 space-y-3">
        {cats.map((c) => (
          <li key={c.id} className="flex flex-wrap items-end gap-3 rounded-xl border border-white/10 bg-lumen-card p-4">
            <form action={upsertCategory} className="flex flex-wrap items-end gap-3">
              <input type="hidden" name="id" value={c.id} />
              <label className="text-sm">
                Nome
                <input name="name" defaultValue={c.name} className="mt-1 block rounded-md border border-white/10 bg-white/5 px-3 py-2" />
              </label>
              <label className="text-sm">
                Ordem
                <input name="sortOrder" type="number" defaultValue={c.sortOrder} className="mt-1 block w-24 rounded-md border border-white/10 bg-white/5 px-3 py-2" />
              </label>
              <button className="rounded bg-white/10 px-3 py-2 text-sm">Salvar</button>
            </form>
            <p className="mb-2 text-xs text-zinc-500">{c._count.courses} cursos</p>
            <form action={deleteCategory}>
              <input type="hidden" name="id" value={c.id} />
              <button className="mb-2 text-sm text-zinc-500 hover:text-red-400">Excluir</button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
