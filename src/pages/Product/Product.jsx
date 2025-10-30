import React, { useEffect, useState } from 'react'

const Product = ({selectedProduct}) => {

    const [product, setProduct] = useState([])
    
    useEffect(()=>{
        fetch("/product.json")
        .then(res => res.json())
        .then(data => setProduct(data))
        
    },[])


    const filteredProduct = !selectedProduct || selectedProduct === ""? product : product.filter((item)=> item.cetagories === selectedProduct)


  return (
    <div className='flex flex-wrap gap-3 items-center px-10'>
        {
        filteredProduct.map((item, index)=>{
            return <div key={index}>
                <div>
                    <div className='border border-gray-300 rounded-md m-2 w-60 items-center justify-center flex flex-col mt-10'>
                        <div>
                            <img src={item.web_image} alt="Product" className='w-60 h-60 bg-cover rounded-md' />
                            <div className='p-3'>
                                <p className='text-sm text-gray-400'>{item.cetagories}</p>
                                <p>{item.title}</p>
                                <div className='flex items-center justify-between'>
                                    <p>Reteing : <span className='text-red-500'>{item.rateing}</span></p>
                                    <p className='text-gray-400 text-sm'>Kg : {item.kgs}</p>
                                </div>

                                <p className='font-semibold'>{item.price} <span className='line-through text-gray-500'>{item.old_price}</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        })
        }

    </div>
  )
}

export default Product