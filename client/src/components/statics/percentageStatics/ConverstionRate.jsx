import React from 'react'
import './percentageStatics.css'
const ConverstionRate = () => {
    return (
        <div className='percentageStatics'>
            <div className='topPercentageContent'>
                <h1>Conversion rate</h1>
                <div className='topPercentageNumberRating'>
                    <h5>Number of reactions: <span>2148</span></h5>
                    <h5>Number of orders: <span>1756</span></h5>
                </div>
            </div>
            <span>68%</span>
        </div>
    )
}

export default ConverstionRate