import React from 'react'
import HeaderProductsAi from './headerProductsAi/HeaderProductsAi'
import './productsAiCom.css'
import SingleProductAiCard from './singleProductAiCard/SingleProductAiCard'

const ProductsAiCom = () => {
    return (
        <div className='productsAiCom'>
            <HeaderProductsAi />
            <div className='productsAiComAllCards'>
                {productsAi.map((product, index) => (
                    <SingleProductAiCard key={index} product={product}/>
                ))}
            </div>
        </div>
    )
}

export default ProductsAiCom

const productsAi = [
    {
        img: '/educational/educational1.png',
        name: 'mouse gamer',
        description: 'make your palm more comfortable and less sweaty make your palm more comfortable and less sweaty make your palm more comfortable and less sweaty'
    },
    {
        img: '/educational/educational2.png',
        name: 'mouse gamer',
        description: 'make your palm more comfortable and less sweaty'
    },
    {
        img: '/educational/educational3.png',
        name: 'mouse gamer',
        description: 'make your palm more comfortable and less sweaty'
    },
    {
        img: '/educational/educational2.png',
        name: 'mouse gamer',
        description: 'make your palm more comfortable and less sweaty'
    },
    {
        img: '/educational/educational3.png',
        name: 'mouse gamer',
        description: 'make your palm more comfortable and less sweaty'
    },
]