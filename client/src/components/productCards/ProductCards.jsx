import React from 'react'
import { Link } from 'react-router'
import './productCards.css'

const ProductCards = () => {
    return (
        <div className='productCards'>
            <div className='imgProductContainer'>
                <img src="/general/productTest.png" alt="" />
            </div>
            <div className='cardDetails'>
                <h3>Iphone 15 pro max</h3>
                <div className='additionalCardDetails'>
                    <div className='cardDetail launch'>
                        <p>Launch Data</p>
                        <span>11/12/2025</span>
                    </div>
                    <div className='cardDetail confirmed'>
                        <p>Confirmed Orders</p>
                        <span>856</span>
                    </div>
                    <div className='cardDetail return'>
                        <p>Return Orders</p>
                        <span>12</span>
                    </div>
                </div>
            </div>
            <Link>
                <button>Browse Data</button>
            </Link>
        </div>
    )
}

export default ProductCards