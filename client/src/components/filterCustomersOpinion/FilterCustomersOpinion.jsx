import React from 'react';
import Carousel from "react-multi-carousel";
import 'react-multi-carousel/lib/styles.css';
import './filterCustomersOpinion.css';


const FilterCustomersOpinion = ({goToSlide, currentIndex}) => {
    const responsive = {
        mobile: {
            breakpoint: { max: 768, min: 0 }, // Only for mobile (max 600px)
            items: 2.5,
            partialVisibilityGutter: 10, // Space for the half-visible button
        },
  };
    return (
        <>
            <div className="filterCustomersOpinion">
                {filterCustomersOpinion.map((opinion, index) => (
                    <div key={index} className="opinion">
                        <button
                            onClick={() => goToSlide(index)}
                            className={index === currentIndex ? 'filteredOpinion active' : 'filteredOpinion'}
                        >
                            {opinion}
                        </button>
                    </div>
                ))}
            </div>
            <div className="filterCustomersOpinionPhoneSize">
            <Carousel
                responsive={responsive}
                infinite={false}
                autoPlay={false}
                arrows={false}
                draggable
                swipeable
                itemClass="carouselFilterCustomersOpinionPhone"
                >
                {filterCustomersOpinion.map((opinion, index) => (
                    <div key={index} className="opinion">
                        <button
                            onClick={() => goToSlide(index)}
                            className={index === currentIndex ? 'filteredOpinion active' : 'filteredOpinion'}
                        >
                            {opinion}
                        </button>
                    </div>
                ))}
            </Carousel>
        </div>
        </>
    );
};

export default FilterCustomersOpinion;

const filterCustomersOpinion = [
    'all', 'positive opinions', 'negative opinions'
];
