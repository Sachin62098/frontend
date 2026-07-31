import React from 'react'
import Layout from "../../Components/Layout/Layout"
import ProductCart from '../../Components/Card/ProductCart'
import { useCart } from '../../ContextAPI/CartContext'
import { Link } from 'react-router-dom'
import missingcart from "../../assets/missingcart.jpg"
import { TiArrowRightThick } from "react-icons/ti";

const Cart = () => {
    const { cart, totalAmout, discount } = useCart()

    return (
        <Layout>
            <div className='px-5 py-10 bg-white'>
                {cart.length < 1 ?
                    <div className='w-full flex flex-col justify-center items-center '>
                        <img src={missingcart} alt='missing cart' className='h-[250px] mb-4' />
                        <h4 className='text-orange-400 text-lg font-semibold'>Your cart is empty</h4>
                        <p className='text-sm text-gray-800 mb-3'>Looks like you have not add anything to your cart.</p>
                        <Link to={'/'} className='flex items-center gap-1 bg-blue-400 hover:bg-blue-500 text-sm text-white px-5 py-2 rounded-full'>
                            Shop Now <TiArrowRightThick />
                        </Link>
                    </div>
                    :
                    <div>
                        <h2 className='w-full font-semibold mb-5 p-2 bg-blue-300 rounded text-white'>
                            Your Shoping Cart
                        </h2>
                        <div className='w-full flex flex-col lg:flex-row mt-2 gap-10'>
                            <div className='w-full h-auto px-5 bg-white rounded'>
                                {cart.map((product) => (
                                    <ProductCart product={product} key={product._id} />
                                ))}
                            </div>
                            {/*=============== PRICE DETAILS  ===============*/}
                            <div className='w-full xl:w-[500px] h-[280px] text-black bg-white rounded'  >
                                <h2 className='text-gray-700 py-2.5 px-4 font-medium border-b border-gray-200'>Price Details</h2>
                                <div className='px-4 text-sm'>
                                    <div className='mt-1 text-gray-600'>
                                        <div className='py-1 flex justify-between'>
                                            <h4>Price({cart.length} Items)</h4>
                                            <h4>₹ {totalAmout.toLocaleString("en-IN")}</h4>
                                        </div>
                                        <h4 className='py-1 flex justify-between'>Discount
                                            <span className='text-red-500'>-₹ {discount.toLocaleString("en-IN")}</span>
                                        </h4>
                                        <p className='py-1 flex justify-between'>
                                            <span>Delivery Charges</span>
                                            <span className='text-green-500'>Free</span>
                                        </p>
                                    </div>
                                    <div className='flex mt-2 py-2.5 border-y border-gray-200 justify-between font-medium text-[16px]'>
                                        <h4>Total</h4>
                                        <span>₹ {(totalAmout - discount).toLocaleString("en-IN")}</span>
                                    </div>
                                    <Link to={'/user/place-order'}>
                                        <button className='w-full cursor-pointer flex items-center justify-center gap-1 bg-blue-400 py-2 text-white mt-4 hover:bg-blue-500 font-medium rounded-md'>
                                            Checkout <TiArrowRightThick />
                                        </button>
                                    </Link>
                                </div>
                                <h2 className='pt-2 px-4 text-sm text-green-600 font-medium'>You will save ₹{discount} on this order</h2>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </Layout>
    )
}

export default Cart