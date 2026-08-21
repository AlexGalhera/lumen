"use client";

import { useState } from "react";

export function UploadField({
  name,
  defaultValue,
  accept,
  label,
}: {
  name: string;
  defaultValue?: string;
  accept: string;
  label: string;
}) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onFile(f: File | undefined) {
    if (!f) return;
    setBusy(true);
    setErr("");
    const fd = new FormData();
    fd.set("file", f);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setBusy(false);
    if (!res.ok) {
      setErr(data.error ?? "Falha no envio");
      return;
    }
    setUrl(data.url);
  }

  return (
    <label className="block text-sm">
      <span className="text-zinc-300">{label}</span>
      <input
        name={name}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="URL ou envie um arquivo"
        className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 outline-none ring-lumen-red focus:ring-2"
      />
      <input
        type="file"
        accept={accept}
        className="mt-2 block text-xs text-zinc-400 file:mr-3 file:rounded file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-white"
        onChange={(e) => onFile(e.target.files?.[0])}
      />
      {busy && <p className="mt-1 text-xs text-zinc-400">Enviando…</p>}
      {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
    </label>
  );
}
