import React from 'react'
import { Link } from 'react-router'
import './singleProductAiCard.css'

const SingleProductAiCard = ({ product }) => {
    return (
        <div className='singleProductAiCard'>
            <img src={product.img} alt="" />
            <div className='infSingleProductAiCard'>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
            </div>
            <Link to={''}>
                <button>Browse data</button>
            </Link>
        </div>
    )
}

export default SingleProductAiCard