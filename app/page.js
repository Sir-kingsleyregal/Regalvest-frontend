import Link from 'next/link';

export default function Home() {
  return (
    <div className="bg-blue h-screen">
      <h2 className="text-white text-4xl ">Join RegalVest Today</h2>
      <Link href="/auth/signin">Login</Link>
    </div>
  );
}
