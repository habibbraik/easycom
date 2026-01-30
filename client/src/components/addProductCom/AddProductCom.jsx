import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Input from '../inputFields/Input';
import "./AddProductCom.css";

const AddProductCom = () => {

    const [selectedCard1, setSelectedCard1] = useState(null);
    const [selectedCard2, setSelectedCard2] = useState(null);
    const navigate = useNavigate();
    const [automationItems, setAutomationItems] = useState(automationInf1)
    const [automationItems2, setAutomationItems2] = useState(automationInf2)

    const navigateToAddPostLink = (divNumber) => {
        navigate(`/addPostLink?div=${divNumber}`);
    };

    const navigateToAddAutomation = (divNumber) => {
        navigate(`/addAutomation?div=${divNumber}`);
    };

    // Check which div was selected and load the correct state
    useEffect(() => {
        const storedCard1 = JSON.parse(localStorage.getItem("selectedCard1"));
        const storedCard2 = JSON.parse(localStorage.getItem("selectedCard2"));
        setSelectedCard1(storedCard1 || null);
        setSelectedCard2(storedCard2 || null);
    }, []);


    const [formData, setFormData] = useState({
        name: "",
        features: "",
        competitors: "",
        price: "",
        description: "",
        productType: "",
        landingPage: "",
    });

    // Handle Input Changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Handle Form Submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);

        // TODO: Send data to backend (use fetch or axios)
        // axios.post("/api/products", formData)
    };


