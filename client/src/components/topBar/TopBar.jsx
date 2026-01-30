import React from 'react'
import RightTopBar from '../rightTopBar/RightTopBar'
import './topBar.css'

const TopBar = () => {
    return (
        <div className='topBar'>
            <div className='content'>
                <input type="text" placeholder='Search' />
                <div>
                    <RightTopBar />
                </div>
            </div>
        </div>
    )
}

export default TopBar