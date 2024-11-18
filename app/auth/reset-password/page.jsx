import { authOptions } from '@/lib';
import 
ResetPassword from '@/views/auth/ResetPassword';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

export const metadata = {
    title: "Reset Password",
};

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (session) redirect("/dashboard");

    return <ResetPassword />
}
