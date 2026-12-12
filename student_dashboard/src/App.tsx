import './index.css'
import { students } from './data'
import StudentCard from './components/StudentCard'
import DashboardHeader from './components/DashboardHeader'

function App() {
  return(
    <div>
      <div>
        <DashboardHeader></DashboardHeader>
      </div>

      {students.map((student)=>(
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  )
}
export default App
