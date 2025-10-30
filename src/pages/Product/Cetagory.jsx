import React, { useEffect, useState } from 'react'

const Cetagory = ({setSelectedProduct}) => {
  const [cetagories, setCetagories] = useState([])

  useEffect(()=>{
    fetch("/cetagory.json")
    .then(res=>res.json())
    .then(data=> setCetagories(data))
  }, [])


  return (
    <div className='bg-gray-100 pl-5 flex flex-wrap gap-2 py-2 rounded-md mt-10'>
      {
        cetagories.map((item, index)=>(
          <div key={index}>
            <div className='py-1'>
              <div className='flex gap-2'>
                <p onClick={()=> setSelectedProduct(item.title)} className='border border-gray-300 rounded-md px-3 py-1 cursor-pointer hover:scale-105 duration-500'>{item.title}</p>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default Cetagory