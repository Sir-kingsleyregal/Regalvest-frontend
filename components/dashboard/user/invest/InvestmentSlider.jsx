import CustomSelect from '@/components/FormElements/CustomSelect'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import Slider from '@/components/ui/modals/Slider'
import { Form, Formik } from 'formik'
import React, { useRef, useState } from 'react'
import InvestmentModal from './InvestmentModal'
import { investmentSchema } from '@/utils/schema'
import InvestmentFaq from './InvestmentFaq'

const InvestmentSlider = ({ open, setOpen, data }) => {

    const formikRef = useRef()
    const [loading, setLoading] = useState(false)

    const closeDialog = () => {
        setOpen(false)
    }

    const { name, desc, } = data

    // MODAL FUNCTIONS
    const [modalOpen, setModalOpen] = useState(false)

    // FAQ MODAL
    const [ faqOpen, setFaqOpen ] = useState(false)

    return (
        <>

        <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

            <div className="py-5 px-7 min-h-[720px]">

                <h2 className="font-semibold text-base"> {name} </h2>

                <div className="border p-5 rounded-lg mt-3 space-y-4 mb-6 bg-[#EFF5F5]">

                    <p className='text-xs leading-5 text-[#1BB580]'> {desc} </p>

                </div>

                <Formik
                    innerRef={formikRef}
                    initialValues={{
                        currency: '',
                        slot: '',
                        source: ''
                    }}
                    validationSchema={investmentSchema}
                    onSubmit={(values, actions) => {
                        setLoading(true)
                        setTimeout(() => {
                            setLoading(false)
                            setModalOpen(true)
                            setOpen(false)
                        }, 1000);
                    }}
                >
                    {(props) => (
                        <Form autoComplete='off'>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="In which currency would you like to calculate your wealth?"
                                name="currency">
                                <option value="" disabled selected>Select currency</option>
                                <option value="naira">Naira</option>
                                <option value="usd">Dollar</option>
                            </CustomSelect>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="How many number of slot do you want to purchase?"
                                name="slot">
                                <option value="" disabled selected>Select slot</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                            </CustomSelect>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="Choose a source of funds"
                                name="source">
                                <option value="" disabled selected>Select source</option>
                                <option value="wallet">Wallet</option>
                                <option value="transfer">Bank transfer</option>
                            </CustomSelect>

                        </Form>
                    )}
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

        <InvestmentModal open={modalOpen} setOpen={setModalOpen} data={data} />

        <InvestmentFaq open={faqOpen} setOpen={setFaqOpen} />

        </>
    )
}

export default InvestmentSlider