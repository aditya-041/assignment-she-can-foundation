import { NextResponse } from "next/server"

export async function GET() {
  // Dummy rewards data
  const rewards = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first donation milestone",
      requirement: 1000,
      unlocked: true,
    },
    {
      id: 2,
      title: "Rising Star",
      description: "Reach ₹5,000 in total donations",
      requirement: 5000,
      unlocked: true,
    },
    {
      id: 3,
      title: "Fundraising Hero",
      description: "Achieve ₹10,000 in donations",
      requirement: 10000,
      unlocked: true,
    },
    {
      id: 4,
      title: "Champion Fundraiser",
      description: "Reach the ₹20,000 milestone",
      requirement: 20000,
      unlocked: false,
    },
    {
      id: 5,
      title: "Donation Legend",
      description: "Ultimate achievement: ₹50,000 raised",
      requirement: 50000,
      unlocked: false,
    },
  ]

  return NextResponse.json(rewards)
}
