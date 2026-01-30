import React from 'react'

const Input = ({ className, type, placeholder, value, id, label, name, onchange }) => {
    return (
        <div className={className}>
            <label htmlFor="">{label}</label>
            <input type={type} placeholder={placeholder} value={value} id={id} name={name} onChange={onchange}/>
        </div>
    )
}

export default Input