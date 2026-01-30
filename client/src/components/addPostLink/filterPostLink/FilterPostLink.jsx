import React, { useState } from 'react'
import './filterPostLink.css'

const FilterPostLink = () => {

    const [state, setState] = useState('all')

    return (
        <div className='filterPostLink'>
            {filterPostLink.map((item, index) => (
                <button key={index} onClick={() => setState(item)} className={state === item ? 'clicked' : ''}>
                    {item}
                </button>
            ))}
        </div>
    )
}

export default FilterPostLink

const filterPostLink = [
    'all', 'ads', 'reels', 'posts'
]