const conexion = require('../config/db');
const Empleado = require('../models/Empleado');

exports.crearEmpleado = (req, res) => {
    const { nombre, puesto } = req.body;
    const nuevoEmpleado = new Empleado(nombre, puesto);

    const sql = "INSERT INTO empleados (nombre, puesto) VALUES (?, ?)";

    conexion.query(sql, [nuevoEmpleado.nombre, nuevoEmpleado.puesto], (err, result) =>  {
        if (err){
            console.error('Error al crear el empleado:', err);
            return res.status(500).json({error: 'Error al crear el empleado'});
        }
        res.status(201).json({message: 'Empleado creado exitosamente', empleadoId: result.insertId});
    });
}

exports.obtenerAllEmpleados = (req, res) =>{
    conexion.query("SELECT * FROM empleados", (err, result) => {
        if (err) {
            console.error('Error al obtener los empleados:', err);
            return res.status(500).json({ error: 'Error al obtener los empleados' });
        }
        res.json(result);
    });
}
