import React, { useState } from 'react'
import Nav from '../../Components/Nav'
import Cetagory from '../Product/Cetagory'
import Product from '../Product/Product'

const Home = () => {

  const [selectedProduct, setSelectedProduct] = useState([])

  return (
    <div>
        <Nav />

        <div className='grid grid-cols-12 px-25'>
            <div className='col-span-3'>
                <Cetagory setSelectedProduct={setSelectedProduct} selectedProduct={selectedProduct} />
            </div>

            <div className='col-span-9 '>
                <Product selectedProduct={selectedProduct} />
            </div>
        </div>
    </div>
  )
}

export default Home