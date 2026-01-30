import React from 'react'
import AdvertisingNotification from './advertesingNotification/AdvertisingNotification'
import AiApp from './aiAppNotifications/AiApp'
import DailyStoreNotification from './dailyStoreNotification/DailyStoreNotification'
import './notificationsSettings.css'
import OrderAndReturn from './orderAndReturn/OrderAndReturn'
import StoreNotification from './storeNotifications/StoreNotification'

const NotificationsSettings = () => {
    return (
        <div className='notificationsSettings'>
            <OrderAndReturn />
            <DailyStoreNotification />
            <AiApp />
            <AdvertisingNotification />
            <StoreNotification />
        </div>
    )
}

export default NotificationsSettings