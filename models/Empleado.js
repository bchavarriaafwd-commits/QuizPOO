class Empleado {
    constructor(nombre, puesto){
        this.nombre = nombre;
        this.puesto = puesto;
    }

    mostrarInfo(){
        console.log(`Nombre: ${this.nombre}, Puesto: ${this.puesto}`);
    }
}

module.exports = Empleado;
