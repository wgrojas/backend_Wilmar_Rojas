// Importo la conexión a la base de datos
import connection from "../../lib/db.js";

/* ===========================
   CREAR PROVEEDOR
=========================== */
export const crearDatos = (req, res) => {
  console.log("🚀 ~ crearDatos ~ body recibido:", req.body);
  console.log("He ingresado a la función crearDatos!");
  const { nombre, telefono, direccion, correo } = req.body;

  if (!nombre || !telefono || !direccion || !correo) {
    return res.status(400).json({ error: "Faltan datos en la solicitud." });
  }

  const sqlVerificar =
    "SELECT * FROM proveedor WHERE nombre = ? OR correo = ?";
  const paramsVerificar = [nombre, correo];

  connection.query(sqlVerificar, paramsVerificar, (err, results) => {
    if (err) {
      console.error("Error al verificar proveedor:", err);
      return res.status(500).json({ error: "Error al verificar el proveedor." });
    }

    if (results.length > 0) {
      return res.status(409).json({
        message: "El proveedor ya está registrado.",
      });
    }

    const sqlInsertar =
      "INSERT INTO proveedor (nombre, telefono, direccion, correo) VALUES (?, ?, ?, ?)";
    const paramsInsertar = [nombre, telefono, direccion, correo];

    connection.query(sqlInsertar, paramsInsertar, (err, result) => {
      if (err) {
        console.error("Error al crear proveedor:", err);
        return res.status(500).json({ error: "Error al crear el proveedor." });
      }

      return res.status(201).json({
        message: "Proveedor creado correctamente",
        id_proveedor: result.insertId,
      });
    });
  });
};

/* ===========================
   CONSULTAR PROVEEDORES
=========================== */
export const consultarDatos = (req, res) => {
  const sql = "SELECT * FROM proveedor";
  console.log("He ingresado a la función consultarDatos!");

  connection.query(sql, (err, results) => {
    if (err) {
      console.error("Error al consultar los proveedores:", err);
      return res
        .status(500)
        .json({ error: "Error al consultar los datos del proveedor." });
    }

    return res.status(200).json({
      message: "Consulta realizada correctamente",
      total: results.length,
      data: results,
    });
  });
};

/* ===========================
   ELIMINAR PROVEEDOR POR ID
=========================== */
export const eliminarDatos = (req, res) => {
  console.log("He ingresado a la función eliminarDatos!");

  const { id_proveedor } = req.params;

  if (!id_proveedor) {
    return res.status(400).json({ error: "No se envió el ID del proveedor." });
  }

  const sql = "DELETE FROM proveedor WHERE id_proveedor = ?";

  connection.query(sql, [id_proveedor], (err, result) => {
    if (err) {
      console.error("Error al eliminar proveedor:", err);
      return res.status(500).json({ error: "Error al eliminar el proveedor." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Proveedor no encontrado." });
    }

    return res.status(200).json({
      message: "Proveedor eliminado correctamente",
      id_proveedor,
    });
  });
};

/* ===========================
   ACTUALIZAR PROVEEDOR POR ID
=========================== */
export const actualizarDatos = (req, res) => {
  console.log("He ingresado a la función actualizarDatos!");

  const { id_proveedor } = req.params;
  const { nombre, telefono, direccion, correo } = req.body;

  if (!id_proveedor) {
    return res.status(400).json({ error: "Falta el ID del proveedor." });
  }

  if (!nombre || !telefono || !direccion || !correo) {
    return res.status(400).json({ error: "Faltan datos en la solicitud." });
  }

  // Verificar nombre o correo repetidos excepto el mismo id
  const sqlVerificar =
    "SELECT * FROM proveedor WHERE (nombre = ? OR correo = ?) AND id_proveedor != ?";

  connection.query(sqlVerificar, [nombre, correo, id_proveedor], (err, results) => {
    if (err) {
      console.error("Error al verificar duplicados:", err);
      return res.status(500).json({ error: "Error al verificar los datos." });
    }

    if (results.length > 0) {
      return res.status(409).json({
        message: "Otro proveedor ya tiene ese nombre o correo.",
      });
    }

    const sqlActualizar = `
      UPDATE proveedor 
      SET nombre = ?, telefono = ?, direccion = ?, correo = ?
      WHERE id_proveedor = ?
    `;

    const params = [nombre, telefono, direccion, correo, id_proveedor];

    connection.query(sqlActualizar, params, (err, result) => {
      if (err) {
        console.error("Error al actualizar proveedor:", err);
        return res
          .status(500)
          .json({ error: "Error al actualizar el proveedor." });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Proveedor no encontrado." });
      }

      return res.status(200).json({
        message: "Proveedor actualizado correctamente",
        id_proveedor,
      });
    });
  });
};
