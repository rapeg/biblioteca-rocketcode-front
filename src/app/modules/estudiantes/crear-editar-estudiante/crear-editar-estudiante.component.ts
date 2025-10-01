import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EstudianteService } from '../services/estudiante.service';
import { ActivatedRoute, Router } from '@angular/router';

import { Estudiante } from '../../../models/estudiante';

@Component({
  selector: 'app-crear-editar-estudiante',
  templateUrl: './crear-editar-estudiante.component.html',
  styleUrl: './crear-editar-estudiante.component.css'
})
export class CrearEditarEstudianteComponent implements OnInit {

 estudianteForm: FormGroup;
  idEstudiante!: number;
  loading: boolean = false;
  error: string = '';

  constructor(
    private fb: FormBuilder,
    private estudianteService: EstudianteService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.estudianteForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      matricula: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.idEstudiante = +id;
      this.cargarEstudiante();
    }
  }

  cargarEstudiante(): void {
    this.loading = true;
    this.estudianteService.obtenerPorId(this.idEstudiante).subscribe({
      next: (est) => this.estudianteForm.patchValue(est),
      error: (err) => this.error = 'No se pudo cargar el estudiante',
      complete: () => this.loading = false
    });
  }

guardarEstudiante(): void {
  if (this.estudianteForm.invalid) return;

  this.loading = true;
  const estudianteData = this.estudianteForm.value;

  const request$ = this.idEstudiante
    ? this.estudianteService.actualizarEstudiante(this.idEstudiante, estudianteData)
    : this.estudianteService.crearEstudiante(estudianteData);

  request$.subscribe({
    next: () => this.router.navigate(['/estudiantes']),
    error: (err) => {
      this.error = 'Error al guardar estudiante';
      console.error(err);
      this.loading = false;
    },
    complete: () => this.loading = false
  });
}

  cancelar(): void {
    this.router.navigate(['/estudiantes']);
  }
}
