"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Course, Category } from "@prisma/client";
import { CourseCard } from "@/components/course-card";

export function CourseRow({
  title,
  courses,
}: {
  title: string;
  courses: (Course & { category?: Category })[];
}) {
  const items = courses.slice(0, 5);
  const scroller = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  function sync() {
    const el = scroller.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [items.length]);

  if (!items.length) return null;

  function go(dir: number) {
    scroller.current?.scrollBy({ left: dir * 172, behavior: "smooth" });
  }

  return (
    <section className="relative">
      <h2 className="mb-3 px-4 text-lg font-semibold tracking-tight sm:px-6 md:text-xl">
        {title}
      </h2>
      <div className="relative">
        {canLeft ? (
          <button
            type="button"
            aria-label="Anterior"
            onClick={() => go(-1)}
            className="absolute left-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/15"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        ) : null}
        {canRight ? (
          <button
            type="button"
            aria-label="Próximos"
            onClick={() => go(1)}
            className="absolute right-1 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white ring-1 ring-white/15"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        ) : null}
        <div
          ref={scroller}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 pb-4 pr-10 sm:gap-4 sm:px-6"
        >
          {items.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
