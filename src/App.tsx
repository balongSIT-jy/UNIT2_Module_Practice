
import './App.css'

function App() {
const studentName: string = "Jyra Lhe Balong"
const course: string = "BSIT - 3A"
const isEnrolled:boolean= false
const subjects: string[] = ["Web Development","Data Structures","Networking"]

  return (
    <>
    <h1>{studentName}</h1>
    <p>{course}</p>

    {isEnrolled ? (
      <p>Student is enrolled</p>
    ) :(
      <p>Student is not enrolled</p>
    )}
    {/* <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>  //you can also use this  */}

    <ul>
      {subjects.map((subject, bruh) => (
        <li key= {bruh}>{subject}</li>
      ))}
    </ul>
    </>
  )
}

export default App
