import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarLibrosComponent } from './listar-libros/listar-libros.component';
import { CrearEditarLibroComponent } from './crear-editar-libro/crear-editar-libro.component';
import { DetalleLibroComponent } from './detalle-libro/detalle-libro.component';

const routes: Routes = [
  { path: '', component: ListarLibrosComponent },
  { path: 'nuevo', component: CrearEditarLibroComponent },
  { path: 'editar/:id', component: CrearEditarLibroComponent },
  { path: 'detalle/:id', component: DetalleLibroComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LibrosRoutingModule { }
