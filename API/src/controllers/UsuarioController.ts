import { Request, Response } from "express";
import { getRepository } from "typeorm";
import { AppDataSource } from "../data-source";
import { Usuario } from "../entities/Usuario";
export class UsuarioController {
  // user-related methods would go here

  static getUsuarioById = async (req: Request, res: Response) => {
    try {
      const id = Number(req.params.id);

      const repo = AppDataSource.getRepository(Usuario);
      const usuario = await repo.findOneBy({ id });

      if (!usuario) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      return res.json(usuario);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener usuario" });
  }
};


  static getUsuarios = async (req: Request, res: Response) => {
    try {
      const repo = AppDataSource.getRepository(Usuario);
      const usuarios = await repo.find();

      return res.json(usuarios);
    } catch (error) {
      return res.status(500).json({ message: "Error al obtener usuarios" });
  }
};

  static createUsuarios = async (req: Request, res: Response) => {
    try {
      const { username, password, role } = req.body;

      //reglas de negocio para crear un usuario

      const repo = AppDataSource.getRepository(Usuario);

      //verificar si el username ya existe
      const existingUser = await repo.findOneBy({ username });

      if (existingUser) {
        return res
          .status(400)
          .json({
            message: "El nombre de usuario (correo electrónico) ya existe",
          });
      }

      //hashear la contraseña antes de guardarla (opcional, pero recomendado)

      //crear el nuevo usuario
      const newUser = repo.create({ username, password, role });

      //enviar a hashear la contraseña
      newUser.hashPassword();

      await repo.save(newUser);

      return res.status(201).json({ message: "Usuario creado exitosamente" });
    } catch (error) {
      return res.status(500).json({ message: "Error al crear el usuario" });
  }
};

    static updateUsuario = async (req: Request, res: Response) => {
      try {
        const id = Number(req.params.id);
        const { username, password, role } = req.body;

        const repo = AppDataSource.getRepository(Usuario);
        const usuario = await repo.findOneBy({ id });

        if (!usuario) {
          return res.status(404).json({ message: "Usuario no encontrado" });
        }

        // actualizar campos
        usuario.username = username ?? usuario.username;
        usuario.role = role ?? usuario.role;

        if (password) {
          usuario.password = password;
          usuario.hashPassword();
        }

        await repo.save(usuario);

        return res.json({ message: "Usuario actualizado correctamente" });
      } catch (error) {
        return res.status(500).json({ message: "Error al actualizar usuario" });
    }
  };

    static deleteUsuario = async (req: Request, res: Response) => {
      try {
        const id = Number(req.params.id);

        const repo = AppDataSource.getRepository(Usuario);
        const usuario = await repo.findOneBy({ id });

        if (!usuario) {
          return res.status(404).json({ message: "Usuario no encontrado" });
        }

        await repo.remove(usuario);

        return res.json({ message: "Usuario eliminado correctamente" });
      } catch (error) {
        return res.status(500).json({ message: "Error al eliminar usuario" });
    }
  };

}
