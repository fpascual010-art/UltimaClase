import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AltaEmpleadosPage } from './alta-empleados.page';

describe('AltaEmpleadosPage', () => {
  let component: AltaEmpleadosPage;
  let fixture: ComponentFixture<AltaEmpleadosPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AltaEmpleadosPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
