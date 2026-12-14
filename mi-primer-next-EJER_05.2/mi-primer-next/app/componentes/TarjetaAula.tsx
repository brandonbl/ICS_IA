import Link from "next/link";
import BotonFavorita from "@/app/componentes/BotonFavorita";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import type { Aula } from "@/lib/tipos";

interface PropsTarjetaAula {
  aula: Aula;
}

export default function TarjetaAula({ aula }: PropsTarjetaAula) {
  return (
    <article className="rounded-lg border border-zinc-300 bg-white p-4">
      <h2 className="mb-1 text-xl font-semibold">
        <Link
          href={`/aulas/${aula.id}`}
          className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          {aula.nombre}
        </Link>
      </h2>
      <p className="mb-1">
        <EtiquetaTipo tipo={aula.tipo} />
      </p>
      <p>
        Planta {aula.planta} · Capacidad: {aula.capacidad} personas
      </p>
      <BotonFavorita />
    </article>
  );
}
