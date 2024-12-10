import { authOptions } from '@/lib';
import { getServerSession } from 'next-auth';
import React from 'react'
import SettingsView from '../../../../views/admin/SettingsView';


export default async function page() {

  const session = await getServerSession(authOptions);

  return <SettingsView session={session} />
}
