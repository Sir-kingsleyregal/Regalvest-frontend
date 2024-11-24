import Button from '@/components/ui/buttons/Button';
import Dialog from '@/components/ui/modals/Dialog';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';

const FundWalletModal = ({ open, setOpen }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    const { wallet, wLoading } = useSelector((state) => state.wallet);
    const [walletData, setWalletData] = useState(null)

    const confirmAction = () => {

        const userConfirmed = window.confirm(
            "Have you sent the money to the provided wallet address or bank details?"
        );

        if (userConfirmed) {

            toast.success("Payment confirmed! Funds will be credited to your wallet shortly.");

            setOpen(false)

        } else {
            toast.error("Please send the money before confirming.");
        }
    }

    return (
        <Dialog open={open} onClose={closeDialog} backdropClick={true} >

            <div className="flex flex-col justify-start p-8">

                <div className="space-y-1 mb-3">
                    <h2 className="font-semibold text-sm sm:text-lg">Fund Wallet</h2>
                </div>

                <div className="bg-[#f1fcf5] rounded-lg w-full p-3 md:p-5 mb-5">

                    <h2 className="text-blue font-semibold mb-3 text-sm">Note !!!</h2>

                    <ol className="text-blue list-inside list-decimal text-xs space-y-2">
                        <li>Copy the wallet address or bank details below.</li>
                        <li>Send the money or currency to the copied wallet address or bank account.</li>
                        <li>Funds will be credited instantly once the transaction is successful.</li>
                        <li>Click on the "Confirm" button to complete the process.</li>
                    </ol>

                </div>

                <div className="">

                    <select value={walletData ? walletData.id : ''} onChange={(e) => {
                        const selectedWallet = wallet.find(wallet => wallet.id === e.target.value);
                        setWalletData(selectedWallet);
                    }} className="form-control py-3 rounded-xl">

                        <option value="" disabled selected>Select wallet</option>
                        {wallet && wallet?.map((item, index) => (
                            <option key={index} value={item.id} className='uppercase'> {item.currency.toUpperCase()} </option>
                        ))}

                    </select>

                    {walletData && (
                        <div className="bg-[#f1fcf5] rounded-lg p-3 md:p-5 mt-5">

                            <ol className="text-blue list-inside text-xs space-y-2">

                                {walletData?.deposit_address && (<li> <span className="font-bold break-words ">Deposit Address:</span> {walletData?.deposit_address} </li>)}

                            </ol>

                        </div>
                    )}

                </div>

                <div className="flex items-center gap-x-5 justify-end mt-10">

                    <Button onClick={closeDialog} type="button" className="btn-outline w-full">
                        Cancel
                    </Button>

                    <Button onClick={confirmAction} type="button" className="btn-primary w-full">
                        Continue
                    </Button>

                </div>

            </div>

        </Dialog>
    )
}

export default FundWalletModal