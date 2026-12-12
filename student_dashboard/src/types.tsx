export interface Course{
    name:string;
    color:string;
}

export interface Student{
    id:string;
    name:string;
    avatar:string; //assuming file path to profile pic?
    gpa:number;
    major:string;
    courses: Course[];
}

