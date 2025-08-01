class Particula {

    private x: number;
    private y: number;
    private z: number;
    private masa: number;

    constructor( x: number, y: number, z: number, masa: number) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.masa = masa;
    }

    calcularInercia() : number {
    return (this.x ** 2 + this.y ** 2 + this.z ** 2)*this.masa;
    }
}

const momentoInerciaCuerpo = (particulas: Particula[]) : number => {
    const inercias = particulas.map(particula => particula.calcularInercia())
    return inercias.reduce((acc, inercias) => {
        return acc += inercias
    }, 0)
}
    