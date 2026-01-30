import React from 'react'
import MenuItems from '../menuItems/MenuItems'
import './leftBar.css'

const LeftBar = () => {
    return (
        <div className='leftBar'>
            <div className='content'>
                <div className='logo'>
                    <img src="/general/logo (2).png" alt="" />
                    <hr />
                </div>
                <div className='menuItems'>
                    <MenuItems />
                </div>
            </div>
        </div>
    )
}

export default LeftBar