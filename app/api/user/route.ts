import { NextResponse } from "next/server"

export async function GET() {
  // Dummy user data
  const userData = {
    name: "Aarav Sharma",
    referralCode: "aaravsharma2025",
    totalDonations: 15750,
  }

  return NextResponse.json(userData)
}
