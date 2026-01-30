import React, { useState } from 'react';
import { IoIosArrowDown } from "react-icons/io";
import { Link, useLocation } from 'react-router';
import './menuItems.css';
const MenuItems = () => {
    const location = useLocation()
    const [openProducts, setOpenProducts] = useState(false)
    const [openEasyComAi, setOpenEasyComAi] = useState(false)
    const [openStatics, setOpenStatics] = useState(false)
    const handleOpenProducts = () => {
        setOpenEasyComAi(()=>false)
        setOpenStatics(()=>false)
        setOpenProducts((prev) => !prev)
    }

    const handleOpenEasyComAi = () => {
        setOpenProducts(()=>false)
        setOpenStatics(()=>false)
        setOpenEasyComAi((prev) => !prev)
    }

    const handleOpenStatics = () => {
        setOpenProducts(()=>false)
        setOpenEasyComAi(()=>false)
        setOpenStatics((prev) => !prev)
    }

    const isActive = (path) => location.pathname === path ? "activePath" : "";
    const isActiveParent = (path) => location.pathname === path ? "activePathChild" : "";
    return (
        <div className='menuItems'>
            <div className='content'>
                <div className='menuItem nDropD'>
                    <Link to={'/'}>
                        <div className={`item ${isActiveParent('/')}`}>
                            <img src='/general/dashboard.png' alt='' />
                            <h3>Dashboard</h3>
                        </div>
                    </Link>
                </div>
                <div>
                <div className={openEasyComAi? `menuItem clicked  ${isActiveParent('/productsAi')}` : `menuItem  ${isActiveParent('/productsAi')}`} onClick={handleOpenEasyComAi}>
                    <div className={`item`}>
                        <img src='/general/settings (3).png' alt='' />
                        <h3>EasyCom AI</h3>
                    </div>
                    <IoIosArrowDown />
                </div>
                 {/* Dropdown with animation */}
                    <div className={`dropDownProducts ${openEasyComAi ? "open" : ""}`}>
                        <Link to="#">Store AI</Link>
                        <Link to="/productsAi" className={isActive('/productsAi')}>Products AI</Link>
                    </div>
                </div>
                <div className='menuItem nDropD'>
                    <Link to={'/orders'}>
                        <div className={`item ${isActiveParent('productsAi')}`}>
                            <img src='/general/command.png' alt='' />
                            <h3>Commands</h3>
                        </div>
                    </Link>
                </div>
                <div>
                <div className={openStatics? `menuItem clicked  ${isActiveParent('/productStatics') || isActiveParent('/addStoreAi')}` : `menuItem  ${isActiveParent('/productStatics')}`} onClick={handleOpenStatics}>
                    <div className='item'>
                        <img src='/general/statics.png' alt='' />
                        <h3>Statics</h3>
                    </div>
                    <IoIosArrowDown />
                </div>
                 {/* Dropdown with animation */}
                    <div className={`dropDownProducts ${openStatics ? "open" : ""}`}>
                        <Link to="/addStoreAi" className={isActive('/addStoreAi')}>Store AI</Link>
                        <Link to="/productStatics" className={isActive('/productStatics')}>Products</Link>
                    </div>
                </div>
                <div>
                <div className={openProducts? `menuItem clicked  ${isActiveParent('/productsStatics')}` : `menuItem  ${isActiveParent('/productsStatics')}`} onClick={handleOpenProducts}>
                    <div className='item'>
                        <img src='/general/products.png' alt='' />
                        <h3>Products</h3>
                    </div>
                    <IoIosArrowDown />
                </div>
                {/* Dropdown with animation */}
                    <div className={`dropDownProducts ${openProducts ? "open" : ""}`}>
                        <Link to="/productsStatics" className={isActive('/productsStatics')}>Products Statics</Link>
                        <Link to="#">Products AI</Link>
                    </div>
                </div>
                <div className='menuItem nDropD'>
                    <div className='item'>
                        <img src='/general/store.png' alt='' />
                        <h3>Store</h3>
                    </div>
                </div>
                <div className='menuItem nDropD'>
                    <Link to={'teamMembers'}>
                        <div className={`item ${isActiveParent('/teamMembers')}`}>
                            <img src='/general/team.png' alt='' />
                            <h3>Team</h3>
                        </div>
                    </Link>
                </div>
                <div className='menuItem nDropD'>
                    <Link to={'settings'}>
                        <div className={`item ${isActiveParent('/settings')}`}>
                            <img src='/general/settings (3).png' alt='' />
                            <h3>Settings</h3>
                        </div>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default MenuItems