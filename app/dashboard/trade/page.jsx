import Link from 'next/link';

export default function page() {
  return (
    <div className="">
      <h2 className="text-black text-4xl ">Trade Page</h2>
      <Link href="/dashboard">Dashboard</Link>
    </div>
  );
}
