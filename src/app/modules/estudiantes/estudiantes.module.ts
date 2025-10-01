import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EstudiantesRoutingModule } from './estudiantes-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListarEstudiantesComponent } from './listar-estudiantes/listar-estudiantes.component';
import { CrearEditarEstudianteComponent } from './crear-editar-estudiante/crear-editar-estudiante.component';


@NgModule({
  declarations: [
    ListarEstudiantesComponent,
    CrearEditarEstudianteComponent
  ],
  imports: [
    CommonModule,
    EstudiantesRoutingModule,
    ReactiveFormsModule,
    FormsModule

  ]
})
export class EstudiantesModule { }
