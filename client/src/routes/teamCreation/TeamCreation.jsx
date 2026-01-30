import React from 'react'
import CTeam from '../../components/createTeam/CTeam'
import MainTitlePages from '../../components/mainTitlePages/MainTitlePages'
import './teamCreation.css'

const TeamCreation = () => {
    return (
        <div className='teamCreation'>
            <MainTitlePages title={'create your team'} />
            <CTeam />
        </div>
    )
}

export default TeamCreation