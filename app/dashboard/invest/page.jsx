import { authOptions } from '@/lib';
import InvestmentView from '@/views/dashboard/InvestmentView';
import { getServerSession } from 'next-auth';
import React from 'react'

export const metadata = {
  title: "Invest",
};

export default async function page() {

  const session = await getServerSession(authOptions);

  return <InvestmentView session={session} />
}
