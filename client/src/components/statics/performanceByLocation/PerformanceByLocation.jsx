import React from 'react';
import { Link } from 'react-router';
import './performanceByLocation.css';

const PerformanceByLocation = () => {

    const data = [
        { location: "Alger", value: 43,},
        { location: "Boumerdes", value: 10 },
        { location: "Bouira", value: 4 },
        { location: "Tizi Ouzou", value: 45 },
        { location: "Blida", value: 20 }
    ];

    return (
        <div className='performanceByLocation'>
            <h3 className="title">Performance by location</h3>
            <div className="performanceList">
                {data.map((item, index) => (
                <div key={index} className="performanceItem">
                    <span className="location">{item.location}</span>
                    <div className="progressBar">
                        <div
                            className="progress"
                            style={{
                            width: `${item.value}%`,
                            backgroundColor: '#A78BFA'
                            }}
                        ></div>
                    </div>
                    <span className="percentage">{item.value}%</span>
                </div>
                ))}
            </div>
            <Link to={'/statics/performanceByLocation'}>
                <button className="seeMore">See More</button>
            </Link>
        </div>
    )
}

export default PerformanceByLocation