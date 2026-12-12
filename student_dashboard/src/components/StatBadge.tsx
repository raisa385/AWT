interface StatBadgeProp{
    label:string;
    value:string|number; //for gpa
}

export default function StatBadge({label,value}:StatBadgeProp){
    return(
        <div className="stat-badge">
            <span className="stat-label">{label}:</span>
            <span className="stat-value">{value}</span>
        </div>
    )
}