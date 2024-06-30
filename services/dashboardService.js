import { axios } from "@/lib";

const updatePassword = async (payload, token) => {
    const response = await axios.post("/profile/update/password", payload,{
        headers: { Authorization: `Bearer ${token}` }
    });
    return response.data;
};

const dashboardService = {
    updatePassword
};

export default dashboardService;