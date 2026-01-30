import React, { useState } from 'react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import './totalSales.css'



const TotalSales = () => {

    const [filter, setFilter] = useState('daily')

    const selectedData =
        filter === 'daily' ? dataDaily : filter === 'weekly' ? dataWeekly : dataMonthly;

    return (
        <div className='totalSales'>
            <div className='totalSalesHeaderContent'>
                <h1 className='totalSalesTitle'>Total Sales (order)</h1>
                <div className='filterSalesDWM'>
                    <button onClick={() => setFilter('daily')} className={(filter === 'daily')? 'filtered' : ''}>daily</button>
                    <button onClick={() => setFilter('weekly')} className={filter === 'weekly'? 'filtered' : ''}>weekly</button>
                    <button onClick={() => setFilter('monthly')} className={filter === 'monthly'? 'filtered' : ''}>monthly</button>
                </div>
            </div>
            {/* Chart */}
            <div className='areaChartNormalScreen'>
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={selectedData} margin={{ top:20, right: 0, left: 1, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#1C1A38" stopOpacity={1} />
                                <stop offset="95%" stopColor="#111111" stopOpacity={1} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} className="grid-lines" />
                        <XAxis dataKey="name" className="axis-text" axisLine={false} tickLine={false} dx={0} dy={10}/>
                        <YAxis className="axis-text" axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: "#1E1E1E", borderRadius: "8px", border: "none", color: "#ffffff" }} />
                        <Area type="monotone" dataKey="value" stroke="#665DF5" strokeWidth={2} fill="url(#colorGradient)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
            <div className='areaChartPhoneScreen'>
                <ResponsiveContainer width="100%" height={200}>
                    <AreaChart data={selectedData} margin={{ top:20, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#1C1A38" stopOpacity={1} />
                                <stop offset="95%" stopColor="#111111" stopOpacity={1} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} className="grid-lines" />
                        <XAxis dataKey="name" className="axis-text" axisLine={false} tickLine={false} dx={0} dy={10}/>
                        <YAxis className="axis-text" axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: "#1E1E1E", borderRadius: "8px", border: "none", color: "#ffffff" }} />
                        <Area type="monotone" dataKey="value" stroke="#665DF5" strokeWidth={2} fill="url(#colorGradient)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

export default TotalSales


const dataDaily = [
    { name: "Sun", value: 50 },
    { name: "Mon", value: 150 },
    { name: "Tue", value: 100 },
    { name: "Wed", value: 120 },
    { name: "Thu", value: 180 },
    { name: "Fri", value: 90 },
    { name: "Sat", value: 130 }
];
const dataWeekly = [
    { name: "Week1", value: 50 },
    { name: "Week2", value: 150 },
    { name: "Week3", value: 100 },
    { name: "Week4", value: 120 }
];
const dataMonthly = [
    { name: "Jan", value: 50 },
    { name: "Feb", value: 150 },
    { name: "Mar", value: 100 },
    { name: "Avr", value: 120 },
    { name: "Mai", value: 180 },
    { name: "Jun", value: 90 },
    { name: "Jui", value: 130 },
    { name: "Aug", value: 130 },
    { name: "Sep", value: 1100030 },
    { name: "Oct", value: 130 },
    { name: "Nov", value: 130 },
    { name: "Dec", value: 130 },
];