import React from 'react'
import MainTitlePages from '../../../components/mainTitlePages/MainTitlePages'
import NewEmployee from '../../../components/newEmployee/NewEmployee'
import './addEmployee.css'

const AddEmployee = () => {
    return (
        <div className='addEmployee'>
            <MainTitlePages title={'create new employee'} />
            <NewEmployee />
        </div>
    )
}

export default AddEmployee