    import React from 'react';
    import './customerOpinion.css';


    const CustomerOpinion = () => {

        const getRandomCustomers = (arr, num) => {
            if (arr.length <= num) return arr; // If array has fewer than `num` elements, return all
            const shuffled = arr.sort(() => 0.5 - Math.random()); // Shuffle array
            return shuffled.slice(0, num); // Get first `num` elements
        };

        const randomTwoCustomers = getRandomCustomers(customer, 2);
        const randomThreeCustomers = getRandomCustomers(customer, 3)

        return (
            <>
                <div className='customersNormalScreen'>
                    {randomTwoCustomers.map((customer, index) => (
                        <div key={index} className='customerOpinion'>
                            <div className='headerCustomerContent'>
                                <img src={customer.img} alt="user" />
                                <div className='userPersonnelInformationCustomer'>
                                    <h3>{customer.name}</h3>
                                    <span>{customer.date}</span>
                                </div>
                            </div>
                            <p>{customer.comment}</p>
                        </div>
                    ))}
                </div>
                <div className='customersBigScreen'>
                    {randomThreeCustomers.map((customer, index) => (
                        <div key={index} className='customerOpinion'>
                            <div className='headerCustomerContent'>
                                <img src={customer.img} alt="user" />
                                <div className='userPersonnelInformationCustomer'>
                                    <h3>{customer.name}</h3>
                                    <span>{customer.date}</span>
                                </div>
                            </div>
                            <p>{customer.comment}</p>
                        </div>
                    ))}
                </div>
            </>
        )
    }

    export default CustomerOpinion

    const customer = [
        {
            img: '/general/testImage.png',
            name: 'Hicham Halouane',
            date: '3/12/2025',
            comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
        },
        {
            img: '/general/testImage.png',
            name: 'John Doe',
            date: '3/12/2025',
            comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
        },
        {
            img: '/general/testImage.png',
            name: 'Jofasdfasdf',
            date: '3/12/2025',
            comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
        },
        {
            img: '/general/testImage.png',
            name: 'gerrehe',
            date: '3/12/2025',
            comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
        },
        {
            img: '/general/testImage.png',
            name: 'tywrtre4',
            date: '3/12/2025',
            comment: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis! , Lorem ipsum dolor sit amet consectetur, adipisicing elit.Voluptates et eum porro exercitationem nemo, iure quis!'
        },
    ]