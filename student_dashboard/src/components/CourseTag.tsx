interface CourseTagProp{
    name: string;
    color:string;
}

export default function CourseTag({name,color}:CourseTagProp){
    return(
        <span color={color}>{name}</span>
    )
}