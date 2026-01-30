import React from 'react'
import './percentageStatics.css'

const Returns = () => {
    return (
        <div className='percentageStatics'>
            <div className='topPercentageContent'>
                <h1>Returns percentage</h1>
                <div className='topPercentageNumberRating'>
                    <h5>Confirmed orders : <span>3548</span></h5>
                    <h5>Returned orders : <span>6</span></h5>
                </div>
            </div>
            <span>68%</span>
        </div>
    )
}

export default Returns