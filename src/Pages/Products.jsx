import { useState, useEffect } from 'react'
import Layout from '../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import ProductCard from '../Components/Card/ProductCard'
import { Link } from 'react-router-dom'
import axios from 'axios'

const Products = () => {
    const { slug } = useParams()
    // GET ALL CATEGORY
    const [product, setProduct] = useState([])
    useEffect(() => {
        const getProduct = async () => {
            try {
                await axios.get(`${import.meta.env.VITE_API_URL}/api/v1/product/get-product/${slug}`)
                    .then((response) => {
                        setProduct(response.data.product)
                    })
            } catch (error) {
                console.log(error)
            }
        }
        getProduct()
    }, [slug])


    return (
        <Layout>
            <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4 p-4 bg-white">
                {product?.map((product) =>
                    <Link to={`/product-details/${product.slug}`}>
                        <ProductCard product={product} key={product._id} />
                    </Link>
                )}
            </div>
        </Layout>
    )
}

export default Products