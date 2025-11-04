import React from 'react'
import { useState } from 'react'

function Counter() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count +1);
  }

  const descrement = () => {
    setCount(count -1);
  }


  const reset = () => {
    setCount(0);
  }






  return (
    <div className='counter-countainer'>
      <p className='count-display'>{count}</p>
      <button onClick={increment}>Inrement</button>
      <br />
      <button onClick={reset}>Reset</button>
      <br />
      <button onClick={descrement}>Desrement</button>

    </div>
  )
}

export default Counter