
import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { Categoria } from '../../../models/categoria.model';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common'; 


@Component({
  selector: 'app-categoria-form',
  standalone:true,
  imports: [CommonModule,MATERIAL_IMPORTS, ReactiveFormsModule, MatDialogModule],
  templateUrl: './categoria-form.html',
  styleUrl: './categoria-form.scss',
})
export class CategoriaForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<CategoriaForm>);
  //Debe ser pública para el HTML
   public data = inject(MAT_DIALOG_DATA) as { categoria: Categoria | null; isModificar: boolean };

   public form = this.fb.group({
    id: [{ value: this.data.categoria?.id || '', disabled: true }],

    nombre: [
      this.data.categoria?.nombre || '',
      [Validators.required, Validators.minLength(3), Validators.maxLength(100)],
    ],

    descripcion: [
      this.data.categoria?.descripcion || '',
      [Validators.required, Validators.maxLength(500)],
    ],
  });
   
  constructor() {
    //Lógica de deshabilitaR PARA MODO "Detalle" o "Vista"
    console.log('Datos recibidos:', this.data);
    //detalle
    if (!this.data.isModificar && this.data.categoria) {
      this.form.disable();
    }
  }

  guardar() {
    // getRawValue() es perfecto porque captura el 'id' aunque esté disabled
    if (this.form.valid) {
      const categoriaData = this.form.getRawValue() as Categoria;

      console.log('Datos a guardar:', categoriaData);
      this.dialogRef.close(categoriaData);
    }
  }
  //  Es buena práctica tener un método para cerrar sin guardar
  cancelar() {
    this.dialogRef.close();
  }
}

