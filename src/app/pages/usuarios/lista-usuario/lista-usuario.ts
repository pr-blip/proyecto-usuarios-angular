import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit, ViewChild } from '@angular/core';
import { UsuarioService } from '../../../services/usuario-service';
import { UserModel } from '../../../models/userModel';
import { MATERIAL_IMPORTS } from '../../../shared/material-imports';
import { MatTable, MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { UsuarioForm } from '../usuario-form/usuario-form';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-lista-usuario',
  standalone:true,
  imports: [CommonModule, ...MATERIAL_IMPORTS],
  templateUrl: './lista-usuario.html',
  styleUrl: './lista-usuario.scss',
})
export class ListaUsuario implements OnInit, AfterViewInit {
  // Servicios inyectados
  private usuarioService = inject(UsuarioService);
  private dialog = inject(MatDialog);
  private toastr = inject(ToastrService);

  // Columnas a mostrar (ajustadas a tu DB: id, nombre, username, role)
  displayedColumns: string[] = ['id', 'username', 'role', 'acciones'];
  
  // Fuente de datos para la tabla
  dataSource = new MatTableDataSource<UserModel>([]);

  // Referencias a elementos de la tabla
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatTable) table!: MatTable<UserModel>;

  // Lifecycle Hooks
  ngOnInit(): void {
    this.loadUsuarios();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  // Cargar datos desde la API
  loadUsuarios(): void {
    this.usuarioService.getUsuarios().subscribe({
      next: (data) => {
        console.log('Datos recibidos del backend:', data);
        this.dataSource.data = data;
        if (this.table) {
          this.table.renderRows();
        }
      },
      error: (error) => {
        console.error('Error al cargar los usuarios:', error);
        this.toastr.error('No se pudieron cargar los usuarios', 'Error');
      },
    });
  }

  // Filtro de búsqueda
  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  // Abrir Modal para Crear, Editar o Ver Detalle
  createModificaUsuario(usuario: UserModel | null, isMod: boolean): void {
    const dialogRef = this.dialog.open(UsuarioForm, {
      width: '600px',
      height: 'auto', // Auto para que se ajuste al contenido del form de usuario
      data: { usuario, isModificar: isMod },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (!result) return;

      if (isMod && usuario) {
        // Lógica de Modificar
        this.usuarioService.modificarUsuario(result).subscribe({
          next: (data) => {
            this.toastr.success('Usuario actualizado correctamente', 'Éxito');
            this.loadUsuarios();
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
            this.toastr.error('Error al actualizar el usuario', 'Error');
          }
        });
      } else {
        // Lógica de Crear
        this.usuarioService.createUsuario(result).subscribe({
          next: (data) => {
            this.toastr.success('Usuario creado correctamente', 'Éxito');
            this.loadUsuarios();
          },
          error: (error) => {
            console.error('Error al crear:', error);
            this.toastr.error('Error al crear el usuario', 'Error');
          }
        });
      }
    });
  }

  // Eliminar Usuario (Actualizado para recibir el objeto completo)
  eliminarUsuario(usuario: UserModel): void {
    const confirmacion = confirm(
    `¿Estás seguro de eliminar al usuario "${usuario.username}"?`
    );

    if (confirmacion) {
      this.usuarioService.eliminarUsuario(usuario.id!).subscribe({
        next: () => {
          this.toastr.success('Usuario eliminado', 'Éxito');
          this.loadUsuarios();
        },
        error: (error) => {
          console.error('Error al eliminar:', error);
          this.toastr.error('No se pudo eliminar el usuario', 'Error');
       }
      });
    }
  }

}
