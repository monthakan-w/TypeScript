"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employees = void 0;
exports.findEmployeeByName = findEmployeeByName;
var employees = [
    { id: 1, name: "Alice", position: "Developer", salary: 60000 },
    { id: 2, name: "Bob", position: "Designer", salary: 55000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 75000 },
];
exports.employees = employees;
function findEmployeeByName(name) {
    return employees.find(function (employee) { return employee.name.toLowerCase() === name.toLowerCase(); });
}
console.log("All Employees:");
employees.forEach(function (employee) {
    console.log("ID: ".concat(employee.id, ", Name: ").concat(employee.name, ", Position: ").concat(employee.position, ", Salary: ").concat(employee.salary));
});
var searchName = "Alice";
var foundEmployee = findEmployeeByName(searchName);
if (foundEmployee) {
    console.log("\nEmployee found: ID: ".concat(foundEmployee.id, ", Name: ").concat(foundEmployee.name, ", Position: ").concat(foundEmployee.position, ", Salary: ").concat(foundEmployee.salary));
}
else {
    console.log("\nEmployee with name \"".concat(searchName, "\" not found."));
}
