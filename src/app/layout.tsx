import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Lumen — Área de membros",
    template: "%s · Lumen",
  },
  description:
    "Cursos em vídeo, áudio e apostila. Uma área de membros com cara de cinema.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={outfit.variable}>
      <body className="font-sans antialiased bg-lumen-black text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
