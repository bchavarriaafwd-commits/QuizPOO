const express = require("express");
const router = express.Router();

const empresaController = require("../controllers/EmpresaController");

router.get("/", empresaController.obtenerAllEmpresas);
router.post("/", empresaController.crearEmpresa);

module.exports = router;
