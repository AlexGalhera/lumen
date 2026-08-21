"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { userCanWatch } from "@/lib/subscription";

const MAX_BODY = 2000;

async function requireWatcher() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  const canWatch = await userCanWatch(session.user.id, session.user.role);
  if (!canWatch) redirect("/assinatura");
  return session;
}

export async function postComment(lessonId: string, formData: FormData) {
  const session = await requireWatcher();

  const body = String(formData.get("body") ?? "").trim();
  if (!body) return { error: "Escreva um comentário antes de publicar." };
  if (body.length > MAX_BODY) {
    return { error: "O comentário pode ter no máximo 2000 caracteres." };
  }

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { course: { select: { published: true } } },
  });
  if (!lesson || !lesson.published || !lesson.course.published) {
    return { error: "Aula não encontrada." };
  }

  await prisma.comment.create({
    data: {
      lessonId,
      userId: session.user.id,
      body,
    },
  });

  revalidatePath(`/assistir/${lessonId}`);
}

export async function deleteComment(commentId: string) {
  const session = await requireWatcher();

  const comment = await prisma.comment.findUnique({ where: { id: commentId } });
  if (!comment) return { error: "Comentário não encontrado." };

  const isOwner = comment.userId === session.user.id;
  const isAdmin = session.user.role === "ADMIN";
  if (!isOwner && !isAdmin) {
    return { error: "Você não pode apagar este comentário." };
  }

  await prisma.comment.delete({ where: { id: commentId } });
  revalidatePath(`/assistir/${comment.lessonId}`);
}
