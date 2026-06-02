import { getToken } from "@auth/core/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request:NextRequest) {
    const {pathname} = request.nextUrl;
    if(pathname.startsWith('/adminDashboard')){
        const token = await getToken({
            req:request,
            secret: process.env.NEXTAUTH_SECRET,
        })

        if(!token){
            return NextResponse.redirect(new URL('/signin',request.url))
        }

        return NextResponse.next();
    }
    
}

export const config = {
    matcher: ['/adminDashboard/:path*'],
}