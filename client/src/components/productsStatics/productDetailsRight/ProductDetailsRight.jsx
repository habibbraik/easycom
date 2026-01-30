import React from 'react'
import { Link } from 'react-router'
import './productDetailsRight.css'

const ProductDetailsRight = () => {
    return (
        <div className='ProductDetailsRight'>
            <h1>list of customers who have made the most returns</h1>
            <div className='productsDetailReturns'>
                <div className='titlesReturnsProduct'>
                    <h2>product name</h2>
                    <span>sales</span>
                    <span>returns</span>
                    <span>stock</span>
                    <span>action</span>
                </div>
                <div className='detailsOfDetailsProduct'>
                    {returnsCustomer.map((item, index) => (
                        <div key={index} className='theRealInformation'>
                            <div className='personnelDetailsProduct'>
                                <img src={item.img} alt="" />
                                <p>{item.productName}</p>
                            </div>
                            <span>{item.sale}</span>
                            <span id='itemReturnedDetails'>{item.return}</span>
                            <span>{item.stock}</span>
                            <button>Explore</button>
                        </div>
                    ))}
                </div>
            </div>
            <Link to={''}>
                <button>See All</button>
            </Link>
        </div>
    )
}

export default ProductDetailsRight

const returnsCustomer = [
    {
        img: '/general/testImage.png',
        productName: 'iphone 15 pro max',
        sale: 294,
        return: 2,
        stock: 999
    },
    {
        img: '/general/testImage.png',
        productName: 'iphone 15 pro max',
        sale: 294,
        return: 2,
        stock: 999
    },
    {
        img: '/general/testImage.png',
        productName: 'iphone 15 pro max',
        sale: 294,
        return: 2,
        stock: 999
    },
    {
        img: '/general/testImage.png',
        productName: 'iphone 15 pro max',
        sale: 294,
        return: 2,
        stock: 999
    },
    {
        img: '/general/testImage.png',
        productName: 'iphone 15 pro max',
        sale: 294,
        return: 2,
        stock: 999
    },
]