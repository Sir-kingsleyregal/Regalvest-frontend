import { authOptions } from '@/lib';
import WalletView from '@/views/dashboard/WalletView';
import { getServerSession } from 'next-auth';
import React from 'react'

export const metadata = {
  title: "Wallet",
};

export default async function page() {

  const session = await getServerSession(authOptions);

  return <WalletView session={session} />
}
