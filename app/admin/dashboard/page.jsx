import { authOptions } from '@/lib';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';

export default async function Page() {

    const session = await getServerSession(authOptions);
    if (!session) redirect("/admin/login");

    return 'Dashboard'
}
