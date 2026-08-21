import type { Category, Course } from "@prisma/client";
import { upsertCourse } from "@/actions/admin";
import { UploadField } from "@/components/upload-field";

export function CourseForm({
  categories,
  course,
}: {
  categories: Category[];
  course?: Course;
}) {
  return (
    <form action={upsertCourse} className="mt-8 space-y-4">
      {course && <input type="hidden" name="id" value={course.id} />}
      <label className="block text-sm">
        <span className="text-zinc-300">Título</span>
        <input
          name="title"
          required
          defaultValue={course?.title}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none ring-lumen-red focus:ring-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-300">Sinopse</span>
        <textarea
          name="synopsis"
          rows={4}
          defaultValue={course?.synopsis}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none ring-lumen-red focus:ring-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-300">Categoria</span>
        <select
          name="categoryId"
          defaultValue={course?.categoryId}
          className="mt-1 w-full rounded-md border border-white/10 bg-lumen-card px-3 py-2"
        >
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>
      <UploadField
        name="thumbnailUrl"
        defaultValue={course?.thumbnailUrl}
        accept="image/*"
        label="Capa (pôster 2:3)"
      />
      <UploadField
        name="backdropUrl"
        defaultValue={course?.backdropUrl}
        accept="image/*"
        label="Imagem de fundo"
      />
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={course?.published ?? true} />
        Publicado
      </label>
      <button className="rounded bg-lumen-red px-5 py-2.5 text-sm font-semibold hover:bg-lumen-red-hover">
        Salvar
      </button>
    </form>
  );
}
