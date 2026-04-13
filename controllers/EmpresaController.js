const conexion = require('../config/db');
const Empresa = require('../models/Empresa');

exports.crearEmpresa = (req, res) => {
    const { nombre } = req.body;
    const nuevaEmpresa = new Empresa(nombre);

    const sql = "INSERT INTO empresas (nombre) VALUES (?)";

    conexion.query(sql, [nuevaEmpresa.nombre], (err, result) =>  {
        if (err){
            console.error('Error al crear la empresa:', err);
            return res.status(500).json({error: 'Error al crear la empresa'});
        }
        res.status(201).json({message: 'Empresa creada exitosamente', empresaId: result.insertId});
    });
}

exports.obtenerAllEmpresas = (req, res) =>{
    conexion.query("SELECT * FROM empresas", (err, result) => {
        if (err) {
            console.error('Error al obtener las empresas:', err);
            return res.status(500).json({ error: 'Error al obtener las empresas' });
        }
        res.json(result);
    });
}
