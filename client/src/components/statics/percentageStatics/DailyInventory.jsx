import React from 'react'
import './percentageStatics.css'

const DailyInventory = () => {
    return (
        <div className='percentageStatics'>
            <div className='topPercentageContent'>
                <h1>Daily Inventory</h1>
                <div className='topPercentageNumberRating'>
                    <h5>Quantity sold :<span> 865</span></h5>
                    <h5>Remaining quantity :<span>94</span></h5>
                </div>
            </div>
            <span>120<span id='subTitleDailyInventory'>Order / day</span></span>
        </div>
    )
}

export default DailyInventory