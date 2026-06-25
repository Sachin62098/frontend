import React from 'react'
import { useCart } from '../../ContextAPI/CartContext'
import { IoClose } from "react-icons/io5";

const ProductCart = ({ product }) => {
    const { removeFromCart } = useCart()
    const discount = Math.floor((product?.price - product?.sales_price) / (product?.price / 100))

    return (
        <div className='w-full flex justify-between items-center my-3 '>
            <div className='w-[90%] flex items-center gap-5'>
                <img src={product.image} alt="product-image" className='w-[65px] h-[65px] border rounded border-gray-100 p-2' />
                <div className='w-[50%]'>
                    <p className='text-gray-500 text-sm sm:font-medium'>{product.product_title.substring(0, 30)}</p>
                    <p className='text-gray-400 text-xs'>Company : {product.company_name}</p>
                </div>
                <div className=''>
                    <p className='text-gray-500 text-xs sm:text-sm font-medium'>₹ {product.price.toLocaleString("en-IN")}</p>
                    <p className='text-green-500 text-xs font-medium'>{discount}% Off</p>
                </div>
            </div>

            <button className='text-gray-400 font-semibold text-sm p-2 rounded-full hover:bg-gray-200' onClick={() => removeFromCart(product)}>
                <IoClose />
            </button>
        </div>
    )
}

export default ProductCart