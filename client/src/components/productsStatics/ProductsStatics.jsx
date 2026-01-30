import React from 'react'
import HeaderStaticsCard from './headerStaticsCard/HeaderStaticsCard'
import ProductDetailsRight from './productDetailsRight/ProductDetailsRight'
import ProductPerformanceByLocation from './productPerformanceByLocation/ProductPerformanceByLocation'
import ProductPerformanceByTargetGroup from './productPerformanceByTargetGroup/ProductPerformanceByTargetGroup'
import './productsStatics.css'


const ProductsStatics = () => {
    return (
        <div className='productsStatics'>
            <div className='leftProductsStaticsLeft'>
                <div className='headerProductsStaticsLeft'>
                    <HeaderStaticsCard />
                    <HeaderStaticsCard />
                </div>
                <ProductPerformanceByTargetGroup />
                <ProductPerformanceByLocation />
            </div>
            <div className='rightProductsStatics'>
                <ProductDetailsRight />
                <ProductDetailsRight />
            </div>
        </div>
    )
}

export default ProductsStatics