import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActualizarInventariosComponent } from './actualizar-inventarios.component';

describe('ActualizarInventariosComponent', () => {
  let component: ActualizarInventariosComponent;
  let fixture: ComponentFixture<ActualizarInventariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActualizarInventariosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ActualizarInventariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
