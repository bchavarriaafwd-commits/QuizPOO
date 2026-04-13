class Departamento {
    constructor(nombre, empleados = []){
        this.nombre = nombre;
        this.empleados = empleados;
    }

    agregarEmpleado(empleado){
        this.empleados.push(empleado);
        console.log(`Empleado ${empleado.nombre} agregado a ${this.nombre}`);
    }

    mostrarEmpleados(){
        console.log(`  Empleados de ${this.nombre}:`);
        this.empleados.forEach(empleado => {
            console.log(`    - ${empleado.nombre} (${empleado.puesto})`);
        });
    }

    eliminarEmpleado(nombre) {
        this.empleados = this.empleados.filter(empleado => empleado.nombre !== nombre);
        console.log(`Empleado ${nombre} eliminado de ${this.nombre}`);
    }
}

module.exports = Departamento;