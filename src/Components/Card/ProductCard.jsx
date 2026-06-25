const ProductCard = ({ product }) => {
    const discount = Math.floor((product?.price - product?.sales_price) / (product?.price / 100))

    return (
        <div className='px-2 py-4 border border-gray-200 bg-white text-left rounded relative'>
            <img src={product?.image} alt="" className='w-[145px] h-[145px] mx-auto py-2 hover:scale-[1.05]' />
            <h4 className='text-gray-600 font-semibold text-sm '>{product?.product_title.substring(0, 22)}...</h4>
            <p className='text-gray-500 text-sm'>Company : {product.company_name}</p>
            <div className='flex text-sm font-medium font'>
                <p className='text-green-600 me-5'>Rs. {product?.sales_price.toLocaleString("en-IN")}</p>
                <p className='text-gray-400'><del>Rs. {product?.price.toLocaleString("en-IN")}</del></p>
            </div>
            <p className='text-red-500 text-sm font-medium'>{discount}% Off</p>
        </div>
    )
}

export default ProductCard