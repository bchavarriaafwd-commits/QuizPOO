class Empresa {
    constructor (nombre, departamentos = []){
        this.nombre = nombre;
        this.departamentos = departamentos;
    }

    agregarDepartamento(departamento){
        this.departamentos.push(departamento);
        console.log(`Departamento ${departamento.nombre} agregado a ${this.nombre}`);
    }

    mostrarTodaLaInfo(){
        console.log(`=== INFORMACIÓN DE LA EMPRESA: ${this.nombre} ===`);
        this.departamentos.forEach(departamento => {
           departamento.mostrarEmpleados();
        });
    }  

    eliminarDepartamento(nombre) {
        this.departamentos = this.departamentos.filter(departamento => departamento.nombre !== nombre);
        console.log(`Departamento ${nombre} eliminado de ${this.nombre}`);
    }
}

module.exports = Empresa;