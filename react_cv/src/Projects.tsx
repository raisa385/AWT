export default function Projects(){
     return (
        <div className="cv-section">
            <h2>Academic Projects</h2>
            <br></br>
            <ul>
                <li><strong>ChemFlow- LIMS (WIP):</strong> 
                Implemented JWT authentication and basic CRUD operations for two modules using NestJS framework; 
                Deployed both PostgreSQL database and web service (backend only) on Render.
                </li>
                <li><strong>Home Ledger- PHP-based Tangible Data Logger using ESP32:</strong> 
                Built the circuit for the tangible interface using ESP32, LCD 16x2 and RFID;
                Validated final product and identified inconsistencies in data updates on UI
                </li>
                <li><strong>Midnight Media- ISP Media Content FTP Server using MVC Architecture:</strong> 
                Implemented user registration and login with hashed passwords, session management and SQL injection prevention;
                managed pull requests.
                </li>
                <li><strong>Framesphere- Event Management System:</strong>
                Designed use case and ER diagrams for C#-based course project;
                Identified and resolved flaws in user navigation flow.
                </li>
            </ul>
        </div >
    );
}