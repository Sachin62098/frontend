import React, { createContext, useContext, useState, useEffect } from "react";
import toast from 'react-hot-toast';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || [])
    const [totalAmout, setTotalAmount] = useState(Number(localStorage.getItem('totalAmout')) || 0)
    const [discount, setDiscount] = useState(Number(localStorage.getItem('discount')) || 0)

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
        localStorage.setItem("totalAmout", totalAmout)
        localStorage.setItem("discount", discount)
    }, [cart, totalAmout, discount]);

    // ADD TO CART
    const addToCart = (item) => {
        const existingItem = cart.find((cartItem) => cartItem._id === item._id);
        if (existingItem) {
            toast.error("This item already add in cart")
        } else {
            setCart((prevItem) => [...prevItem, item])
            setTotalAmount((prevTotal) => prevTotal += item.price)
            setDiscount((prevDiscount) => prevDiscount += (item.price - item.sales_price))
            toast.success("This item is add in cart")
        }
    }

    // REMOVE FROM CART
    const removeFromCart = (item) => {
        setCart((prevCart) => prevCart.filter((prevItem) => prevItem._id !== item._id));
        setTotalAmount((prevTotal) => prevTotal -= item.price)
        setDiscount((prevDiscount) => prevDiscount -= (item.price - item.sales_price))
        toast.success("This item is remove from cart")
    };

    return (
        <CartContext.Provider value={{
            cart,
            setCart,
            addToCart,
            removeFromCart,
            totalAmout,
            setTotalAmount,
            discount,
            setDiscount
        }}>
            {children}
        </CartContext.Provider>
    );
};

// Custom hook
export const useCart = () => {
    return useContext(CartContext);
};
