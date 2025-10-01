import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListarInventariosComponent } from './listar-inventarios/listar-inventarios.component';
import { ActualizarInventariosComponent } from './actualizar-inventarios/actualizar-inventarios.component';

const routes: Routes = [
    
  { path: '', component: ListarInventariosComponent },
  { path: 'actualizar/:id', component: ActualizarInventariosComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InventariosRoutingModule { }