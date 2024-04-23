import BreadChrumb from '@/components/dashboard/BreadChrumb';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';
import CardDetails from '@/components/dashboard/user/wallet/CardDetails';
import CrytoWallet from '@/components/dashboard/user/wallet/CrytoWallet';
import FlatWallet from '@/components/dashboard/user/wallet/FlatWallet';
import LinkCard from '@/components/dashboard/user/wallet/LinkCard';
import WhyRegalVideo from '@/components/dashboard/user/wallet/WhyRegalVideo';
import WithdrawFundTransfer from '@/components/dashboard/user/wallet/WithdrawFundTransfer';
import RecentTransactions from '@/components/dashboard/user/wallet/transactions/RecentTransactions';

export default function page() {
  return (
    <>

      <BreadChrumb title='Wallet' desc='Designed to help you own your future' />

      {/* WALLETS AND FIAT */}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">

        <FlatWallet />

        <CrytoWallet />

        <CompleteAccount />

      </div>

      {/* WITHDRAWAL || TRANSFER || FUND */}

      <div className="flex flex-wrap mt-3 -mx-1.5">

        <div className="w-full flex-col px-1.5 mb-5 md:mb-0 md:w-[55%] md:flex-none flex">

          <WithdrawFundTransfer />

        </div>

        <div className="w-full flex-col px-1.5 md:w-[45%] md:flex-none flex">

          <LinkCard />

        </div>

      </div>


      {/* CARD DETAILS AND WHY REGAL */}

      <div className="flex flex-wrap mt-3 -mx-1.5">

        <div className="w-full flex-col px-1.5 mb-5 md:mb-0 md:w-[65%] md:flex-none flex">

          <CardDetails />

        </div>

        <div className="w-full flex-col px-1.5 md:w-[35%] md:flex-none flex">

          <WhyRegalVideo />

        </div>

      </div>

      {/* TRANSCATIONS */}
      <RecentTransactions />

    </>
  );
}
