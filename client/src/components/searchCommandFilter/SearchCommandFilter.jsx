import React, { useState } from 'react';
import DateFilterProperties from './dateFilterProperties/DateFilterProperties';
import FilterProperties from './filterProperties/FilterProperties';
import './searchCommandFilter.css';

const months = [
    'jan', 'feb', 'march', 'april', 'may', 'june', 'july', 'august', 'sept', 'oct', 'nov', 'dec'
];

const SearchCommandFilter = () => {

    const [fromDay, setFromDay] = useState(1);
    const [fromMonth, setFromMonth] = useState(0);
    const [toDay, setToDay] = useState(20);
    const [toMonth, setToMonth] = useState(2);
    const [clickedFilter, setClickedFilter] = useState(false)
    const [clickedDate, setClickedDate] = useState(false)

    const handleFilter = () => {
        setClickedFilter((prev) => !prev)
        setClickedDate((prev) => prev ? false : prev)
    }
    
    const handleDate = () => {
        setClickedDate((prev) => !prev)
        setClickedFilter((prev) => prev ? false : prev)
    }

    return (
        <div className='searchCommandFilter'>
            <input type="text" placeholder='Search' />
            <div className='dateFilterCommand'>
                <div className='dateRelativeFilter'>
                    <div onClick={handleDate} className='dateFilter'>
                        <p>{fromDay} {months[fromMonth]} 2025</p>
                        <span>_</span>
                        <p>{toDay} {months[toMonth]} 2025</p>
                    </div>
                    <div className={clickedDate ? 'showDateFilter': 'hideDateFilter'}>
                        <DateFilterProperties fromDay={fromDay} setFromDay={setFromDay} fromMonth={fromMonth} setFromMonth={setFromMonth} toDay={toDay} setToDay={setToDay} toMonth={toMonth} setToMonth={setToMonth} months={months} />
                    </div>
                </div>
                <div className='buttonRelativeFilter'>
                    <button onClick={handleFilter}>
                        <img src="/general/filter.png" alt="filter" />
                        Filter
                    </button>
                    <div className={clickedFilter? 'showFilterProperties': 'hideFilterProperties'}>
                        <FilterProperties />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SearchCommandFilter