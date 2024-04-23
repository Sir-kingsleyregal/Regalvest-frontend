import BreadChrumb from '@/components/dashboard/BreadChrumb';
import Link from 'next/link';

export default function page() {
  return (
    <>

      <BreadChrumb title='Savings' desc='Designed to help you own your future' />

      <div className="mt-5">

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

          <FlatWallet />

          <CrytoWallet />

          <CompleteAccount />

        </div>

      </div>

    </>
  );
}
