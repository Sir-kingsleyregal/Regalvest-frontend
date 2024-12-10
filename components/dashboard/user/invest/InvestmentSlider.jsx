'use client'

import CustomSelect from '@/components/FormElements/CustomSelect'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import Slider from '@/components/ui/modals/Slider'
import { Form, Formik } from 'formik'
import React, { useRef, useState } from 'react'
// import InvestmentModal from './InvestmentModal'
import { investmentSchema } from '@/utils/schema'
import InvestmentFaq from './InvestmentFaq'
import CustomCurrencyInput from '@/components/FormElements/CustomCurrencyInput'
import { useSelector } from 'react-redux'
import usersService from '@/services/usersService'
import toast from 'react-hot-toast'
import { getErrorMessage } from '@/utils/errorUtils'
import { getFormattedCoin } from '@/utils/formatCoin'

const InvestmentSlider = ({ open, setOpen, data }) => {

    const { wallet, wLoading } = useSelector((state) => state.wallet);

    const formikRef = useRef()
    const [loading, setLoading] = useState(false)

    const closeDialog = () => {
        setOpen(false)
    }

    const { name, desc, } = data

    // MODAL FUNCTIONS
    // const [modalOpen, setModalOpen] = useState(false)

    // FAQ MODAL
    const [faqOpen, setFaqOpen] = useState(false)

    return (
        <>

            <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

                <div className="py-5 px-7 min-h-[720px]">

                    <h2 className="font-semibold text-base capitalize"> {name} </h2>

                    <div className="border p-5 rounded-lg mt-3 space-y-4 mb-6 bg-[#EFF5F5]">

                        <p className='text-xs leading-5 text-[#1BB580]'> {desc} </p>

                    </div>

                    <Formik
                        innerRef={formikRef}
                        initialValues={{
                            investment_package_id: data?.id || '',
                            wallet_id: '',
                            unit: '',
                            amount: ''
                        }}
                        validationSchema={investmentSchema}
                        onSubmit={async (values, actions) => {

                            setLoading(true)

                            try {
                                const response = await usersService.createInvestment(values)
                                toast.success(response?.message)
                                setOpen(false)
                            } catch (error) {
                                const message = getErrorMessage(error)
                                toast.error(message)
                            } finally {
                                setLoading(false)
                            }

                        }}>
                         {({ values, setFieldValue, errors, touched }) => {

                            const walletV = wallet.find(item => item.id === values.wallet_id);
                        
                            return (

                                <Form autoComplete='off'>

                                    {/* <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="In which currency would you like to calculate your wealth?"
                                name="currency">
                                <option value="" disabled selected>Select currency</option>
                                <option value="naira">Naira</option>
                                <option value="usd">Dollar</option>
                            </CustomSelect> */}

                                    <div className="mb-4">
                                        <CustomSelect
                                            formGroupClass=''
                                            className="py-2 rounded-xl"
                                            label="Choose a source of funds"
                                            name="wallet_id">
                                            <option value="" disabled selected>Select currency</option>
                                            {wallet && wallet?.map((item, index) => (
                                                <option key={index} value={item?.id} className='uppercase'> {item?.currency} </option>
                                            ))}
                                        </CustomSelect>

                                        {walletV && (
                                            <div className="flex justify-end text-xs">
                                                Your Balance: {getFormattedCoin(walletV?.currency, walletV?.amount)}
                                                <span className="uppercase pl-1"> {walletV?.currency} </span>
                                            </div>
                                        )}
                                    </div>

                                    <CustomCurrencyInput
                                        formGroupClass='mb-3'
                                        className="rounded-xl"
                                        label="Amount to Invest"
                                        name="amount"
                                        currencyType={data?.currency}
                                        type="text" />


                                    <CustomSelect
                                        formGroupClass='mb-3'
                                        className="py-2 rounded-xl"
                                        label="How many number of slot do you want to purchase?"
                                        name="unit">
                                        <option value="" disabled selected>Select slot</option>
                                        {[...Array(10).keys()].map((i) => (
                                            <option key={i + 1} value={i + 1}>
                                                {i + 1}
                                            </option>
                                        ))}
                                    </CustomSelect>

                                </Form>

                            )
                        }}
                    </Formik>

                    <p className="text-xs font-medium tracking-tight mt-5">Need more clarity? <span onClick={() => setFaqOpen(true)} className="text-primary cursor-pointer">Read the FAQs</span></p>

                </div>

                <div className="border-t border py-5">

                    <div className="px-7">

                        <ButtonOne type='submit' onClick={() => { formikRef.current.submitForm() }} className='btn-primary' iconColor='text-primary' loading={loading}>
                            Proceed
                        </ButtonOne>

                    </div>

                </div>

            </Slider>

            {/* <InvestmentModal open={modalOpen} setOpen={setModalOpen} data={data} /> */}

            <InvestmentFaq open={faqOpen} setOpen={setFaqOpen} />

        </>
    )
}

export default InvestmentSlider