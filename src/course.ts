// สร้างคลาส Course
// Course มีข้อมูล(property): ชื่อวิชา, เกรด(number) 

class Course {
    courseID: string;
    courseName: string;
    grade: number;

    constructor(courseID: string, courseName: string, grade: number) {
        this.courseID = courseID;
        this.courseName = courseName;
        this.grade = grade;
    }
}
export { Course };