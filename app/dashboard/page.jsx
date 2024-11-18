import { authOptions } from '@/lib';
import DashboardView from '@/views/dashboard/DashboardView';
import { getServerSession } from 'next-auth';
import React from 'react'

export const metadata = {
  title: "Dashboard",
};

export default async function page() {

  const session = await getServerSession(authOptions);

  return <DashboardView session={session} />
}
