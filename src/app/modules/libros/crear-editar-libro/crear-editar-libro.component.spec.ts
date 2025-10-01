import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearEditarLibroComponent } from './crear-editar-libro.component';

describe('CrearEditarLibroComponent', () => {
  let component: CrearEditarLibroComponent;
  let fixture: ComponentFixture<CrearEditarLibroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearEditarLibroComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CrearEditarLibroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
