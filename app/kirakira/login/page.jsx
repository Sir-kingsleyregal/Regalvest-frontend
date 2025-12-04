import { authOptions } from '@/lib';
import LoginView from '@/views/admin/LoginView';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react'

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (session) redirect("/kirakira/dashboard");

    return <LoginView />
}
