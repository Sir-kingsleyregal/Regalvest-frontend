import { authOptions } from '@/lib';
import SavingsView from '@/views/dashboard/savings/SavingsView';
import { getServerSession } from 'next-auth';
import React from 'react'

export const metadata = {
  title: "Savings",
};

export default async function page() {

  const session = await getServerSession(authOptions);

  return <SavingsView session={session} />
}
