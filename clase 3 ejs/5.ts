const firstArrayElement = <T>(array: T[]) : T => {
    return array[0]
}

console.log(firstArrayElement<String>(['hola']))
console.log(firstArrayElement<Number>([2]))
console.log(firstArrayElement<Boolean>([false]))
console.log(firstArrayElement<Object>(['hola']))
