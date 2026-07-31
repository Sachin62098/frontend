import React from 'react'
import facebook from "../../assets/facebook.png"
import instagram from "../../assets/instagram.png"
import linkedin from "../../assets/linkedin.png"
import twitter from "../../assets/twitter.png"
import { Link } from "react-router-dom"
import footer from "../../assets/footerimage.jpg"
import bankcard from "../../assets/bankcards.png"
import { TbTruckDelivery } from "react-icons/tb";
import { BsCreditCard2FrontFill } from "react-icons/bs"
import { BsArrowCounterclockwise } from "react-icons/bs";
import { BiSupport } from "react-icons/bi";
import { FaRegStar } from "react-icons/fa6";

const Footer = () => {
    return (
        <footer className='w-full px-5 py-4 bg-white border-t border-gray-200'>
            <div className='2xl:container 2xl:mx-auto'>
                <div className='w-full sm:flex justify-between gap-5 md:gap-20'>
                    {/* COMPANY LOGO */}
                    <div className='sm:w-[25%] flex'>
                        <img src={footer} alt='Logo' className='w-[60%] h-[100%]' />
                    </div>
                    <div className='sm:w-[75%] pb-6 grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'>
                        {/* COMPANY */}
                        <div className='text-sm'>
                            <h4 className='font-medium text-yellow-300 mb-1'>Company</h4>
                            <ul className='text-[13px] leading-relaxed text-gray-600'>
                                <li><Link to={'/'} className='hover:underline'>About</Link></li>
                                <li><Link to={'/'} className='hover:underline'>Reviews</Link></li>
                                <li><Link to={'/'} className='hover:underline'>Privacy Policy</Link></li>
                                <li><Link to={'/'} className='hover:underline'>Term & Condition</Link></li>
                            </ul>
                        </div>
                        {/* CATEGORY */}
                        <div className='text-sm'>
                            <h4 className='font-medium text-yellow-300 mb-1'>Shiping Services</h4>
                            <ul className='text-[13px] leading-relaxed text-gray-600'>
                                <li>Ship a package</li>
                                <li>Track a package</li>
                                <li>Domestic shiping</li>
                                <li>Couriers</li>
                                <li>Delivery services</li>
                            </ul>
                        </div>
                        {/* Customer */}
                        <div className='text-sm'>
                            <h4 className='font-medium text-yellow-300 mb-1'>Customers</h4>
                            <ul className='text-[13px] leading-relaxed '>
                                <li><Link to={'/user/login'} className=' text-gray-600 hover:underline'>Login</Link></li>
                                <li><Link to={'/user/register'} className=' text-gray-600 hover:underline'>Register</Link></li>
                                <li><Link to={'/'} className=' text-gray-600 hover:underline'>Contact Us</Link></li>
                                <li><Link to={'/'} className=' text-gray-600 hover:underline'>Support hub</Link></li>
                                <li><Link to={'/'} className=' text-gray-600 hover:underline'>Preferences</Link></li>
                            </ul>
                        </div>
                        {/* SOCIAL LINKS */}
                        <div className='text-sm'>
                            <h4 className='font-medium text-yellow-300 mb-2'>Social Links</h4>
                            <div className='flex gap-3 text-sm'>
                                <img src={facebook} alt='icon' className='w-[27px] h-[27px] cursor-pointer hover:scale-110' />
                                <img src={instagram} alt='icon' className='w-[27px] h-[27px] cursor-pointer hover:scale-110' />
                                <img src={linkedin} alt='icon' className='w-[27px] h-[27px] cursor-pointer hover:scale-110' />
                                <img src={twitter} alt='icon' className='w-[27px] h-[27px] cursor-pointer hover:scale-110' />
                            </div>
                        </div>
                    </div>
                </div>
                {/* OUR SERVICES */}
                <div className='w-full grid gap-4 grid-cols-2 md:grid-cols-5 py-5 text-gray-600 border-y border-gray-200'>
                    <div className='flex items-center md:justify-center gap-2'>
                        <TbTruckDelivery className='text-2xl' />
                        <h4 className='text-sm font-medium'>Free Delivery</h4>
                    </div>
                    <div className='flex items-center md:justify-center gap-2'>
                        <BsCreditCard2FrontFill className='text-2xl' />
                        <h4 className='text-sm font-medium'>Online Payment</h4>
                    </div>
                    <div className='flex items-center md:justify-center gap-2'>
                        <BsArrowCounterclockwise className='text-2xl' />
                        <h4 className='text-sm font-medium'>100% Refund</h4>
                    </div>
                    <div className='flex items-center md:justify-center gap-2'>
                        <BiSupport className='text-2xl' />
                        <h4 className='text-sm font-medium'>24/7 Services</h4>
                    </div>
                    <div className='flex items-center md:justify-center gap-2'>
                        <FaRegStar className='text-2xl' />
                        <h4 className='text-sm font-medium'>Geuine Reviews</h4>
                    </div>
                </div>
                {/* COPY RIGHTS */}
                <div className='md:flex justify-between items-center pt-4 text-sm text-gray-600'>
                    <p>© copyrights <Link to={'/'} className=' hover:text-blue-500'>Sachin_web</Link> | | All Rights Reserved</p>
                    <img src={bankcard} alt='Card' className='mt-3 md-mt-0' />
                </div>
            </div>
        </footer>
    )
}

export default Footer