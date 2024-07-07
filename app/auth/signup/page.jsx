import { authOptions } from '@/lib';
import Register from '@/views/auth/Register'
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

export const metadata = {
    title: "Sign Up",
};

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (session) redirect("/dashboard");

    return <Register />
}
