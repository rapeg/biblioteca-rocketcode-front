import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarPrestamosComponent } from './listar-prestamos/listar-prestamos.component';
import { CrearEditarPrestamoComponent } from './crear-editar-prestamo/crear-editar-prestamo.component';

const routes: Routes = [
  { path: '', component: ListarPrestamosComponent },
  { path: 'crear', component: CrearEditarPrestamoComponent },
  { path: 'actualizar/:id', component: CrearEditarPrestamoComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrestamosRoutingModule { }
