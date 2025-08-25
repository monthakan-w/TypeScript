// สร้างคลาส Student
// Student มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา) 
// Student มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา) 
// สร้าง Constructor ของทั้ง 2 Class 
// ใน Student มี method การทำงาน 
//  - addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array 
//  - getAverage: คำนวณเกรดเฉลี่ยรวม 
// การทำงานหลัก  
//  - ให้กำหนดข้อมูลนักศึกษา 3 คน คนละ 4 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 
//  - เพิ่มรายวิชาและเกรด คนละ 1 รายวิชา 
//  - แสดงผลข้อมูลของนักศึกษาทุกคน พร้อมทั้งเกรดเฉลี่ย 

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