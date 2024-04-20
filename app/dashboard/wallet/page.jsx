import BreadChrumb from '@/components/dashboard/BreadChrumb';
import CompleteAccount from '@/components/dashboard/user/CompleteAccount';

export default function page() {
  return (
    <>

      <BreadChrumb title='Wallet' desc='Designed to help you own your future' />

      <div className="mt-5">

        <div className="grid sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">

          <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-primary text-white rounded-lg bg-clip-border">

            <p className=" text-sm uppercase tracking-tight">Total Savings</p>

            <div className="flex items-center gap-x-0.5">
              <h2 className='text-xl sm:text-3xl font-semibold pb-1 euclid'>₦2,768 .99</h2>
            </div>

            <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

          </div>

          <div className="space-y-1.5 sm:space-y-3 relative flex flex-col w-full p-5 bg-blue text-white rounded-lg bg-clip-border">

            <p className=" text-sm uppercase tracking-tight">Total Savings</p>

            <div className="flex items-center gap-x-0.5">
              <h2 className='text-xl sm:text-3xl font-semibold pb-1 euclid'>₦00.0</h2>
            </div>

            <img src="/images/dashboard/overview_asset.png" className='absolute right-0 bottom-0' alt="" />

          </div>

          <CompleteAccount />

        </div>

      </div>

    </>
  );
}
