    import React from 'react'
    import { Link } from 'react-router'
    import './headerTeamInf.css'

    const HeaderTeamInf = () => {
        return (
            <div className='headerTeamInf'>
                <input type="text" placeholder='Search' id='searchForTeamMember' />
                <div className='actionsAddingTeamTasks'>
                    <Link to={''}>
                        <button id='addRole'>add role</button>
                    </Link>
                    <Link to={''}>
                        <button id='addEmployee'>add employee</button>
                    </Link>
                </div>
            </div>
        )
    }

    export default HeaderTeamInf