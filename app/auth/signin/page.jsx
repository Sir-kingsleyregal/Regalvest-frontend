import { authOptions } from '@/lib';
import Login from '@/views/auth/Login';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

export const metadata = {
    title: "Sign In",
};

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (session) redirect("/dashboard");

    return <Login />
}
