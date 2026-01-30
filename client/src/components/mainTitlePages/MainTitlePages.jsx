import React from 'react'
import { Link } from 'react-router'
import './mainTitlePage.css'

const MainTitlePages = ({title, link}) => {
    return (
        <div className='mainTitlePages'>
            <Link to={link}>
                <div className='mainTitleArrowBack'>
                    <img src="/general/Arrow 8.png" alt="" />
                </div>
            </Link>
            <h1>{title}</h1>
        </div>
    )
}

export default MainTitlePages