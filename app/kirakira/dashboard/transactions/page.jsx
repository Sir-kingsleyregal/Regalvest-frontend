import { authOptions } from '@/lib';
import AdminTransactionView from '@/views/admin/AdminTransactionView';
import { getServerSession } from 'next-auth';
import React from 'react'


export default async function page() {

  const session = await getServerSession(authOptions);

  return <AdminTransactionView session={session} />
}
