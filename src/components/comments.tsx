"use client";

import { useRef, useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteComment, postComment } from "@/actions/comments";

export type CommentItem = {
  id: string;
  body: string;
  createdAt: Date | string;
  userId: string;
  user: { name: string };
};

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function avatarTone(name: string) {
  const tones = [
    "bg-[#E50914]",
    "bg-[#b81d24]",
    "bg-zinc-600",
    "bg-[#564d4d]",
    "bg-[#831010]",
  ];
  let n = 0;
  for (let i = 0; i < name.length; i++) n = (n + name.charCodeAt(i)) % tones.length;
  return tones[n];
}

function formatWhen(value: Date | string) {
  const d = typeof value === "string" ? new Date(value) : value;
  const diff = Date.now() - d.getTime();
  const min = Math.floor(diff / 60_000);
  if (min < 1) return "agora";
  if (min < 60) return `há ${min} min`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `há ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `há ${days} d`;
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatAbsolute(value: Date | string) {
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Comments({
  lessonId,
  currentUserId,
  currentUserName,
  isAdmin,
  comments,
}: {
  lessonId: string;
  currentUserId: string;
  currentUserName: string;
  isAdmin: boolean;
  comments: CommentItem[];
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [bodyLen, setBodyLen] = useState(0);

  function onSubmit(formData: FormData) {
    setError("");
    startTransition(async () => {
      const res = await postComment(lessonId, formData);
      if (res?.error) {
        setError(res.error);
        return;
      }
      formRef.current?.reset();
      setBodyLen(0);
    });
  }

  function onDelete(commentId: string) {
    setError("");
    setDeletingId(commentId);
    startTransition(async () => {
      const res = await deleteComment(commentId);
      if (res?.error) setError(res.error);
      setDeletingId(null);
    });
  }

  const countLabel =
    comments.length === 1 ? "1 comentário" : `${comments.length} comentários`;

  return (
    <section className="mt-10 border-t border-white/10 pt-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight">Comentários</h2>
        <p className="text-sm text-zinc-500">{countLabel}</p>
      </div>

      <form ref={formRef} action={onSubmit} className="mt-6">
        <div className="flex gap-3">
          <span
            className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${avatarTone(currentUserName)}`}
            aria-hidden
          >
            {initials(currentUserName)}
          </span>
          <div className="min-w-0 flex-1">
            <label className="sr-only" htmlFor="comment-body">
              Escreva um comentário
            </label>
            <textarea
              id="comment-body"
              name="body"
              rows={3}
              maxLength={2000}
              required
              placeholder="O que você achou desta aula?"
              onChange={(e) => setBodyLen(e.target.value.length)}
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-3.5 py-3 text-sm leading-relaxed text-zinc-100 outline-none placeholder:text-zinc-500 ring-lumen-red focus:border-white/20 focus:ring-2"
            />
            <div className="mt-2 flex items-center justify-between gap-3">
              <p className="text-xs text-zinc-600">{bodyLen}/2000</p>
              <button
                type="submit"
                disabled={pending || bodyLen === 0}
                className="rounded bg-lumen-red px-4 py-2 text-sm font-semibold text-white hover:bg-lumen-red-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending && !deletingId ? "Publicando…" : "Publicar"}
              </button>
            </div>
          </div>
        </div>
        {error && <p className="mt-3 pl-12 text-sm text-red-400">{error}</p>}
      </form>

      {comments.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed border-white/10 bg-white/[0.02] px-4 py-8 text-center text-sm text-zinc-500">
          Seja o primeiro a comentar esta aula.
        </p>
      ) : (
        <ul className="mt-8 space-y-1">
          {comments.map((comment) => {
            const canDelete = isAdmin || comment.userId === currentUserId;
            const busy = pending && deletingId === comment.id;
            return (
              <li
                key={comment.id}
                className="group flex gap-3 rounded-lg px-1 py-4 hover:bg-white/[0.02]"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold ${avatarTone(comment.user.name)}`}
                  aria-hidden
                >
                  {initials(comment.user.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-sm font-medium text-zinc-100">
                      {comment.user.name}
                    </span>
                    <time
                      className="text-xs text-zinc-500"
                      dateTime={new Date(comment.createdAt).toISOString()}
                      title={formatAbsolute(comment.createdAt)}
                    >
                      {formatWhen(comment.createdAt)}
                    </time>
                  </div>
                  <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-zinc-300">
                    {comment.body}
                  </p>
                </div>
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => onDelete(comment.id)}
                    disabled={pending}
                    className="mt-0.5 h-8 shrink-0 rounded-md px-2 text-zinc-500 opacity-0 transition hover:bg-white/5 hover:text-lumen-red group-hover:opacity-100 focus:opacity-100 disabled:opacity-40"
                    aria-label="Excluir comentário"
                  >
                    {busy ? (
                      <span className="text-xs">…</span>
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
