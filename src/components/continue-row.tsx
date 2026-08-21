import Link from "next/link";
import type { Course, Lesson, Progress } from "@prisma/client";

type Item = Progress & { lesson: Lesson & { course: Course } };

export function ContinueRow({ items }: { items: Item[] }) {
  if (!items.length) return null;
  return (
    <section className="relative">
      <h2 className="mb-3 px-4 text-lg font-semibold tracking-tight sm:px-6 md:text-xl">
        Continuar assistindo
      </h2>
      <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 pb-4 sm:gap-4 sm:px-6">
        {items.map((item) => {
          const duration = item.lesson.durationSeconds ?? 0;
          const pct =
            duration > 0
              ? Math.min(100, Math.round((item.positionSeconds / duration) * 100))
              : item.completed
                ? 100
                : 20;
          return (
            <Link
              key={item.id}
              href={`/assistir/${item.lessonId}`}
              className="group w-[240px] shrink-0 sm:w-[280px]"
            >
              <div className="relative aspect-video overflow-hidden rounded-md bg-lumen-card ring-1 ring-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.lesson.course.backdropUrl}
                  alt=""
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                  <div className="h-full bg-lumen-red" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <p className="mt-2 line-clamp-1 text-sm font-medium">
                {item.lesson.course.title}
              </p>
              <p className="line-clamp-1 text-xs text-zinc-400">{item.lesson.title}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
