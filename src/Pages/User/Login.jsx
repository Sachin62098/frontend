import React, { useState } from 'react'
import Layout from "../../Components/Layout/Layout"
import { BsEye, BsEyeSlash } from "react-icons/bs"
import { TiArrowRightThick } from "react-icons/ti"
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import axios from 'axios'

const Login = () => {
    const navigate = useNavigate()

    const initialValue = { mobile: "", password: "" }
    const [user, setUser] = useState(initialValue)
    let [errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setUser({ ...user, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const errors = {}

        if (!user.mobile) {
            errors.mobile = 'This field is required'
        }
        if (!user.password) {
            errors.password = 'This field is required'
        }
        if (Object.keys(errors).length === 0) {
            setErrors({})
            try {
                await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/user/login`, user)
                    .then((response) => {
                        toast.success(response.data.message)
                        localStorage.setItem("_id", response.data._id)
                        localStorage.setItem("token", response.data.token)
                        setUser(initialValue)
                        navigate('/user/profile')
                    })
            } catch (error) {
                toast.error(error.response.data.message)
            }
        }
        else {
            setErrors(errors)
        }
    }

    return (
        <Layout>
            <div className='w-full py-10 px-5 flex justify-center items-center'>
                <div className='w-full sm:max-w-sm p-2 bg-white rounded shadow'>
                    {/* USER LOGIN FORM */}
                    <div className='p-5'>
                        <h2 className='text-blue-500 font-medium text-center text-xl mb-4'>
                            User Login
                        </h2>
                        <form onSubmit={handleSubmit}>
                            {/* EMAIL ADDRESS */}
                            <div className='my-3'>
                                <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                                    type='text'
                                    autoFocus
                                    name='mobile'
                                    placeholder='Mobile Number'
                                    value={user.mobile}
                                    onChange={handleChange}
                                />
                                <span className='text-sm text-red-500'>{errors.mobile}</span>
                            </div>
                            {/* PASSWORD */}
                            <div className='my-3'>
                                <div className='flex justify-between'>
                                    <input className='w-full text-sm text-gray-700 rounded p-2 outline-none border border-gray-200'
                                        type={showPassword ? 'text' : 'password'}
                                        name='password'
                                        placeholder='Password'
                                        value={user.password}
                                        onChange={handleChange}
                                    />
                                    <button type='button' className='cursor-pointer bg-white text-gray-500 p-2 text-lg rounded-r outline-none border border-gray-200 -ml-1'
                                        onClick={() => setShowPassword(!showPassword)} >
                                        {showPassword ? <BsEyeSlash /> : <BsEye />}
                                    </button>
                                </div>
                                <span className='text-sm text-red-500'>{errors.password}</span>
                            </div>
                            {/* LOGIN BUTTON */}
                            <button type='submit' className='w-full cursor-pointer text-sm flex items-center justify-center gap-1 py-2 text-white font-medium mt-5 rounded bg-blue-400 hover:bg-blue-500'>
                               <TiArrowRightThick />Login
                            </button>
                        </form>
                        <p className='my-3 text-sm text-gray-600'>You have not an account?
                            <Link to={'/register'} className='text-blue-500'> Register</Link>
                        </p>
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default Login