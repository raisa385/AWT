import type { cardObj } from "./Home";

interface cardObjProp{ obj:cardObj}

export default function Card({obj}:cardObjProp){
     return (
        <div className="myCard">
            <span>Name: {obj.name}</span>
            <br></br>
            <span>Designation: {obj.designation}</span>
            <br></br>
            <span>Organisation: {obj.organisation}</span>
            <br></br>
        </div >
    );
}