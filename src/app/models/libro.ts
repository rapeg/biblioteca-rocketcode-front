export interface Libro {
  idLibro?: number;   // opcional en create
  titulo: string;
  autor: string;
  isbn: string;
  categoria?: string;
}