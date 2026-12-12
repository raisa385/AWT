
import type { Student } from "../types";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";

interface StudentCardProp{
    student: Student;
}

export default function StudentCard({student}:StudentCardProp){
    return(
        <div className="student-card">
            <div className="card-header">
                <img className="avatar" src={student.avatar} alt="pp" width="50" height="50"/>
                <div>
                    <p ><strong>{student.name}</strong></p>
                    <p className="student-id">{student.id}</p>
                </div>
            </div>
            
            <div className="student-stat">
                <StatBadge label="Major" value={student.major}/>
                <StatBadge label="GPA" value={student.gpa}/>
            </div>

            <div className="course-list">
                {student.courses.map((course,index)=>(
                <CourseTag key={index} name={course.name} color={course.color}/>
                ))}
            </div>
        </div>
    )
}