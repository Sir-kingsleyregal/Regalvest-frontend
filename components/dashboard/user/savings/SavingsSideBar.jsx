import CustomCheckbox from '@/components/FormElements/CustomCheckbox'
import CustomInput from '@/components/FormElements/CustomInput'
import CustomSelect from '@/components/FormElements/CustomSelect'
import ButtonOne from '@/components/ui/buttons/ButtonOne'
import Slider from '@/components/ui/modals/Slider'
import { EachElement } from '@/utils/Each'
import generateDateRange from '@/utils/dateRangeUtils'
import { savingsSchema } from '@/utils/schema'
import { Form, Formik } from 'formik'
import React, { useRef, useState } from 'react'
import date from '@/jsons/date'
import SavingsModal from './SavingsModal'

const SavingsSideBar = ({ open, setOpen, data }) => {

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

    // GET DATE RANGES
    const startRange = generateDateRange(0, 30);
    const endRange = generateDateRange(31, 500);

    // MODAL FUNCTIONS
    const [ modalOpen, setModalOpen ] = useState(false)

    return (
        <>

        <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

            <div className="py-5 px-7">

                <h2 className="font-semibold sm:text-lg"> {data.title} </h2>

                <div className="border p-5 rounded-lg mt-3 space-y-4 mb-6" style={{ backgroundColor: bg }}>

                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle opacity="0.4" cx="11.9987" cy="12" r="11.6667" fill={color} />
                        <path d="M13.1654 6.16667C13.1654 6.811 12.643 7.33333 11.9987 7.33333C11.3544 7.33333 10.832 6.811 10.832 6.16667C10.832 5.52233 11.3544 5 11.9987 5C12.643 5 13.1654 5.52233 13.1654 6.16667Z" fill={color} />
                        <path fillRule="evenodd" clipRule="evenodd" d="M9.95703 9.66663C9.95703 9.18338 10.3488 8.79163 10.832 8.79163H11.9987C12.4819 8.79163 12.8737 9.18338 12.8737 9.66663V17.8333C12.8737 18.3165 12.4819 18.7083 11.9987 18.7083C11.5154 18.7083 11.1237 18.3165 11.1237 17.8333V10.5416H10.832C10.3488 10.5416 9.95703 10.1499 9.95703 9.66663Z" fill={color} />
                    </svg>

                    <p className={`text-xs 2xl:text-sm leading-5 `} style={{ color: color }} > {data.desc} </p>

                </div>

                {/* form data */}
                <Formik
                    innerRef={formikRef}
                    initialValues={{
                        currency: '',
                        amount: '',
                        name: '',
                        source: '',
                        start: '',
                        payback: '',
                        time: '',
                        autosave: false,
                    }}
                    validationSchema={savingsSchema}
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

                            <CustomInput
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="What’s your overall target amount for this plan?"
                                name="amount"
                                type="text"
                                placeholder="NGN 330000"
                            />

                            <CustomInput
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="What name will you like to call this plan?"
                                name="name"
                                type="text"
                                placeholder="Please Enter"
                            />

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="Choose a source of funds"
                                name="source">
                                <option value="" disabled selected>Select fund source</option>
                                <option value="wallet">Wallet</option>
                            </CustomSelect>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="Set start date"
                                name="start">
                                <option value="" disabled selected>Select a start date</option>
                                <EachElement of={startRange} render={(item, index) => (
                                    <option value={item.value}> {item.label} </option>
                                )} />
                            </CustomSelect>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="Set payback date"
                                name="payback">
                                <option value="" disabled selected>Select payback date</option>
                                <EachElement of={endRange} render={(item, index) => (
                                    <option value={item.value}> {item.label} </option>
                                )} />
                            </CustomSelect>

                            <CustomSelect
                                formGroupClass='mb-2'
                                className="py-2 rounded-xl"
                                label="Select a time"
                                name="time">
                                <option value="" disabled selected>Select Preferred time</option>
                                <EachElement of={date} render={(item, index) => (
                                    <option value={item}> {item} </option>
                                )} />
                            </CustomSelect>

                            <CustomCheckbox className="text-primary"
                                label="Autosave"
                                name="autosave" />

                        </Form>
                    )}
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

        <SavingsModal open={modalOpen} setOpen={setModalOpen} data={data} />

        </>
    )
}

export default SavingsSideBar