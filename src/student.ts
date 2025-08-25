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

class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }
    addCourse(course: Course): void {
        this.courses.push(course);
    }
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return total / this.courses.length;
    }
}
export { Student };

