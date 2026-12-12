import './index.css'
import './App.css'
import { students } from './data'
import StudentCard from './components/StudentCard'
import DashboardHeader from './components/DashboardHeader'
import StatBadge from './components/StatBadge'

function App() {
  return(
    <div className="app-container">
      <DashboardHeader></DashboardHeader>

      <section className="stat-section">
        <StatBadge label="Total Students " value={students.length}></StatBadge>
      </section>

      <main className="card">
        {students.map((student)=>(
          <StudentCard key={student.id} student={student} />
        ))}
      </main>
    </div>
  )
}
export default App
