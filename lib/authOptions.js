import { getErrorMessage } from "@/utils/errorUtils";
import CredentialsProvider from "next-auth/providers/credentials";
import { destroyCookie } from "./cookies";

const authOptions = {
    secret: process.env.NEXTAUTH_SECRET,
    providers: [
        CredentialsProvider({
            id: "credentials",
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                try {
                    const response = await fetch("https://regalvest.azurewebsites.net/api/v1/auth/login", {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            email: credentials.email,
                            password: credentials.password,
                        }),
                    });

                    if (!response.ok) {
                        const errorData = await response.json();
                        throw new Error(errorData.message || 'Login failed');
                    }

                    const res = await response.json();

                    if (res.status === 200 && res.success) {

                        const { data } = res;

                        const { token, ...user } = data

                        return { ...user, accessToken: token };

                    } else {
                        const message = getErrorMessage(error);
                        throw new Error(message);
                    }
                } catch (error) {
                    const message = getErrorMessage(error);
                    throw new Error(message);
                }
            },
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            return { ...token, ...user };
        },
        async session({ session, token, user, trigger }) {
            if (trigger === "update" && session && session.user) {
                token = session.user;
            }

            if (!session.user)
                return session;
            else {
                session.user = token;
                return session;
            }
        },
        async signOut() {
            await destroyCookie()
        },
    },
    pages: {
        signIn: '/auth/signin',
        signUp: '/auth/signup',
    },
    debug: process.env.NODE_ENV === "development",
};

export default authOptions;
