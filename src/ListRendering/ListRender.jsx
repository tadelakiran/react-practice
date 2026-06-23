import React from 'react'

function ListRender() {
    const fruit = [
        {id:1 , name :"banana"},
        {id:2 , name :"grapes"},
        {id:3 , name :"mango"},
        {id:4 , name :"papaya"},
        {id:5 , name :"guava"},
        {id:1 , name :"banana"},
        {id:2 , name :"grapes"},
        {id:3 , name :"mango"},
        {id:4 , name :"papaya"},
        {id:5 , name :"guava"},
    ]
  return (
    <div className='flex  flex-col w-48 border border-amber-950 h-full ml-[300px] mt-[100px]'>
      <h2>Fruits : </h2>
      <ol className='list-decimal list-inside'>
      {fruit.map((item)=>{
      return  (
            
            <li key={item.id}>{item.name}</li>
            
        )
      })}
      </ol>
    </div>
  )
}

export default ListRender
