import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Guía del centro",
  description: "Aulas y servicios del centro",
};

const CLASES_ENLACE_CABECERA =
  "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-zinc-900"
        >
          Saltar al contenido
        </a>
        <header className="bg-zinc-900 px-6 py-4 text-white">
          <nav aria-label="Principal" className="flex gap-6">
            <Link href="/" className={CLASES_ENLACE_CABECERA}>
              Inicio
            </Link>
            <Link href="/aulas" className={CLASES_ENLACE_CABECERA}>
              Aulas
            </Link>
            <Link href="/sobre" className={CLASES_ENLACE_CABECERA}>
              Sobre la guía
            </Link>
          </nav>
        </header>
        <main
          id="contenido"
          className="mx-auto w-full max-w-3xl flex-1 px-6 py-8"
        >
          {children}
        </main>
        <footer className="px-6 py-4 text-center text-sm text-zinc-600">
          Guía del centro · Práctica de rutas, estilos y primera API
        </footer>
      </body>
    </html>
  );
}
