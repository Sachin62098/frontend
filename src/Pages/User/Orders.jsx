import Navbar from './Navbar'
import Layout from '../../Components/Layout/Layout'
import axios from 'axios'
import { useState, useEffect } from 'react'
import { GrStatusGoodSmall } from "react-icons/gr";

const Orders = () => {

    // GET ALL ORDER
    const _id = localStorage.getItem("_id")
    const [order, setOrder] = useState([])
    const getOrder = async () => {
        try {
            await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/order/get-order/${_id}`)
                .then((response) => {
                    setOrder(response.data.order)
                    console.log(response.data.order)
                })
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        getOrder()
    }, [])


    return (
        <Layout>
            <section className=' py-10'>
                <div className='w-full min-h-[60vh] bg-white shadow rounded'>
                    <Navbar />
                    {/* CUSTOMER ORDERS DETAILS */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full border border-gray-200 text-sm">
                            <thead className="bg-gray-100">
                                <tr className=''>
                                    <th className="px-4 py-2 text-left">Order No.</th>
                                    <th className="px-4 py-2 text-left">Customer Name</th>
                                    <th className="px-4 py-2 text-left">Address</th>
                                    <th className="px-4 py-2 text-left">Order Date</th>
                                    <th className="px-4 py-2 text-left">Contact No.</th>
                                    <th className="px-4 py-2 text-left">Total Amount</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                </tr>
                            </thead>

                            <tbody className='text-gray-700 relative'>
                                {order?.map((item) => (
                                    <>
                                        <tr key={item._id} className="border-t border-gray-200 hover:bg-gray-50">
                                            <td className="px-4 py-2">{item.order_number}</td>
                                            <td className="px-4 py-2">{item.full_name}</td>
                                            <td className="px-4 py-2">
                                                {item.village} {item.post} {item.distric} {item.state}- {item.pincode}
                                            </td>
                                            <td className="px-4 py-2">{new Date(item.createdAt).toLocaleString()}</td>
                                            <td className="px-4 py-2">{item.mobile_number}</td>
                                            <td className="px-4 py-2">₹ {item.total_amount.toLocaleString("en-IN")}</td>
                                            <td className="px-4 py-2 text-green-600 flex gap-1 items-center">
                                                <GrStatusGoodSmall className='text-[8px]' />{item.status}
                                            </td>
                                        </tr>
                                    </>
                                ))}
                            </tbody>

                        </table>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Orders