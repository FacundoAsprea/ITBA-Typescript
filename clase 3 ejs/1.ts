const mapArray = <T, U>(array : T, transform: (T) => U ) : U =>  {
    return transform(array)
}

console.log(mapArray<number[], string>([1,2,3,4], toString))


const pluck = <T, U extends keyof T>(objects : T[], key: U ) : U[] => {
    const keys = []
    objects.forEach(obj => {
        if (obj.includes key) {

        }
    })
}