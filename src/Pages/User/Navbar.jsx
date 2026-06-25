import React from 'react'
import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

function Navbar() {
    const navigate = useNavigate()

    const authLogout = () => {
        navigate('/login')
        localStorage.removeItem("_id")
        localStorage.removeItem("token")
        toast.success("Logout Successfully")
    }
    return (
        <div className='w-full px-4 py-1 flex justify-between  border-b border-amber-200'>
            <div className='flex justify-center gap-10'>
                <NavLink to={'/user/profile'} className='text-sm font-medium py-2 hover:text-blue-500'>Profile</NavLink>
                <NavLink to={'/user/orders'} className='flex text-sm font-medium py-2 hover:text-blue-500'>Orders</NavLink>
            </div>
            <button className='px-5 py-2 text-red-500 tex-sm font-medium rounded cursor-pointer'
                onClick={authLogout}>
                Logout
            </button>
        </div>
    )
}

export default Navbar
