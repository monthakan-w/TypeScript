"use strict";
// สร้างคลาส Student 
// Student มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา)  
// ใน Student มี method การทำงาน 
//  - addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array 
//  - getAverage: คำนวณเกรดเฉลี่ยรวม 
Object.defineProperty(exports, "__esModule", { value: true });
exports.Student = void 0;
var Student = /** @class */ (function () {
    function Student(studentID, name, courses) {
        if (courses === void 0) { courses = []; }
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }
    // addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array 
    Student.prototype.addCourse = function (course) {
        this.courses.push(course);
    };
    // getAverage: คำนวณเกรดเฉลี่ยรวม
    Student.prototype.getAverage = function () {
        if (this.courses.length === 0)
            return 0;
        var total = this.courses.reduce(function (sum, course) { return sum + course.grade; }, 0);
        return total / this.courses.length;
    };
    return Student;
}());
exports.Student = Student;
