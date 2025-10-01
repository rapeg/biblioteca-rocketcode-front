export interface Prestamo {
  idPrestamo?: number;
  idEstudiante: number;
  idLibro: number;
  fechaPrestamo?: string; // ISO string
  fechaDevolucion?: string; // ISO string
  estado?: 'PRESTADO' | 'DISPONIBLE';
}
