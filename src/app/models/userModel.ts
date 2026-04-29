export interface UserModel {
  id?: number;          // El signo '?' significa que es opcional (no existe al crear uno nuevo)
  nombre: string;       // Nombre completo del usuario
  username: string;     // Este es el email/usuario para el login
  password?: string;    // Opcional para cuando solo consultas la lista
  role: string;         // 'admin', 'user', etc.
  estado: boolean;      // true para activo, false para inactivo
}

