import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import MainTitlePages from '../mainTitlePages/MainTitlePages'
import './addPostLink.css'
import FilterPostLink from './filterPostLink/FilterPostLink'
import PostLinkCard from './postLinkCard/PostLinkCard'

const AddPostLink = () => {


    const navigate = useNavigate();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const divNumber = searchParams.get("div"); // Get div number (1 or 2)

    const [selectedCard, setSelectedCard] = useState(null);

    useEffect(() => {
        const storedCard = JSON.parse(localStorage.getItem(`selectedCard${divNumber}`));
        setSelectedCard(storedCard || null);
    }, [divNumber]);

    const handleCardClick = (card) => {
        if (selectedCard && selectedCard.id === card.id) {
            // If the clicked card is already selected, deselect it
            setSelectedCard(null);
            localStorage.removeItem(`selectedCard${divNumber}`);
        } else {
            // Otherwise, select the new card
            setSelectedCard(card);
            localStorage.setItem(`selectedCard${divNumber}`, JSON.stringify(card));
        }    };

    const handleConfirmSelection = () => {
        navigate(-1);
    };



    return (
        <div className='parentAddPostLink'>
            <div className='headerAddPostLink'>
                <MainTitlePages title={'add product'} />
                <button onClick={handleConfirmSelection}>save</button>
            </div>
            <FilterPostLink />
            <div className='addPostLink'>
                {cardPosts.map((item, index) => (
                    <PostLinkCard key={index} item={item} handleCardClick={handleCardClick}  isSelected={selectedCard && selectedCard.id === item.id} />
                ))}
            </div>
        </div>
    )
}

export default AddPostLink

const cardPosts = [
    {
        id: 1,
        desc: "Lorem",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
    {
        id: 2,
        desc: " text..",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
    {
        id: 3,
        desc: "the printing",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
    {
        id: 4,
        desc: "Ipsum",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
    {
        id: 5,
        desc: "dummy",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
    {
        id: 6,
        desc: "simply",
        createdAt: '11/12/2024',
        img: '/educational/educational1.png',
        img1: '/educational/educational2.png',
        img2: '/educational/educational3.png',
        linked: false
    },
]