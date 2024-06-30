"use server";

import { cookies } from "next/headers";

export async function setCookie(cookieName, cookieValue, options) {
    cookies().set(cookieName, cookieValue, options);
}

export async function getCookie(cookieName) {
    const cookie = cookies().get(cookieName);
    return cookie?.value;
}

export async function destroyCookie(cookieName) {
    cookies().delete(cookieName);
}
