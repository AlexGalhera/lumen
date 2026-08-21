"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { CommunityTab } from "@prisma/client";

const MAX = 2000;

async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session;
}

function pathFor(tab: string) {
  const id =
    tab === "PRAYER"
      ? "oracoes"
      : tab === "STUDY"
        ? "estudos"
        : tab === "TESTIMONY"
          ? "testemunhos"
          : tab === "QUESTION"
            ? "duvidas"
            : "feed";
  return `/comunidade?tab=${id}`;
}

export async function createCommunityPost(formData: FormData) {
  const session = await requireUser();
  const body = String(formData.get("body") ?? "").trim();
  const tab = String(formData.get("tab") ?? "FEED") as CommunityTab;
  const room = String(formData.get("room") ?? "").trim() || null;
  const anonymous = String(formData.get("anonymous") ?? "") === "1";
  if (!body) return { error: "Escreva algo antes de publicar." };
  if (body.length > MAX) return { error: "Máximo 2000 caracteres." };

  await prisma.communityPost.create({
    data: { userId: session.user.id, tab, room, body, anonymous },
  });
  revalidatePath("/comunidade");
  redirect(pathFor(tab));
}

export async function createCommunityReply(formData: FormData) {
  const session = await requireUser();
  const body = String(formData.get("body") ?? "").trim();
  const postId = String(formData.get("postId") ?? "");
  if (!body || !postId) return { error: "Resposta vazia." };
  if (body.length > MAX) return { error: "Máximo 2000 caracteres." };

  const parentId = String(formData.get("parentId") ?? "").trim() || null;
  const anonymous = String(formData.get("anonymous") ?? "") === "1";
  const post = await prisma.communityPost.findUnique({ where: { id: postId } });
  if (!post) return { error: "Post não encontrado." };

  await prisma.communityReply.create({
    data: {
      postId,
      userId: session.user.id,
      body,
      parentId,
      anonymous,
    },
  });
  revalidatePath("/comunidade");
}

export async function toggleLike(formData: FormData) {
  const session = await requireUser();
  const targetId = String(formData.get("targetId") ?? "");
  const kind = String(formData.get("kind") ?? "POST") === "REPLY" ? "REPLY" : "POST";
  if (!targetId) return;

  const existing = await prisma.communityLike.findUnique({
    where: { userId_kind_targetId: { userId: session.user.id, kind, targetId } },
  });
  if (existing) {
    await prisma.communityLike.delete({ where: { id: existing.id } });
  } else {
    await prisma.communityLike.create({ data: { userId: session.user.id, kind, targetId } });
  }
  revalidatePath("/comunidade");
}

export async function markPraying(formData: FormData) {
  const session = await requireUser();
  const postId = String(formData.get("postId") ?? "");
  if (!postId) return;

  const existing = await prisma.prayerMark.findUnique({
    where: { postId_userId: { postId, userId: session.user.id } },
  });
  if (existing) {
    await prisma.prayerMark.delete({ where: { id: existing.id } });
  } else {
    await prisma.prayerMark.create({ data: { postId, userId: session.user.id } });
  }
  revalidatePath("/comunidade");
}

export async function deleteCommunityPost(formData: FormData) {
  const session = await requireUser();
  const id = String(formData.get("id") ?? "");
  const post = await prisma.communityPost.findUnique({ where: { id } });
  if (!post) return { error: "Post não encontrado." };
  if (post.userId !== session.user.id && session.user.role !== "ADMIN") {
    return { error: "Você não pode apagar este post." };
  }
  await prisma.communityPost.delete({ where: { id } });
  revalidatePath("/comunidade");
}

export async function deleteCommunityReply(formData: FormData) {
  const session = await requireUser();
  const id = String(formData.get("id") ?? "");
  const reply = await prisma.communityReply.findUnique({ where: { id } });
  if (!reply) return { error: "Resposta não encontrada." };
  if (reply.userId !== session.user.id && session.user.role !== "ADMIN") {
    return { error: "Você não pode apagar esta resposta." };
  }
  await prisma.communityReply.delete({ where: { id } });
  revalidatePath("/comunidade");
}
