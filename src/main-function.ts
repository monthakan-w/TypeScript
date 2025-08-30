// การทำงานหลัก  
//  - ให้กำหนดข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 
//  - เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 


// หลักการทำงานหลัก
import { Student } from './student';
import { Course } from './course';

// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
const students: Student[] = [   
    new Student(1, "Woon", [       
        new Course("C101", "Mathematics", 85),       
        new Course("C102", "Physics", 90),       
        new Course("C103", "Chemistry", 78),       
        new Course("C104", "Biology", 88)   
    ]),   
    new Student(2, "First", [       
        new Course("C101", "Mathematics", 92),       
        new Course("C102", "Physics", 81),       
        new Course("C103", "Chemistry", 79),       
        new Course("C104", "Biology", 95)   
    ]),   
    new Student(3, "Max", [       
        new Course("C101", "Mathematics", 76),       
        new Course("C102", "Physics", 85),       
        new Course("C103", "Chemistry", 89),       
        new Course("C104", "Biology", 80)   
    ])
];

// ฟังก์ชันแสดงข้อมูลนักศึกษาและเกรดเฉลี่ย
function displayStudentsInfo(students: Student[]): void {   
    students.forEach(student => {       
        console.log(`Student ID: ${student.studentID}, Name: ${student.name}`);       
        student.courses.forEach(course => {           
            console.log(`   Course ID: ${course.courseID}, Course Name: ${course.courseName}, Grade: ${course.grade}`);       
        });       
        console.log(`   Average Grade: ${student.getAverage().toFixed(2)}\n`);   
    });
}

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย
console.log("Student Information and Average Grades:");
displayStudentsInfo(students);

// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา       
students[0].addCourse(new Course("C105", "English", 87));       
students[1].addCourse(new Course("C105", "English", 91));   
students[2].addCourse(new Course("C105", "English", 84));

// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย หลังเพิ่มรายวิชา
console.log("Updated Student Information and Average Grades after adding a course:");
displayStudentsInfo(students);



