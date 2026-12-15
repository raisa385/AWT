import type { headingCard } from "./CVPage";

interface headingCardProp{ obj:headingCard}

export default function HeadingCard({obj}:headingCardProp){
     return (
        <div className="HeadingCard">
            <span>{obj.name}</span>
            <br></br>
            <span>{obj.address}</span>
            <br></br>
            <br></br>
            <span>{obj.email}</span>
            <br></br>
            <span>{obj.mobile}</span>
            <br></br>
            <span>{obj.github}</span>
            <br></br>
        </div >
    );
}