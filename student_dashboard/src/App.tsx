import './App.css'
import { students } from './data'
import StudentCard from './components/StudentCard'

function App() {
  return(
    <div>
      <h1>Student Dashboard</h1>

      {students.map((student)=>(
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  )
}
export default App
