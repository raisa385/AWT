
import type { Student } from "../types";

interface StudentCardProp{
    student: Student;
}

export default function StudentCard({student}:StudentCardProp){
    return(
        <div>
            <img src={student.avatar} alt="pp" width="50" height="50"/>
            <p><strong>{student.name}</strong></p>
            <p>{student.id}</p>
            <p>{student.major}</p>
            <p>{student.gpa}</p>
        </div>
    )
}