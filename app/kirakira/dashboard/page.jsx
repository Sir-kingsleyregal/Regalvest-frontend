import { authOptions } from '@/lib';
import AdminDashboardView from '@/views/admin/AdminDashboardView';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (!session) redirect("/kirakira/login");

    return <AdminDashboardView />
}
