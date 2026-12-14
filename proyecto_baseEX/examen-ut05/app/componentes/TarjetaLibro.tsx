import { ETIQUETAS_GENERO, Libro } from "@/lib/tipos";

interface PropsTarjetaLibro{
    libro: Libro
}

export default function TarjetaLibro({ libro }: PropsTarjetaLibro) {
    return(
        <article className="rounded-lg border border-zinc-300 bg-white p-4">
            <h2 className="mb-1 text-xl font-semibold">
                <link href={`/libros/${libro.id}`} 
                className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900">
                    {libro.autor}
                </link>
            </h2>

            <p className="mb-1">
                {ETIQUETAS_GENERO [{libro.paginas}]}
            </p>
        </article>
    )
}