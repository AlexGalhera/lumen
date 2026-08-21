import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ ok: false }, { status: 401 });

  const body = await req.json().catch(() => null);
  const lessonId = String(body?.lessonId ?? "");
  const positionSeconds = Math.max(0, Math.floor(Number(body?.positionSeconds ?? 0)));
  const completed = Boolean(body?.completed);
  if (!lessonId) return NextResponse.json({ ok: false }, { status: 400 });

  await prisma.progress.upsert({
    where: { userId_lessonId: { userId: session.user.id, lessonId } },
    create: {
      userId: session.user.id,
      lessonId,
      positionSeconds,
      completed,
    },
    update: { positionSeconds, completed },
  });

  return NextResponse.json({ ok: true });
}
