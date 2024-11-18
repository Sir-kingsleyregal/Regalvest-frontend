import toast from "react-hot-toast";

export const handleWalletError = (error) => {

    let errorMessage

    if (error.response) {
        const { status, data } = error.response;

        if (status === 401) {
            if (data && data.message && data.message.includes('Unapproved KYC')) {
                errorMessage = 'Your KYC is awaiting approval. Please try again later.';
                // toast.error(errorMessage, { duration: 5000 });
            } else {
                errorMessage = 'Unauthorized access. Please log in again.';
                // toast.error(errorMessage, { duration: 5000 });
            }
        } else {
            errorMessage = 'Error fetching wallet. Try again later.';
            // toast.error(errorMessage, { duration: 5000 });
        }

    } else {
        errorMessage = 'Network error. Please try again later.';
        // toast.error(errorMessage, { duration: 5000 });
    }

    return errorMessage;
};
