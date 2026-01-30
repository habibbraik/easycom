import React from 'react'
import DetailedProductRelatedComplaints from '../../../components/detailedProductRelaterComplaints/DetailedProductRelatedComplaints'
import MainTitlePages from '../../../components/mainTitlePages/MainTitlePages'
import './productRelatedComplaints.css'

const ProductRelatedComplaints = () => {
    return (
        <div className='productRelatedComplaintsPage'>
            <MainTitlePages title={'Camera canon / Product Related Complaints '} link={'/statics'} />
            <DetailedProductRelatedComplaints />
        </div>
    )
}

export default ProductRelatedComplaints