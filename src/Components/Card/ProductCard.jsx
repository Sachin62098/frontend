const ProductCard = ({ product }) => {
    const discount = Math.floor((product?.price - product?.sales_price) / (product?.price / 100))

    return (
        <div className='px-2 py-4 border border-gray-200 bg-white text-left rounded-lg relative'>
            <img src={product?.image} alt="" className='w-[145px] h-[145px] mx-auto py-2 hover:scale-[1.05]' />
            <h4 className='text-gray-600 font-semibold text-sm '>{product?.product_title.substring(0, 22)}...</h4>
            <p className='text-gray-500 text-sm'>Company : {product.company_name}</p>
            <div className='flex text-sm font'>
                <p className='text-gray-500 text-xs font-medium me-5'>₹ {product?.sales_price.toLocaleString("en-IN")}</p>
                <p className='text-gray-300 text-xs'><del>Rs. {product?.price.toLocaleString("en-IN")}</del></p>
            </div>
            <p className='text-green-500 text-xs font-medium'>{discount}% Off</p>
        </div>
    )
}

export default ProductCard