import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { userCanWatch } from "@/lib/subscription";
import { AppHeader } from "@/components/header";
import { AudioPlayer, PdfViewer, VideoPlayer } from "@/components/media-players";
import { Comments } from "@/components/comments";
import { lessonKindLabel } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  return { title: lesson?.title ?? "Assistir" };
}

export default async function WatchPage({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const session = await auth();
  const canWatch = await userCanWatch(session!.user.id, session!.user.role);
  if (!canWatch) redirect("/assinatura");

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      course: {
        include: { lessons: { where: { published: true }, orderBy: { sortOrder: "asc" } } },
      },
    },
  });
  if (!lesson || !lesson.published || !lesson.course.published) notFound();

  const progress = await prisma.progress.findUnique({
    where: { userId_lessonId: { userId: session!.user.id, lessonId } },
  });

  const comments = await prisma.comment.findMany({
    where: { lessonId },
    include: { user: { select: { name: true } } },
    orderBy: { createdAt: "desc" },
  });

  const idx = lesson.course.lessons.findIndex((l) => l.id === lesson.id);
  const prev = idx > 0 ? lesson.course.lessons[idx - 1] : null;
  const next = idx >= 0 && idx < lesson.course.lessons.length - 1 ? lesson.course.lessons[idx + 1] : null;

  return (
    <div className="min-h-screen pb-16">
      <AppHeader />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <Link
          href={`/curso/${lesson.course.slug}`}
          className="text-sm text-zinc-400 hover:text-white"
        >
          ← {lesson.course.title}
        </Link>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-lumen-red">
          {lessonKindLabel(lesson.kind)}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{lesson.title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-400">{lesson.description}</p>

        <div className="mt-6">
          {lesson.kind === "VIDEO" && (
            <VideoPlayer
              src={lesson.fileUrl}
              lessonId={lesson.id}
              startAt={progress?.positionSeconds ?? 0}
              durationSeconds={lesson.durationSeconds}
            />
          )}
          {lesson.kind === "AUDIO" && (
            <AudioPlayer
              src={lesson.fileUrl}
              title={lesson.title}
              art={lesson.course.thumbnailUrl}
              lessonId={lesson.id}
              startAt={progress?.positionSeconds ?? 0}
            />
          )}
          {lesson.kind === "PDF" && <PdfViewer src={lesson.fileUrl} lessonId={lesson.id} />}
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          {prev ? (
            <Link
              href={`/assistir/${prev.id}`}
              className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" />
              {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/assistir/${next.id}`}
              className="inline-flex items-center gap-1 text-sm text-zinc-300 hover:text-white"
            >
              {next.title}
              <ChevronRight className="h-4 w-4" />
            </Link>
          ) : (
            <span />
          )}
        </div>

        <Comments
          lessonId={lesson.id}
          currentUserId={session!.user.id}
          currentUserName={session!.user.name ?? "Você"}
          isAdmin={session!.user.role === "ADMIN"}
          comments={comments}
        />
      </div>
    </div>
  );
}
