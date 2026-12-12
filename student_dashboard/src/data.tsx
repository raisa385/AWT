import type { Student } from "./types";

export const students: Student[]=[
    {
        id:"12345",
        name:"Radit Anwar",
        avatar: "https://placehold.co/50x50/png",
        major: "Robotics",
        gpa: 3.79,
        courses:[{name:'EC1', color:'orange'}]
    },
    {
        id:"34567",
        name:"Raisa Anwar",
        avatar: "https://placehold.co/50x50/png",
        major: "Software Engineering",
        gpa: 3.79,
        courses:[{name:'AWT', color:'blue'}]
    },
    {
        id:"35692",
        name:"Fariha Nower",
        avatar: "https://placehold.co/50x50/png",
        major: "Cybersecurity",
        gpa: 3.79,
        courses:[{name:'Algorithms', color:'green'}]
    },
    {
        id:"22339",
        name:"Muinul Islam",
        avatar: "https://placehold.co/50x50/png",
        major: "Software Engineering",
        gpa: 3.79,
        courses:[{name:'SADP', color:'purple'}]
    }
]