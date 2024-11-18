import CustomCheckbox from '@/components/FormElements/CustomCheckbox'
import CustomInput from '@/components/FormElements/CustomInput'
import CustomSelect from '@/components/FormElements/CustomSelect'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import Slider from '@/components/ui/modals/Slider'
import { EachElement } from '@/utils/Each'
import { savingsSchema } from '@/utils/schema'
import { Form, Formik } from 'formik'
import React, { useEffect, useRef, useState } from 'react'
import SavingsModal from './SavingsModal'
import CustomCurrencyInput from '@/components/FormElements/CustomCurrencyInput'
import { useSelector } from 'react-redux'
import usersService from '@/services/usersService'
import { useDebounce } from '@/utils/useDebounce'
import { getErrorMessage } from '@/utils/errorUtils'
import toast from 'react-hot-toast'
import { getFormattedCoin } from '@/utils/formatCoin'

const SavingsSideBar = ({ open, setOpen, data, token }) => {

    const { wallet, wLoading } = useSelector((state) => state.wallet);

    const formikRef = useRef(null);
    const [loading, setLoading] = useState(false)

    const closeDialog = () => {
        setOpen(false)
    }

    let color
    const bg = data?.bg

    if (bg === '#FFD7F1') {
        color = '#DE4897';
    } else if (bg === '#F1EDFE') {
        color = '#8E48EF'
    } else if (bg === '#EFF5F5') {
        color = '#1BB580'
    } else if (bg === '#E8F6FF') {
        color = '#2193F1'
    } else if (bg === '#42BD53') {
        color = '#FFFFFF'
    }

    // MODAL FUNCTIONS
    // const [modalOpen, setModalOpen] = useState(false)

    return (
        <>

            <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

                <div className="py-5 px-7">

                    <h2 className="font-semibold sm:text-lg capitalize"> {data.name} </h2>

                    <div className="border p-5 rounded-lg mt-3 space-y-4 mb-6" style={{ backgroundColor: bg }}>

                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle opacity="0.4" cx="11.9987" cy="12" r="11.6667" fill={color} />
                            <path d="M13.1654 6.16667C13.1654 6.811 12.643 7.33333 11.9987 7.33333C11.3544 7.33333 10.832 6.811 10.832 6.16667C10.832 5.52233 11.3544 5 11.9987 5C12.643 5 13.1654 5.52233 13.1654 6.16667Z" fill={color} />
                            <path fillRule="evenodd" clipRule="evenodd" d="M9.95703 9.66663C9.95703 9.18338 10.3488 8.79163 10.832 8.79163H11.9987C12.4819 8.79163 12.8737 9.18338 12.8737 9.66663V17.8333C12.8737 18.3165 12.4819 18.7083 11.9987 18.7083C11.5154 18.7083 11.1237 18.3165 11.1237 17.8333V10.5416H10.832C10.3488 10.5416 9.95703 10.1499 9.95703 9.66663Z" fill={color} />
                        </svg>

                        <p className={`text-xs 2xl:text-sm leading-5 `} style={{ color: color }} > {data.description} </p>

                    </div>

                    {/* form data */}
                    <Formik
                        innerRef={formikRef}
                        initialValues={{
                            package_id: data?.id || '',
                            wallet_id: '',
                            amount: '',
                            name: '',
                            currency: data?.currency || '',
                            end_date: '',
                            convert_to: '',
                        }}
                        validationSchema={savingsSchema}
                        onSubmit={async (values, actions) => {
                            setLoading(true)
                            try {
                                const { convert_to, ...payload } = values;
                                const response = await usersService.createSavings(payload, token)
                                toast.success(response?.message)
                                setOpen(false)
                            } catch (error) {
                                const message = getErrorMessage(error)
                                toast.error(message)
                            } finally {
                                setLoading(false)
                            }

                        }} >
                        {({ values, setFieldValue }) => {

                            const [convertedData, setConvertedData] = useState(null);
                            const [cLoading, setCLoading] = useState(false);
                            const [error, setError] = useState(null);

                            const debouncedAmount = useDebounce(values.amount, 500);
                            const debouncedCurrency = useDebounce(values.currency, 500);
                            const debouncedConvertTo = useDebounce(values.convert_to, 500);

                            useEffect(() => {
                                if (debouncedAmount && debouncedCurrency && debouncedConvertTo) {
                                    const fetchConversion = async () => {
                                        setCLoading(true);
                                        setError(null);
                                        try {
                                            const response = await usersService.getCurrencyConversion(
                                                debouncedAmount,
                                                debouncedCurrency,
                                                debouncedConvertTo,
                                                token
                                            );
                                            setConvertedData(response?.data?.data);
                                        } catch (error) {
                                            setError("Failed to fetch conversion data. Please try again.");
                                            console.error("Currency conversion failed:", error);
                                        } finally {
                                            setCLoading(false);
                                        }
                                    };
                                    fetchConversion();
                                }
                            }, [debouncedAmount, debouncedCurrency, debouncedConvertTo]);

                            return (

                                <Form autoComplete='off'>

                                    <CustomSelect
                                        formGroupClass='mb-2'
                                        className="py-2 rounded-xl"
                                        label="In which currency would you like to calculate your wealth?"
                                        name="convert_to">
                                        <option value="" disabled selected>Select currency</option>
                                        {wallet && wallet?.map((item, index) => (
                                            <option key={index} value={item?.currency} className='uppercase'> {item?.currency} </option>
                                        ))}
                                    </CustomSelect>

                                    <div className="relative">

                                        <CustomCurrencyInput
                                            formGroupClass='mb-2'
                                            className="rounded-xl"
                                            label="What’s your overall target amount for this plan?"
                                            name="amount"
                                            currencyType={data?.currency}
                                            type="text" />

                                        <div className="mb-3 flex items-center gap-1 justify-end">
                                            {cLoading ? (
                                                <p className="text-xs">Getting currency conversion data...</p>
                                            ) : error ? (
                                                <p className="text-xs text-red-500">{error}</p>
                                            ) : (
                                                convertedData && (
                                                    <div className="flex items-center">
                                                        <span className="justify-end w-auto gap-x-1.5 py-1.5 px-3 rounded-full text-[12px] font-medium bg-[#F2F4F7] text-[#344054]">
                                                            {getFormattedCoin(
                                                                convertedData?.to_currency,
                                                                convertedData?.to_amount || 0
                                                            )}
                                                        </span>
                                                        <p className="text-xs uppercase">{convertedData?.to_currency}</p>
                                                    </div>
                                                )
                                            )}
                                        </div>

                                    </div>

                                    <CustomInput
                                        formGroupClass='mb-2'
                                        className="py-2 rounded-xl"
                                        label="What name will you like to call this plan?"
                                        name="name"
                                        type="text"
                                        placeholder="Please Enter" />

                                    <CustomSelect
                                        formGroupClass='mb-2'
                                        className="py-2 rounded-xl"
                                        label="Choose a source of funds"
                                        name="wallet_id">
                                        <option value="" disabled selected>Select fund source</option>
                                        {wallet && wallet?.map((item, index) => (
                                            <option key={index} value={item?.id} className='uppercase'> {item?.currency} </option>
                                        ))}
                                    </CustomSelect>

                                    <CustomInput
                                        fformGroupClass='mb-2'
                                        className="py-2 rounded-xl"
                                        label="Set payback date"
                                        name="end_date"
                                        type="date"
                                        placeholder="Please Enter Date"
                                    />

                                    {/* <CustomCheckbox className="text-primary"
                                    label="Autosave"
                                    name="autosave" /> */}

                                </Form>

                            )

                        }}
                    </Formik>

                </div>

                <div className="border-t border py-5">

                    <div className="px-7">

                        <ButtonOne type='submit' onClick={() => { formikRef.current.submitForm() }} className='btn-primary' iconColor='text-primary' loading={loading}>
                            Proceed
                        </ButtonOne>

                    </div>

                </div>

            </Slider>

            {/* <SavingsModal open={modalOpen} setOpen={setModalOpen} data={data} /> */}

        </>
    )
}

export default SavingsSideBar