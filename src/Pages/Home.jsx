import Layout from "../Components/Layout/Layout"
import { Autoplay, Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/bundle'
import { sliderList } from '../json/slider';
import { useState, useEffect } from 'react'
import ProductCard from "../Components/Card/ProductCard";
import axios from "axios";
import { Link } from "react-router-dom";


const Home = () => {
  const [product, setProduct] = useState([])

  // GET ALL MOBILE
  const getProduct = async () => {
    try {
      await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/product`)
        .then((response) => {
          const data = response.data.product?.slice(0, 8)
          setProduct(data)
        })
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getProduct()
  }, [])

  return (
    <Layout>
      {/* IMAGE SLIDER */}
      <Swiper className='w-full 2xl:container 2xl:mx-auto'
        modules={[Autoplay, Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={1}
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
      >
        {
          sliderList.map((slide) => (
            <SwiperSlide key={slide.id} className='w-full'>
              <div >
                <img src={slide.image} alt="" className='w-full h-[180px] lg:h-[360px] mx-auto' />
              </div>
            </SwiperSlide>
          ))
        }
      </Swiper>
      <div className="w-full bg-white">
        <h2 className="text-center p-3 border-b border-gray-200 font-medium">All Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 p-4">
          {product?.map((product) =>
            <Link key={product._id} to={`/product-details/${product.slug}`}>
              <ProductCard product={product} />
            </Link>
          )}
        </div>
      </div>

    </Layout>
  )
};

export default Home;
