interface User {
    name: string
    email: string
    age: number
}

const averageAge = (users : User[]) : number => {
    let totalAge = 0
    users.forEach(user => totalAge += user.age)
    return totalAge / users.length
}

const myUsers : User[] = [
    {
        name: 'papu',
        email: 'papugmail',
        age: 10
    },
    {
        name: 'aasdsdaads',
        email: 'ad2.com',
        age: 9
    }
]
console.log(averageAge(myUsers))