import { getSession } from "next-auth/react";
import axios from "axios";

export default async function authFetch(url, method = "GET", body) {
  
  const session = await getSession();

  try {
    const response = await axios({
      url: `${process.env.NEXT_PUBLIC_API_BASE_URL}${url}`,
      method,
      headers: {
        Authorization: `Bearer ${session.user.accessToken}`,
        Accept: "application/json",
      },
      data: body,
    });

    return response.data;
  } catch (error) {
    return Promise.reject(error.response?.data);
  }
}
