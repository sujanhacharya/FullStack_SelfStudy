import { useState } from 'react';
import './App.css'
 
function App() {
  let  [count, setCounter] =useState (0)
  const  add =() => {
    count=count+1
    setCounter(count)
  }

  return (
    <>
      <h2>Counter Value:{count}</h2>
      <button onClick={add}>+</button><br />
      <button>-</button>     
    </>
  )
}

export default App
