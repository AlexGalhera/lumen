import Link from "next/link";
import { FileText, Headphones, Lock, Play } from "lucide-react";
import type { Lesson } from "@prisma/client";
import { formatDuration, lessonKindLabel } from "@/lib/utils";

export function LessonList({
  lessons,
  canWatch,
  courseSlug,
}: {
  lessons: Lesson[];
  canWatch: boolean;
  courseSlug: string;
}) {
  return (
    <ol className="divide-y divide-white/5 overflow-hidden rounded-xl border border-white/10 bg-lumen-card">
      {lessons.map((lesson, i) => {
        const Icon =
          lesson.kind === "PDF" ? FileText : lesson.kind === "AUDIO" ? Headphones : Play;
        const inner = (
          <div className="flex items-start gap-4 px-4 py-4 sm:px-5">
            <span className="mt-0.5 w-6 shrink-0 text-sm tabular-nums text-zinc-500">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 text-white">
              {canWatch ? <Icon className="h-4 w-4" /> : <Lock className="h-4 w-4 text-zinc-400" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-medium">{lesson.title}</p>
              <p className="mt-0.5 line-clamp-2 text-sm text-zinc-400">{lesson.description}</p>
              <p className="mt-1 text-xs uppercase tracking-wide text-zinc-500">
                {lessonKindLabel(lesson.kind)}
                {lesson.durationSeconds
                  ? ` · ${formatDuration(lesson.durationSeconds)}`
                  : ""}
              </p>
            </div>
          </div>
        );

        if (!canWatch) {
          return (
            <li key={lesson.id} className="opacity-70">
              {inner}
            </li>
          );
        }

        return (
          <li key={lesson.id}>
            <Link href={`/assistir/${lesson.id}`} className="block hover:bg-white/5">
              {inner}
            </Link>
          </li>
        );
      })}
      {!lessons.length && (
        <li className="px-5 py-8 text-center text-sm text-zinc-500">
          Nenhuma aula publicada neste curso.
        </li>
      )}
    </ol>
  );
}
