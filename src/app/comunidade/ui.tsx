"use client";

import { useState } from "react";
import { Heart, MessageCircle, Trash2 } from "lucide-react";
import {
  createCommunityPost,
  createCommunityReply,
  deleteCommunityPost,
  deleteCommunityReply,
  markPraying,
  toggleLike,
} from "@/actions/community";
import type { CommunityTab } from "@prisma/client";

export type FeedReply = {
  id: string;
  body: string;
  createdAt: Date;
  parentId: string | null;
  userId: string;
  anonymous: boolean;
  user: { name: string };
  likeCount: number;
  liked: boolean;
};

export type FeedPost = {
  id: string;
  body: string;
  createdAt: Date;
  userId: string;
  user: { name: string };
  anonymous: boolean;
  replies: FeedReply[];
  prayers: { userId: string }[];
  likeCount: number;
  liked: boolean;
};

function handleOf(name: string) {
  const h = name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  return `@${h || "membro"}`;
}

function ago(value: Date | string) {
  const d = typeof value === "string" ? new Date(value) : value;
  const min = Math.floor((Date.now() - d.getTime()) / 60_000);
  if (min < 1) return "agora";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  if (h < 24) return `${h} h`;
  const days = Math.floor(h / 24);
  if (days === 1) return "ontem";
  if (days === 2) return "anteontem";
  if (days >= 7 && days <= 13) return "semana passada";
  if (days < 30) return `${days} dias`;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function LikeBtn({
  targetId,
  kind,
  count,
  liked,
}: {
  targetId: string;
  kind: "POST" | "REPLY";
  count: number;
  liked: boolean;
}) {
  return (
    <form action={toggleLike} className="inline-flex shrink-0">
      <input type="hidden" name="targetId" value={targetId} />
      <input type="hidden" name="kind" value={kind} />
      <button
        type="submit"
        className={`inline-flex items-center gap-1 text-xs ${liked ? "text-lumen-red" : "text-zinc-400"}`}
      >
        <Heart className={`h-4 w-4 ${liked ? "fill-lumen-red" : ""}`} />
        {count > 0 ? count : null}
      </button>
    </form>
  );
}

function ReplyBox({
  postId,
  parentId,
  mention,
  onDone,
}: {
  postId: string;
  parentId?: string;
  mention?: string;
  onDone: () => void;
}) {
  return (
    <form
      action={async (fd) => {
        await createCommunityReply(fd);
        onDone();
      }}
      className="mt-2 space-y-2"
    >
      <input type="hidden" name="postId" value={postId} />
      {parentId ? <input type="hidden" name="parentId" value={parentId} /> : null}
      <input
        name="body"
        required
        autoFocus
        defaultValue={mention ? `${mention} ` : ""}
        placeholder="Responder…"
        className="w-full rounded-full bg-white/5 px-3 py-1.5 text-sm outline-none ring-1 ring-white/10"
      />
      <div className="flex flex-wrap justify-end gap-2">
        <button
          type="submit"
          name="anonymous"
          value="1"
          className="rounded bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15"
        >
          Publicar anonimamente
        </button>
        <button
          type="submit"
          name="anonymous"
          value="0"
          className="rounded bg-white px-3 py-1.5 text-xs font-semibold text-black"
        >
          Publicar
        </button>
      </div>
    </form>
  );
}

function ReplyThread({
  postId,
  replies,
  userId,
}: {
  postId: string;
  replies: FeedReply[];
  userId: string;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const roots = replies.filter((r) => !r.parentId);
  const kids = (id: string) => replies.filter((r) => r.parentId === id);

  function Row({ r, nested }: { r: FeedReply; nested?: boolean }) {
    const author = r.anonymous ? "Anônimo" : handleOf(r.user.name);
    return (
      <li className={nested ? "ml-4 mt-2.5 border-l border-white/10 pl-3" : "mt-2.5"}>
        <p className="text-[11px] leading-none">
          <span className="font-medium text-zinc-400">{author}</span>
          <span className="text-zinc-600"> · {ago(r.createdAt)}</span>
        </p>
        <p className="mt-1 whitespace-pre-wrap text-[13px] leading-snug text-zinc-300">{r.body}</p>
        <div className="mt-1 flex flex-nowrap items-center gap-3">
          <LikeBtn targetId={r.id} kind="REPLY" count={r.likeCount} liked={r.liked} />
          <button
            type="button"
            onClick={() => setOpen(open === r.id ? null : r.id)}
            className="text-[11px] font-medium text-zinc-500"
          >
            Reply
          </button>
          {r.userId === userId ? (
            <form action={deleteCommunityReply} className="inline-flex">
              <input type="hidden" name="id" value={r.id} />
              <button type="submit" className="inline-flex items-center gap-1 text-[11px] text-zinc-600 hover:text-red-400">
                <Trash2 className="h-3 w-3" />
                Deletar
              </button>
            </form>
          ) : null}
        </div>
        {open === r.id ? (
          <ReplyBox
            postId={postId}
            parentId={r.id}
            mention={r.anonymous ? undefined : handleOf(r.user.name)}
            onDone={() => setOpen(null)}
          />
        ) : null}
        {kids(r.id).length ? (
          <ul>
            {kids(r.id).map((c) => (
              <Row key={c.id} r={c} nested />
            ))}
          </ul>
        ) : null}
      </li>
    );
  }

  if (!roots.length) return null;
  return (
    <div className="mt-3 rounded-md bg-black/30 px-3 py-2 ring-1 ring-inset ring-white/10">
      <p className="text-[10px] font-medium uppercase tracking-wide text-zinc-500">
        {replies.length} {replies.length === 1 ? "resposta" : "respostas"}
      </p>
      <ul>
        {roots.map((r) => (
          <Row key={r.id} r={r} />
        ))}
      </ul>
    </div>
  );
}

export function CommunityBoard({
  tab,
  room,
  userId,
  posts,
  showPray,
  placeholder,
}: {
  tab: CommunityTab;
  room: string | null;
  userId: string;
  posts: FeedPost[];
  showPray: boolean;
  placeholder: string;
}) {
  const [replyPost, setReplyPost] = useState<string | null>(null);

  return (
    <div className="mt-5 space-y-4">
      <form action={createCommunityPost} className="rounded-lg bg-lumen-card p-3 ring-1 ring-white/10">
        <input type="hidden" name="tab" value={tab} />
        {room ? <input type="hidden" name="room" value={room} /> : null}
        <textarea
          name="body"
          rows={3}
          required
          placeholder={placeholder}
          className="w-full resize-none bg-transparent text-sm outline-none placeholder:text-zinc-500"
        />
        <div className="mt-2 flex flex-wrap justify-end gap-2">
          <button
            type="submit"
            name="anonymous"
            value="1"
            className="rounded bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15"
          >
            Publicar anonimamente
          </button>
          <button type="submit" name="anonymous" value="0" className="rounded bg-white px-3 py-1.5 text-xs font-semibold text-black">
            Publicar
          </button>
        </div>
      </form>

      {posts.length === 0 ? (
        <p className="text-sm text-zinc-500">Nada por aqui ainda. Seja o primeiro.</p>
      ) : null}

      {posts.map((post) => {
        const praying = post.prayers.some((p) => p.userId === userId);
        const author = post.anonymous ? "Anônimo" : handleOf(post.user.name);
        return (
          <article key={post.id} className="rounded-lg bg-lumen-card p-4 ring-1 ring-white/10">
            <p className="text-xs">
              <span className="font-medium text-zinc-200">{author}</span>
              <span className="text-zinc-500"> · {ago(post.createdAt)}</span>
            </p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{post.body}</p>

            <div className="mt-3 flex flex-nowrap items-center gap-3 overflow-x-auto">
              <LikeBtn targetId={post.id} kind="POST" count={post.likeCount} liked={post.liked} />
              <button
                type="button"
                onClick={() => setReplyPost(replyPost === post.id ? null : post.id)}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-400"
              >
                <MessageCircle className="h-4 w-4" />
                Reply
                {post.replies.length ? ` · ${post.replies.length}` : null}
              </button>
              {showPray ? (
                <form action={markPraying} className="inline-flex shrink-0">
                  <input type="hidden" name="postId" value={post.id} />
                  <button
                    type="submit"
                    className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                      praying
                        ? "bg-emerald-500/20 text-emerald-400 ring-emerald-500/40"
                        : "bg-white/5 text-zinc-200 ring-white/10"
                    }`}
                  >
                    {praying ? "Você está orando" : "Estou orando"}
                    {post.prayers.length > 0 ? (
                      <span className={praying ? "text-emerald-400" : "text-emerald-500/80"}>
                        {" "}
                        +{post.prayers.length}
                      </span>
                    ) : null}
                  </button>
                </form>
              ) : null}
              {post.userId === userId ? (
                <form action={deleteCommunityPost} className="inline-flex shrink-0">
                  <input type="hidden" name="id" value={post.id} />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Deletar
                  </button>
                </form>
              ) : null}
            </div>

            {replyPost === post.id ? (
              <ReplyBox
                postId={post.id}
                mention={post.anonymous ? undefined : handleOf(post.user.name)}
                onDone={() => setReplyPost(null)}
              />
            ) : null}

            <ReplyThread postId={post.id} replies={post.replies} userId={userId} />
          </article>
        );
      })}
    </div>
  );
}
