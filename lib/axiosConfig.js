import axios from "axios";

export default axios.create({
    baseURL: 'https://regalvest.azurewebsites.net/api/v1',
    headers: {
        Accept: "application/json",
        "Access-Control-Allow-Origin": "*",
        "Content-Type": "application/json",
    }
})