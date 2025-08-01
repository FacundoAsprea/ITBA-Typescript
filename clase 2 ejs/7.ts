interface Employee {
    name: string
    id: string
    salary: number
}

class EmployeeDatabase {
    constructor(
        private employees : Employee[]
    ) {}

    getEmployeeByID(id : string) : Employee | string {
        let employeeFound = this.employees.find(employee => employee.id === id)
        if (!employeeFound) {
            return 'Invalid ID'
        }
        return employeeFound
    }
}

const DB = new EmployeeDatabase([
    {
        name: 'pepe',
        id: '01',
        salary: 9
    },
    {
        name: 'papu',
        id: '02',
        salary: 9
    },
    {
        name: 'pepa',
        id: '03',
        salary: 9
    }
])

console.log(DB.getEmployeeByID('02'))