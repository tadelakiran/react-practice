import React from 'react'

function Child(props) {
    const {name , age} = props;
  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center bg-gray-300'>
        <p className='font-black text-4xl text-gray-800'>{name}</p>
         <p className='font-black text-4xl text-gray-800'>{age}</p>
    </div>
  )
}

export default Child
