import React from 'react';
import { Link } from 'react-router';
import './cTeam.css';


const CTeam = () => {
    return (
        <div className='cTeam'>
            <div className='nameOfTeam'>
                <label htmlFor="">name of team</label>
                <input type="text" placeholder='name of team' />
            </div>
            <div className='roleLocation'>
                <div className='addedRole'>
                    <label htmlFor="">roles of members</label>
                    <div className='roleAddedInput'>
                        <h3>admin</h3>
                        <span>
                            <img src="/general/settings (3).png" alt="" />
                        </span>
                    </div>
                </div>
                <Link to={'/teamCreation/addRole'}>
                    <div className='addRole'>
                        <h3>add role</h3>
                    </div>
                </Link>
            </div>
            <button>Create Your Team</button>
        </div>
    )
}

export default CTeam