return (
<div className="add-product-container">
    <form onSubmit={handleSubmit} className="form-container">
        <div className="header-form-container">
            <div className='mainTitlePages'>
                <Link to={'/productsAi'}>
                    <div className='mainTitleArrowBack'>
                        <img src="/general/Arrow 8.png" alt="" />
                    </div>
                </Link>
                <h1>add product</h1>
            </div>
            <button type="submit" id="unlessSmallScreenAddProduct">save</button>
        </div>
        <div className="left-section">
            <div className="oppositeTwoInputs">
                <div className="firstTwoLeftInputs">
                    <Input className={'input-group'} label={'Name of product'} type={'text'} placeholder={'Name of product'} value={formData.name} id={'inputs-group-input'} name={'name'} onChange={handleChange} />
                    <div className="input-group">
                        <label>Sinister features</label>
                        <textarea
                            name="features"
                            value={formData.features}
                            onChange={handleChange}
                            placeholder="Sinister features"
                            id="sinisterFeatures"
                        ></textarea>
                    </div>
                </div>
                <div className="firstTwoLeftInputs">
                    <div className="input-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Description"
                            id="descriptionInputGroup"
                        ></textarea>
                    </div>
                </div>
            </div>
            <div className="oppositeTwoInputs">
                <div className="input-group">
                    <label>Comparison with competitors</label>
                    <textarea
                        name="competitors"
                        value={formData.competitors}
                        onChange={handleChange}
                        placeholder="Comparison with competitors"
                        id="competitors-textarea"
                    ></textarea>
                </div>
                <div className="input-group">
                    <label>Product Type</label>
                    <textarea
                        name="productType"
                        value={formData.productType}
                        onChange={handleChange}
                        placeholder="Product Type"
                        id="productType-textarea"
                    />
                </div>
            </div>
            <div className="oppositeTwoInputs">
                <Input className={'input-group'} label={'Price of product'} type={'text'} placeholder={'Price of product'} id={'inputs-group-input'} name={'price'} value={formData.price} onchange={handleChange} />
                <Input className={'input-group'} label={'Link of landing page'} type={'text'} placeholder={'Link of landing page'} id={'inputs-group-input'} name={'landingPage'} value={formData.landingPage} onchange={handleChange} />
            </div>
            <div className="oppositeTwoInputs">
                <div className="input-group">
                    <label htmlFor="">product post</label>
                    <div className="parent-product-post">
                        <div className="product-post" onClick={() => navigateToAddPostLink(1)}>
                            {selectedCard1 ? (
                                <div className="contentPostLinkAddCard">
                                        <div className="cardSelectedLinked" key={selectedCard1.id}>
                                            <div className="cardSelectedLinkedHeader">
                                                <p>{selectedCard1.desc}</p>
                                                <span>{selectedCard1.createdAt}</span>
                                            </div>
                                            <div className="middleCardSelectedLinked">
                                                <img src={selectedCard1.img} alt="" />
                                                <div className="twoImgsMiddleCardSelectedLinked">
                                                    <img src={selectedCard1.img1} alt="" />
                                                    <img src={selectedCard1.img2} alt="" />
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
                        <div className="product-post">
                            <div className="product-post" onClick={() => navigateToAddPostLink(2)}>
                                {selectedCard2 ? (
                                    <div className="contentPostLinkAddCard">
                                            <div className="cardSelectedLinked" key={selectedCard2.id}>
                                                <div className="cardSelectedLinkedHeader">
                                                    <p>{selectedCard2.desc}</p>
                                                    <span>{selectedCard2.createdAt}</span>
                                                </div>
                                                <div className="middleCardSelectedLinked">
                                                    <img src={selectedCard2.img} alt="" />
                                                    <div className="twoImgsMiddleCardSelectedLinked">
                                                        <img src={selectedCard2.img1} alt="" />
                                                        <img src={selectedCard2.img2} alt="" />
                                                    </div>
                                                </div>
                                            </div>
                                    </div>
                                ) : (
                                    <div className="addPostLinkEmpty">
                                        <img src="/general/addPostLink.png" alt="addPostLink" />
                                        <p>add post link</p>
                                    </div>                                )}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="input-group">
                    <label htmlFor="">product type</label>
                    <div className="parent-product-type">
                        <div className="product-type theLargeOne"  onClick={() => navigateToAddAutomation(1)}>
                                {automationItems[0] ? (
                                    <div className="contentAutomationType">
                                            <div className="automationSelected" key={automationItems[0].id}>
                                                <div className="automationSelectedLinkedHeader">
                                                    <p>{automationItems[0].title}</p>
                                                    <span>{automationItems[0].createdAt}</span>
                                                </div>
                                                <div className="middleAutomationSelected">
                                                    <span>{automationItems[0].comments ? 'Comments' : ''}</span>
                                                    <span>{automationItems[0].dm ? 'DM' : ''}</span>
                                                </div>
                                                <div className="bottomAutomationSelectedLinked">
                                                {automationItems.length > 0 && automationItems[0].keywords.length > 0 &&
                                                    automationItems[0].keywords.map((element, index) => (
                                                        <span key={index} className="keywordsItem">{element}</span>
                                                    ))
                                                }
                                                </div>
                                            </div>
                                    </div>
                                ) : (
                                    <div className="addAutomationEmpty">
                                        <img src="/general/addPostLink.png" alt="addPostLink" />
                                        <p>add an automation</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="product-type"  onClick={() => navigateToAddAutomation(2)}>
                        {automationItems2[0] ? (
                                    <div className="contentAutomationType">
                                            <div className="automationSelected" key={automationItems2[0].id}>
                                                <div className="automationSelectedLinkedHeader">
                                                    <p>{automationItems2[0].title}</p>
                                                    <span>{automationItems2[0].createdAt}</span>
                                                </div>
                                                <div className="middleAutomationSelected">
                                                    <span>{automationItems[0].comments ? 'Comments' : ''}</span>
                                                    <span>{automationItems[0].dm ? 'DM' : ''}</span>
                                                </div>
                                                <div className="bottomAutomationSelectedLinked">
                                                {automationItems2.length > 0 && automationItems2[0].keywords.length > 0 &&
                                                    automationItems2[0].keywords.map((element, index) => (
                                                        <span key={index} className="keywordsItem">{element}</span>
                                                    ))
                                                }
                                                </div>
                                            </div>
                                    </div>
                                ) : (
                                    <div className="addAutomationEmpty">
                                        <img src="/general/addPostLink.png" alt="addPostLink" />
                                        <p>add an automation</p>
                                    </div>
                                )}
                        </div>
                </div>
            </div>
        </div>
        <button type="submit" id="submitSmallScreenAddProduct">Save</button>
    </form>
</div>
);
};

export default AddProductCom;

const automationInf1 = [
    // {
    //     id: 1,
    //     title: 't-shirt',
    //     comments: true,
    //     dm: true,
    //     keywords: [
    //         'hello', 'hey there', 'not yet','hello', 'hey there', 'not yet','hello', 'hey there', 'not yet',
    //     ],
    //     createdAt: '11/12/2024'
    // }
]


const automationInf2 = [
    // {
    //     id: 1,
    //     title: 'mouse',
    //     comments: true,
    //     dm: true,
    //     keywords: [
    //         'hello', 'hey there'
    //     ],
    //     createdAt: '11/12/2024'
    // }
]
