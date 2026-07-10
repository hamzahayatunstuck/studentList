import React, { useState } from 'react'
import "./index.css"
function App() {
  const [studentName, setStudentName] = useState('')
  const [studentAge, setStudentAge] = useState()
  const [studentList, setStudentList] = useState([])
  const [showList, setShowList] = useState(false)

  const handleStudentName = (e) => {
    setStudentName(e.target.value)
  }

  const handleStudentAge = (e) => {
    setStudentAge(e.target.value)
  }

  const handleAddStudent = () => {



    setStudentList([...studentList, { name: studentName, age: studentAge }])
    setStudentName('')
    setStudentAge(0)
  }

  const handleDeleteStudent = (deletionIndex) => {
    
//  const filteredStudent = studentList.filter((e, index)=>{ 
//  return index !== deletionIndex
//  })

//  console.log(filteredStudent)
//  setStudentList(filteredStudent)

 setStudentList(studentList.filter((e, index)=>{ return index !== deletionIndex}))

  }


  const handleShowList = () => {
    setShowList(!showList)
  }
  return (
    <div className="container">
      <div className='title-container'>
        <h1 className="title">Student Listing Project</h1>

        <input type="text" className="input" onChange={handleStudentName} value={studentName} placeholder='Enter Student Name' />
        <input type="text" className="input-age input" onChange={handleStudentAge} value={studentAge} placeholder='Enter Student Age' />

        <button className="main-btn" onClick={handleAddStudent}>Add Student</button>
      </div>
      <button className='main-btn' style={{marginTop:10}}  onClick={handleShowList}>{showList ? 'Hide List' : 'Show List'}</button>
      {
        showList && studentList.map((e, index) => {
          console.log(e)
          return (
            <div key={index} className='student-container'>
              <p>{e.name}</p>
              <p>{e.age}</p>
              <button className='main-btn' onClick={()=> handleDeleteStudent(index)}>Delete</button>
            </div>
          )
        })
      }
    </div>
  )
}

export default App
