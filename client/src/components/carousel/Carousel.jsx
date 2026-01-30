import React from "react";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import CustomersOpinion from "../../routes/Statics/customersOpinion/CustomersOpinion";
import './carousel.css';

const data = {
  Nature: ["https://via.placeholder.com/600x300/008000", "https://via.placeholder.com/600x300/00FF00"],
  City: ["https://via.placeholder.com/600x300/0000FF", "https://via.placeholder.com/600x300/000080"],
  Animals: ["https://via.placeholder.com/600x300/800000", "https://via.placeholder.com/600x300/FF0000"],
};


const CarouselFilter = () => {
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
    <div className="carousel-container">

      <Carousel
        responsive={responsive}
        containerClass="carousel"
        itemClass="carousel-item"
      >
        <CustomersOpinion/>
        <CustomersOpinion/>
        <div className="carousel-item2">Item 2</div>
        <div className="carousel-item">Item 3</div>
        <div className="carousel-item">Item 4</div>

    </Carousel>
  </div>
  );
};

export default CarouselFilter;
