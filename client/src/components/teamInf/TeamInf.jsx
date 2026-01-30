import React from 'react'
import HeaderTeamInf from './headerTeamInf/HeaderTeamInf'
import './teamInf.css'

const TeamInf = () => {
    return (
        <div className='teamInf'>
            <h1>spipo team</h1>
            <HeaderTeamInf />
            <div className='contentTeamInf'>
                <div className='TitlesContentTeamInf'>
                    <span id='TitlesContentFullName'>full name</span>
                    <span>role</span>
                    <span>email</span>
                    <span>password</span>
                    <span>action</span>
                </div>
                <div className='contentContentTeamInf'>
                    {teamInf.map((user, index) => (
                        <div className='parentContentMemberTeamInf'>
                            <div key={index} className='contentMemberTeamInf'>
                                <div className='contentMemberUsernameImg'>
                                    <img src={user.img} alt="" />
                                    <span>{user.userName}</span>
                                </div>
                                <span>{user.role}</span>
                                <span>{user.email}</span>
                                <span>{user.password}</span>
                                <div className='membersTeamActions'>
                                    <span><img src="/general/editMember.png" alt="" /></span>
                                    <span><img src="/general/deleteNotification.png" alt="" /></span>
                                    <span><img src="/general/showMember.png" alt="" /></span>
                                </div>
                            </div>
                            <hr id='membersTeamInfLine'/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TeamInf

const teamInf = [
    {
        img: '/general/testImage.png',
        userName: 'john doe',
        role: 'admin',
        email: 'johnDoe@gmail.com',
        password: '*********',
    },
    {
        img: '/general/testImage.png',
        userName: 'john doe',
        role: 'admin',
        email: 'johnDoe@gmail.com',
        password: '*********',
    },
    {
        img: '/general/testImage.png',
        userName: 'john doe',
        role: 'admin',
        email: 'johnDoe@gmail.com',
        password: '*********',
    },
]