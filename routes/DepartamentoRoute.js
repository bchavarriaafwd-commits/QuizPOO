const express = require("express");
const router = express.Router();

const departamentoController = require("../controllers/DepartamentoController");

router.get("/", departamentoController.obtenerAllDepartamentos);
router.post("/", departamentoController.crearDepartamento);

module.exports = router;