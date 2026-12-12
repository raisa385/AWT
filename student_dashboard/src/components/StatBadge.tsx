interface StatBadgeProp{
    label:string;
    value:string|number; //for gpa
}

export default function StatBadge({label,value}:StatBadgeProp){
    return(
        <div>
            <strong>{label}:</strong><span>{value}</span>
        </div>
    )
}