"use client";

import { useActionState } from "react";
import Link from "next/link";
import { registerAction } from "@/actions/auth";

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, undefined);

  return (
    <form action={action} className="mt-6 space-y-4">
      <label className="block text-sm">
        <span className="text-zinc-300">Nome</span>
        <input
          name="name"
          required
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2.5 outline-none ring-lumen-red focus:ring-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-300">E-mail</span>
        <input
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2.5 outline-none ring-lumen-red focus:ring-2"
        />
      </label>
      <label className="block text-sm">
        <span className="text-zinc-300">Senha</span>
        <input
          name="password"
          type="password"
          required
          minLength={6}
          className="mt-1 w-full rounded-md border border-white/10 bg-white/5 px-3 py-2.5 outline-none ring-lumen-red focus:ring-2"
        />
      </label>
      {state?.error && <p className="text-sm text-red-400">{state.error}</p>}
      <button
        disabled={pending}
        className="w-full rounded bg-lumen-red py-2.5 text-sm font-semibold hover:bg-lumen-red-hover disabled:opacity-60"
      >
        {pending ? "Criando…" : "Criar conta"}
      </button>
      <p className="text-center text-sm text-zinc-400">
        Já tem conta?{" "}
        <Link href="/login" className="text-white underline">
          Entrar
        </Link>
      </p>
    </form>
  );
}
