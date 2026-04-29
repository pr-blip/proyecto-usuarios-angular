import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { UserModel } from '../../../models/userModel';



@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [CommonModule, MATERIAL_IMPORTS, ReactiveFormsModule, MatDialogModule],
  templateUrl: './usuario-form.html',
  styleUrl: './usuario-form.scss',
})
export class UsuarioForm {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<UsuarioForm>);
  
  // Datos recibidos del componente padre
  public data = inject(MAT_DIALOG_DATA) as { usuario: UserModel | null; isModificar: boolean };

  public hidePassword = true; // Control para mostrar/ocultar contraseña

  public form = this.fb.group({
    id: [{ value: this.data.usuario?.id || null, disabled: true }],
    
    username: [
      this.data.usuario?.username || '',
      [Validators.required, Validators.email],
    ],

    // La contraseña es obligatoria solo si es un usuario nuevo
    password: [
      '', 
      this.data.usuario ? [] : [Validators.required, Validators.minLength(6)]
    ],

    role: [
      this.data.usuario?.role || 'user',
      [Validators.required],
    ],

    estado: [
      this.data.usuario?.estado ?? true, // Si es nulo, por defecto true
    ],
  });

  constructor() {
    console.log('Datos de usuario recibidos:', this.data);
    
    // Si es modo "Vista/Detalle" (no es modificar y hay un objeto usuario)
    if (!this.data.isModificar && this.data.usuario) {
      this.form.disable();
    }
  }

  guardar() {
    if (this.form.valid) {
      // getRawValue() captura el ID aunque esté deshabilitado
      const usuarioData = this.form.getRawValue() as UserModel;
      
      // Si el password está vacío (en edición), lo eliminamos para no sobreescribir con vacío
      if (!usuarioData.password) {
        delete usuarioData.password;
      }

      if (this.data.isModificar && !usuarioData.id) {
        console.log("ID invalido: ", usuarioData.id);
        return;
        
      }
      console.log('Enviando usuario:', usuarioData);
      this.dialogRef.close(usuarioData);
    }
  }

  cancelar() {
    this.dialogRef.close();
  }
}

