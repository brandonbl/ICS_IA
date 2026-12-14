import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Biblioteca del centro",
  description: "Catálogo de libros de la biblioteca del centro",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
        <header className="bg-zinc-900 px-6 py-4 text-white">
          <nav aria-label="Principal" className="mx-auto flex max-w-3xl gap-6">
            <Link href="/" className="hover:underline">
              Inicio
            </Link>
            <Link href="/libros" className="hover:underline">
              Libros
            </Link>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}