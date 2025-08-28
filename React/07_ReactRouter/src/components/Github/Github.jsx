import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
     const data = useLoaderData()

    // const [data, setData] = useState([])
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //     .then(response =>(response.json()))
    //     .then(data =>{
    //         console.log(data);
    //         setData(data);
    //     })
    // },[])

  return (
    <div className='bg-gray-300 text-4xl text-center p-3'>Github followers: {data.followers}
    <img src={data.avatar_url} alt="Profile Photo" width={200}/>
    </div>
  )
}
export default Github

export const githubInfoLoader = async() =>{
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    return response.json()
}
