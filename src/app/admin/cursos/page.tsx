import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteCourse } from "@/actions/admin";

export const metadata = { title: "Cursos" };

export default async function AdminCursos() {
  const courses = await prisma.course.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true, _count: { select: { lessons: true } } },
  });

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Cursos</h1>
        <Link
          href="/admin/cursos/novo"
          className="rounded bg-lumen-red px-4 py-2 text-sm font-semibold hover:bg-lumen-red-hover"
        >
          Novo curso
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/5 text-zinc-400">
            <tr>
              <th className="px-4 py-3 font-medium">Título</th>
              <th className="px-4 py-3 font-medium">Categoria</th>
              <th className="px-4 py-3 font-medium">Aulas</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {courses.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3">{c.title}</td>
                <td className="px-4 py-3 text-zinc-400">{c.category.name}</td>
                <td className="px-4 py-3">{c._count.lessons}</td>
                <td className="px-4 py-3">{c.published ? "Publicado" : "Rascunho"}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/admin/cursos/${c.id}`} className="mr-3 text-zinc-300 hover:text-white">
                    Editar
                  </Link>
                  <Link href={`/admin/cursos/${c.id}/aulas`} className="mr-3 text-zinc-300 hover:text-white">
                    Aulas
                  </Link>
                  <form action={deleteCourse} className="inline">
                    <input type="hidden" name="id" value={c.id} />
                    <button className="text-zinc-500 hover:text-red-400">Excluir</button>
                  </form>
                </td>
              </tr>
            ))}
            {!courses.length && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-zinc-500">
                  Nenhum curso ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
