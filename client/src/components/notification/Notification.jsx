import React from 'react'
import './notification.css'

const Notification = ({ msg, key }) => {
    return (
        <div key={key} className='notification'>
            <div className='notificationDetails'>
                <h1>new order</h1>
                <p>{msg.message}</p>
            </div>
            <div className='notificationBtns'>
                <div className='icons-action-button'>
                    <button id='favorNotification'><img src="/general/favorNotification.png" alt="" /></button>
                    <button id='deleteNotification'><img src="/general/deleteNotification.png" alt="" /></button>
                </div>
                <div className='notification-action-button'>
                    <button id='createdAtNotification'>16 min ago</button>
                    <button id='viewMoreNotification'>view more</button>
                </div>
            </div>
        </div>
    )
}

export default Notification