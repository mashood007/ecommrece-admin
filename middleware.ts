import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(req: NextRequest) {
  // Skip auth middleware for store API routes
  if (req.nextUrl.pathname.startsWith("/api/store")) {
    return NextResponse.next();
  }

  // Apply auth middleware to protected routes
  return (withAuth(
    function middleware(req) {
      return NextResponse.next();
    },
    {
      callbacks: {
        authorized: ({ token }) => !!token,
      },
    }
  ) as any)(req);
}

export const config = {
  matcher: ["/dashboard/:path*", "/products/:path*", "/api/store/:path*"],
};

