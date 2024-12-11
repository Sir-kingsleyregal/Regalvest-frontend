import { XMarkIcon } from '@heroicons/react/24/outline'

import { Form, Formik } from 'formik';
import * as Yup from 'yup';
import CustomInput from '@/components/FormElements/CustomInput';
import TextArea from '@/components/FormElements/TextArea';
import toast from 'react-hot-toast';
import DialogContainer from '@/components/ui/modals/Dialog';
import { useState } from 'react';
import Spinner from '@/components/loader/Spinner';
import adminService from '@/services/adminService';
import { getErrorMessage } from '@/utils/errorUtils';
import { uploadFiles } from '@/lib';
import CustomFileInput from '@/components/FormElements/CustomFileInput';
import { getSession } from 'next-auth/react';
import { selectFiatCurrency } from '@/redux/features/generalSlice';
import { useDispatch, useSelector } from 'react-redux';
import CustomSelect from '@/components/FormElements/CustomSelect';
import { fetchInPlan } from '@/redux/features/investmentSlice';

export default function UpdateInvestmentPackage({ open, setOpen, fetchData, data }) {

    const dispatch = useDispatch()
    const fiat_wallet = useSelector(selectFiatCurrency)
    const { categories } = useSelector((state) => state.investment);

    function closeModal() {
        setOpen(false)
    }

    const [loading, setLoading] = useState(false)

    const investmentSchema = Yup.object().shape({
        name: Yup.string()
            .required('Name is required'),
        description: Yup.string()
            .required('Description is required'),
        investment_category_id: Yup.string()
            .required('Investment category is required'),
        roi: Yup.number()
            .typeError('ROI must be a number')
            .required('ROI is required'),
        duration: Yup.string()
            .required('Duration is required'),
        currency: Yup.string()
            .required('Currency is required'),

        // Optional fields
        unit_price: Yup.number()
            .typeError('Unit price must be a number')
            .nullable(true),
        min_price: Yup.number()
            .typeError('Minimum price must be a number')
            .nullable(true),
        max_price: Yup.number()
            .typeError('Maximum price must be a number')
            .nullable(true),
        availability_status: Yup.string()
            .nullable(true),
        payout_type: Yup.string()
            .nullable(true),
        investment_type: Yup.string()
            .nullable(true),
    });

    return (
        <>
            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="large" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">Update Invesment Package</h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={{
                        id: data?.id ||'',
                        name: data?.name ||'',
                        description: data?.desc ||'',
                        investment_category_id: data?.investment_category_id ||'',
                        roi: data?.roi ||'',
                        duration: data?.duration ||'',
                        unit_price: data?.unit_price ||'',
                        min_price: data?.min_price ||'',
                        max_price: data?.max_price ||'',
                        availability_status: data?.availability_status ||'',
                        payout_type: data?.payout_type ||'',
                        investment_type: data?.investment_type ||'',
                        currency: data?.currency ||'',
                        file: null,
                    }}
                    validationSchema={investmentSchema}
                    onSubmit={async (values, actions) => {

                        setLoading(true)
                        const session = await getSession();

                        try {

                            let cleanImageUrl = null;

                            if (values.file) {
                                cleanImageUrl = await uploadFiles(values.file, session.user.accessToken);
                            }

                            const { file, ...filteredValues } = values;

                            const cleanedData = Object.fromEntries(
                                Object.entries(filteredValues).filter(
                                    ([_, value]) => value !== null && value !== undefined && value !== ''
                                )
                            );

                            const data = {
                                ...cleanedData,
                                ...(cleanImageUrl && { photo_url: cleanImageUrl[0] })
                            };

                            const response = await adminService.updateInvesmentPackage(data);

                            toast.success(response.message, { duration: 4000 })
                            dispatch(fetchInPlan())

                            setOpen(false)
                            await fetchData()

                        } catch (error) {

                            const message = getErrorMessage(error)

                            toast.error(message,);

                        } finally {
                            setLoading(false);
                        }

                    }}>
                    {({ values, setFieldValue, errors, touched }) => {
                        return (
                            <Form autoComplete='off'>

                                <div class=" px-5 md:px-8 py-5">

                                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-x-4">

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Name *"
                                            name="name"
                                            type="text"
                                            placeholder="Name"
                                        />

                                        <div className="mb-3">
                                            <CustomFileInput
                                                label="Image *"
                                                name="file"
                                                accept=".png, .jpg, .jpeg"
                                                setFieldValue={setFieldValue}
                                                className="py-1.5 rounded-[8px] text-blue font-medium bg-[#F4F6FB]"
                                            />
                                        </div>

                                        <CustomSelect
                                            formGroupClass=''
                                            className="py-2 rounded-xl"
                                            label="Select Currency *"
                                            name="currency">
                                            <option value="" disabled selected>Select currency</option>
                                            {fiat_wallet && fiat_wallet?.map((item, index) => (
                                                <option key={index} value={item?.symbol} className='uppercase'> {item?.symbol} </option>
                                            ))}
                                        </CustomSelect>

                                        <CustomSelect
                                            formGroupClass=''
                                            className="py-2 rounded-xl"
                                            label="Select Category *"
                                            name="investment_category_id">
                                            <option value="" disabled selected>Select currency</option>
                                            {categories && categories?.map((item, index) => (
                                                <option key={index} value={item?.id} className='capitalize'> {item?.name} </option>
                                            ))}
                                        </CustomSelect>

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="ROI *"
                                            name="roi"
                                            type="number"
                                            placeholder="roi *"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Duration (weeks) *"
                                            name="duration"
                                            type="number"
                                            placeholder="duration"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Unit Price"
                                            name="unit_price"
                                            type="text"
                                            placeholder="unit price"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Min Price"
                                            name="min_price"
                                            type="text"
                                            placeholder="min price"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Max Price"
                                            name="max_price"
                                            type="text"
                                            placeholder="max price"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Payout Type"
                                            name="payout_type"
                                            type="text"
                                            placeholder="Payout Type"
                                        />

                                        <CustomInput
                                            className="py-2 rounded-lg bg-[#F4F6FB]"
                                            label="Investment Type"
                                            name="investment_type"
                                            type="text"
                                            placeholder="Investment Type"
                                        />

                                        <CustomSelect
                                            formGroupClass=''
                                            className="py-2 rounded-xl"
                                            label="Select Status *"
                                            name="availability_status">
                                            <option value="" disabled selected>Select status</option>
                                            <option value="Available">Available</option>
                                            <option value="Sold out">Sold out</option>
                                        </CustomSelect>

                                    </div>

                                    <TextArea className="py-2 rounded-lg bg-[#F4F6FB] h-32" name="description" label="Description" />

                                </div>

                                <div className="bg-white shadow-2xl shadow-black px-5 md:px-8 py-5">

                                    <div className="flex items-center gap-x-4 justify-end">

                                        <button
                                            type="submit"
                                            className="btn px-3 btn-primary text-white rounded-lg text-xs font-medium gap-x-1.5 tracking-tight flex items-center py-2">
                                            {loading && <Spinner size={15} />} Save
                                        </button>

                                    </div>

                                </div>

                            </Form>
                        )
                    }}
                </Formik>

            </DialogContainer>
        </>
    )
}