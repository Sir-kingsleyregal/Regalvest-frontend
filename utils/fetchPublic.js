'use client'

import { fetchCompanyDetails, fetchFaqs, fetchTest } from '@/redux/features/generalSlice';
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';

export const FetchPublic = () => {

    const dispatch = useDispatch();

    const faq = useSelector((state) => state.general.faq);
    const testimonial = useSelector((state) => state.general.testimonial);
    const companyDetails = useSelector((state) => state.general.companyDetails);

    useEffect(() => {
        if (faq.length === 0) dispatch(fetchFaqs());
        if (testimonial.length === 0) dispatch(fetchTest());
        if (!companyDetails) dispatch(fetchCompanyDetails());
    }, [
        dispatch
    ]);

    useEffect(() => {
        const script = document.createElement('script');
        script.src = 'https://embed.tawk.to/67729b6149e2fd8dfe00706b/1igbqttio';
        script.async = true;
        script.charset = 'UTF-8';
        script.setAttribute('crossorigin', '*');
        document.body.appendChild(script);

        // Cleanup the script when the component is unmounted
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return null
}
