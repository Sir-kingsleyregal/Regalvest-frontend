import { axios } from "@/lib";

const updatePassword = async (payload, token) => {
    const response = await axios.post("/profile/update/password", payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const updateProfile = async (payload, token) => {
    const response = await axios.post("profile/update/settings", payload, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const getUploadLink = async (payload, token) => {
    const response = await axios.get(`/upload/${payload}`, {
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const uploadFile = async (payload) => {
    const response = await fetch(payload.url, {
        method: 'PUT',
        body: payload.formData,
    });
    return response
};

const dashboardService = {
    updatePassword,
    updateProfile,

    // UPLOAD
    getUploadLink,
    uploadFile
};

export default dashboardService;