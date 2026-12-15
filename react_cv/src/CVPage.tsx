import Activities from "./Activities";
import CVHeader from "./CVHeader";
import Education from "./Education";
import PersonalStatement from "./PersonalStatement";
import Projects from "./Projects";
import Skills from "./Skills";

export default function CVPage(){
    return(
        <>
        <div className="cv-container">
            <CVHeader></CVHeader>
            <br></br>
            <PersonalStatement></PersonalStatement>
            <br></br>
            <Education></Education>
            <br></br>
            <Skills></Skills>
            <br></br>
            <Projects></Projects>
            <br></br>
            <Activities></Activities>
        </div>
        
        </>
    )
}