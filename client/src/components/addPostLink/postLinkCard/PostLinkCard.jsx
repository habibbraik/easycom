import React from 'react';
import './postLinkCard.css';

const PostLinkCard = ({ item, handleCardClick, isSelected }) => {

    return (
        <div className='postLinkCard'>
            <div className='headerCardPostLink'>
                <p>{item.desc}</p>
                <span>{item.createdAt}</span>
            </div>
            <div className='middleCardPostLink'>
                <img src={item.img} alt="" />
                <div className='secondImgsCardPostLink'>
                    <img src={item.img1} alt="" />
                    <img src={item.img2} alt="" />
                </div>
            </div>
            <button onClick={()=> handleCardClick(item)} className={isSelected ? 'selected' : ''}>
                {isSelected ? 'Selected' : 'Select'}
            </button>
        </div>
    )
}

export default PostLinkCard