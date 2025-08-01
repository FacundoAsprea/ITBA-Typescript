abstract class Figura {
    constructor(
        public ancho : number,
        public largo : number
    ) {}
    abstract getArea : () => any
}

class Rectangulo extends Figura {
    getArea = () => {
        return this.ancho * this.largo
    }
    constructor(ancho, largo) {
        super(ancho, largo)
    }
}

const miRectangulo = new Rectangulo(10, 20)
console.log(miRectangulo.getArea())