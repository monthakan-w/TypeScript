"use strict";
// การทำงานหลัก  
//  - ให้กำหนดข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 
//  - เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 
Object.defineProperty(exports, "__esModule", { value: true });
// หลักการทำงานหลัก
var student_1 = require("./student");
var course_1 = require("./course");
// สร้างข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา
var students = [
    new student_1.Student(1, "Woon", [
        new course_1.Course("C101", "Mathematics", 85),
        new course_1.Course("C102", "Physics", 90),
        new course_1.Course("C103", "Chemistry", 78),
        new course_1.Course("C104", "Biology", 88)
    ]),
    new student_1.Student(2, "First", [
        new course_1.Course("C101", "Mathematics", 92),
        new course_1.Course("C102", "Physics", 81),
        new course_1.Course("C103", "Chemistry", 79),
        new course_1.Course("C104", "Biology", 95)
    ]),
    new student_1.Student(3, "Max", [
        new course_1.Course("C101", "Mathematics", 76),
        new course_1.Course("C102", "Physics", 85),
        new course_1.Course("C103", "Chemistry", 89),
        new course_1.Course("C104", "Biology", 80)
    ])
];
// ฟังก์ชันแสดงข้อมูลนักศึกษาและเกรดเฉลี่ย
function displayStudentsInfo(students) {
    students.forEach(function (student) {
        console.log("Student ID: ".concat(student.studentID, ", Name: ").concat(student.name));
        student.courses.forEach(function (course) {
            console.log("   Course ID: ".concat(course.courseID, ", Course Name: ").concat(course.courseName, ", Grade: ").concat(course.grade));
        });
        console.log("   Average Grade: ".concat(student.getAverage().toFixed(2), "\n"));
    });
}
// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย
console.log("Student Information and Average Grades:");
displayStudentsInfo(students);
// เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา       
students[0].addCourse(new course_1.Course("C105", "English", 87));
students[1].addCourse(new course_1.Course("C105", "English", 91));
students[2].addCourse(new course_1.Course("C105", "English", 84));
// แสดงผลข้อมูลนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย หลังเพิ่มรายวิชา
console.log("Updated Student Information and Average Grades after adding a course:");
displayStudentsInfo(students);
