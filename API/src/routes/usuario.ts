import { UsuarioController } from "../controllers/UsuarioController";
import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { createUpateUsuarioDto } from "../dtos/UsuarioDto";

const ROUTES = Router();

ROUTES.get("/:id", UsuarioController.getUsuarioById);
ROUTES.get("/", UsuarioController.getUsuarios);

ROUTES.post(
  "/",
  validateRequest({ body: createUpateUsuarioDto }),
  UsuarioController.createUsuarios,
);

ROUTES.patch("/:id", UsuarioController.updateUsuario);
ROUTES.delete("/:id", UsuarioController.deleteUsuario);

export default ROUTES;
