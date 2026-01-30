import React from 'react';
import { IoIosArrowBack, IoIosArrowForward, IoMdClose } from "react-icons/io";
import { Link } from 'react-router';
import './slidePersonInformation.css';

const SlidePersonInformation = ({ order, setDetailedPerson }) => {
    console.log(order.username)
    return (
        <div className='slidePersonInformation'>
            <div className='headerPersonnelInformation'>
                <div className='userPersonnelInformationHeader'>
                    <img src={order.img} alt="" />
                    <div className='userNamePersonnelInformation'>
                        <h3>{order.username}</h3>
                        <p>tel: +213{order.phone}</p>
                    </div>
                </div>
                <span onClick={() => setDetailedPerson(null)}><IoMdClose /></span>
            </div>
            <div className='middlePersonnelInformation'>
                <div className='slideDetailedProductOrder'>
                    <img src={'/general/productTest (2).png'} alt="" />
                    <div className='productInfoWithSlide'>
                        <div className='childProductInfoWithSlide'>
                            <h3>{order.product}</h3>
                            <div className='p-childProductInfoWithSlide'>
                                <p>color : {order.color}</p>
                                <p>quantity: {order.quantity}</p>
                                <p>privilege : {order.privilege}</p>
                            </div>
                        </div>
                        <div className='secondChildProductInfoWithSlide'>
                            <h3>01<span>/05</span></h3>
                            <div className='leftRightSlide'>
                                <span><IoIosArrowBack /></span>
                                <span><IoIosArrowForward /></span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='theDetailsOfProduct'>
                    <div className='productProductD'>
                        <div className='leftTitleKeyProduct'>
                            <img src="/general/customerBehavior.png" alt="" />
                            <h4>customer behavior</h4>
                        </div>
                        <div className='rightKeyProduct'>
                            <span id='confirmed'>{order.confirmed}</span>
                            <span id='rejected'>{order.returned}</span>
                            <span id='credibility'>{order.confirmed * 100 / (order.confirmed + order.returned)}%</span>
                        </div>
                    </div>
                    <div className='productProductD'>
                        <div className='leftTitleKeyProduct'>
                            <img src="/general/productPrice.png" alt="" />
                            <h4>product price</h4>
                        </div>
                        <div className='rightKeyProduct'>
                            <span>{order.price}DA</span>
                        </div>
                    </div>
                    <div className='productProductD'>
                        <div className='leftTitleKeyProduct'>
                            <img src="/general/deliveryPrice.png" alt="" />
                            <h4>delivery price</h4>
                        </div>
                        <div className='rightKeyProduct'>
                            <span>{order.deliveryPrice}DA</span>
                        </div>
                    </div>
                    <div className='productProductD'>
                        <div className='leftTitleKeyProduct'>
                            <img src="/general/location (2).png" alt="" />
                            <h4>location</h4>
                        </div>
                        <div className='rightKeyProduct'>
                            <span>{order.location}</span>
                        </div>
                    </div>
                    <div className='productProductLinksSocial'>
                        <Link to={order.facebookLink}>
                            <div id='socialMediaLinksCustomer'>
                                <img src="/general/facebookEasy.png" alt="" />
                                <h4>facebook</h4>
                            </div>
                        </Link>
                        <Link to={order.instagramLink}>
                            <div id='socialMediaLinksCustomer'>
                                <img src="/general/instagramEasy.png" alt="" />
                                <h4>instagram</h4>
                            </div>
                        </Link>
                        <Link to={order.emailLink}>
                            <div id='socialMediaLinksCustomer'>
                                <img src="/general/emailEasy.png" alt="" />
                                <h4>email</h4>
                            </div>
                        </Link>
                    </div>
                    <div className='productProductD'>
                        <div className='parentLeftTitleKeyProduct'>
                            <div className='leftTitleKeyProductNew'>
                                <img src="/general/comments.png" alt="" />
                                <h4>comments <b id='leftTitleKeyCommentNumber'>({order.comment.length})</b></h4>
                            </div>
                            <span>
                                <img src="/general/commentsDiscover.png" alt="" />
                            </span>
                        </div>
                    </div>
                    <div className='actionsAcceptRejectCustomer'>
                        <button id='reject'>
                            <img src="/general/reject.png" alt="" />
                            reject
                        </button>
                        <button id='accept'>
                            <img src="/general/confirm.png" alt="" />
                            accept
                        </button>
                    </div>
                </div>
            </div>
            <div className='bottomPersonnelInformation'>
                <hr id='hrBottomPersonnelInformation'/>
                <div className='bottomUserChange'>
                    <div className='userBottomUserInformation'>
                        <img src="/general/testImage.png" alt="" />
                        <h3>{order.username}</h3>
                    </div>
                    <div className='carouselChangeCustomer'>
                        <span><IoIosArrowBack /></span>
                        <span><IoIosArrowForward /></span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SlidePersonInformation