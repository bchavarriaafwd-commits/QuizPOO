const express = require("express");
const router = express.Router();

const empleadoController = require("../controllers/EmpleadoController");

router.get("/", empleadoController.obtenerAllEmpleados);
router.post("/", empleadoController.crearEmpleado);

module.exports = router;
