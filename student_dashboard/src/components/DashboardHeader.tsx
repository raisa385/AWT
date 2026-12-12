
export default function DashboardHeader(){
    return(
        <header className="dashboard-header">
            <div>
                <h1 className="header-title">Student Dashboard</h1>
                <p className="header-tagline">All your courses and pain in one place</p>
            </div>
            <nav className="header-nav">
                <a href="#home">Home</a>
                <a href="#students">Students</a>
                <a href="#courses">Courses</a>
            </nav>
        </header>
    )
}