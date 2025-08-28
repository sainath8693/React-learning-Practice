import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
    const {userid} = useParams()
  return (
    <>
    <div className='bg-gray-600 p-3 text-white text-3xl text-center'>User - </div>

    // if the user is sending is any values through url
    <div className='bg-gray-600 p-3 text-white text-3xl text-center'>Dynamic user input- {userid}</div>
    </>
  )
}

export default User