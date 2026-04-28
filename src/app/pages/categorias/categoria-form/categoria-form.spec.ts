import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriaForm } from './categoria-form';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog'
import{NoopAnimationsModule} from '@angular/platform-browser/animations'


describe('CategoriaForm', () => {
  let component: CategoriaForm;
  let fixture: ComponentFixture<CategoriaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriaForm, NoopAnimationsModule],
      providers: [
        // Simulamos el MatDialogRef
        { provide: MatDialogRef, useValue: { close: () => {} } },
        // Simulamos los datos que recibe el diálogo
        { 
          provide: MAT_DIALOG_DATA, 
          useValue: { 
            categoria: null, 
            isModificar: false 
          } 
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriaForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
