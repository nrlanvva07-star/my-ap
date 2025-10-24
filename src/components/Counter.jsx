import React, { useState } from 'react'

const Counter = (props) => {
        //const [state,setState] = useState(0)
        const [counter, setCounter] = useState(0)
  return (
    
    <div>
     <h1>Счет:{counter}</h1>
     
     <button onClick={() => setCounter(counter+ 1)}>+</button>
     <button onClick={() => setCounter(counter-1)}>-</button>
    </div>
  )
}

export default Counter