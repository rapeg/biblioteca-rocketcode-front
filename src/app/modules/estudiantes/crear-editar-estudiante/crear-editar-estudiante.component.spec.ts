import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearEditarEstudianteComponent } from './crear-editar-estudiante.component';

describe('CrearEditarEstudianteComponent', () => {
  let component: CrearEditarEstudianteComponent;
  let fixture: ComponentFixture<CrearEditarEstudianteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearEditarEstudianteComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CrearEditarEstudianteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
