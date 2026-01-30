import React from 'react'
import './detailedFilterSection.css'

const DetailedFilterSection = () => {
    return (
        <div className='detailedFilterSection'>
            {detailedFilter.map((item, index) => (
                <h3 key={index}>{item}</h3>
            ))}
        </div>
    )
}

export default DetailedFilterSection

const detailedFilter = [
    'full name', 'product', 'price', 'date', 'credibility', 'confirmed.o', 'returned.o', 'params'
]