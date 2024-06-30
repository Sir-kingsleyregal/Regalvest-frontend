'use server'
import { authOptions, axios } from "@/lib";
import { getServerSession } from "next-auth";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";

export default async function authFetch(url, method = "GET", body) {
  const session = await getServerSession(authOptions);

  try {
    const config = {
      method: method,
      headers: {
        Authorization: `Bearer ${session?.user?.accessToken}`,
        "Content-Type": "application/json",
      },
      data: body,
    };

    const response = await axios(url, config); // Assuming axiosInstance handles URL correctly

    return response.data;
  } catch (error) {
    if (error.response) {
      const { status, data } = error.response;

      if (status === 401 && data.message === "Session ended") {
        await signOut({ redirect: false });
        redirect("/login");
      }
      throw new Error(`Error fetching data: ${status} - ${error.message} from ${url}`);
    } else {
      throw new Error(`Error fetching data: ${error.message} from ${url}`);
    }
  }
}
