import React from 'react'
import { useState } from 'react'



function ToDoList() {

  const [name, setName] = useState('Guest');
  const [age, setAge] = useState(5);
  const [isEmployed, setIsemployed] = useState(false);
  const [counnt, setCount] = useState(0);


  const incrementCount = () => {
    setCount(counnt + 1);
    setCount(counnt - 1)
  }


  const toggleEmploymentStatus = () => {
    setIsemployed(!isEmployed);
  }

  const newAge = () => {
    setAge(age + 1);
  }

  const updateName = () => {
    setName('Goi');
  }



  return (
    <div>
      <p>Name: {name}</p>
      <button className='bg-amber-300' onClick={updateName}>set Name</button>
      <div>
        <p>My new age: {age}</p>
        <button className='bg-blue-500' onClick={newAge}>Increase Age</button>
        <p>Is employed: {isEmployed ? "Yes" : "No"}</p>
        <button className='bg-blue-500' onClick={toggleEmploymentStatus}>Toggle Status</button>


        <p>Count: {counnt}</p>
        <button className='bg-blue-500' onClick={incrementCount}>Increase</button>
      </div>
    </div>
  )
}

export default ToDoList