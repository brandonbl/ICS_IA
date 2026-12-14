import FiltroTipo from "@/app/componentes/FiltroGenero";
import TarjetaAula from "@/app/componentes/TarjetaLibro";
import { obtenerLibro, obtenerLibros } from "@/lib/biblioteca";

interface PropsPaginaAulas {
  searchParams: Promise<{ tipo?: string | string[] }>;
}

export default async function PaginaAulas({ searchParams }: PropsPaginaAulas) {
  const { tipo } = await searchParams;
  const LI = tipo(tipo) ? tipo : undefined;
  const libros = obtenerLibros(FiltroTipo);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Aulas</h1>
      <FiltroTipo libro = {FiltroTipo} />
      <p className="mb-4 text-sm text-zinc-600">
        {libros.length} {libros.length === 1 ? "resultado" : "resultados"}
      </p>
      <ul className="grid gap-4">
        {libros.map((libro) => (
          <li key={libro.id}>
            <TarjetaAula libro={libro} />
          </li>
        ))}
      </ul>
    </>
  );
}