import React, { useState } from 'react'
import './commandFilter.css'

const CommandFilter = () => {
    const [selectedItem, setSelectedItem] = useState('new orders')
    console.log(selectedItem)
    return (
        <div className='commandFilter'>
            {filter.map((item, index) => (
                <div key={index} className={selectedItem === item ? 'commandFilterItem clicked' : 'commandFilterItem'} onClick={() => setSelectedItem(item)} >
                    <h3>{item}</h3>
                    <span></span>
                </div>
            ))}
        </div>
    )
}

export default CommandFilter

const filter = [
    'new orders', 'confirmed orders', 'orders sent', 'returned orders', 'successful orders'
]