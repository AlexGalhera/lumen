import { prisma } from "@/lib/prisma";
import { CourseForm } from "../course-form";

export const metadata = { title: "Novo curso" };

export default async function NovoCurso() {
  const categories = await prisma.category.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight">Novo curso</h1>
      <CourseForm categories={categories} />
    </div>
  );
}
