import { notFound } from "next/navigation";
import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { userCanWatch } from "@/lib/subscription";
import { AppHeader } from "@/components/header";
import { LessonList } from "@/components/lesson-list";
import { Play } from "lucide-react";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await prisma.course.findUnique({ where: { slug } });
  return { title: course?.title ?? "Curso" };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = await auth();
  const course = await prisma.course.findUnique({
    where: { slug },
    include: {
      category: true,
      lessons: { where: { published: true }, orderBy: { sortOrder: "asc" } },
    },
  });
  if (!course || !course.published) notFound();

  const canWatch = await userCanWatch(session!.user.id, session!.user.role);
  const first = course.lessons[0];

  return (
    <div className="min-h-screen pb-20">
      <AppHeader />
      <section className="relative min-h-[50vh] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={course.backdropUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="hero-mask absolute inset-0" />
        <div className="relative mx-auto flex min-h-[50vh] max-w-5xl flex-col justify-end px-4 pb-10 pt-24 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lumen-red">
            {course.category.name}
          </p>
          <h1 className="mt-2 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {course.title}
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-200">{course.synopsis}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {canWatch && first ? (
              <Link
                href={`/assistir/${first.id}`}
                className="inline-flex items-center gap-2 rounded bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-zinc-200"
              >
                <Play className="h-4 w-4 fill-black" />
                Começar
              </Link>
            ) : (
              <Link
                href="/assinatura"
                className="inline-flex items-center gap-2 rounded bg-lumen-red px-5 py-2.5 text-sm font-semibold hover:bg-lumen-red-hover"
              >
                Assinar para assistir
              </Link>
            )}
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-4 pt-8 sm:px-6">
        <h2 className="mb-4 text-lg font-semibold">Aulas</h2>
        {!canWatch && (
          <p className="mb-4 rounded-lg border border-lumen-red/40 bg-lumen-red/10 px-4 py-3 text-sm">
            Você pode explorar o catálogo, mas as aulas ficam liberadas com uma assinatura ativa.{" "}
            <Link href="/assinatura" className="font-semibold underline">
              Ver planos
            </Link>
          </p>
        )}
        <LessonList lessons={course.lessons} canWatch={canWatch} courseSlug={course.slug} />
      </div>
    </div>
  );
}
