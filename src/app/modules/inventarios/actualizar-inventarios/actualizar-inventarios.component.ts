import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InventarioService, TipoOperacion } from '../services/inventario.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Inventario } from '../../../models/inventario';

@Component({
  selector: 'app-actualizar-inventarios',
  templateUrl: './actualizar-inventarios.component.html',
  styleUrl: './actualizar-inventarios.component.css'
})
export class ActualizarInventariosComponent implements OnInit {


  inventarioForm: FormGroup;
  idInventario!: number;
  loading: boolean = false;
  error: string = '';
  tiposOperacion = TipoOperacion; // para select en HTML

  constructor(
    private fb: FormBuilder,
    private inventarioService: InventarioService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.inventarioForm = this.fb.group({
      cantidad: [0, [Validators.required, Validators.min(0)]],
      idLibro: [0, Validators.required],
      tipoOperacion: [TipoOperacion.SUMA, Validators.required] // valor por defecto SUMA
    });
  }

  ngOnInit(): void {
    this.idInventario = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarInventario();
  }

  cargarInventario(): void {
    this.loading = true;
    this.inventarioService.obtenerPorId(this.idInventario).subscribe({
      next: (inv: Inventario) => {
        this.inventarioForm.patchValue({
          cantidad: inv.cantidad,
          idLibro: inv.idLibro,
          tipoOperacion: TipoOperacion.SUMA // puedes usar RESTA si quieres
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'No se pudo cargar el inventario';
        console.error(err);
        this.loading = false;
      }
    });
  }

  actualizarInventario(): void {
    if (this.inventarioForm.invalid) return;

    this.loading = true;
    const actualizar = this.inventarioForm.value;
    // actualizar = { cantidad, idLibro, tipoOperacion }

    this.inventarioService.actualizarInventario(this.idInventario, actualizar).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/inventarios']);
      },
      error: (err) => {
        this.error = 'Error al actualizar inventario';
        console.error(err);
        this.loading = false;
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/inventarios']);
  }
}
