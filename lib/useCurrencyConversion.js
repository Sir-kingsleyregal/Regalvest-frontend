'use client'

import usersService from '@/services/usersService';
import { useState, useEffect } from 'react';

const useCurrencyConversion = (debouncedAmount, debouncedCurrency, debouncedConvertTo, token) => {
    const [convertedData, setConvertedData] = useState(null);
    const [cLoading, setCLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (debouncedAmount && debouncedCurrency && debouncedConvertTo) {
            const fetchConversion = async () => {
                setCLoading(true);
                setError(null);
                try {
                    const response = await usersService.getCurrencyConversion(
                        debouncedAmount,
                        debouncedCurrency,
                        debouncedConvertTo,
                        token
                    );
                    setConvertedData(response?.data?.data);
                } catch (error) {
                    setError("Failed to fetch conversion data. Please try again.");
                    console.error("Currency conversion failed:", error);
                } finally {
                    setCLoading(false);
                }
            };
            fetchConversion();
        }
    }, [debouncedAmount, debouncedCurrency, debouncedConvertTo, token]);

    return { convertedData, cLoading, error };
};

export default useCurrencyConversion;
