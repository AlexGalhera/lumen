import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { Logo } from "@/components/logo";
import { LoginForm } from "./ui";

export const metadata = { title: "Entrar" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await auth();
  if (session?.user) redirect("/browse");
  const params = await searchParams;
  return (
    <main className="relative flex min-h-screen items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url(https://picsum.photos/seed/lumen-login/1600/900)" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative w-full max-w-md rounded-2xl border border-white/10 bg-black/70 p-8 backdrop-blur">
        <Logo />
        <h1 className="mt-6 text-2xl font-semibold">Entrar</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Use o e-mail e a senha da sua conta Lumen.
        </p>
        <LoginForm callbackUrl={params.callbackUrl} />
      </div>
    </main>
  );
}
