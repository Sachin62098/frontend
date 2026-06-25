import React from "react"
import Header from "../Header/Header"
import Footer from "../Footer/Footer"

const Layout = ({ children }) => {
  return (
    <>
      <Header />
      <main className='w-full 2xl:container bg-gray-50 2xl:mx-auto px-5'>
        {children}
      </main>
      <Footer />
    </>
  )
}

export default Layout;
