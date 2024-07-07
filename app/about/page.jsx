import AboutView from '@/views/guest/AboutView';
import React from 'react'

export const metadata = {
    title: "About Us",
};

export default async function page() {

    return <AboutView />

}