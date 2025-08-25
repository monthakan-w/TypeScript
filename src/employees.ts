// สร้างอาเรย์ employees: Employee[ ] กำหนดข้อมูลของพนักงานอย่างน้อย 3 คน  
// ประกาศ Employee เป็น Interface 
// ประกาศตัวแปรใน Employee มีข้อมูล: id, name, position, salary 
// เขียนฟังก์ชัน findEmployeeByName 
// แสดงผลข้อมูลพนักงานทั้งหมด 
// แสดงผลการค้นหาพนักงาน 
interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

const employees: Employee[] = [
    { id: 1, name: "Alice", position: "Developer", salary: 60000 },
    { id: 2, name: "Bob", position: "Designer", salary: 55000 },
    { id: 3, name: "Charlie", position: "Manager", salary: 75000 },     
];

function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(employee => employee.name.toLowerCase() === name.toLowerCase());
}

console.log("All Employees:");
employees.forEach(employee => { 
    console.log(`ID: ${employee.id}, Name: ${employee.name}, Position: ${employee.position}, Salary: ${employee.salary}`);
});

const searchName = "Alice"; 

const foundEmployee = findEmployeeByName(searchName);
if (foundEmployee) {
    console.log(`\nEmployee found: ID: ${foundEmployee.id}, Name: ${foundEmployee.name}, Position: ${foundEmployee.position}, Salary: ${foundEmployee.salary}`);
}   else {
    console.log(`\nEmployee with name "${searchName}" not found.`);
}   
export { Employee, employees, findEmployeeByName };


