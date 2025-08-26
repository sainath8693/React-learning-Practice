import { useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [isNumAllowed, setNum] = useState(false)
  const [isSpecialCharAllowed, setSpecialChar] = useState(false)
  const [password, setPassword] = useState("")

  //useRef hook
  const passwordRef = useRef();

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
  }, [length, isNumAllowed, isSpecialCharAllowed, password])


  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 20);
    window.navigator.clipboard.writeText(password);
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }
    , [length, isNumAllowed, isSpecialCharAllowed])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500'>
        <h1 className='text-white text-center my-3'>Password generator</h1>

        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input type="text"
            className="outline-none w-full py-1 px-3"
            placeholder='Password'
            value={password}
            ref={passwordRef}
            readOnly
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
            onClick={copyPasswordToClipboard}
          >Copy</button>
        </div>

        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range"
              className='cursor-pointer'
              min={8}
              max={20}
              value={length}
              onChange={(e) => { setLength(e.target.value) }} />
            <label htmlFor="valueoflength">Length: {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input type="checkbox"
              defaultChecked={isNumAllowed}
              id="numberInput"
              onChange={() => {
                setNum(prev => !prev)
              }}
            />
            <label htmlFor="Numcheckbox">Number</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input type="checkbox"
              defaultChecked={isSpecialCharAllowed}
              id="charInput"
              onChange={() => {
                setSpecialChar(prev => !prev)
              }}
            />
            <label htmlFor="Numcheckbox">Special Character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
