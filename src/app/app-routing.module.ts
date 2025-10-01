import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './modules/dashboard/dashboard.component';
import { MainLayoutComponent } from './modules/layout/main-layout/main-layout.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'libros',
        loadChildren: () =>
          import('./modules/libros/libros.module').then(m => m.LibrosModule)
      },
      {
        path: 'inventarios',
        loadChildren: () =>
          import('./modules/inventarios/inventarios.module').then(m => m.InventariosModule)
      },
      {
        path: 'estudiantes',
        loadChildren: () =>
          import('./modules/estudiantes/estudiantes.module').then(m => m.EstudiantesModule)
      },
      {
        path: 'prestamos',
        loadChildren: () =>
          import('./modules/prestamos/prestamos.module').then(m => m.PrestamosModule)
      },
    ]
  },
  { path: '**', redirectTo: '' } // cualquier ruta no existente
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
