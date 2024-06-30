'use client';

import { useHash } from '@/lib';
import ChangePassword from '@/views/auth/ChangePassword';
import ForgotPassword from '@/views/auth/ForgotPassword';
import VerifyOtp from '@/views/auth/VerifyOtp';
import React, { useEffect, useState } from 'react';

const ResetPassword = () => {
    const hash = useHash();
    const [theHash, setTheHash] = useState(hash);

    const authSwitch = (hash) => {
        switch (hash) {
            case "#verify":
                return <VerifyOtp />;
            case "#password":
                return <ChangePassword />;
            default:
                return <ForgotPassword />;
        }
    };

    useEffect(() => {
        setTheHash(hash);
    }, [hash]);

    return authSwitch(theHash);
};

export default ResetPassword;
