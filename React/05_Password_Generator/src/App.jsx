import { useState, useCallback } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [isNumAllowed, setNum] = useState(false)
  const [isSpecialCharAllowed, setSpecialChar] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {

    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (isNumAllowed) {
      str = str + "0123456789"
    }
    if (isSpecialCharAllowed) {
      str = str + "!@#$%&"
    }
    for (let i = 1; i <= length; i++) {
      let index = Math.floor(Math.random() * str.length + 1)
      pass = pass + str.charAt(index)
    }
    setPassword(pass)

  }, [length,isNumAllowed,isSpecialCharAllowed,password])


  return (
    <>
      <h4>Password Generator</h4>
    </>
  )
}

export default App
