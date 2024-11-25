import CurrencyConversionStatus from '@/components/CurrencyConversionStatus';
import CustomInput from '@/components/FormElements/CustomInput';
import CustomSelect from '@/components/FormElements/CustomSelect';
import Button from '@/components/ui/buttons/Button';
import Dialog from '@/components/ui/modals/Dialog';
import useCurrencyConversion from '@/lib/useCurrencyConversion';
import { fetchWallet } from '@/redux/features/walletSlice';
import usersService from '@/services/usersService';
import { getErrorMessage } from '@/utils/errorUtils';
import { getFormattedCoin } from '@/utils/formatCoin';
import { swapSchema } from '@/utils/schema';
import { useDebounce } from '@/utils/useDebounce';
import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

const SwapModal = ({ open, setOpen, token }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    const dispatch = useDispatch()
    const { wallet, wLoading } = useSelector((state) => state.wallet);
    const [loading, setLoading] = useState(false)
    const [ amount, setAmount ] = useState(null)

    const percentages = [25, 50, 75, 100];

    const handlePercentageClick = (percentage, walletAmount, setFieldValue) => {
        if (walletAmount) {
            const calculatedAmount = (walletAmount * percentage) / 100;
            setFieldValue('from_amount', calculatedAmount);
        }
    };

    return (
        <Dialog open={open} onClose={closeDialog} backdropClick={true} size="medium" >

            <div className="flex flex-col justify-start p-8">
                <div className="space-y-1 mb-4">
                    <h2 className="font-semibold text-sm sm:text-lg">Swap Currency</h2>
                    <p className="text-xs sm:text-sm text-[#667085]">Quickly and easily convert your funds between different currencies to suit your needs.</p>
                </div>

                <Formik
                    initialValues={{
                        from_wallet: null,
                        to_wallet: null,
                        from_amount: null
                    }}
                    validationSchema={swapSchema}
                    onSubmit={async (values, actions) => {

                        const confirmAction = window.confirm("Are you sure you want to proceed with the currency swap?");

                        if (!confirmAction) {
                            return;
                        }

                        const fromWallet = wallet.find(item => item.currency === values.from_wallet);
                        const toWallet = wallet.find(item => item.currency === values.to_wallet);

                        if (fromWallet && toWallet) {

                            const payload = {
                                from_wallet: fromWallet.id,
                                to_wallet: toWallet.id,
                                from_amount: values.from_amount,
                            };

                            setLoading(true)
                            try {
                                const response = await usersService.swapCurrency(payload, token)
                                toast.success(response?.message)
                                setOpen(false)
                                dispatch(fetchWallet())
                            } catch (error) {
                                const message = getErrorMessage(error)
                                toast.error(message)
                            } finally {
                                setLoading(false)
                            }

                        }

                    }
                    }
                >
                    {({ values, setFieldValue, errors, touched }) => {

                        const walletV = wallet.find(item => item.currency === values.from_wallet);

                        const debouncedAmount = useDebounce(values.from_amount, 500);
                        const debouncedCurrency = useDebounce(values.to_wallet, 500);
                        const debouncedConvertFrom = useDebounce(values.from_wallet, 500);

                        const { convertedData, cLoading, error } = useCurrencyConversion(
                            debouncedAmount,
                            debouncedConvertFrom,
                            debouncedCurrency,
                            token
                        );

                        return (

                            <Form autoComplete='off'>

                                <div className="grid md:grid-cols-2 gap-x-5">

                                    <CustomSelect
                                        formGroupClass='mb-4'
                                        className="py-2 rounded-xl capitalize"
                                        label="From"
                                        name="from_wallet"
                                        onChange={(e) => {
                                            setFieldValue("from_wallet", e.target.value);
                                            setFieldValue("from_amount", ''); 
                                        }}>
                                        <option value="" disabled selected>Select currency</option>
                                        {wallet && wallet?.map((item, index) => (
                                            <option key={index} value={item?.currency} className='uppercase'> {item?.currency} </option>
                                        ))}
                                    </CustomSelect>

                                    <CustomSelect
                                        formGroupClass='mb-4'
                                        className="py-2 rounded-xl capitalize"
                                        label="To"
                                        name="to_wallet">
                                        <option value="" disabled selected>Select currency</option>
                                        {wallet && wallet?.map((item, index) => (
                                            <option key={index} value={item?.currency} className='uppercase'> {item?.currency} </option>
                                        ))}
                                    </CustomSelect>

                                </div>

                                <CustomInput formGroupClass="mb-3" className='py-2 rounded-[8px] text-blue font-medium' label="Amount" name="from_amount" type="text" />

                                <div className="flex items-center gap-2 pt-5 pb-7">
                                    {percentages.map((percentage) => (
                                        <Button
                                            key={percentage}
                                            type="button"
                                            className="w-full !py-1.5 bg-dark !text-[12px] text-white"
                                            onClick={() =>
                                                handlePercentageClick(
                                                    percentage,
                                                    walletV?.amount,
                                                    setFieldValue
                                                )
                                            }
                                        >
                                            {percentage}%
                                        </Button>
                                    ))}
                                </div>

                                <div className="flex sm:items-center justify-between flex-wrap flex-col sm:flex-row">

                                    {walletV && (
                                        <div className="flex justify-end text-xs mb-3">
                                            Your Balance: {getFormattedCoin(walletV?.currency, walletV?.amount)}
                                            <span className="uppercase pl-1"> {walletV?.currency} </span>
                                        </div>
                                    )}

                                    <CurrencyConversionStatus
                                        cLoading={cLoading}
                                        error={error}
                                        convertedData={convertedData}
                                    />

                                </div>

                                <div className="flex items-center gap-x-5 justify-end mt-5">

                                    <Button onClick={closeDialog} type="button" className="btn-outline w-full">
                                        Cancel
                                    </Button>

                                    <Button loading={loading} disabled={cLoading || wLoading || loading} type="submit" className="btn-primary w-full">
                                        Continue
                                    </Button>

                                </div>

                            </Form>
                        )
                    }}
                </Formik>

            </div>

        </Dialog>
    )
}

export default SwapModal