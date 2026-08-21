import { prisma } from "@/lib/prisma";

export async function getActiveSubscription(userId: string) {
  const sub = await prisma.subscription.findFirst({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: { plan: true },
  });
  if (!sub) return null;
  const valid =
    (sub.status === "active" || sub.status === "trialing") &&
    sub.currentPeriodEnd.getTime() > Date.now();
  return { ...sub, valid };
}

export async function userCanWatch(userId: string, role: string) {
  if (role === "ADMIN") return true;
  const sub = await getActiveSubscription(userId);
  return Boolean(sub?.valid);
}
