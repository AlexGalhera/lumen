import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  className,
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-baseline gap-0.5 select-none tracking-tight",
        className
      )}
    >
      <span className="text-2xl font-semibold text-lumen-red">LUMEN</span>
    </Link>
  );
}
