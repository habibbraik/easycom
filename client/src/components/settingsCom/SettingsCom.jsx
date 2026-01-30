import React, { useRef, useState } from 'react'
import Carousel from 'react-multi-carousel'
import 'react-multi-carousel/lib/styles.css'
import AccountAndSecuritySettings from './account&securitySettings/AccountAndSecuritySettings'
import ApplicationUsageGuide from './applicationUsageGuide/ApplicationUsageGuide'
import FilterSettings from './filterSettings/FilterSettings'
import HelpSettings from './helpSettings/HelpSettings'
import NotificationsSettings from './notificationsSettings/NotificationsSettings'
import SubscriptionAndManagement from './subscriptionAndManagment/SubscriptionAndManagement'


const SettingsCom = () => {
    const carouselRef = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0)
    
    const goToSlide = (index) => {
        if (carouselRef.current) {
            carouselRef.current.goToSlide(index);
        }
    };

    const responsive = {
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 1
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 1
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };

    return (
        <>
            <FilterSettings currentIndex={currentIndex} goToSlide={goToSlide} />
            <div className='carousel-container'>
                <Carousel
                    ref={carouselRef}
                    responsive={responsive}
                    arrows={false}
                    afterChange={(previousSlide, { currentSlide }) => setCurrentIndex(currentSlide)} // Update on slide change
                >
                    <AccountAndSecuritySettings/>
                    <NotificationsSettings />
                    <SubscriptionAndManagement />
                    <ApplicationUsageGuide />
                    <HelpSettings />
                </Carousel>
            </div>
        </>
    )
}

export default SettingsCom