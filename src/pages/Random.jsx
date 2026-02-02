import React from 'react'
import { useParams } from 'react-router-dom';
const Random = () => {
  const params = useParams();
    console.log(params)
  return (
    <div className='h-screen bg-[#333]'>
        <h1 className='text-3xl underline font-bold absolute text-white top-1/2 left-1/2 -translate-1/2 '>This is Random Page </h1>
    </div>
  )
}

export default Random