import { useState } from 'react'
import './StudentList.css'

const StudentList = ({ title, initialStudents }) => {
  const [students, setStudents] = useState([
 ])
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [showList, setShowList] = useState(true)

  const addStudent = (e) => {
    e.preventDefault()
    if (!name.trim() || !age) return

    setStudents([
      ...students,
      { id: Date.now(), studentName: name.trim(), studentAge: Number(age) },
    ])
    setName('')
    setAge('')
  }

  const removeStudent = (id) => {
    setStudents(students.filter((student) => student.id !== id))
  }

  return (
    <div className="student-list">
      <h1>{title}</h1>

      <form className="student-form" onSubmit={addStudent}>
        <input
          type="text"
          placeholder="Student name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">Add Student</button>
      </form>

      <button className="toggle-btn" onClick={() => setShowList(!showList)}>
        {showList ? 'Hide List' : 'Show List'}
      </button>

      {showList &&
        (students.length === 0 ? (
          <p className="empty-message">No students added yet.</p>
        ) : (
          <ul className="students">
            {students.map((student) => (
              <li key={student.id} className="student-row">
                <span>{student.studentName}</span>
                <span>
                  {student.studentAge} yrs{' '}
                  {student.studentAge >= 18 ? '(Adult)' : '(Minor)'}
                </span>
                <button onClick={() => removeStudent(student.id)}>Remove</button>
              </li>
            ))}
          </ul>
        ))}
    </div>
  )
}

export default StudentList
