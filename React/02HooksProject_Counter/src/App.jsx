import { useState } from 'react'
import './App.css'

function App() {

  // let counter = 15;
  let [counter, setCounter] = useState(10);

  let addCount = () => {
    if(counter<20){
      setCounter(counter+1);
    }
     
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);
    // setCounter(prevCounter => prevCounter + 1);
  }

  let removeCount = () => {
    if(counter>0){
      setCounter(counter - 1);
    }
  }

  return (
    <>
      <h1>Hello</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addCount}  disabled={counter>=20}>Add value {counter}</button>
      <br />
      <button onClick={removeCount} disabled={counter<=0}>Remove value {counter}</button>
    </>
  )
}

export default App
