'use client'

import React, { useEffect, useState } from 'react'
import { Form, Formik } from "formik";
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import Button from '@/components/ui/buttons/Button';
import EditIcon from '@/components/icons/EditIcon';
import { getErrorMessage } from '@/utils/errorUtils';
import toast from 'react-hot-toast';
import Spinner from '@/components/loader/Spinner';
import Select from 'react-select';
import usersService from '@/services/usersService';
import { useDebounce } from '@/utils/useDebounce';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBankDetails, selectbank } from '@/redux/features/bankSlice';

const BankDetails = ({ banksList, token }) => {

    const validationSchema = Yup.object().shape({
        acct_number: Yup.string()
            .required('Account number is required')
            .matches(/^[0-9]+$/, 'Account number must be digits only')
            .min(10, 'Account number must be at least 10 digits'),
        acct_name: Yup.string().required('Account name is required'),
    });

    const [loading, setLoading] = useState(false)
    const [accountNameLoading, setAccountNameLoading] = useState(false);
    const [error, setError] = useState(null)

    const bankDetails = useSelector(selectbank);

    const dispatch = useDispatch()

    return (
        <div className='w-full'>

            <Formik
                initialValues={{
                    acct_number: bankDetails?.acct_number || '',
                    bank_details: null,
                    acct_name: bankDetails?.acct_name || '',
                }}
                enableReinitialize
                validationSchema={validationSchema}
                onSubmit={async (values, actions) => {

                    setLoading(true)

                    const payload = {
                        acct_number: values.acct_number,
                        acct_name: values.acct_name,
                        bank_code: values.bank_details?.value,
                        bank_name: values.bank_details?.label,
                    }
                    
                    try {

                        const response = await usersService.addBankAccount(payload);
                        toast.success(response?.message)
                        dispatch(fetchBankDetails());

                    } catch (error) {

                        const message = getErrorMessage(error);
                        toast.error(message);

                    } finally {
                        setLoading(false);
                    }

                }}>

                {({ values, setFieldValue, errors, touched }) => {

                    const accountNumber = useDebounce(values.acct_number, 500);

                    useEffect(() => {
                        const verifyAccountNumber = async () => {
                            if (accountNumber.length === 10 && values.bank_details?.value) {
                                setError(null);
                                setAccountNameLoading(true);
                                try {

                                    const response = await usersService.verifyAccountNumber(
                                        accountNumber,
                                        values.bank_details.value,);

                                    setFieldValue('acct_name', response.data.account_name);

                                } catch (error) {
                                    const message = getErrorMessage(error)
                                    setError(message);
                                    setFieldValue('acct_name', '');
                                } finally {
                                    setAccountNameLoading(false);
                                }
                            }
                        };

                        verifyAccountNumber();
                    }, [accountNumber, values.bank_details, setFieldValue, token]);

                    useEffect(() => {
                        
                        if (bankDetails?.bank_code && banksList.length > 0) {
                            const selectedBank = banksList.find(bank => bank.value == bankDetails.bank_code);
            
                            if (selectedBank) {
                                setFieldValue('bank_details', selectedBank); 
                            }
                        }

                    }, [bankDetails?.bank_code, banksList, setFieldValue]);

                    return (

                        <Form autoComplete='off'>

                            <div className="border border-gray-300 bg-[#FBFBFB] p-3 md:p-5 rounded-lg mb-5">

                                <h1 className='text-blue font-semibold mb-3'>Bank Accounts </h1>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Account Number*" name="acct_number" type="text" />

                                    <div className="form-group mb-5">
                                        <label className="form-label">Bank*</label>
                                        <Select
                                            options={banksList}
                                            value={values.bank_details}
                                            onChange={(selectedOption) => {
                                                setFieldValue('bank_details', selectedOption);
                                            }}
                                            required
                                            className="form-control py-0.5 bg-[#F4F6FB] rounded-lg -mt-1.5"
                                            classNamePrefix="react-select"
                                            placeholder="Select a bank"
                                            isSearchable />
                                    </div>

                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-1 gap-x-4">

                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium bg-[#F4F6FB]' label="Account Name" name="acct_name" type="text" disabled />

                                    {accountNameLoading && <p className="text-xs text-success -mt-2"> Getting account details ...... </p>}

                                    {error && <p className="text-xs text-red-600 -mt-2"> {error} </p>}

                                </div>

                                <Button disabled={loading} type='submit' className='btn-blue mt-5'>
                                    {loading ? (
                                        <Spinner className='w-4 h-4' />
                                    ) : (
                                        <EditIcon className='w-4 h-4' />
                                    )}
                                    <span>Update</span>
                                </Button>

                            </div>

                        </Form>

                    )
                }}
            </Formik>

        </div >
    )
}

export default BankDetails