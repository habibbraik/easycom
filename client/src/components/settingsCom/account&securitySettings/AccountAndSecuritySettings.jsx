import React from 'react'
import Input from '../../inputFields/Input'
import './accountAndSecuritySettings.css'
import NotificationPersonnel from './notificationPersonnel/NotificationPersonnel'

const AccountAndSecuritySettings = () => {
    return (
        <div className='mainContentAccountAndSecuritySettings'>
        <div className='accountAndSecuritySettings'>
            <div className='userInfSettingsHeader'>
                <span id='userSpanInfSettingsHeader'>
                    <img src={userAccount[0].img} alt="" />
                </span>
                <div className='userNameField'>
                    <h1>{`${userAccount[0].firstName} ${userAccount[0].lastName}`}</h1>
                    <span>{userAccount[0].fieldOfWork}</span>
                </div>
            </div>
            <form action="" className='formAccountAndSecuritySettings'>
                <div className='contentFormAccountSecuritySettings'>
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'first name'} type={'text'} value={userAccount[0].firstName} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'last name'} type={'text'} value={userAccount[0].lastName} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'email'} type={'email'} value={userAccount[0].email} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'password'} type={'password'} value={userAccount[0].password} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'field of work'} type={'text'} value={userAccount[0].fieldOfWork} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'phone'} type={'text'} value={userAccount[0].phone} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'country'} type={'text'} value={userAccount[0].country} />
                    <Input className={'contentFieldInputSettingsAccountAndSecurity'} label={'city'} type={'text'} value={userAccount[0].state} />
                </div>
            </form>
        </div>
        <NotificationPersonnel />
        </div>
    )
}

export default AccountAndSecuritySettings

const userAccount = [
    {
        img: '/general/testImage.png',
        firstName: 'john',
        lastName: 'doe',
        email: 'johnDoe@gmail.com',
        password: '********',
        fieldOfWork: 'manager in clothing trade',
        phone: '+213 776 78 43 34',
        country: 'algerie',
        state: 'alger',
    }
]