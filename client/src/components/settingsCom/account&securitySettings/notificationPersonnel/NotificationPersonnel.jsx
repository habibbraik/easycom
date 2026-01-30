import React, { useState } from 'react';
import './notificationPersonnel.css';

const NotificationPersonnel = () => {

    const [personnelNotification, setPersonnelNotification] = useState(personnelNotifications);

    const toggleSwitch = (id) => {
        setPersonnelNotification((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, state: !task.state } : task
            )
        );
    };


    console.log(personnelNotification)
    return (
        <div className='notificationPersonnel'>
            <h1>personnel notifications</h1>
            <div className='itemsPersonnelNotifications'>
                {personnelNotification.map((item) => (
                    <div key={item.id} className='singleItemPersonnelNotification'>
                        <h3>{item.ntf}</h3>
                        <button
                            onClick={() => toggleSwitch(item.id)}
                            className={`toggle-btn ${item.state ? "active" : ""}`}
                            >
                            <div className={`toggle-thumb ${item.state ? "active" : ""}`}></div>
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default NotificationPersonnel

const personnelNotifications = [
    {
        id: 1,
        ntf: 'notification of failed login attempts',
        state: true
    },
    {
        id: 2,
        ntf: 'alert when email or password are changed',
        state: true
    },
    {
        id: 3,
        ntf: 'notification when logged in from a new device',
        state: true
    }
]