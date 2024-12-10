import { Form, Formik } from 'formik';
import Button from '@/components/ui/buttons/Button';
import DialogContainer from '@/components/ui/modals/Dialog';
import { useState } from 'react';
import TextArea from '@/components/FormElements/TextArea';
import CustomSelect from '@/components/FormElements/CustomSelect';
import * as Yup from 'yup';
import adminService from '@/services/adminService';
import toast from 'react-hot-toast';
import { getErrorMessage } from '@/utils/errorUtils';

export default function ApproveKYC({ open, setOpen, fetchData, user }) {

    function closeModal() {
        setOpen(false)
    }

    const [loading, setLoading] = useState(false)

    const validationSchema = Yup.object().shape({
        status: Yup.string().required('Approval status is required'),
    });

    return (
        <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="medium" >

            <div className="flex flex-col justify-start p-8">
                <div className="space-y-1 mb-4">
                    <h2 className="font-semibold text-sm sm:text-lg">Aprrove User KYC</h2>
                </div>

                <Formik
                    initialValues={{
                        user_id: user?.id || '',
                        status: false,
                        reason: ''
                    }}
                    validationSchema={validationSchema}
                    onSubmit={async (values, actions) => {

                        const confirmAction = window.confirm("Are you sure you want to proceed with the kyc approval?");

                        if (!confirmAction) {
                            return;
                        }
                        
                        setLoading(true)

                        if (!values.reason) {
                            delete values.reason; 
                        }

                        try {
                            const response = await adminService.aprpoveKYC(values)
                            toast.success(response?.message)
                            await fetchData()
                            setOpen(false)
                        } catch (error) {
                            const message = getErrorMessage(error)
                            toast.error(message)
                        } finally {
                            setLoading(false)
                        }


                    }
                    }
                >
                    {({ values, setFieldValue, errors, touched }) => {
                        return (

                            <Form autoComplete='off'>

                                <CustomSelect
                                    className='py-0 h-[45px] rounded-[8px] text-blue font-medium bg-[#F4F6FB]'
                                    name="status"
                                    label="Approval Status*">
                                    <option value="true">True</option>
                                    <option value="false">False</option>
                                </CustomSelect>

                                    <TextArea
                                        label="Reason"
                                        placeholder="Type your reason..."
                                        name="reason"
                                        className="h-32 rounded-[8px] text-blue font-medium bg-[#F4F6FB]"
                                    />

                                <div className="flex items-center gap-x-5 justify-end mt-5">

                                    <Button onClick={closeModal} type="button" className="btn-outline w-full">
                                        Close
                                    </Button>

                                    <Button loading={loading} disabled={loading} type="submit" className="btn-primary w-full">
                                        Continue
                                    </Button>

                                </div>

                            </Form>
                        )
                    }}
                </Formik>

            </div>

        </DialogContainer>
    )
}