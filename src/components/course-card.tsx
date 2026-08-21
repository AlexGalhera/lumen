import Link from "next/link";
import { Play } from "lucide-react";
import type { Course, Category } from "@prisma/client";

const REMAINING: Record<string, string> = {
  "rotina-com-deus": "15m restantes",
  "palavra-do-dia": "22m restantes",
  oracao: "12m restantes",
  reflexao: "8m restantes",
  "devocional-14-08": "19m restantes",
};

const TIMES = [15, 22, 12, 8, 18, 25, 9, 14];

function remainingLabel(slug: string) {
  if (REMAINING[slug]) return REMAINING[slug];
  let h = 0;
  for (const ch of slug) h += ch.charCodeAt(0);
  return `${TIMES[h % TIMES.length]}m restantes`;
}

export function CourseCard({
  course,
}: {
  course: Course & { category?: Category };
}) {
  const posterOnly = /^\/(devocional-|card-)/.test(course.thumbnailUrl);
  return (
    <Link
      href={`/curso/${course.slug}`}
      className="group relative block w-[140px] shrink-0 snap-start sm:w-[168px] md:w-[180px]"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-md bg-lumen-card ring-1 ring-white/5 transition duration-300 group-hover:z-10 group-hover:scale-105 group-hover:ring-white/20">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="h-full w-full object-cover"
        />
        <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/50 backdrop-blur-[2px] sm:h-12 sm:w-12">
            <Play className="ml-0.5 h-5 w-5 fill-white text-white sm:h-6 sm:w-6" />
          </span>
        </span>
        {posterOnly ? null : (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80" />
            <div className="absolute inset-x-0 bottom-5 p-2.5">
              <p className="line-clamp-2 text-[13px] font-medium leading-snug">
                {course.title}
              </p>
              <p className="mt-1 line-clamp-2 hidden text-[11px] text-zinc-300 group-hover:block">
                {course.synopsis}
              </p>
            </div>
          </>
        )}
        <span className="absolute bottom-2.5 right-1.5 z-10 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
          {remainingLabel(course.slug)}
        </span>
        <span className="absolute inset-x-0 bottom-0 z-10 h-1 bg-white/25">
          <span className="block h-full w-[4%] bg-orange-500" />
        </span>
      </div>
    </Link>
  );
}
