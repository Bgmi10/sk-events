import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const token = request.cookies.get("admin-session")?.value;
  const session = await verifySession(token);

  const isLoginPage = pathname.startsWith("/admin/login");
  const isDashboard = pathname.startsWith("/dashboard");

  // Authenticated admin cannot access login.
  if (isLoginPage && session) {
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  }

  // Dashboard requires authentication.
  if (isDashboard && !session) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/login", "/dashboard/:path*"],
};