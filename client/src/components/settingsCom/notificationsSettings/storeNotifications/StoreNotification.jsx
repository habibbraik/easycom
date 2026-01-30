import React, { useState } from 'react';

const StoreNotification = () => {

    const [aiApp, setAiApp] = useState(aiAppNotifications);

    const toggleSwitch = (id) => {
        setAiApp((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, state: !task.state } : task
            )
        );
    };

    return (
        <div className='orderAndReturn'>
            <h1>order and return notifications</h1>
            <div className='ordersAndReturnNotificationsContent'>
                {aiApp.map((item) => (
                    <div key={item.id} className='singleItemOrderAndReturnNot'>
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

export default StoreNotification

const aiAppNotifications = [
    {
        id: 1,
        ntf: 'New update to the application',
        state: true
    },
    {
        id: 2,
        ntf: 'Request direct technical support',
        state: true
    },
    {
        id: 3,
        ntf: 'Notice of technical problem',
        state: true
    },
    {
        id: 4,
        ntf: 'Your opinion on the application',
        state: true
    },
]