import React, { useEffect, useState } from 'react'

const Cetagory = ({setSelectedProduct, selectedProduct}) => {
  const [cetagories, setCetagories] = useState([])

  useEffect(()=>{
    fetch("/cetagory.json")
    .then(res=>res.json())
    .then(data=> setCetagories(data))
  }, [])


  const handleCheckboxChange = (cetagory)=>{
      if (selectedProduct.includes(cetagory)){
        setSelectedProduct(selectedProduct.filter(item=> item !== cetagory))
      }
      else{
        setSelectedProduct([...selectedProduct, cetagory])
      }
  }

  return (
    <div className='bg-gray-100 pl-5 gap-2 py-2 rounded-md mt-10'>
      {
        cetagories.map((item, index)=>(
          <div key={index}>
            <div className='py-1'>
              <div className='flex gap-2'>
                <input type='checkbox' onChange={()=>handleCheckboxChange(item.title)} />
                <p onClick={()=> setSelectedProduct(item.title)}>{item.title}</p>
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}

export default Cetagory