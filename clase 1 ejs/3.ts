let fibonacci : number[] = [1, 1]

while (fibonacci[fibonacci.length - 1] < 100) {
    const nextNumber = fibonacci[fibonacci.length - 1] + fibonacci[fibonacci.length - 2]
    fibonacci.push(nextNumber)
}

console.log(fibonacci)