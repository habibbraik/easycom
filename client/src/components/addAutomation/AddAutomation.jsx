
import React, { useEffect, useState } from 'react';

import { useNavigate } from 'react-router';

import MainTitlePages from '../mainTitlePages/MainTitlePages';

import './addAutomation.css';



const AddAutomation = () => {



    const [automationState, setAutomationState] = useState(automationToggle)



    const toggleSwitch = (id) => {

        setAutomationState((prev) =>

            prev.map((task) =>

                task.id === id ? { ...task, state: !task.state } : task

            )

        );

    };



    const [selectedPostLink, setSelectedPostLink] = useState(null)



    const navigate = useNavigate();



    const navigateToAddPostLink = (divNumber) => {

        navigate(`/addPostLink?div=${divNumber}`);

    };



    // Check which div was selected and load the correct state

    useEffect(() => {

        const storedCard3 = JSON.parse(localStorage.getItem("selectedCard3"));

        setSelectedPostLink(storedCard3 || null);

    }, []);



    return (

        <div className='addAutomation'>

            <form action="">

                    <div className='headerSaveAutomation'>

                        <MainTitlePages title={'add product'} />

                        <button type='submit'>save</button>

                    </div>

                <div className='contentFormAddAutomation'>

                    <div className='fieldsAutomationAdd'>

                        <div>

                            <h1>name of automation</h1>

                            <input type="text" placeholder='name of automation' id='inputAutomationNameAdd'/>

                        </div>

                        <div className='nameOfAutomationToggle'>

                            {automationState.map((item) =>(

                                <div key={item.id} className='nameOfAutomationEachToggle'>

                                    <p>{item.title}</p>

                                    <button

                                    type='button'

                                    onClick={() => toggleSwitch(item.id)}

                                    className={`toggle-btn ${item.state ? "active" : ""}`}

                                    >

                                        <div className={`toggle-thumb ${item.state ? "active" : ""}`}></div>

                                    </button>

                                </div>

                            ))}

                        </div>

                        <button type='button' id='addKeywordBtn'>add keyword</button>

                    </div>

                    <div className="vertical-line-container">

                        <div className='vertical-line-balls'>

                            <span></span>

                        </div>

                        <div className="vertical-line"></div>

                        <div className='vertical-line-balls-bottom'>

                            <span></span>

                        </div>

                    </div>

                    <div className='fieldsAutomationAdd'>

                        <div className='headerKeywordsField'>

                            <h1>add keyword</h1>

                            <div className='addKeywordsInput'>

                                <input type="text" placeholder='add keyword' id='addKeywordField' />

                                <button type='button' id='addKeywordBtn'>add</button>

                            </div>

                        </div>

                        <div className='keywordsList'>

                            {keywords.length > 0 ? (

                                <div className='listKeywordsExist'>

                                    {keywords.map((item, index) => (

                                        <span key={index}>{item}</span>

                                    ))}

                                </div>

                            ):(

                                <span>No Keywords</span>

                            )}

                        </div>

                        <button type='button' id='addKeywordBtn'>add answer</button>

                    </div>

                    <div className="vertical-line-container">

                        <div className='vertical-line-balls'>

                            <span></span>

                        </div>

                        <div className="vertical-line"></div>

                        <div className='vertical-line-balls-bottom'>

                            <span></span>

                        </div>

                    </div>

                    <div className='fieldsAutomationAdd'>

                        <div className='headerKeywordsField'>

                            <h1>add answers</h1>

                            <div className='addKeywordsInput'>

                                <input type="text" placeholder='add answer' id='addKeywordField' />

                                <button type='button' id='addKeywordBtn'>add</button>

                            </div>

                        </div>

                        <div className='keywordsList'>

                            {answers.length > 0 ? (

                                <div className='listAnswersExist'>

                                    {answers.map((item, index) => (

                                        <span key={index}>{item}</span>

                                    ))}

                                </div>

                            ):(

                                <span>No Keywords</span>

                            )}

                        </div>

                        <button type='button' id='addKeywordBtn'>add answer</button>

                    </div>

                    <div className="vertical-line-container">

                        <div className='vertical-line-balls'>

                            <span></span>

                        </div>

                        <div className="vertical-line"></div>

                        <div className='vertical-line-balls-bottom'>

                            <span></span>

                        </div>

                    </div>

                    <div className='fieldsAutomationAdd'>

                        <div className="product-post-automation" onClick={() => navigateToAddPostLink(3)}>

                            {selectedPostLink ? (

                                <div className="contentPostLinkAddCard">

                                        <div className="cardSelectedLinked" key={selectedPostLink.id}>

                                            <div className="cardSelectedLinkedHeader">

                                                <p>{selectedPostLink.desc}</p>

                                                <span>{selectedPostLink.createdAt}</span>

                                            </div>

                                            <div className="middleCardSelectedLinked">

                                                <img src={selectedPostLink.img} alt="" />

                                                <div className="twoImgsMiddleCardSelectedLinked">

                                                    <img src={selectedPostLink.img1} alt="" />

                                                    <img src={selectedPostLink.img2} alt="" />

                                                </div>

                                            </div>

                                        </div>

                                </div>

                            ) : (

                                <div className="addPostLinkEmpty">

                                    <img src="/general/addPostLink.png" alt="addPostLink" />

                                    <p>add post link</p>

                                </div>

                            )}

                        </div>

                        <button type='button' id='addKeywordBtn'>add post link</button>

                    </div>

                </div>

            </form>

        </div>

    )

}



export default AddAutomation



const automationToggle = [

    {

        id: 1,

        title: 'user comment in my post',

        state: true

    },

    {

        id: 2,

        title: 'user send me a DM with a keyword',

        state: true

    }

]



const keywords = [

    'item', 'hello', 'hey','item', 'hello', 'hey','item', 'hello', 'hey','item', 'hello', 'hey','item', 'hello', 'hey','item', 'hello', 'hey','item', 'hello', 'hey',

]



const answers = [

    'yes this is the perfect products', 'awesome', 'jfaksdfjadkf fakfjefj aifahgei hgdkafjgwoei ga gaef ag fajkdfjawef fkadfjaweif a'

]