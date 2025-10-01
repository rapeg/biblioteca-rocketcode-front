import { Component, OnInit } from '@angular/core';
import { PrestamoService } from '../services/prestamo.service';
import { Router } from '@angular/router';
import { Prestamo } from '../../../models/prestamo';

@Component({
  selector: 'app-listar-prestamos',
  templateUrl: './listar-prestamos.component.html',
  styleUrl: './listar-prestamos.component.css'
})
export class ListarPrestamosComponent implements OnInit {

  prestamos: Prestamo[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(
    private prestamoService: PrestamoService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarPrestamos();
  }

  cargarPrestamos(): void {
    this.loading = true;
    this.prestamoService.listarPrestamos().subscribe({
      next: data => this.prestamos = data,
      error: err => {
        console.error(err);
        this.error = 'No se pudieron cargar los préstamos';
      },
      complete: () => this.loading = false
    });
  }

  crearPrestamo(): void {
    this.router.navigate(['/prestamos/crear']);
  }

  devolverPrestamo(id?: number): void {
    if (id === undefined) return;
    if (!confirm('¿Marcar este préstamo como devuelto?')) return;

    this.loading = true;
    this.prestamoService.devolverPrestamo(id).subscribe({
      next: () => this.cargarPrestamos(),
      error: err => {
        console.error(err);
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }

  eliminarPrestamo(id?: number): void {
    if (id === undefined) return;
    if (!confirm('¿Estás seguro de eliminar este préstamo?')) return;

    this.loading = true;
    this.prestamoService.eliminarPrestamo(id).subscribe({
      next: () => this.cargarPrestamos(),
      error: err => {
        console.error(err);
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }
}
