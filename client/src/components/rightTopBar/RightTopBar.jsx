import React from 'react'
import { IoIosArrowDown } from 'react-icons/io'
import './rightTopBar.css'

const RightTopBar = () => {
    return (
        <div className='rightTopBar'>
            <div className='topBarIcon'>
                <img src="/general/notification.png" alt="" />
            </div>
            <div className='topBarIcon'>
                <img src="/general/report.png" alt="" />
            </div>
            <div className='topBarIcon'>
                <img src="/general/night.png" alt="" />
            </div>
            <div className='userInformation'>
                <div className='userPersonnelInformation'>
                    <img src="/general/testImage.png" alt="" />
                    <div className='detailsUser'>
                        <h3>Hicham Halouane</h3>
                        <span>halouanehicham@gmail.com</span>
                    </div>
                </div>
                <IoIosArrowDown />
            </div>
        </div>
    )
}

export default RightTopBar