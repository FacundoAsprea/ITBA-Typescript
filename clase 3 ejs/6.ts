abstract class Vehiculo {
    constructor(
        public marca : string,
        public modelo : string,
        public año : number
    ) {}
}

class Auto extends Vehiculo {
    public numDoors : number
    constructor(marca, modelo, año, numDoors) {
        super(marca, modelo, año)
        this.numDoors = numDoors
    }
}

const miAuto = new Auto('Ferrari', 'El mas picante', 2009, 4)
console.log(miAuto)