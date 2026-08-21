"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";
import type { LessonKind, Interval } from "@prisma/client";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Não autorizado");
  }
  return session;
}

export async function upsertCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  if (!name) return;
  const slug = slugify(name);
  if (id) {
    await prisma.category.update({ where: { id }, data: { name, slug, sortOrder } });
  } else {
    await prisma.category.create({ data: { name, slug, sortOrder } });
  }
  revalidatePath("/admin/categorias");
  revalidatePath("/browse");
}

export async function deleteCategory(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.category.delete({ where: { id } });
  revalidatePath("/admin/categorias");
}

export async function upsertCourse(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const synopsis = String(formData.get("synopsis") ?? "").trim();
  const categoryId = String(formData.get("categoryId") ?? "");
  const thumbnailUrl = String(formData.get("thumbnailUrl") ?? "").trim();
  const backdropUrl = String(formData.get("backdropUrl") ?? "").trim();
  const published = formData.get("published") === "on";
  if (!title || !categoryId) return;

  const slugBase = slugify(title);
  if (id) {
    await prisma.course.update({
      where: { id },
      data: { title, synopsis, categoryId, thumbnailUrl, backdropUrl, published },
    });
    revalidatePath("/admin/cursos");
    revalidatePath(`/curso/${slugBase}`);
    redirect("/admin/cursos");
  }

  let slug = slugBase || `curso-${Date.now()}`;
  const exists = await prisma.course.findUnique({ where: { slug } });
  if (exists) slug = `${slug}-${Date.now().toString(36)}`;

  const created = await prisma.course.create({
    data: { title, slug, synopsis, categoryId, thumbnailUrl, backdropUrl, published },
  });
  revalidatePath("/admin/cursos");
  redirect(`/admin/cursos/${created.id}/aulas`);
}

export async function deleteCourse(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await prisma.course.delete({ where: { id } });
  revalidatePath("/admin/cursos");
}

export async function upsertLesson(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const kind = String(formData.get("kind") ?? "VIDEO") as LessonKind;
  const fileUrl = String(formData.get("fileUrl") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  const durationRaw = String(formData.get("durationSeconds") ?? "");
  const durationSeconds = durationRaw ? Number(durationRaw) : null;
  const published = formData.get("published") === "on";
  if (!title || !courseId) return;

  if (id) {
    await prisma.lesson.update({
      where: { id },
      data: { title, description, kind, fileUrl, sortOrder, durationSeconds, published },
    });
  } else {
    await prisma.lesson.create({
      data: { courseId, title, description, kind, fileUrl, sortOrder, durationSeconds, published },
    });
  }
  revalidatePath(`/admin/cursos/${courseId}/aulas`);
}

export async function deleteLesson(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const courseId = String(formData.get("courseId") ?? "");
  await prisma.lesson.delete({ where: { id } });
  revalidatePath(`/admin/cursos/${courseId}/aulas`);
}

export async function upsertPlan(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priceCents = Math.round(Number(formData.get("price") ?? 0) * 100);
  const interval = String(formData.get("interval") ?? "month") as Interval;
  const active = formData.get("active") === "on";
  const slug = slugify(name);
  if (!name) return;
  if (id) {
    await prisma.plan.update({
      where: { id },
      data: { name, description, priceCents, interval, active },
    });
  } else {
    await prisma.plan.create({
      data: { name, slug, description, priceCents, interval, active },
    });
  }
  revalidatePath("/admin/planos");
  revalidatePath("/planos");
}

