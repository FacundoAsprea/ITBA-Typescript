abstract class Figura {
    constructor(
        public ancho : number,
        public largo : number
    ) {}
    abstract getArea : () => any
}

class Circulo extends Figura {
    getArea = () => {
        return this.ancho/2 * Math.PI
    }

    constructor(ancho, largo) {
        super(ancho,largo)
    }
}

class Triangulo extends Figura {
    getArea = () => {
        return (this.largo * this.ancho) / 2
    }

    constructor(ancho, largo) {
        super(ancho,largo)
    }
}

class Cuadrado extends Figura {
    getArea = () => {
        return this.largo * this.largo
    }

    constructor(ancho, largo) {
        super(ancho,largo)
    }
}

class Cubo extends Figura {
    getArea = () => {
        return (this.largo * this.largo) * (this.largo ) 
    }

    
}

console.log(new Cuadrado(10,10).getArea())
console.log(new Triangulo(10, 10).getArea())
console.log(new Circulo(10,10).getArea())
