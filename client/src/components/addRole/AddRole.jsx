import React, { useState } from 'react';
import './addRole.css';

const tasks = [
    { id: 1, category: "Dashboard", state: true },
    { id: 2, category: "Commende", state: true },
    { id: 3, category: "Statistics", state: true },
    { id: 4, category: "Products", state: true },
    { id: 5, category: "Store", state: true },
    { id: 6, category: "Team", state: true },
    { id: 7, category: "Settings", state: true },
    { id: 8, category: "Support", state: true },
    { id: 9, category: "Clients", state: true },
    { id: 10, category: "Notification IA", state: true },
    { id: 11, category: "Notification conversion", state: true },
    { id: 12, category: "Notification Store", state: true },
    { id: 13, category: "Notification Application", state: true },
    { id: 14, category: "Notification Commends", state: true },
    { id: 15, category: "Notification Statistics", state: true },
];

const AddRole = () => {
    const [switches, setSwitches] = useState(tasks);

    const toggleSwitch = (id) => {
        setSwitches((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, state: !task.state } : task
            )
        );
    };
    
    return (
        <div className="task-role">
            <div className='task-role-header'>
                <h2 className='nRoleTitle'>role's name</h2>
                <input type="text" placeholder="name of role" name="role-name" id="" />
            </div>
            <div className='task-role-middle'>
                <h2 className="tRoleTitle">role's tasks</h2>
                <div className="task-grid">
                    <div className='task-grid-collection-phoneScreen'>
                        {switches.map((task) => (
                            <div key={task.id} className="task-item">
                            <span>{task.category}</span>
                            <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}
                                >
                                <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                            </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection'>
                        {switches.slice(0, 4).map((task) => (
                            <div key={task.id} className="task-item">
                            <span>{task.category}</span>
                            <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}
                                >
                                <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                            </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection-bigScreen'>
                        {switches.slice(0, 5).map((task) => (
                            <div key={task.id} className="task-item">
                            <span>{task.category}</span>
                            <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}
                                >
                                <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                            </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection'>
                        {switches.slice(4, 8).map((task) => (
                            <div key={task.id} className='task-item'>
                                <span>{task.category}</span>
                                <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}>
                                    <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection-bigScreen'>
                        {switches.slice(5, 10).map((task) => (
                            <div key={task.id} className='task-item'>
                                <span>{task.category}</span>
                                <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}>
                                    <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection'>
                        {switches.slice(8, 12).map((task) => (
                            <div key={task.id} className='task-item'>
                                <span>{task.category}</span>
                                <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}>
                                    <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection-bigScreen'>
                        {switches.slice(10, 15).map((task) => (
                            <div key={task.id} className='task-item'>
                                <span>{task.category}</span>
                                <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}>
                                    <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className='task-grid-collection'>
                        {switches.slice(12, 15).map((task) => (
                            <div key={task.id} className='task-item'>
                                <span>{task.category}</span>
                                <button
                                onClick={() => toggleSwitch(task.id)}
                                className={`toggle-btn ${task.state ? "active" : ""}`}>
                                    <div className={`toggle-thumb ${task.state ? "active" : ""}`}></div>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <button className='createTeamButton'>Create Your Team</button>
        </div>
    )
}

export default AddRole