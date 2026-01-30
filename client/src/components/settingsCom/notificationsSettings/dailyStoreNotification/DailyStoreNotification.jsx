import React, { useState } from 'react';

const DailyStoreNotification = () => {

    const [dailyStore, setDailyStore] = useState(DailyStoreNotifications);

    const toggleSwitch = (id) => {
        setDailyStore((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, state: !task.state } : task
            )
        );
    };

    return (
        <div className='orderAndReturn'>
            <h1>order and return notifications</h1>
            <div className='ordersAndReturnNotificationsContent'>
                {dailyStore.map((item) => (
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

export default DailyStoreNotification

const DailyStoreNotifications = [
    {
        id: 1,
        ntf: 'daily report',
        state: true
    },
    {
        id: 2,
        ntf: 'number of unconfirmed orders',
        state: true
    },
    {
        id: 3,
        ntf: 'best selling product',
        state: true
    },
    {
        id: 4,
        ntf: 'least selling product',
        state: true
    }
]