import React from 'react'
import CustomersOpinionCom from '../../../components/customersOpinion/CustomersOpinionCom'
import MainTitlePages from '../../../components/mainTitlePages/MainTitlePages'
import './customersOpinion.css'

const CustomersOpinion = () => {
    return (
        <div className='customersOpinionPage'>
            <MainTitlePages title={'Camera canon / Customer raiting and opinions'} link={'/statics'} />
            <CustomersOpinionCom />
        </div>
    )
}

export default CustomersOpinion