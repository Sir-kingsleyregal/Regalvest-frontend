import { authOptions } from '@/lib';
import FaqView from '@/views/admin/FaqView';
import { getServerSession } from 'next-auth';
import React from 'react'


export default async function page() {

  const session = await getServerSession(authOptions);

  return <FaqView session={session} />
}
