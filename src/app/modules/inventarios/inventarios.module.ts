import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InventariosRoutingModule } from './inventarios-routing.module';
import { ActualizarInventariosComponent } from './actualizar-inventarios/actualizar-inventarios.component';
import { ListarInventariosComponent } from './listar-inventarios/listar-inventarios.component';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    ListarInventariosComponent,
    ActualizarInventariosComponent
  ],
  imports: [
    CommonModule,
    InventariosRoutingModule,
    ReactiveFormsModule
  ]
})
export class InventariosModule { }
