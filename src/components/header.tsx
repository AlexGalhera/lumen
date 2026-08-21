import Link from "next/link";
import { auth, signOut } from "@/auth";
import { Logo } from "@/components/logo";
import { userCanWatch } from "@/lib/subscription";

export async function AppHeader() {
  const session = await auth();
  const isAdmin = session?.user?.role === "ADMIN";
  let subscribed = false;
  if (session?.user?.id) {
    subscribed = await userCanWatch(session.user.id, session.user.role);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-lumen-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo href={session ? "/browse" : "/"} />
          {session && (
            <nav className="hidden items-center gap-5 text-sm text-zinc-300 md:flex">
              <Link href="/browse" className="hover:text-white">
                Início
              </Link>
              <Link href="/comunidade" className="hover:text-white">
                Comunidade
              </Link>
              <Link href="/planos" className="hover:text-white">
                Planos
              </Link>
              {isAdmin && (
                <Link href="/admin" className="hover:text-white">
                  Admin
                </Link>
              )}
            </nav>
          )}
        </div>
        <div className="flex items-center gap-3 text-sm">
          {!session ? (
            <>
              <Link href="/login" className="text-zinc-300 hover:text-white">
                Entrar
              </Link>
              <Link
                href="/cadastro"
                className="rounded bg-lumen-red px-3 py-1.5 font-medium text-white hover:bg-lumen-red-hover"
              >
                Começar
              </Link>
            </>
          ) : (
            <>
              {!subscribed && !isAdmin && (
                <Link
                  href="/assinatura"
                  className="hidden rounded bg-lumen-red px-3 py-1.5 text-xs font-semibold uppercase tracking-wide sm:inline-block"
                >
                  Assinar
                </Link>
              )}
              <Link
                href="/conta"
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 hover:bg-white/10"
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-lumen-red text-xs font-semibold">
                  {(session.user.name ?? "U").slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden max-w-[10rem] truncate text-zinc-200 sm:inline">
                  {session.user.name}
                </span>
              </Link>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
              >
                <button className="text-zinc-400 hover:text-white" type="submit">
                  Sair
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function PublicHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <div className="flex items-center gap-3">
          <Link href="/login" className="text-sm text-zinc-200 hover:text-white">
            Entrar
          </Link>
          <Link
            href="/cadastro"
            className="rounded bg-lumen-red px-4 py-2 text-sm font-semibold hover:bg-lumen-red-hover"
          >
            Começar agora
          </Link>
        </div>
      </div>
    </header>
  );
}
