interface CourseTagProp{
    name: string;
    color:string;
}

export default function CourseTag({name,color}:CourseTagProp){
    return(
        <span className="course-tag" style={{borderColor:color, color:color}}>{name}</span>
    )
}