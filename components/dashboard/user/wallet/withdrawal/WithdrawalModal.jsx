import Dialog from '@/components/ui/modals/Dialog';
import { useState } from 'react';
import CrytoWithdrawal from './CrytoWithdrawal';
import FiatWithdrawal from './FiatWithdrawal';

const WithdrawalModal = ({ open, setOpen, token }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    const statuses = [
        { name: 'CRYTO', value: 'crypto' },
        { name: 'FIAT', value: 'fiat' }
    ];

    const [activeTab, setActiveTab] = useState(statuses[0].value);

    const handleTabClick = (status) => {
        setActiveTab(status);
    };

    return (
        <Dialog open={open} onClose={closeDialog} backdropClick={true} >

            <div className="flex flex-col justify-start p-8">

                <div className="space-y-1 mb-4">
                    <h2 className="font-semibold text-sm sm:text-lg">Withdrawal</h2>
                </div>

                <div className="flex items-center justify-between flex-wrap w-full mb-5">

                    <div className="bg-white border border-[#A3AED0] p-1 rounded-lg w-full">
                        <div className="flex space-x-1">
                            {statuses.map((status) => (
                                <div
                                    key={status}
                                    className={`cursor-pointer w-full text-center text-[12px] ${activeTab === status.value
                                        ? 'bg-[#E0E5F2] text-blue rounded-lg px-2 transition-all duration-300'
                                        : 'bg-white text-[#A3AED0]'
                                        } p-2 transition-all duration-300 font-medium`}
                                    onClick={() => handleTabClick(status.value)}
                                >
                                    {status.name.charAt(0).toUpperCase() + status.name.slice(1)}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>


                {activeTab === 'crypto' && <CrytoWithdrawal closeDialog={closeDialog} token={token} />}

                {activeTab === 'fiat' && <FiatWithdrawal closeDialog={closeDialog} token={token} />}

            </div>

        </Dialog>
    )
}

export default WithdrawalModal