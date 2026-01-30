import React from 'react'
import { Link } from 'react-router'
import './headerProductsAi.css'

const HeaderProductsAi = () => {
    return (
        <div className='headerProductsAi'>
            <h1>Products AI</h1>
            <div className='searchHeaderProductsAi'>
                <input type="text" placeholder='Search' id='searchProductAi' />
                <Link to={'/addProduct'}>
                    <button>add product</button>
                </Link>
            </div>
        </div>
    )
}

export default HeaderProductsAi