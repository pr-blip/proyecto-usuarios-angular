import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserModel } from '../models/userModel'; // Tu nuevo modelo
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private http = inject(HttpClient);
  // Agrego 'usuarios' a tus endpoints en environment.ts
  private apiUrl = `${environment.apiUrl}${environment.endpoints.usuarios}`;

  // Obtener todos los usuarios
  getUsuarios(): Observable<UserModel[]> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });
    return this.http.get<UserModel[]>(this.apiUrl, { headers });
  }

  // Crear un nuevo usuario
  createUsuario(usuario: UserModel): Observable<UserModel> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });
    return this.http.post<UserModel>(`${this.apiUrl}/usuarios`, usuario, { headers });
  }

  // Modificar usuario
  modificarUsuario(usuario: UserModel): Observable<UserModel> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });
    // Usamos patch o put según tu API
    return this.http.patch<UserModel>(`${this.apiUrl}/${usuario.id}`, usuario, { headers });
  }

  // Eliminar usuario
  eliminarUsuario(id: number): Observable<void> {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({ token: token });
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}
