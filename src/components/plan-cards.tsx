import Link from "next/link";
import type { Plan } from "@prisma/client";
import { formatBRL } from "@/lib/utils";
import { Check } from "lucide-react";

const perks = [
  "Catálogo completo em vídeo, áudio e PDF",
  "Novos cursos todo mês",
  "Assista no celular, tablet ou computador",
  "Cancele quando quiser",
];

export function PlanCards({
  plans,
  ctaHref = "/cadastro",
  ctaLabel = "Começar",
}: {
  plans: Plan[];
  ctaHref?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {plans.map((plan) => {
        const yearly = plan.interval === "year";
        return (
          <article
            key={plan.id}
            className={`relative rounded-2xl border p-7 ${
              yearly
                ? "border-lumen-red/60 bg-gradient-to-b from-lumen-red/15 to-lumen-card"
                : "border-white/10 bg-lumen-card"
            }`}
          >
            {yearly && (
              <span className="absolute -top-3 right-6 rounded-full bg-lumen-red px-3 py-0.5 text-xs font-semibold">
                Mais vantajoso
              </span>
            )}
            <h3 className="text-xl font-semibold">{plan.name}</h3>
            <p className="mt-1 text-sm text-zinc-400">{plan.description}</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight">
              {formatBRL(plan.priceCents)}
              <span className="text-base font-normal text-zinc-400">
                /{plan.interval === "year" ? "ano" : "mês"}
              </span>
            </p>
            <ul className="mt-6 space-y-2 text-sm text-zinc-300">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-lumen-red" />
                  {p}
                </li>
              ))}
            </ul>
            <Link
              href={`${ctaHref}?plano=${plan.slug}`}
              className="mt-8 block rounded bg-lumen-red py-3 text-center text-sm font-semibold hover:bg-lumen-red-hover"
            >
              {ctaLabel}
            </Link>
          </article>
        );
      })}
    </div>
  );
}
