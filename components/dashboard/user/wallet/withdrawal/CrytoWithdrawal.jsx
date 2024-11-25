import CustomInput from '@/components/FormElements/CustomInput';
import CustomSelect from '@/components/FormElements/CustomSelect';
import TextArea from '@/components/FormElements/TextArea';
import Button from '@/components/ui/buttons/Button';
import { fetchWallet } from '@/redux/features/walletSlice';
import usersService from '@/services/usersService';
import { getErrorMessage } from '@/utils/errorUtils';
import { getFormattedCoin } from '@/utils/formatCoin';
import { CrytoWithdrawalschema } from '@/utils/schema';
import { Form, Formik } from 'formik';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';

const CrytoWithdrawal = ({ token, closeDialog }) => {

    const dispatch = useDispatch()
    const [loading, setLaoding] = useState(false)
    const { wallet, wLoading } = useSelector((state) => state.wallet);
    const cryptoWallets = wallet?.filter((item) => !['ngn', 'usd', 'ghs'].includes(item.currency.toLowerCase()));

    return (
        <>

            <div className="bg-[#f1fcf5] rounded-lg w-full p-3 md:p-5 mb-5">

                <h2 className="text-blue font-semibold mb-3 text-sm">Warning !!!</h2>

                <ol className="text-blue list-inside list-decimal text-xs space-y-2">

                    <li>Please take a moment to verify the details before proceeding with the withdrawal process. Once submitted, funds cannot be recovered if sent to an incorrect address.
                    </li>

                    <li>Ensure currency of wallet matches receiver's currency. e.g btc to btc</li>

                </ol>

            </div>

            <Formik
                initialValues={{
                    wallet_id: '',
                    receiver_address: '',
                    amount: null,
                    narration: null
                }}
                validationSchema={CrytoWithdrawalschema}
                onSubmit={async (values, actions) => {

                    const confirmAction = window.confirm("Are you sure you want to proceed with the withdrawal?");

                    if (!confirmAction) {
                        return;
                    }

                    setLaoding(true)

                    try {
                        const response = await usersService.withdrawalCypto(values, token)
                        toast.success(response?.message)
                        dispatch(fetchWallet())
                        setOpen(false)
                    } catch (error) {
                        const message = getErrorMessage(error)
                        toast.error(message)
                    } finally {
                        setLaoding(false)
                    }

                }}>
                {({ values, setFieldValue, errors, touched }) => {

                    const walletV = wallet.find(item => item.id === values.wallet_id);

                    return (

                        <Form autoComplete='off'>

                            <div className="mb-2">
                                <CustomSelect
                                    className="py-2 rounded-xl capitalize"
                                    label="Select Wallet"
                                    name="wallet_id">
                                    <option value="" disabled selected>Select wallet</option>
                                    {cryptoWallets && cryptoWallets?.map((item, index) => (
                                        <option key={index} value={item?.id} className='uppercase'> {item?.currency} </option>
                                    ))}
                                </CustomSelect>
                                {walletV && (
                                    <div className="flex justify-end text-xs">
                                        Your Balance: {getFormattedCoin(walletV?.currency, walletV?.amount)}
                                        <span className="uppercase pl-1"> { walletV?.currency } </span>
                                    </div>
                                )}
                            </div>

                            <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' label="Receiver Address" name="receiver_address" type="text" />

                            <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' label="Amount" name="amount" type="text" />

                            <TextArea label='Narration' name='narration' className='py-2 h-24 rounded-[8px] text-blue font-medium' />

                            <div className="flex items-center gap-x-5 justify-end mt-10">

                                <Button onClick={closeDialog} type="button" className="btn-outline w-full">
                                    Cancel
                                </Button>

                                <Button loading={loading} disabled={loading || wLoading} type="submit" className="btn-primary w-full">
                                    Continue
                                </Button>

                            </div>

                        </Form>
                    )
                }}
            </Formik>

        </>
    )
}

export default CrytoWithdrawal