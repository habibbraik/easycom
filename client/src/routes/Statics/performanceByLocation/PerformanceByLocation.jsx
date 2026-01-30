import React from 'react'
import MainTitlePages from '../../../components/mainTitlePages/MainTitlePages'
import PerformanceByLocationCom from '../../../components/performanceByLocation/PerformanceByLocationCom'
import './performanceByLocation.css'

const PerformanceByLocation = () => {
    return (
        <div className='performanceByLocationPage'>
            <MainTitlePages title={'Camera canon / Performance by location'} link={'/statics'} />
            <PerformanceByLocationCom />
        </div>
    )
}

export default PerformanceByLocation