import { axios, setCookie } from "@/lib";

const register = async (payload) => {
    const response = await axios.post("/auth/register", payload);
    await setCookie("email", payload?.email);
    return response.data;
};

const login = async (payload) => {
    const response = await axios.post("/auth/login", payload);
    return response.data;
};

const verify = async (email, otp) => {
    const response = await axios.get(`/auth/activate/${email}/${otp}`);
    return response.data;
};

const resendOtp = async (payload) => {
    const response = await axios.post("/auth/resend", payload);
    return response.data;
};

const forgottenPassword = async (payload) => {
    const response = await axios.post("/auth/reset", payload);
    await setCookie("email", payload?.email);
    return response.data;
};

const verifyResetPassword = async (email, otp) => {
    const response = await axios.get(`/auth/reset/verify/${email}/${otp}`);
    return response.data;
};

const changePassword = async (payload, token) => {
    const response = await axios.post("/auth/reset/password", payload, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};


const authService = {
    register,
    login,
    verify,
    resendOtp,
    forgottenPassword,
    verifyResetPassword,
    changePassword
};

export default authService;