import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const user = await getAdmin();

  if (!user) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    user,
  });
}