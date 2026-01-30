import React, { useState } from 'react';

const AdvertisingNotification = () => {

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

export default AdvertisingNotification

const aiAppNotifications = [
    {
        id: 1,
        ntf: 'Ad performance analysis',
        state: true
    },
    {
        id: 2,
        ntf: 'The best time to target on this day',
        state: true
    },
    {
        id: 3,
        ntf: 'End of promotion',
        state: true
    }
]