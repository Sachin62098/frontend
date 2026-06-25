import React, { useState, useEffect } from 'react'
import logo from "../../assets/logo.png"
import { IoMdCart } from "react-icons/io";
import { FaBoxOpen } from "react-icons/fa";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom"
import axios from 'axios';
import { RiMenu2Line } from "react-icons/ri";
import { useCart } from '../../ContextAPI/CartContext'


const Header = () => {
  const { cart } = useCart()
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [allCategory, setAllCategory] = useState([])
  const isLogIn = localStorage.getItem("_id")

  useEffect(() => {
    const getCategory = async () => {
      try {
        await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/category/get-all-category`)
          .then((response) => {
            const category = response.data.category?.slice(0, 8)
            setAllCategory(category)
          })
      } catch (error) {
        console.log(error)
      }
    }
    getCategory()
  }, [])

  // SEARCH PRODUCT
  const [keyword, setKeyword] = useState("")
  const [product, setProduct] = useState([])

  const handleChange = async (e) => {
    e.preventDefault()
    const value = e.target.value;
    setKeyword(value)
    try {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/product/search?keyword=${value}`)
        .then((response) => {
          const product = response.data.product?.slice(0, 8)
          setProduct(product)
        })

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <>
      <header className='w-full lg:sticky top-0 z-50'>
        <section className='w-full bg-[#0E3473] tracking-wide px-10'>
          {/*=========================== HEADER SECTION ===========================*/}
          <div className='w-full '>
            <div className='w-full sm:flex py-2 border-b border-white text-xs font-semibold 2xl:container 2xl:mx-auto '>
              <p className='text-white'>Get up to 50% off new season styles, limited time only</p>
            </div>
          </div>
          {/*=========================== NAVBAR SECTION ===========================*/}
          <nav className='w-full flex justify-between gap-4 py-2 sm:gap-10 2xl:container 2xl:mx-auto'>
            {/* WEBSITE LOGO */}
            <div className='w-[160px] xl:w-[15%] flex justify-left'>
              <Link to={'/'}>
                <img src={logo} alt='logo-image' className='w-full h-[65px]' />
              </Link>
            </div>
            {/* SEARCH PRODUCT FROM SERVER */}
            <div className='md:w-[55%] hidden xl:block relative'>
              <div className='mt-3'>
                <input
                  className='w-full px-4 py-2 rounded-sm outline-none bg-amber-50'
                  type="search"
                  placeholder="Search products..."
                  value={keyword}
                  onChange={handleChange}
                />
              </div>
              {/* SHOW SEARCHING PRODUCT */}
              {product.length > 0 ?
                < div className='w-full bg-white rounded mt-1 absolute shadow p-2'>
                  {product?.map((p) => (
                    <Link key={p._id} to={`/product-details/${p.slug}`}
                      className='flex gap-2 my-1 items-center cursor-pointer'>
                      <img src={p.image} alt='' className='w-[30px] h-[30px] p-0.5 border border-gray-200 rounded' />
                      <h3 className='text-sm text-gray-700 hover:text-blue-500'>{p.product_title.substring(0, 70)}...</h3>
                    </Link>
                  ))}
                </div>
                :
                ""}
            </div>

            {/* TRACK ORDERS, CART AND LOGIN BUTTON */}
            <div className='w-full xl:w-[40%] flex items-center font-medium justify-end sm:gap-8'>
              {isLogIn ?
                <NavLink to={'/user/profile'} className='flex gap-2 text-white hover:text-[#ffff00] text-sm'>
                  <FaRegCircleUser className='text-xl ' />Profile
                </NavLink>
                :
                <div className='text-white'>
                  <Link to={'/login'} className='text-white hover:text-[#ffff00] text-sm'>Login</Link> | &nbsp;
                  <Link to={'/register'} className='text-white hover:text-[#ffff00] text-sm'>Register</Link>
                </div>
              }

              <div>
                <Link to={'/user/orders'} className='hidden sm:flex items-center gap-1 text-white hover:text-[#ffff00]'>
                  <FaBoxOpen className='text-2xl' />
                  <p className='text-sm '>Check Order Status</p>
                </Link>
              </div>
              <div className='relative hidden sm:block'>
                <Link to={'/cart'} >
                  <div className='flex items-center gap-1 text-white hover:text-[#ffff00] text-2xl'>
                    <IoMdCart />
                    <p className='text-sm'>Cart</p>
                  </div>
                  <p className='px-[5px] bg-yellow-300 rounded-full absolute -top-2 left-3 text-xs font-medium'>
                    {cart.length}
                  </p>
                </Link>
              </div>
            </div>
          </nav>
        </section>

        {/*=========================== CATEGORY SECTION ===========================*/}
        <section className='w-full flex justify-between gap-3 py-2 px-5 2xl:container 2xl:mx-auto shadow bg-white'>
          {/* RESPONSIVE CATEGORY DESGIN */}
          <div className='w-full sm:hidden flex items-center justify-between lg:border-r lg:pr-4 '>
            <div className='relative'>
              <button className='flex items-center gap-2 text-xl cursor-pointer'
                onClick={() => setCategoryOpen(!categoryOpen)}>
                <RiMenu2Line />
                <p className='text-sm font-medium'>Short by Category</p>
                {categoryOpen ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}
              </button>
              {categoryOpen &&
                <div className='w-full text-left rounded shadow absolute z-10 top-[100%] left-0 py-1 bg-white'>
                  <ul>
                    {
                      allCategory.map((category) => (
                        <NavLink to={`/products/${category.slug}`} key={category._id}>
                          <li className='px-2 py-1 text-sm text-gray-500 hover:bg-gray-100 '>{category.category_name}</li>
                        </NavLink>
                      ))
                    }
                  </ul>
                </div>
              }
            </div>
            <div className='relative sm:hidden '>
              <Link to={'/cart'} >
                <div className='flex items-center gap-1 text-black hover:text-[#ffff00] text-2xl'>
                  <IoMdCart />
                  <p className='text-sm'>Cart</p>
                </div>
                <p className='px-[5px] bg-yellow-300 rounded-full absolute -top-2 left-3 text-xs font-medium'>
                  {cart.length}
                </p>
              </Link>
            </div>
          </div>

          {/* DESKTOP CATEGORY DESGIN */}
          <div className='hidden lg:w-[75%] sm:flex justify-start items-center gap-6'>
            <NavLink to={'/'}className='text-sm tracking-wide font-medium'>Home</NavLink>|
            {
              allCategory.map((category) => (
                <NavLink to={`/products/${category.slug}`} key={category._id} className='text-sm tracking-wide font-medium'>
                  {category.category_name}
                </NavLink>
              ))
            }
          </div>
        </section>
      </header >
    </>
  )
}

export default Header