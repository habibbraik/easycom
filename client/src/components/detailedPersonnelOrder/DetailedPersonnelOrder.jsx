import React, { useState } from 'react'
import SlidePersonInformation from '../slidePersonInformation/SlidePersonInformation'
import './detailedPersonnelOrder.css'

const DetailedPersonnelOrder = () => {

    const [detailedPerson, setDetailedPerson] = useState(null)
    console.log(detailedPerson)
    return (
        <div className='parentDetailedPersonnelOrder'>
            {personnelOrder.map((order) => (
                <div key={order.id} className='mainDetailedPersonnelOrder'>
                    <div className='detailedPersonnelOrder'>
                        <div className='firstDetailedOrderUser'>
                            <img src={order.img} alt="" />
                            <p>{order.username}</p>
                        </div>
                        <p>{order.product}</p>
                        <p>{order.price}</p>
                        <p>{order.date}</p>
                        <span className='credibility'>{order.confirmed * 100 / (order.confirmed + order.returned)}%</span>
                        <span className='confirmed'>0{order.confirmed}</span>
                        <span className='returned'>0{order.returned}</span>
                        <div className='actionButtonsDetailedOrders'>
                            <button><img src="/general/confirm.png" alt="" /></button>
                            <button><img src="/general/reject.png" alt="" /></button>
                            <button onClick={() => setDetailedPerson(prevId => prevId === order.id ? null : order.id)}><img src="/general/dashboard.png" alt="" /></button>
                        </div>
                    </div>
                    <hr id='hrDetailedPersonnelOrder' />
                    <div className={`slide-container ${detailedPerson === order.id ? 'show' : ''}`}>
                        <SlidePersonInformation order={order} setDetailedPerson={setDetailedPerson} />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default DetailedPersonnelOrder

const personnelOrder = [
    {
        id: 1,
        img: '/general/testImage.png',
        username: 'Hicham Halouane',
        product: 'chair',
        price: 34000,
        date: '14/04/2025',
        // credibility: 75,
        confirmed: 8,
        returned: 2,
        deliveryPrice: 2400,
        location: 'alger',
        color: 'white',
        quantity: 2,
        privilege: 'no thing',
        productImg: '/general/testProduct.png',
        facebookLink: 'https://www.facebook.com',
        instagramLink: 'https://www.instagram.com',
        emailLink: 'https://www.email.com',
        comment: [
            {
                msg: 'good treatment'
            },
            {
                msg: 'perfect client'
            },
        ]
    },
    {
        id: 2,
        img: '/general/testImage.png',
        username: 'daf afdsfsa',
        product: 'chair',
        price: 34000,
        date: '14/04/2025',
        // credibility: 75,
        confirmed: 8,
        returned: 0,
        deliveryPrice: 4000,
        location: 'ain oussera',
        color: 'white',
        quantity: 3,
        privilege: 'orthopedic',
        productImg: '/general/testProduct.png',
        comment: [
            {
                msg: 'good treatment'
            },
            {
                msg: 'perfect client'
            },
            {
                msg: '😊'
            }
        ]
    },
]