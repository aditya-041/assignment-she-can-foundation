import { NextResponse } from "next/server"

export async function GET() {
  // Dummy leaderboard data with Indian names
  const leaderboard = [
    {
      rank: 1,
      name: "Aarav Sharma",
      referralCode: "aaravsharma2025",
      totalDonations: 28500,
    },
    {
      rank: 2,
      name: "Priya Verma",
      referralCode: "priyaverma2025",
      totalDonations: 22100,
    },
    {
      rank: 3,
      name: "Rohan Mehta",
      referralCode: "rohanmehta2025",
      totalDonations: 19750,
    },
    {
      rank: 4,
      name: "Ananya Iyer",
      referralCode: "ananyaiyer2025",
      totalDonations: 15750,
    },
    {
      rank: 5,
      name: "Karan Kapoor",
      referralCode: "karankapoor2025",
      totalDonations: 13200,
    },
    {
      rank: 6,
      name: "Simran Kaur",
      referralCode: "simrankaur2025",
      totalDonations: 11800,
    },
    {
      rank: 7,
      name: "Vikram Nair",
      referralCode: "vikramnair2025",
      totalDonations: 9500,
    },
    {
      rank: 8,
      name: "Neha Reddy",
      referralCode: "nehareddy2025",
      totalDonations: 8300,
    },
  ]

  return NextResponse.json(leaderboard)
}
