import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrestamosRoutingModule } from './prestamos-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListarPrestamosComponent } from './listar-prestamos/listar-prestamos.component';
import { CrearEditarPrestamoComponent } from './crear-editar-prestamo/crear-editar-prestamo.component';


@NgModule({
  declarations: [
    ListarPrestamosComponent,
    CrearEditarPrestamoComponent
  ],
  imports: [
    CommonModule,
    PrestamosRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class PrestamosModule { }
