import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

let  myobj = {
    name : "Deepak",
    age : 21
  }
let myArr = [1,2,3,4];

  return (
    <>
      <h4 className='bg-green-400 text-black p-4 rounded-xl mb-4'>Tailwind Props</h4>
      <Card username="Sagar" anotherObj={myobj}  arr = {myArr}/>
      <Card username="Deepak"/>
      <Card username="Ganesh"/>
    </>
  )
}

export default App
