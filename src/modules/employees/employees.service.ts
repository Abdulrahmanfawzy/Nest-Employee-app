import { NotFoundException } from "@nestjs/common";

export class EmployeesService {
  private readonly EMPLOYEES_DATA = [
    { id: 1, name: "Abdulrahman", age: 23, salary: 7000 },
    { id: 2, name: "Omar", age: 20, salary: 7000 },
    { id: 3, name: "Ahmed", age: 21, salary: 5000 },
    { id: 4, name: "Yasser", age: 26, salary: 4000 },
    { id: 5, name: "Mostafa", age: 22, salary: 9000 },
  ];
  getAllEmployees() {
    return this.EMPLOYEES_DATA;
  }
  getEmployeeById(id: number) {
    const employee = this.EMPLOYEES_DATA.find((emp) => emp.id === id);
    return employee;
  }
  addEmployee(dto: { name: string; age: number; salary: number }) {
    const newId = this.EMPLOYEES_DATA[this.EMPLOYEES_DATA.length - 1].id + 1;
    const newEmployee = {
      id: newId,
      name: dto.name,
      age: dto.age,
      salary: dto.salary,
    };
    this.EMPLOYEES_DATA.push(newEmployee);
    return newEmployee;
  }
  updateEmployee(id: number, name?: string, age?: number, salary?: number) {
    const employee = this.EMPLOYEES_DATA.find((emp) => emp.id === id);
    if (!employee) {
      throw new Error("Employee not found");
    }
    if (name) employee.name = name;
    if (age) employee.age = age;
    if (salary) employee.salary = salary;
    return employee;
  }
  deleteEmployee(id: number) {
    const index = this.EMPLOYEES_DATA.findIndex((emp) => emp.id === id);
    if (index == -1) {
      throw new Error("Employee not found");
    }
    this.EMPLOYEES_DATA.splice(index, 1);
    return { message: "employee deleted successfully" };
  }
  getHighestSalary() {
    if (this.EMPLOYEES_DATA.length === 0) {
      throw new NotFoundException("No Employees");
    }
    return this.EMPLOYEES_DATA.reduce((prev, current) =>
      prev.salary > current.salary ? prev : current,
    );
  }
}
