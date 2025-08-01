class Persona {

    constructor(
        public nombre : string,
        public edad : number,
        public rol : Estudiante
    ) {}
}

abstract class Rol {
    obtenerDescripcion : () => string
}

class Estudiante extends Rol {
    obtenerDescripcion = () => {
        return `El estudiante va a ${this.escuela}, y su promedio es ${this.promedio}`
    }
    constructor(
        public escuela : string,
        public promedio : number
    ) {super()}
}

const yo = new Persona('facu', 17, new Estudiante('indu', 8.9))
console.log(yo.rol.obtenerDescripcion())