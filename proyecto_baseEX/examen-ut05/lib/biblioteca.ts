import { libros } from "@/datos/libros";

export function obtenerLibros(genero?: Genero): Libro[]{
    if (!genero) {
    return libros;
  }
  return libros.filter((libro) => libro.genero === genero)
}

export function obtenerLibro(id: number): Libro | undefined{
    return libros.filter((libro) => libro.id === id)
}