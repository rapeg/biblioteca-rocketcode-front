import { Component, OnInit } from '@angular/core';
import { Libro } from '../../../models/libro';
import { LibroService } from '../services/libro.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-libros',
  templateUrl: './listar-libros.component.html',
  styleUrl: './listar-libros.component.css'
})
export class ListarLibrosComponent implements OnInit {

  libros: Libro[] = [];
  loading = false;
  error: string | null = null;

  
  constructor(private libroService: LibroService, private router: Router) {}

  ngOnInit(): void {
    this.load();
  }

    load(): void {
    this.loading = true;
    this.libroService.getAll().subscribe({
      next: data => { this.libros = data; this.loading = false; },
      error: err => { this.error = err.message || 'Error al cargar'; this.loading = false; }
    });
  }
  crear() {
    this.router.navigate(['/libros/nuevo']);
  }

  editar(id: number) {
    this.router.navigate(['/libros/editar', id]);
  }

  detalle(id: number) {
    this.router.navigate(['/libros/detalle', id]);
  }

  eliminar(id: number) {
    if (!confirm('¿Eliminar este libro?')) return;
    this.libroService.delete(id).subscribe(() => this.load());
  }

}
