"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, unstable_update } from "@/auth";
import { prisma } from "@/lib/prisma";

async function requireUser() {
  const session = await auth();
  if (!session?.user) redirect("/login");
  return session;
}

async function nameTaken(name: string, exceptId: string) {
  const needle = name.trim().toLowerCase();
  const users = await prisma.user.findMany({ select: { id: true, name: true } });
  return users.some((u) => u.id !== exceptId && u.name.trim().toLowerCase() === needle);
}

export async function updateProfileName(_: unknown, formData: FormData) {
  const session = await requireUser();
  const name = String(formData.get("name") ?? "").trim();
  if (name.length < 2) return { error: "Informe um nome com ao menos 2 caracteres." };
  if (name.length > 40) return { error: "Nome pode ter no máximo 40 caracteres." };
  if (await nameTaken(name, session.user.id)) {
    return { error: "Esse nome de perfil já está em uso." };
  }

  await prisma.user.update({ where: { id: session.user.id }, data: { name } });
  await unstable_update({ user: { name } });
  revalidatePath("/conta");
  revalidatePath("/browse");
  return { ok: "Nome atualizado." };
}

export async function changePassword(_: unknown, formData: FormData) {
  const session = await requireUser();
  const current = String(formData.get("current") ?? "");
  const next = String(formData.get("next") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  if (next.length < 6) return { error: "A nova senha precisa ter ao menos 6 caracteres." };
  if (next !== confirm) return { error: "A confirmação não bate com a nova senha." };

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return { error: "Usuário não encontrado." };
  const ok = await bcrypt.compare(current, user.passwordHash);
  if (!ok) return { error: "Senha atual incorreta." };

  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(next, 10) },
  });
  return { ok: "Senha alterada." };
}
