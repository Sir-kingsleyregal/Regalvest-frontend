import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-primary h-screen">
      <h2 className="text-purple text-4xl ">Join RegalVest Today</h2>
      <Link href="/auth/signin" className='text-success'>Login</Link>
    </div>
  );
}
