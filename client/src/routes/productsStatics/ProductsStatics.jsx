import React from 'react'
import ProductCards from '../../components/productCards/ProductCards'
import './productsStatics.css'

const ProductsStatics = () => {
    return (
        <div className='productsStatics'>
            <div className='productsContent'>
                <h1>Products Statics</h1>
                <input type="text" placeholder='Search' />
                <div className='productCardsItems'>
                    <ProductCards />
                    <ProductCards />
                    <ProductCards />
                    <ProductCards />
                    <ProductCards />
                </div>
            </div>
        </div>
    )
}

export default ProductsStatics