const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const EmpresaRoute = require("./routes/EmpresaRoute");
const DepartamentoRoute = require("./routes/DepartamentoRoute");
const EmpleadoRoute = require("./routes/EmpleadoRoute");

app.use("/api/v1/empresa", EmpresaRoute);
app.use("/api/v1/departamento", DepartamentoRoute);
app.use("/api/v1/empleado", EmpleadoRoute);

const PORT = 3000;
    
app.listen(PORT, () => {
    console.log('Servidor corriendo en el puerto', PORT);
});