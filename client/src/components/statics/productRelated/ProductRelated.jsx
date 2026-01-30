import React from 'react'
import { Link } from 'react-router'
import { Cell, Pie, PieChart } from 'recharts'
import './productRelated.css'

const ProductRelated = () => {
    return (
        <div className='productRelated'>
            <div className='productRelatedContent'>
                <h1>Product related complaints</h1>
                <div className='pieChartProduct'>
                    <PieChart width={210} height={210}>
                        <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={105}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={20}
                        paddingAngle={2}
                        >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                        </Pie>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="chartTextRelatedProduct">
                        Analysis based on <tspan x="50%" dy="1.5em">580 clients</tspan>
                        </text>
                    </PieChart>
                </div>
                <div className='pieChartProduct-bigScreen'>
                    <PieChart width={250} height={250}>
                        <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={100}
                        outerRadius={125}
                        startAngle={90}
                        endAngle={-270}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={20}
                        paddingAngle={2}
                        >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                        </Pie>
                        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="chartTextRelatedProduct">
                        Analysis based on <tspan x="50%" dy="1.5em">580 clients</tspan>
                        </text>
                    </PieChart>
                </div>
                <div className="legend">
                    {data.map((entry, index) =>(
                        <div key={index} className="legendItem">
                        <span className="dot" style={{ backgroundColor: entry.color }}></span>
                        {entry.name}
                    </div>
                    ))}
                </div>`
            </div>
            <Link to={'/statics/productRelatedComplaints'}>
                <button className="see-more-btn">See More</button>
            </Link>
        </div>
    )
}

export default ProductRelated


const data = [
    { name: "Price", value: 30, color: "#864AE1" },
    { name: "Quality", value: 25, color: "#534AE1" },
    { name: "Delivery delayed", value: 20, color: "#1B1878" },
    { name: "Customer behavior", value: 25, color: "#ABA6F8" },
];