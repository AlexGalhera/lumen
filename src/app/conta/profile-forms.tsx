"use client";

import { useActionState } from "react";
import { changePassword, updateProfileName } from "@/actions/account";

export function ProfileForms({ name }: { name: string }) {
  const [nameState, nameAction, namePending] = useActionState(updateProfileName, null);
  const [passState, passAction, passPending] = useActionState(changePassword, null);

  return (
    <div className="mt-6 space-y-6">
      <form action={nameAction} className="space-y-3">
        <label className="block text-xs uppercase tracking-wide text-zinc-500">
          Nome do perfil
          <input
            name="name"
            defaultValue={name}
            required
            minLength={2}
            maxLength={40}
            className="mt-1.5 w-full rounded-lg bg-white/5 px-3 py-2 text-sm text-white outline-none ring-1 ring-white/10"
          />
        </label>
        {nameState && "error" in nameState && nameState.error ? (
          <p className="text-sm text-red-400">{nameState.error}</p>
        ) : null}
        {nameState && "ok" in nameState && nameState.ok ? (
          <p className="text-sm text-emerald-400">{nameState.ok}</p>
        ) : null}
        <button
          type="submit"
          disabled={namePending}
          className="rounded bg-white px-4 py-2 text-sm font-semibold text-black disabled:opacity-50"
        >
          {namePending ? "Salvando…" : "Salvar nome"}
        </button>
      </form>

      <form action={passAction} className="space-y-3 border-t border-white/10 pt-6">
        <p className="text-xs uppercase tracking-wide text-zinc-500">Reset de senha</p>
        <input
          name="current"
          type="password"
          required
          placeholder="Senha atual"
          className="w-full rounded-lg bg-white/5 px-3 py-2 text-sm outline-none ring-1 ring-white/10"
        />
        <input
          name="next"
          type="password"
          required
          minLength={6}
          placeholder="Nova senha"
          className="w-full rounded-lg bg-white/5 px-3 py-2 text-sm outline-none ring-1 ring-white/10"
        />
        <input
          name="confirm"
          type="password"
          required
          minLength={6}
          placeholder="Confirmar nova senha"
          className="w-full rounded-lg bg-white/5 px-3 py-2 text-sm outline-none ring-1 ring-white/10"
        />
        {passState && "error" in passState && passState.error ? (
          <p className="text-sm text-red-400">{passState.error}</p>
        ) : null}
        {passState && "ok" in passState && passState.ok ? (
          <p className="text-sm text-emerald-400">{passState.ok}</p>
        ) : null}
        <button
          type="submit"
          disabled={passPending}
          className="rounded bg-white/10 px-4 py-2 text-sm font-semibold ring-1 ring-white/15 disabled:opacity-50"
        >
          {passPending ? "Alterando…" : "Resetar senha"}
        </button>
      </form>
    </div>
  );
}
