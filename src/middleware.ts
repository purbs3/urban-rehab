import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // सुपर-एडमिन रूट प्रोटेक्शन
        if (path.startsWith("/admin") && token?.role !== "super_admin") {
            return NextResponse.redirect(new URL("/", req.url));
        }

        // B2B पार्टनर रूट प्रोटेक्शन
        if (path.startsWith("/partner") && token?.role !== "partner") {
            return NextResponse.redirect(new URL("/", req.url));
        }

        // पेशेंट रूट प्रोटेक्शन
        if (path.startsWith("/patient") && token?.role !== "patient") {
            return NextResponse.redirect(new URL("/", req.url));
        }
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
        // यह लाइन मिडिलवेयर को बताती है कि कस्टम लॉगिन पेज कहाँ है
        pages: {
            signIn: "/login",
        },
    }
);

export const config = {
    matcher: ["/admin/:path*", "/patient/:path*", "/partner/:path*"],
};