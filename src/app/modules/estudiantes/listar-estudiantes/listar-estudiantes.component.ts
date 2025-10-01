import { Component, OnInit } from '@angular/core';
import { Estudiante } from '../../../models/estudiante';
import { EstudianteService } from '../services/estudiante.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-estudiantes',
  templateUrl: './listar-estudiantes.component.html',
  styleUrl: './listar-estudiantes.component.css'
})
export class ListarEstudiantesComponent implements OnInit {

 estudiantes: Estudiante[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(
    private estudianteService: EstudianteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes(): void {
    this.loading = true;
    this.estudianteService.listarEstudiantes().subscribe({
      next: (data) => this.estudiantes = data,
      error: (err) => this.error = 'No se pudieron cargar los estudiantes',
      complete: () => this.loading = false
    });
  }

  crearEstudiante(): void {
    this.router.navigate(['/estudiantes/crear']);
  }

  editarEstudiante(id?: number): void {
    if (id === undefined) return;
    this.router.navigate(['/estudiantes/actualizar', id]);
  }

  eliminarEstudiante(id?: number): void {
    if (id === undefined) return;
    if (!confirm('¿Estás seguro de eliminar este estudiante?')) return;

    this.loading = true;
    this.estudianteService.eliminarEstudiante(id).subscribe({
      next: () => this.cargarEstudiantes(),
      error: (err) => {
        console.error('No se pudo eliminar el estudiante', err);
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }
}
