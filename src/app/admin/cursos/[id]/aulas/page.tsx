import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { deleteLesson, upsertLesson } from "@/actions/admin";
import { UploadField } from "@/components/upload-field";
import { lessonKindLabel } from "@/lib/utils";
import type { Lesson } from "@prisma/client";

export default async function AulasPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: { lessons: { orderBy: { sortOrder: "asc" } } },
  });
  if (!course) notFound();

  return (
    <div className="max-w-4xl">
      <Link href="/admin/cursos" className="text-sm text-zinc-400 hover:text-white">
        ← Cursos
      </Link>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{course.title}</h1>
      <p className="text-sm text-zinc-400">Aulas deste curso</p>

      <div className="mt-8 space-y-3">
        {course.lessons.map((lesson) => (
          <LessonEditor key={lesson.id} lesson={lesson} courseId={course.id} />
        ))}
        {!course.lessons.length && (
          <p className="text-sm text-zinc-500">Nenhuma aula ainda. Adicione a primeira abaixo.</p>
        )}
      </div>

      <h2 className="mt-12 text-xl font-semibold">Nova aula</h2>
      <LessonEditor courseId={course.id} nextOrder={course.lessons.length} />
    </div>
  );
}

function LessonEditor({
  lesson,
  courseId,
  nextOrder = 0,
}: {
  lesson?: Lesson;
  courseId: string;
  nextOrder?: number;
}) {
  return (
    <form
      action={upsertLesson}
      className="grid gap-3 rounded-xl border border-white/10 bg-lumen-card p-4 md:grid-cols-2"
    >
      {lesson && <input type="hidden" name="id" value={lesson.id} />}
      <input type="hidden" name="courseId" value={courseId} />
      <label className="block text-sm md:col-span-2">
        <span className="text-zinc-400">Título</span>
        <input
          name="title"
          required
          defaultValue={lesson?.title}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2"
        />
      </label>
      <label className="block text-sm md:col-span-2">
        <span className="text-zinc-400">Descrição</span>
        <textarea
          name="description"
          rows={2}
          defaultValue={lesson?.description}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-400">Tipo</span>
        <select
          name="kind"
          defaultValue={lesson?.kind ?? "VIDEO"}
          className="mt-1 w-full rounded-md border border-white/10 bg-black px-3 py-2"
        >
          <option value="VIDEO">Vídeo</option>
          <option value="AUDIO">Áudio</option>
          <option value="PDF">PDF</option>
        </select>
      </label>
      <label className="block text-sm">
        <span className="text-zinc-400">Ordem</span>
        <input
          name="sortOrder"
          type="number"
          defaultValue={lesson?.sortOrder ?? nextOrder}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-400">Duração (segundos)</span>
        <input
          name="durationSeconds"
          type="number"
          defaultValue={lesson?.durationSeconds ?? ""}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2"
        />
      </label>
      <label className="flex items-center gap-2 self-end text-sm">
        <input type="checkbox" name="published" defaultChecked={lesson?.published ?? true} />
        Publicada
      </label>
      <div className="md:col-span-2">
        <UploadField
          name="fileUrl"
          defaultValue={lesson?.fileUrl}
          accept="video/mp4,video/webm,audio/mpeg,audio/mp4,audio/wav,audio/x-m4a,application/pdf"
          label="Arquivo ou URL"
        />
      </div>
      <div className="flex gap-3 md:col-span-2">
        <button className="rounded bg-white/10 px-4 py-2 text-sm hover:bg-white/15">
          {lesson ? "Salvar aula" : "Adicionar aula"}
        </button>
        {lesson && (
          <button
            formAction={deleteLesson}
            className="text-sm text-zinc-500 hover:text-red-400"
          >
            Excluir
          </button>
        )}
      </div>
    </form>
  );
}
