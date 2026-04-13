const conexion = require('../config/db')
const Departamento = require('../models/Departamento')



exports.crearDepartamento = (req, res) => {
    const { nombre } = req.body;
    const nuevoDepartamento = new Departamento(nombre);

    const sql = "INSERT INTO departamentos (nombre) VALUES (?)";

    conexion.query(sql, [
        nuevoDepartamento.nombre
    ], (err, result) =>  {
        if (err){
            console.log(err);
            return res.status(500).json({error: 'Error al crear el departamento'})
        }
        res.status(201).json({message: 'Departamento creado exitosamente', departamentoId: result.insertId});
    });
}
    



exports.obtenerAllDepartamentos = (req, res) =>{
    conexion.query("SELECT * FROM departamentos", (err, result) => {
        if (err) {
            console.error('Error al obtener los departamentos:', err);
            res.status(500).json({ error: 'Error al obtener los departamentos' });
            return;
        }
        res.json(result);
    });
    
}