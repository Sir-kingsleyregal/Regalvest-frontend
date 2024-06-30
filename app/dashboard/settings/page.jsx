import { authOptions } from '@/lib';
import SettingsView from '@/views/dashboard/settings/SettingsView'
import { getServerSession } from 'next-auth';
import React from 'react'

export const metadata = {
  title: "Settings",
};

export default async function page() {

  const session = await getServerSession(authOptions);

  return <SettingsView session={session} />
}
