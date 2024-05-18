import BreadCrumb from '@/components/user/BreadCrumb'
import Footer from '@/components/user/Footer'
import Header from '@/components/user/nav/Header'
import React from 'react'

const page = () => {
    return (
        <>

            <Header />

            
            <BreadCrumb  title="Our main mission is to improve savings and invest" desc="Lorem ipsum dolor sit amet consectetur eget odio tincidunt diam accumsan libero viverra a feugiat libero molestie aenean id scelerisque in integer." />

            <Footer />

        </>
    )
}

export default page