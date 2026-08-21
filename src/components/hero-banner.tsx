import Link from "next/link";
import { Play, Info } from "lucide-react";
import type { Course } from "@prisma/client";

export function HeroBanner({
  course,
  firstLessonId,
  canWatch,
}: {
  course: Course;
  firstLessonId?: string;
  canWatch: boolean;
}) {
  const href =
    canWatch && firstLessonId
      ? `/assistir/${firstLessonId}`
      : `/curso/${course.slug}`;

  return (
    <section className="relative aspect-[3/4] w-full overflow-hidden bg-black sm:aspect-[4/5] md:aspect-video">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={course.backdropUrl}
        alt=""
        className="absolute inset-0 h-full w-full object-contain"
      />
      <p className="hero-escolhi pointer-events-none absolute left-1/2 top-[44%] w-[94%] -translate-x-1/2 -translate-y-1/2 text-center text-[clamp(1.35rem,8.2vw,4.25rem)] uppercase">
        EU ESCOLHI VOCÊ
      </p>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent" />
      <div className="absolute inset-x-0 bottom-0 px-4 pb-16 sm:px-6 sm:pb-20">
        <h1 className="max-w-2xl text-xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
          {course.title}
        </h1>
        <p className="mt-1.5 max-w-xl text-xs leading-snug text-zinc-200 sm:mt-3 sm:text-base sm:leading-relaxed">
          {course.synopsis}
        </p>
        <div className="mt-3 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-zinc-200 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Play className="h-3.5 w-3.5 fill-black sm:h-4 sm:w-4" />
            Assistir
          </Link>
          <Link
            href={`/curso/${course.slug}`}
            className="inline-flex items-center gap-2 rounded bg-white/15 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/10 hover:bg-white/25 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Info className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            Mais informações
          </Link>
        </div>
      </div>
    </section>
  );
}
