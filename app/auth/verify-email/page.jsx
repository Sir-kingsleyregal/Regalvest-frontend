import { authOptions } from '@/lib';
import VerifyEmail from '@/views/auth/VerifyEmail'
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

export const metadata = {
    title: "Email Verification",
};

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (session) redirect("/dashboard");

    return <VerifyEmail />
}
