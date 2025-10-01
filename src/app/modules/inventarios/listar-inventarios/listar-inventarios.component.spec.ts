import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarInventariosComponent } from './listar-inventarios.component';

describe('ListarInventariosComponent', () => {
  let component: ListarInventariosComponent;
  let fixture: ComponentFixture<ListarInventariosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarInventariosComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListarInventariosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
