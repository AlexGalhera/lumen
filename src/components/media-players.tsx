"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";

function youtubeId(src: string): string | null {
  try {
    const u = new URL(src);
    if (u.hostname === "youtu.be" || u.hostname.endsWith(".youtu.be")) {
      return u.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    if (u.hostname === "youtube.com" || u.hostname.endsWith(".youtube.com")) {
      if (u.pathname.startsWith("/embed/")) return u.pathname.split("/")[2] || null;
      if (u.pathname.startsWith("/shorts/")) return u.pathname.split("/")[2] || null;
      return u.searchParams.get("v");
    }
  } catch {
    /* not a url */
  }
  return null;
}

async function saveProgress(
  lessonId: string,
  positionSeconds: number,
  completed: boolean
) {
  try {
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, positionSeconds, completed }),
    });
  } catch {
    /* ignore */
  }
}

export function VideoPlayer({
  src,
  lessonId,
  startAt = 0,
  durationSeconds,
}: {
  src: string;
  lessonId: string;
  startAt?: number;
  durationSeconds?: number | null;
}) {
  const yt = youtubeId(src);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (yt) return;
    const el = ref.current;
    if (!el) return;
    if (startAt > 2) {
      const onMeta = () => {
        el.currentTime = startAt;
      };
      el.addEventListener("loadedmetadata", onMeta, { once: true });
    }

    const tick = () => {
      if (!el.duration || Number.isNaN(el.duration)) return;
      const completed = el.currentTime / el.duration > 0.92;
      saveProgress(lessonId, Math.floor(el.currentTime), completed);
    };
    const interval = window.setInterval(tick, 8000);
    el.addEventListener("pause", tick);
    el.addEventListener("ended", () => saveProgress(lessonId, Math.floor(el.duration || 0), true));
    return () => {
      window.clearInterval(interval);
      el.removeEventListener("pause", tick);
    };
  }, [lessonId, startAt, yt]);

  if (yt) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${yt}?rel=0&modestbranding=1&iv_load_policy=3`}
          title="YouTube"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute left-0 top-0 h-[110%] w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg bg-black ring-1 ring-white/10">
      <video
        ref={ref}
        src={src}
        controls
        playsInline
        className="aspect-video w-full bg-black"
        poster={undefined}
      />
      {durationSeconds ? (
        <p className="sr-only">Duração {durationSeconds} segundos</p>
      ) : null}
    </div>
  );
}

export function AudioPlayer({
  src,
  title,
  art,
  lessonId,
  startAt = 0,
}: {
  src: string;
  title: string;
  art: string;
  lessonId: string;
  startAt?: number;
}) {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(startAt);
  const [dur, setDur] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (startAt > 2) el.currentTime = startAt;
    const onTime = () => setT(el.currentTime);
    const onMeta = () => setDur(el.duration || 0);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("loadedmetadata", onMeta);
    const interval = window.setInterval(() => {
      if (!el.duration) return;
      saveProgress(lessonId, Math.floor(el.currentTime), el.currentTime / el.duration > 0.92);
    }, 8000);
    return () => {
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("loadedmetadata", onMeta);
      window.clearInterval(interval);
    };
  }, [lessonId, startAt]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const pct = dur ? (t / dur) * 100 : 0;
  const fmt = (n: number) => {
    if (!n || Number.isNaN(n)) return "0:00";
    const m = Math.floor(n / 60);
    const s = Math.floor(n % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black p-6 sm:p-10">
      <div className="flex flex-col items-center gap-8 sm:flex-row">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={art}
          alt=""
          className="h-56 w-56 rounded-xl object-cover shadow-2xl ring-1 ring-white/10"
        />
        <div className="w-full flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lumen-red">
            Áudio
          </p>
          <h2 className="mt-2 text-2xl font-semibold">{title}</h2>
          <audio ref={ref} src={src} className="hidden" />
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              className="grid h-14 w-14 place-items-center rounded-full bg-white text-black hover:bg-zinc-200"
            >
              {playing ? (
                <Pause className="h-6 w-6 fill-black" />
              ) : (
                <Play className="h-6 w-6 fill-black" />
              )}
            </button>
            <Volume2 className="h-4 w-4 text-zinc-400" />
            <div className="flex-1">
              <input
                type="range"
                min={0}
                max={100}
                value={pct}
                onChange={(e) => {
                  const el = ref.current;
                  if (!el || !dur) return;
                  el.currentTime = (Number(e.target.value) / 100) * dur;
                }}
                className="w-full accent-lumen-red"
              />
              <div className="mt-1 flex justify-between text-xs text-zinc-400">
                <span>{fmt(t)}</span>
                <span>{fmt(dur)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PdfViewer({ src, lessonId }: { src: string; lessonId: string }) {
  useEffect(() => {
    saveProgress(lessonId, 0, true);
  }, [lessonId]);

  return (
    <div className="overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
      <object data={src} type="application/pdf" className="h-[80vh] w-full">
        <iframe title="Apostila" src={src} className="h-[80vh] w-full border-0" />
      </object>
    </div>
  );
}
