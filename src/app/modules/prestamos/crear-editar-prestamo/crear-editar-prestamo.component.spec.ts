import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearEditarPrestamoComponent } from './crear-editar-prestamo.component';

describe('CrearEditarPrestamoComponent', () => {
  let component: CrearEditarPrestamoComponent;
  let fixture: ComponentFixture<CrearEditarPrestamoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearEditarPrestamoComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CrearEditarPrestamoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
