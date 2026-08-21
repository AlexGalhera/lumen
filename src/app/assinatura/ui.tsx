"use client";

import { useState } from "react";
import { subscribeDemo } from "@/actions/subscription";

export function SubscribeButton({ planId, demo }: { planId: string; demo: boolean }) {
  const [pending, setPending] = useState(false);

  async function onClick() {
    setPending(true);
    if (demo) {
      await subscribeDemo(planId);
      return;
    }
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ planId }),
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
    else setPending(false);
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      className="mt-6 w-full rounded bg-lumen-red py-2.5 text-sm font-semibold hover:bg-lumen-red-hover disabled:opacity-60"
    >
      {pending ? "Ativando…" : "Assinar agora"}
    </button>
  );
}
