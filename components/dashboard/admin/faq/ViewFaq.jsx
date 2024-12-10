import { XMarkIcon } from '@heroicons/react/24/outline'

import { Form, Formik } from 'formik';
import CustomInput from '@/components/FormElements/CustomInput';
import TextArea from '@/components/FormElements/TextArea';
import DialogContainer from '@/components/ui/modals/Dialog';

export default function ViewFaq({ open, setOpen, faq }) {

    function closeModal() {
        setOpen(false)
    }
    const initialValues = {
        question: faq?.question,
        answer: faq?.answer,
    };

    return (
        <>

            <DialogContainer open={open} onClose={closeModal} backdropClick={true} size="medium" >

                <div className="bg-blue px-5 py-3 flex items-center justify-between">
                    <h2 className="text-white text-xs sm:text-sm font-semibold">FAQ DETAIL </h2>
                    <XMarkIcon onClick={closeModal} className='w-5 h-5 text-white cursor-pointer' />
                </div>

                <Formik
                    initialValues={initialValues}
                    onSubmit={(values, actions) => { }}
                >
                    {(props) => (
                        <Form autoComplete='off'>

                            <div class=" px-5 md:px-8 py-5">

                                <CustomInput
                                    className="py-2 rounded-lg bg-[#F4F6FB]"
                                    label="Question"
                                    name="question"
                                    type="text"
                                    disabled
                                    placeholder="John Bushmil"
                                />

                                <TextArea className="py-2 rounded-lg bg-[#F4F6FB] h-40" name="answer" disabled label="Answer" />

                            </div>

                        </Form>
                    )}
                </Formik>

            </DialogContainer>

        </>
    )
}