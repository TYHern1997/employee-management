import { useState, useEffect } from 'react'

export default function AddEmployee() {
  const API_URL = 'https://employees-three.vercel.app/employees';

  const [employees, setEmployees] = useState([])
  const [name, setName] = useState('')
  const [position, setPosition] = useState('')
  const [department, setDepartments] = useState('')
  const [yearsAtCompany, setYears] = useState('')
  const [error, setError] = useState('');

  const fetchEmployees = () => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setEmployees(data)
        setError('')
      })
      .catch((err) => {
        console.error(err)
        setError('Error fetching employees')
      })
  }


  useEffect(() => {
    fetchEmployees();
  }, []);

  // function createPost(e) {
  //   e.preventDefault();
  //  
  // }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name || !position || !department || !yearsAtCompany) {
      setError('Please fill all fields')
      return
    }

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, position, department, yearsAtCompany })
    })
      .then((res) => res.json())
      .then((data) => {
        setEmployees([...employees, data])
        setError('')
        setName('')
        setDepartments('')
        setPosition('')
        setYears('')
      })
      .catch((err) => {
        console.error(err)
        setError('Error fetching employees')
      })
  }

  function handleNameInput(e) {
    setName(e.target.value)
  }

  function handlePositionInput(e) {
    setPosition(e.target.value)
  }
  function handleDeptInput(e) {
    setDepartments(e.target.value)
  }
  function handleYearsInput(e) {
    setYears(e.target.value)
  }
  return (
    <>
      <h2>Add Employee</h2>
      <input value={name} type='text' onChange={handleNameInput} placeholder='Name' />
      <br />
      <input value={position} type='text' onChange={handlePositionInput} placeholder='position' />
      <br />
      <input value={department} type='text' onChange={handleDeptInput} placeholder='department' />
      <br />
      <input value={yearsAtCompany} type='number' onChange={handleYearsInput} placeholder='years at the company' />
      <br />
      {/* {employees.map((emp) => (
          <p key={emp.id}>{emp.name}</p>
        ))} */}
      <button onClick={handleSubmit}>Enter Employee</button>
      {error && <p>{error}</p>}
      <div>
        {employees.map((emp) => (
          <div key={emp.id}>
            <h2>{emp.name}</h2>
            <pre>{emp.position}</pre>
            <p>{emp.department}</p>
            <p>{emp.yearsAtCompany}</p>
          </div>
        ))}
      </div>
    </>

  )

}