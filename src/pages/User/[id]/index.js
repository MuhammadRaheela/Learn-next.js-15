import { useParams } from 'next/navigation'
import React from 'react'

const userData = () => {
  const params = useParams()
  const id = params?.id
  

  return (
    <>
       <h1 className='bg-orange-500 text-lg ml-px h-32 rounded text-white'>User DATA  :{id}</h1> 
    </>
  )
}

export default userData
