import { Component, OnInit } from '@angular/core';
import { Prestamo } from '../../../models/prestamo';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PrestamoService } from '../services/prestamo.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-crear-editar-prestamo',
  templateUrl: './crear-editar-prestamo.component.html',
  styleUrl: './crear-editar-prestamo.component.css'
})
export class CrearEditarPrestamoComponent implements OnInit {

  prestamoForm: FormGroup;
  idPrestamo?: number;
  loading: boolean = false;
  error: string = '';

  constructor(
    private fb: FormBuilder,
    private prestamoService: PrestamoService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.prestamoForm = this.fb.group({
      idEstudiante: [null, Validators.required],
      idLibro: [null, Validators.required],
      fechaPrestamo: [new Date().toISOString().substring(0, 10), Validators.required],
      fechaDevolucion: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idPrestamo = +id;
      this.cargarPrestamo();
    }
  }

  cargarPrestamo(): void {
    if (!this.idPrestamo) return;

    this.loading = true;
    this.prestamoService.obtenerPrestamo(this.idPrestamo).subscribe({
      next: p => this.prestamoForm.patchValue({
        idEstudiante: p.idEstudiante,
        idLibro: p.idLibro,
        fechaPrestamo: p.fechaPrestamo?.substring(0,10),
        fechaDevolucion: p.fechaDevolucion?.substring(0,10)
      }),
      error: err => this.error = 'No se pudo cargar el préstamo',
      complete: () => this.loading = false
    });
  }

  guardarPrestamo(): void {
    if (this.prestamoForm.invalid) return;

    this.loading = true;
    const formValue = this.prestamoForm.value;

    const prestamo: Prestamo = {
      idEstudiante: formValue.idEstudiante,
      idLibro: formValue.idLibro,
      fechaPrestamo: formValue.fechaPrestamo,
      fechaDevolucion: formValue.fechaDevolucion || null
    };

    this.prestamoService.crearPrestamo(prestamo).subscribe({
      next: () => this.router.navigate(['/prestamos']),
      error: err => {
        console.error('Error al guardar préstamo:', err);
        this.error = 'Error al guardar el préstamo';
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }

  cancelar(): void {
    this.router.navigate(['/prestamos']);
  }
}
