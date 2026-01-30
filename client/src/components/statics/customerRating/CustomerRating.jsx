import React from 'react';
import { Link } from 'react-router-dom';
import CustomerOpinion from '../../customerOpinion/CustomerOpinion';
import "./customerRating.css"
const CustomerRating = () => {
  return (
    <div className="customerRating">
      <h1>Customer rating and opinions</h1>
      <div className="customersContent">
        <CustomerOpinion />
      </div>
      <Link to="/statics/customersOpinion">
        <button>See More</button>
      </Link>
    </div>
  );
};

export default CustomerRating;
