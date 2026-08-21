import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CourseForm } from "../course-form";

export default async function EditCurso({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [course, categories] = await Promise.all([
    prisma.course.findUnique({ where: { id } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);
  if (!course) notFound();
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight">Editar curso</h1>
      <CourseForm categories={categories} course={course} />
    </div>
  );
}
