import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LibrosRoutingModule } from './libros-routing.module';
import { ListarLibrosComponent } from './listar-libros/listar-libros.component';
import { CrearEditarLibroComponent } from './crear-editar-libro/crear-editar-libro.component';
import { ReactiveFormsModule } from '@angular/forms';
import { DetalleLibroComponent } from './detalle-libro/detalle-libro.component';


@NgModule({
  declarations: [
    ListarLibrosComponent,
    CrearEditarLibroComponent,
    DetalleLibroComponent
  ],
  imports: [
    CommonModule,
    LibrosRoutingModule,
    ReactiveFormsModule
  ]
})
export class LibrosModule { }
