import React from 'react'

const ProductCard = () => {
  return (
    <div>
        <div className='border border-gray-300 rounded-md m-2 w-60 items-center justify-center flex flex-col'>
            <div>
                <img src="https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=500&h=500&fit=crop" alt="Product" className='w-60 rounded-md' />
                <div className='p-3'>
                    <p className='text-sm text-gray-400'>Cetagory</p>
                    <p>Card Title</p>
                    <div className='flex justify-between'>
                        <p>Reteing : <span className='text-red-500'>4.5</span></p>
                        <p className='text-gray-400'>Kg : 2</p>
                    </div>

                    <p>47.5 <span className='line-through text-gray-500'>50.00</span></p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ProductCard