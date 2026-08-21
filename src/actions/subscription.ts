"use server";

import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

function periodEnd(interval: "month" | "year") {
  const d = new Date();
  if (interval === "year") d.setFullYear(d.getFullYear() + 1);
  else d.setMonth(d.getMonth() + 1);
  return d;
}

export async function subscribeDemo(planId: string) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const plan = await prisma.plan.findUnique({ where: { id: planId } });
  if (!plan || !plan.active) return { error: "Plano indisponível." };

  const existing = await prisma.subscription.findFirst({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  if (existing) {
    await prisma.subscription.update({
      where: { id: existing.id },
      data: {
        planId: plan.id,
        status: "active",
        currentPeriodEnd: periodEnd(plan.interval),
      },
    });
  } else {
    await prisma.subscription.create({
      data: {
        userId: session.user.id,
        planId: plan.id,
        status: "active",
        currentPeriodEnd: periodEnd(plan.interval),
      },
    });
  }

  revalidatePath("/conta");
  revalidatePath("/assinatura");
  revalidatePath("/browse");
  redirect("/conta?sucesso=1");
}

export async function cancelSubscription() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const existing = await prisma.subscription.findFirst({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });
  if (existing) {
    await prisma.subscription.update({
      where: { id: existing.id },
      data: { status: "canceled" },
    });
  }
  revalidatePath("/conta");
  revalidatePath("/assinatura");
  redirect("/conta?cancelado=1");
}
