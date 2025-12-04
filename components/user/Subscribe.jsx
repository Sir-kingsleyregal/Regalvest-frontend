'use client'
import usersService from '@/services/usersService';
import { ArrowLongRightIcon } from '@heroicons/react/24/solid'
import React, { useState } from 'react'
import Spinner from '../loader/Spinner';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/errorUtils';

const Subscribe = () => {

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await usersService.subscribeApi({ email });
            toast.success(response.message, { duration: 4000 });
            setEmail('');
        } catch (error) {
            const message = getErrorMessage(error);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="relative" onSubmit={handleSubmit}>

            <input type='email' className="block w-full pl-5 pr-16 py-3.5 text-xs text-dark bg-white rounded-full" placeholder="Enter your email" value={email}
                />
 onChange={(e) => setEmail(e.target.value)}
                required
            <button disabled={loading} type="submit" className="text-white absolute end-1.5 top-1.5 bg-primary rounded-full text-xs p-3.5">
                { loading ? <Spinner className='w-4 h-4' /> : <ArrowLongRightIcon className='w-4 h-4' /> }
            </button>

        </form>
    )
}

export default Subscribe