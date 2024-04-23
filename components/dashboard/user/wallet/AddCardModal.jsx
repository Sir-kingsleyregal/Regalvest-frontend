import CustomInput from '@/components/FormElements/CustomInput';
import CardIcon from '@/components/icons/CardIcon';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import Dialog from '@/components/ui/modals/Dialog';
import { Form, Formik } from 'formik';
import Image from 'next/image';
import React from 'react'

const AddCardModal = ({ open, setOpen }) => {

    const closeDialog = () => {
        setOpen(False)
    }

    return (
        <Dialog open={open} onClose={closeDialog} backdropClick={false} size="medium" >

            <div className="flex flex-col justify-start">

                <div className="bg-[#f4edfc7c] p-2 h-16 w-16 rounded-full flex items-center justify-center mb-5">
                    <div className="bg-[#f2e8ff] p-1.5 h-12 w-12 rounded-full flex items-center justify-center">
                        <CardIcon color='#7F56D9' />
                    </div>
                </div>

                <div className="space-y-1 mb-4">
                    <h2 className="font-semibold text-sm sm:text-lg">Update payment method</h2>
                    <p className="text-xs sm:text-sm text-[#667085]">Update your card details.</p>
                </div>

                <Formik
                    initialValues={{
                        name: '',
                        number: '',
                        phone: '',
                        year: '',
                        month: '',
                        cvc: '',
                    }}
                    // validationSchema={DebitCardSchema}
                    onSubmit={(values, actions) => {

                    }}
                >
                    {({ values, setFieldValue, errors, touched }) => (

                        <Form autoComplete='off'>

                            <div className="flex items-center gap-5">

                                <div className="flex-1 w-[65%]">
                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium' label="Name on Card" name="name" type="text" />
                                </div>

                                <div className="w-[35%]">
                                    <CustomInput className='py-2 rounded-[8px] text-blue font-medium' label="Name on Card" name="name" type="text" />
                                </div>

                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium' name="year" label="Expiration Year" placeholder="YYYY" />

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium' name="month" label="Expiration Month" placeholder="MM" />

                                <CustomInput className='py-2 rounded-[8px] text-blue font-medium' name="cvc" label="CVC" placeholder="455" />

                            </div>


                            <div className="flex items-center gap-x-3 justify-end">


                            </div>

                        </Form>
                    )}
                </Formik>

            </div>

        </Dialog>
    )
}

export default AddCardModal