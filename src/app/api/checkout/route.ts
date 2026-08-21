import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { subscribeDemo } from "@/actions/subscription";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "login" }, { status: 401 });

  const { planId } = await req.json();
  const plan = await prisma.plan.findUnique({ where: { id: planId } });
  if (!plan) return NextResponse.json({ error: "plano" }, { status: 400 });

  if (!process.env.STRIPE_SECRET_KEY) {
    await subscribeDemo(plan.id);
    return NextResponse.json({ url: "/conta?sucesso=1" });
  }

  const Stripe = (await import("stripe")).default;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const origin = process.env.AUTH_URL ?? "http://localhost:3000";

  const checkout = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: session.user.email ?? undefined,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "brl",
          unit_amount: plan.priceCents,
          recurring: { interval: plan.interval },
          product_data: { name: `Lumen ${plan.name}` },
        },
      },
    ],
    metadata: { userId: session.user.id, planId: plan.id },
    success_url: `${origin}/conta?sucesso=1`,
    cancel_url: `${origin}/assinatura`,
  });

  return NextResponse.json({ url: checkout.url });
}
