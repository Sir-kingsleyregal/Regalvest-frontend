import BreadChrumb from '@/components/dashboard/BreadChrumb';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import CrytoWallet from '@/components/dashboard/user/wallet/CrytoWallet';
import FlatWallet from '@/components/dashboard/user/wallet/FlatWallet';

export default function page() {
  return (
    <>

      <BreadChrumb title='Wallet' desc='Designed to help you own your future' />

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
