import React, { useState } from 'react'
import Layout from "../../Components/Layout/Layout"
import { useCart } from '../../ContextAPI/CartContext'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from 'axios'
import { TiArrowRightThick } from "react-icons/ti";

const PlaceOrder = () => {
  const { cart, setCart, totalAmout, setTotalAmount, discount, setDiscount } = useCart()

  const navigate = useNavigate()
  const initialValue = {
    product: cart,
    _id: localStorage.getItem("_id"),
    full_name: "",
    mobile_number: "",
    village: "",
    post: "",
    distric: "",
    state: "",
    pincode: "",
    total_amount: (totalAmout - discount)
  }
  const [order, setOrder] = useState(initialValue)
  let [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setOrder({ ...order, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = {}

    console.log(order)
    if (!order.full_name) {
      errors.full_name = 'This field is required'
    }

    if (!order.mobile_number) {
      errors.mobile_number = 'This field is required'
    }
    else if (!/[0-9]/.test(order.mobile_number)) {
      errors.mobile_number = 'Please enter mobile number in digit'
    }
    else if (order.mobile_number.length !== 10) {
      errors.mobile_number = 'Please enter 10 digit mobile number'
    }

    if (!order.village) {
      errors.village = 'This field is required'
    }
    if (!order.post) {
      errors.post = 'This field is required'
    }
    if (!order.distric) {
      errors.distric = 'This field is required'
    }
    if (!order.state) {
      errors.state = 'Please select your state'
    }
    if (!order.pincode) {
      errors.pincode = 'This field is required'
    }
    else if (!/[0-9]/.test(order.pincode)) {
      errors.pincode = 'Please enter pin-code in digit'
    }
    else if (order.pincode.length !== 6) {
      errors.pincode = 'Please enter 6 digit pin-code'
    }

    if (Object.keys(errors).length === 0) {
      setErrors({})
      try {
        await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/order/create-order`, order)
          .then((response) => {
            toast.success(response.data.message)
            setOrder(initialValue)
            setCart([])
            setTotalAmount(0)
            setDiscount(0)
            navigate('/user/orders')
          })
      } catch (error) {
        console.log(error)
      }
    }
    else {
      setErrors(errors)
    }
  }

  return (
    <Layout>
      <div className='bg-white px-5 shadow rounded'>
        <div className='w-full pt-10 lg:flex flex-row gap-18'>
          {/* PLACE ORDER SUMMARY */}
          <div className='w-full lg:w-[50%] mb-8 lg:mb-0 h-auto'>
            <h2 className='font-medium py-2 px-3 text-gray-700 rounded bg-pink-200'>Your Order</h2>
            <div className='w-full p-2'>
              {cart.map((product) => (
                <div className='w-full my-2 flex gap-8 items-center' key={product._id}>
                  <img src={product.image} alt="product-image" className='w-[60px] h-[55px] border border-gray-200 rounded p-2' />
                  <div className='w-full xl:flex justify-between gap-5 items-center'>
                    <h3 className='text-sm text-gray-600 sm:font-medium'>{product.product_title.substring(0, 40)}</h3>
                    <h4 className='text-sm text-gray-600 sm:font-medium'>₹ {product.sales_price.toLocaleString("en-IN")}</h4>
                  </div>
                </div>
              ))}
            </div>
            {/* TOTAL PRICE*/}
            <div className='flex justify-between font-medium text-md p-3 mt-3 bg-gray-100 rounded'>
              <h4>Total</h4>
              <h4>₹ {(totalAmout - discount).toLocaleString("en-IN")}</h4>
            </div>
          </div>
          {/* SHIPPING ADDRESS */}
          <div className='w-full lg:w-[50%] md:h-[360px] '>
            <h2 className='font-medium py-2 px-3 text-gray-700 rounded bg-orange-200'>Shipping Address</h2>
            <form onSubmit={handleSubmit} className='grid grid-cols-1 sm:grid-cols-2 gap-3 py-4'>
              {/* NAME  */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='full_name'
                  placeholder='Full Name'
                  value={order.full_name}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.full_name}</span>
              </div>
              {/* MOBILE */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='mobile_number'
                  placeholder='Mobile Number'
                  maxLength={10}
                  value={order.mobile_number}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.mobile_number}</span>
              </div>
              {/* VILLAGE */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='village'
                  placeholder='Village'
                  value={order.village}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.village}</span>
              </div>
              {/* POST */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='post'
                  placeholder='Post-Office'
                  value={order.post}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.post}</span>
              </div>
              {/* CITY/TOWN */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='distric'
                  placeholder='City/Town'
                  value={order.distric}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.distric}</span>
              </div>
              {/* STATE */}
              <div>
                <select className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  name='state'
                  value={order.state}
                  onChange={handleChange}>
                  <option>Select State</option>
                  <option>Delhi</option>
                  <option>Haryana</option>
                  <option>Bihar</option>
                </select>
                <span className='text-red-500 text-sm'>{errors.state}</span>
              </div>
              {/* PINCODE */}
              <div>
                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                  type='text'
                  name='pincode'
                  placeholder='Pin-Code'
                  maxLength={6}
                  value={order.pincode}
                  onChange={handleChange}
                />
                <span className='text-red-500 text-sm'>{errors.pincode}</span>
              </div>
              {/* BUTTON */}
              <button type='submit' className='w-full cursor-pointer flex items-center gap-1 justify-center h-[35px] rounded bg-green-500 text-white font-medium'>
                Place Order <TiArrowRightThick />
              </button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default PlaceOrder