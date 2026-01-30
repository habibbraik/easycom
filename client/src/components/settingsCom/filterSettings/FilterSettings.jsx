import React from 'react'
import './filterSettings.css'


const FilterSettings = ({ goToSlide, currentIndex }) => {

    return (
        <div className='filterSettings'>
            {filterSettings.map((item, index) => (
                <span onClick={() => goToSlide(index)} className={index === currentIndex ? 'filterSettingsItem true' : 'filterSettingsItem'} key={index} >{item}</span>
            ))}
        </div>
    )
}

export default FilterSettings

const filterSettings = [
    'Account && Security', 'Notifications', 'Subscription && Management', 'Application usage guide', 'Help'
]