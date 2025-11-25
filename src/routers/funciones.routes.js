import {
  crearDatos,
  consultarDatos,
  eliminarDatos,
  actualizarDatos,
} from "../controllers/funciones.controller.js";
import { Router } from "express";
const router = Router();

/* CONFIGURO LAS RUTAS */
router.post("/crear", crearDatos);
router.get("/consultar", consultarDatos);
router.delete("/eliminar/:id_proveedor", eliminarDatos);
router.put("/actualizar/:id_proveedor", actualizarDatos);

export default router;
