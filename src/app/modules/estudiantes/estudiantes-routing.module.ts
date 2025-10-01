import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarEstudiantesComponent } from './listar-estudiantes/listar-estudiantes.component';
import { CrearEditarEstudianteComponent } from './crear-editar-estudiante/crear-editar-estudiante.component';

const routes: Routes = [
   { path: '', component: ListarEstudiantesComponent },
   { path: 'crear', component: CrearEditarEstudianteComponent },
  { path: 'actualizar/:id', component: CrearEditarEstudianteComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EstudiantesRoutingModule { }
