let numeros: number[] = [15,16,3,4,8,10,12,27];

const total = numeros.reduce((acc, num) => {
    return acc *= num
}, 1)

console.log(total)