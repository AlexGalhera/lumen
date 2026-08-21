import { prisma } from "@/lib/prisma";

export const metadata = { title: "Admin" };

export default async function AdminHome() {
  const [users, courses, lessons, activeSubs] = await Promise.all([
    prisma.user.count(),
    prisma.course.count(),
    prisma.lesson.count(),
    prisma.subscription.count({ where: { status: "active" } }),
  ]);

  const cards = [
    { label: "Alunos e admins", value: users },
    { label: "Cursos", value: courses },
    { label: "Aulas", value: lessons },
    { label: "Assinaturas ativas", value: activeSubs },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Painel</h1>
      <p className="mt-1 text-sm text-zinc-400">Visão rápida da Lumen.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-white/10 bg-lumen-card p-5">
            <p className="text-sm text-zinc-400">{c.label}</p>
            <p className="mt-2 text-3xl font-semibold">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
