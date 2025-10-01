import { Component, OnInit } from '@angular/core';
import { Inventario } from '../../../models/inventario';
import { InventarioService } from '../services/inventario.service';

@Component({
  selector: 'app-listar-inventarios',
  templateUrl: './listar-inventarios.component.html',
  styleUrl: './listar-inventarios.component.css'
})
export class ListarInventariosComponent  implements OnInit {

  inventarios: Inventario[] = [];
  loading: boolean = false;
  error: string = '';

  constructor(private inventarioService: InventarioService) { }

  ngOnInit(): void {
    this.cargarInventarios();
  }

  cargarInventarios(): void {
    this.loading = true;
    this.inventarioService.listarInventarios().subscribe({
      next: (data) => {
        this.inventarios = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar inventarios';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
