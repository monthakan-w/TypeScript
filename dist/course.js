"use strict";
// สร้างคลาส Course
// Course มีข้อมูล(property): ชื่อวิชา, เกรด(number) 
Object.defineProperty(exports, "__esModule", { value: true });
exports.Course = void 0;
var Course = /** @class */ (function () {
    function Course(courseID, courseName, grade) {
        this.courseID = courseID;
        this.courseName = courseName;
        this.grade = grade;
    }
    return Course;
}());
exports.Course = Course;
