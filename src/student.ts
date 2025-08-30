// สร้างคลาส Student 
// Student มีข้อมูล(property): studentID, name, Course[ ]   (1 คนมีหลายรายวิชา)  
// ใน Student มี method การทำงาน 
//  - addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array 
//  - getAverage: คำนวณเกรดเฉลี่ยรวม 


class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    // addCourse: เพิ่มรายวิชาใหม่เข้าไปใน Array 
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // getAverage: คำนวณเกรดเฉลี่ยรวม
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
        return total / this.courses.length;
    }
}
export { Student };

