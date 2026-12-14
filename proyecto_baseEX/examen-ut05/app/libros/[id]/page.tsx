import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerLibro } from "@/lib/biblioteca";
import { ETIQUETAS_GENERO } from "@/lib/tipos";

interface PropsPaginaDetalleLibro {
  params: Promise<{ id: string }>;
}

export default async function PaginaDetalleLibro({
  params,
}: PropsPaginaDetalleLibro) {
  const { id } = await params;
  const libro = obtenerLibro(Number(id));

  if (!libro) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">{libro.titulo}</h1>
      <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <dt className="font-medium">Autor</dt>
        <dd>{libro.autor}</dd>
        <dt className="font-medium">Género</dt>
        <dd>{ETIQUETAS_GENERO[libro.genero]}</dd>
        <dt className="font-medium">Páginas</dt>
        <dd>{libro.paginas}</dd>
        <dt className="font-medium">Año</dt>
        <dd>{libro.anio}</dd>
      </dl>
      <Link href="/libros" className="underline underline-offset-4">
        Volver al catálogo
      </Link>
    </>
  );
}