        import React, { useState } from 'react'
        import { useNavigate } from 'react-router'
        import Input from '../inputFields/Input'
        import './addStoreAi.css'

        const AddStoreAi = () => {
            const navigate = useNavigate()

            const [automationInf, setAutomationInf] = useState(automationIn)
            const [automation, setAutomation] = useState(automationEmpty)

            return (
                <div className='AddStoreAi'>
                    <form action="">
                        <div className='headerFormAddStore'>
                            <h1>Store AI</h1>
                            <button type='submit'>Save</button>
                        </div>
                        <div className='contentFormStoreAi'>
                            <div className='oppositeFieldsInputs'>
                                <div className='twoColumnInputs'>
                                    <Input className={'nameOfStore'} type={'text'} label={'Name of Store'} placeholder={'Name of Store'} id={'storeInputsField'} />
                                    <div className='nameOfStore'>
                                        <label>Policies specific on you store</label>
                                        <textarea name="" id="policiesSpecificField" placeholder='Policies specific on your store'></textarea>
                                    </div>
                                </div>
                                <div className='twoColumnInputs'>
                                    <div className='nameOfStore'>
                                        <label>Your Store's Uniqueness</label>
                                        <textarea name="" id="storeUniqueness" placeholder="Your Store's Uniqueness"></textarea>
                                    </div>
                                    <div className='nameOfStore'>
                                        <label>Type of business activity</label>
                                        <textarea name="" id="businessActivity" placeholder="Your Store's Uniqueness"></textarea>
                                    </div>
                                </div>
                            </div>
                            <div className='oppositeFieldsInputsSocialMedia'>
                                <h3>Connect with social media accounts</h3>
                                <div className='socialMediaConnectAccounts'>
                                    <div className='socialMediaConnectionAccount'>
                                        <h3>Connect with facebook</h3>
                                        <button>Connect</button>
                                    </div>
                                    <div className='socialMediaConnectionAccount'>
                                        <h3>Connect with instagram</h3>
                                        <button>Connect</button>
                                    </div>
                                </div>
                            </div>
                            <div className='addAutomationFieldStore'>
                                <div className='contentAutomation'>
                                    {automationInf[0] ? (
                                        <div className='contentSingleAutomation' key={automationInf[0].id}>
                                            <div className='singleHeaderAutomation'>
                                                <p>{automationInf[0].title}</p>
                                                <span>{automationInf[0].createdAt}</span>
                                            </div>
                                            <div className='singleMiddleAutomation'>
                                                <span>{automationInf[0].comments ? 'Comments' : ''}</span>
                                                <span>{automationInf[0].dm ? 'DM' : ''}</span>
                                            </div>
                                            <div className='singleBottomAutomation'>
                                                {automationInf[0] && automationInf[0].keywords && (
                                                    automationInf[0].keywords.map((item, index) => (
                                                        <span key={index}>{item}</span>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    ):(
                                        <div className={'automationSelectedEmpty'} onClick={() => navigate('/addAutomation')}>
                                            <img src="/general/addPostLink.png" alt="" />
                                            <h3>Add an Automation</h3>
                                        </div>
                                    )}
                                </div>
                                <div className='contentAutomation'>
                                    {automation[0] ? (
                                        <div className='contentSingleAutomation' key={automation[0].id}>
                                            <div className='singleHeaderAutomation'>
                                                <p>{automation[0].title}</p>
                                                <span>{automation[0].createdAt}</span>
                                            </div>
                                            <div className='singleMiddleAutomation'>
                                                <span>{automation[0].comments ? 'Comments' : ''}</span>
                                                <span>{automation[0].dm ? 'DM' : ''}</span>
                                            </div>
                                            <div className='singleBottomAutomation'>
                                                {automation[0] && automation[0].keywords && (
                                                    automation[0].keywords.map((item, index) => (
                                                        <span key={index}>{item}</span>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    ):(
                                        <div className={'automationSelectedEmpty'} onClick={() => navigate('/addAutomation')}>
                                            <img src="/general/addPostLink.png" alt="" />
                                            <h3>Add an Automation</h3>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className='deliveryPricesStore'>
                                <h3>Delivery Prices</h3>
                                <div className='contentDeliveryPrices'>
                                    {deliveryPrices.map((item, index) => (
                                        <div key={index} className='singleCityDeliveryPrice'>
                                            <h3>{item.city}</h3>
                                            <div className='boxPriceDelivery'>
                                                <div className='locationPriceDelivery'>
                                                    <h3>office</h3>
                                                    <input type="number" id='deliveryPriceInput' placeholder='Price' />
                                                </div>
                                                <div className='locationPriceDelivery'>
                                                    <h3>home</h3>
                                                    <input type="number" id='deliveryPriceInput' placeholder='Price' />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            )
        }

        export default AddStoreAi

        const automationIn = [
            {
                id: 1,
                title: 'delivery',
                createdAt: '11/12/2024',
                comments: true,
                dm: true,
                keywords: [
                    'saha kho', 'wch kyn tama', 'les hommes',
                ]
            }
        ]

        const automationEmpty = []

        const deliveryPrices = [
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
            {
                city: 'alger',
                office: 0,
                home: 0,
            },
        ]