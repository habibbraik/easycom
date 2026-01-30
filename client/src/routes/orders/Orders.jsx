import React from 'react'
import FilterableCarousel from '../../components/carousel/Carousel'
import CommandFilter from '../../components/commandFilter/CommandFilter'
import DetailedFilterSection from '../../components/detailedFilterSection/DetailedFilterSection'
import DetailedPersonnelOrder from '../../components/detailedPersonnelOrder/DetailedPersonnelOrder'
import MainTitlePages from '../../components/mainTitlePages/MainTitlePages'
import SearchCommandFilter from '../../components/searchCommandFilter/SearchCommandFilter'
import './orders.css'

const Orders = () => {
    return (
        <div className='orders'>
            <MainTitlePages title={'orders'} />
            <CommandFilter />
            <div className='ordersCustomerPage'>
                <SearchCommandFilter />
                <DetailedFilterSection />
                <DetailedPersonnelOrder />
            </div>
            <FilterableCarousel />
        </div>
    )
}

export default Orders