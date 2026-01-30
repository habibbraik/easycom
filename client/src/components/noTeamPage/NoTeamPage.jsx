import React from 'react'
import { Link } from 'react-router'
import './noTeamPage.css'

const NoTeamPage = () => {
    return (
        <div className='noTeamPage'>
            <div className='noTeamPageContent'>
                <div className='noTeamContentHeader'>
                    <img src="/general/noTeam.png" alt="" />
                    <h1>team</h1>
                </div>
                <p>
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                </p>
                <Link to={'/teamCreation'}>
                    <button>create you team</button>
                </Link>
            </div>
        </div>
    )
}

export default NoTeamPage