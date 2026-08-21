import Link from "next/link";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { AppHeader } from "@/components/header";
import { TABS, isTabId, type TabId } from "@/lib/community";
import { CommunityBoard } from "./ui";
import type { CommunityTab } from "@prisma/client";

export const metadata = { title: "Comunidade" };

const TAB_ENUM: Record<TabId, CommunityTab> = {
  feed: "FEED",
  oracoes: "PRAYER",
  testemunhos: "TESTIMONY",
  estudos: "STUDY",
  duvidas: "QUESTION",
};

const PLACEHOLDER: Record<TabId, string> = {
  feed: "Escreva no mural…",
  oracoes: "Peça oração ou compartilhe um versículo…",
  testemunhos: "Conte uma história de fé…",
  estudos: "Compartilhe um estudo ou desafio…",
  duvidas: "Pergunte com honestidade…",
};

export default async function ComunidadePage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const session = await auth();
  const { tab: rawTab } = await searchParams;
  const tab: TabId = isTabId(rawTab) ? rawTab : "feed";

  const posts = await prisma.communityPost.findMany({
    where: { tab: TAB_ENUM[tab] },
    orderBy: { createdAt: "desc" },
    take: 40,
    include: {
      user: { select: { name: true } },
      replies: {
        orderBy: { createdAt: "asc" },
        include: { user: { select: { name: true } } },
      },
      prayers: { select: { userId: true } },
    },
  });

  const replyIds = posts.flatMap((p) => p.replies.map((r) => r.id));
  const likes = await prisma.communityLike.findMany({
    where: {
      OR: [
        { kind: "POST", targetId: { in: posts.map((p) => p.id) } },
        ...(replyIds.length ? [{ kind: "REPLY" as const, targetId: { in: replyIds } }] : []),
      ],
    },
  });

  const me = session!.user.id;
  const feedPosts = posts.map((p) => {
    const postLikes = likes.filter((l) => l.kind === "POST" && l.targetId === p.id);
    return {
      ...p,
      likeCount: postLikes.length,
      liked: postLikes.some((l) => l.userId === me),
      replies: p.replies.map((r) => {
        const rl = likes.filter((l) => l.kind === "REPLY" && l.targetId === r.id);
        return {
          ...r,
          anonymous: r.anonymous,
          likeCount: rl.length,
          liked: rl.some((l) => l.userId === me),
        };
      }),
    };
  });

  return (
    <div className="min-h-screen pb-16">
      <AppHeader />
      <div className="mx-auto max-w-2xl px-4 pt-5 sm:px-6">
        <Link href="/browse" className="text-xs text-zinc-400 hover:text-white">
          ← Início
        </Link>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight">Comunidade</h1>
        <p className="mt-1 text-sm text-zinc-400">Mural, oração, testemunhos, estudos e dúvidas.</p>

        <nav className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <Link
                key={t.id}
                href={`/comunidade?tab=${t.id}`}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium ${
                  active
                    ? "bg-white text-black"
                    : "bg-white/10 text-zinc-200 ring-1 ring-white/10"
                }`}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>

        <CommunityBoard
          tab={TAB_ENUM[tab]}
          room={null}
          userId={session!.user.id}
          posts={feedPosts}
          showPray={tab === "oracoes"}
          placeholder={PLACEHOLDER[tab]}
        />
      </div>
    </div>
  );
}
