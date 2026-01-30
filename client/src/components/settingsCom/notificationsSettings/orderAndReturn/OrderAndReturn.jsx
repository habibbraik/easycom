import React, { useState } from 'react';
import './orderAndReturn.css';

const OrderAndReturn = () => {

    const [orderAndReturnNotification, setOrderAndReturnNotification] = useState(orderAndReturnNotifications);

    const toggleSwitch = (id) => {
        setOrderAndReturnNotification((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, state: !task.state } : task
            )
        );
    };

    return (
        <div className='orderAndReturn'>
            <h1>order and return notifications</h1>
            <div className='ordersAndReturnNotificationsContent'>
                {orderAndReturnNotification.map((item) => (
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

export default OrderAndReturn

const orderAndReturnNotifications = [
    {
        id: 1,
        ntf: 'new order',
        state: true
    },
    {
        id: 2,
        ntf: 'returned orders',
        state: true
    },
    {
        id: 3,
        ntf: 'order not confirmed',
        state: true
    },
    {
        id: 4,
        ntf: 'receiving the order',
        state: true
    },
    {
        id: 5,
        ntf: 'cancel an order',
        state: true
    }
]