import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibroService } from '../services/libro.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Libro } from '../../../models/libro';

@Component({
  selector: 'app-crear-editar-libro',
  templateUrl: './crear-editar-libro.component.html',
  styleUrl: './crear-editar-libro.component.css'
})
export class CrearEditarLibroComponent implements OnInit {

  form!: FormGroup;
  id?: number;
  isEdit = false;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private libroService: LibroService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

   ngOnInit(): void {
    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      autor: ['', [Validators.required]],
      isbn: ['', [Validators.required]],
      categoria: ['']
    });
  

  
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.id;

    if (this.isEdit) {
      this.libroService.getById(this.id!).subscribe(l => this.form.patchValue(l));
    }
  }

   submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const libro: Libro = this.form.value;

    if (this.isEdit) {
      this.libroService.update(this.id!, libro).subscribe({
        next: () => this.router.navigate(['/libros']),
        error: () => this.loading = false
      });
    } else {
      this.libroService.create(libro).subscribe({
        next: () => this.router.navigate(['/libros']),
        error: () => this.loading = false
      });
    }
  }
}
