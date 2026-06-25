import React, { useEffect, useState } from 'react'
import Layout from '../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import { useCart } from '../ContextAPI/CartContext'
import ProductCard from '../Components/Card/ProductCard'
import { Link } from 'react-router-dom'
import axios from 'axios'

const ProductDetails = () => {
    const { addToCart } = useCart()
    const { slug } = useParams()
    const [product, setProduct] = useState()

    useEffect(() => {
        const getProduct = async () => {
            try {
                await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/product/get-product-details/${slug}`)
                    .then((response) => {
                        setProduct(response.data.product[0])
                        console.log(response)
                    })
            } catch (error) {
                console.log(error)
            }
        }
        getProduct()
    }, [slug])

    //SIMILER PRODUCT


    const discount = Math.floor((product?.price - product?.sales_price) / (product?.price / 100))
    return (
        <Layout>
            <div className='w-full grid gap-5 grid-cols-1 xl:grid-cols-2 px-5 py-10 bg-white'>
                {/* ==================PRODUCT IMAGE================== */}
                <div className='w-full'>
                    {/* SINGLE IMAGE */}
                    <div className='w-full flex items-center justify-center p-4 border border-gray-200 rounded relative'>
                        <img src={product?.image} alt="" className='w-[300px] h-[300px] sm:w-[350px] sm:h-[350px]' />
                    </div>
                </div>

                {/* =====================PRODUCT DETAILS===================== */}
                <div className='w-full xl:px-5 mt-5 xl:mt-0'>
                    <h4 className='text:lg sm:text-xl text-gray-700 font-medium'>{product?.product_title}</h4>
                    <div className='flex flex-row items-center gap-5 my-1'>
                        <h2 className='text-gray-700 text-lg sm:text-2xl font-medium'>₹{product?.sales_price.toLocaleString("en-IN")}</h2>
                        <h3 className='text-gray-400 font-medium'><s>₹{product?.price.toLocaleString("en-IN")}</s></h3>
                        <h4 className='text-green-500 font-medium'>
                            {Math.floor((product?.price - product?.sales_price) / (product?.price / 100))}% Off
                        </h4>
                        <p className='font-medium text-sm text-yellow-500'>Left Stock : {product?.qty}</p>
                    </div>
                    {/* ADD TO CART BUTTON */}
                    <button className='cursor-pointer mt-4 px-4 py-2 text-sm bg-blue-400 text-white font-medium rounded hover:bg-blue-500' onClick={() => { addToCart(product) }}>Add to Cart</button>
                    {/* DESCRIPTION */}
                    <div className='mt-5'>
                        <h5 className='text-gray-700 font-medium'>Description :</h5>
                        <p className='text-xs text-justify leading-relaxed text-gray-500'>
                            {product?.description}</p>
                    </div>
                    {/* ADD REVIEWS */}
                    <div className='my-2'>
                        <h5 className='text-gray-700 font-medium me-3'>Reviews :</h5>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default ProductDetails 
