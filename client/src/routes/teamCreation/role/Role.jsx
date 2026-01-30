import React from 'react'
import AddRole from '../../../components/addRole/AddRole'
import MainTitlePages from '../../../components/mainTitlePages/MainTitlePages'
import './role.css'

const Role = () => {
    return (
        <div className='role'>
            <MainTitlePages title={'add role'} link={'/teamCreation'} />
            <AddRole />
        </div>
    )
}

export default Role