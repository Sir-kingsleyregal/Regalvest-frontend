import CustomInput from '@/components/FormElements/CustomInput';
import CardIcon from '@/components/icons/CardIcon';
import Button from '@/components/ui/buttons/Button';
import ButtonOne from '@/components/ui/buttons/ButtonOne';
import Dialog from '@/components/ui/modals/Dialog';
import { DebitCardSchema } from '@/utils/schema';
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
                        year: '',
                        month: '',
                        cvc: '',
                    }}
                    validationSchema={DebitCardSchema}
                    onSubmit={(values, actions) => {

                    }}
                >
                    {({ values, setFieldValue, errors, touched }) => (

                        <Form autoComplete='off'>

                            <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' label="Name on Card" name="name" type="text" />

                            <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' label="Card Number" name="number" type="text" />

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                                <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' name="year" label="Expiration Year" placeholder="YYYY" />

                                <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' name="month" label="Expiration Month" placeholder="MM" />

                                <CustomInput formGroupClass="mb-2" className='py-2 rounded-[8px] text-blue font-medium' name="cvc" label="CVC" placeholder="455" />

                            </div>


                            <div className="flex items-center gap-x-5 justify-end mt-4">

                                <Button onClick={closeDialog} type="button" className="btn-outline w-full">
                                    Cancel
                                </Button>

                                <Button type="submit" className="btn-primary w-full">
                                    Save
                                </Button>

                            </div>

                        </Form>
                    )}
                </Formik>

            </div>

        </Dialog>
    )
}

export default AddCardModal