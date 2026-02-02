
import './App.css'

function App() {
const studentName: string = "Jyra Lhe Balong"
const course: string = "BSIT - 3A"
const isEnrolled:boolean= false
const subjects: string[] = ["Web Development","Data Structures","Networking"]
const students = [
  {idnum: 123, name: "Ryza"},
  {idnum:124, name:"Jane"},
  {idnum:125, name:"Jyra"},
]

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
      {subjects.map((subject, bruh) => ( //the bruh is changeable while the subject is the variable called, you can create any values for key
        <li key= {bruh}>{subject}</li>
      ))}
    {/* </ul>
    <ul> */}
      {students.map((student, karga) => (
        <li key= {karga}>{student.idnum}- {student.name}</li>
      ))}
    </ul>

    </>
  )
}

export default App
