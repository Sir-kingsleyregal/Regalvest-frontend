import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
    function middleware(request) {
        const { pathname } = request.nextUrl
        const { token } = request.nextauth

        if (pathname.startsWith("/dashboard") && token.role !== "user") {
            return NextResponse.rewrite(new URL("/denied", request.url))
        }

        if (pathname.startsWith("/kirakira/dashboard") && token.role !== "admin") {
            return NextResponse.rewrite(new URL("/denied", request.url))
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token
        },
    }
)

export const config = { matcher: ["/dashboard/:path*", "/kirakira/dashboard/:path*"] };

