"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, ArrowLeft, Crown, Star, Sparkles, Zap, Target } from "lucide-react"

interface LeaderboardEntry {
  rank: number
  name: string
  referralCode: string
  totalDonations: number
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await fetch("/api/leaderboard")
        const data = await response.json()
        setLeaderboard(data)
      } catch (error) {
        console.error("Error fetching leaderboard:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboard()
  }, [])

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <div className="relative">
            <Crown className="w-10 h-10 text-yellow-500" />
            <div className="absolute inset-0 w-10 h-10 bg-yellow-400 rounded-full blur-lg opacity-40 animate-pulse"></div>
          </div>
        )
      case 2:
        return (
          <div className="relative">
            <Medal className="w-10 h-10 text-gray-400" />
            <div className="absolute inset-0 w-10 h-10 bg-gray-400 rounded-full blur-lg opacity-40 animate-pulse"></div>
          </div>
        )
      case 3:
        return (
          <div className="relative">
            <Award className="w-10 h-10 text-amber-600" />
            <div className="absolute inset-0 w-10 h-10 bg-amber-500 rounded-full blur-lg opacity-40 animate-pulse"></div>
          </div>
        )
      default:
        return (
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white font-black text-sm">#{rank}</span>
          </div>
        )
    }
  }

  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return (
          <Badge className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white border-0 font-black px-4 py-2 text-sm">
            👑 CHAMPION
          </Badge>
        )
      case 2:
        return (
          <Badge className="bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600 text-white border-0 font-black px-4 py-2 text-sm">
            🥈 ELITE
          </Badge>
        )
      case 3:
        return (
          <Badge className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white border-0 font-black px-4 py-2 text-sm">
            🥉 RISING STAR
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="border-purple-200 text-purple-700 font-bold px-3 py-1">
            #{rank}
          </Badge>
        )
    }
  }

  const getCardStyle = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-50 via-amber-50 to-yellow-50 border-yellow-300 shadow-2xl transform hover:scale-105 hover:-translate-y-2"
      case 2:
        return "bg-gradient-to-r from-gray-50 via-slate-50 to-gray-50 border-gray-300 shadow-xl transform hover:scale-105 hover:-translate-y-2"
      case 3:
        return "bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border-amber-300 shadow-xl transform hover:scale-105 hover:-translate-y-2"
      default:
        return "bg-white/80 backdrop-blur-sm border-purple-200 hover:shadow-xl transform hover:scale-102 hover:-translate-y-1"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50 flex items-center justify-center relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
          <div
            className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="text-center relative z-10">
          <div className="relative mb-8">
            <div className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mx-auto"></div>
            <div
              className="absolute inset-0 w-20 h-20 border-4 border-cyan-200 border-b-cyan-600 rounded-full animate-spin mx-auto"
              style={{ animationDirection: "reverse", animationDelay: "0.5s" }}
            ></div>
            <Trophy className="w-8 h-8 text-purple-600 absolute top-6 left-6 animate-pulse" />
          </div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Loading Leaderboard
          </h3>
          <p className="text-gray-600 font-medium">Fetching the champions...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/50 via-transparent to-cyan-100/50"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-xl opacity-10 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="relative z-50 bg-white/80 backdrop-blur-2xl shadow-xl border-b border-white/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-6">
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-purple-50 hover:text-purple-600 transition-all duration-300 font-semibold"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl flex items-center justify-center animate-glow">
                  <Trophy className="w-6 h-6 text-white animate-pulse" />
                </div>
                <div>
                  <h1 className="text-2xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
                    Leaderboard
                  </h1>
                  <p className="text-xs text-gray-500 font-medium">Hall of Fame</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-cyan-100 px-6 py-3 rounded-full mb-6">
            <Trophy className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-bold text-purple-800">Elite Rankings</span>
          </div>
          <h2 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-purple-900 to-cyan-900 bg-clip-text text-transparent mb-4">
            🏆 Champions Board
          </h2>
          <p className="text-gray-600 text-xl font-medium max-w-2xl mx-auto">Celebrating our top-performing interns</p>
        </div>

        <Card className="relative overflow-hidden bg-white/70 backdrop-blur-xl border-0 shadow-2xl rounded-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-pink-500/5 to-cyan-500/5"></div>
          <CardHeader className="relative z-10 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 text-white p-8 rounded-t-2xl">
            <CardTitle className="flex items-center text-3xl font-black mb-2">
              <Trophy className="w-8 h-8 mr-4" />
              Elite Champions
            </CardTitle>
            <CardDescription className="text-purple-100 text-xl font-semibold">
              Rankings based on total donations raised
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10 p-8">
            <div className="space-y-6">
              {leaderboard.map((entry, index) => (
                <div
                  key={entry.rank}
                  className={`relative flex items-center justify-between p-8 rounded-3xl border-2 transition-all duration-500 ₹{getCardStyle(entry.rank)}`}
                >
                  {/* Rank and User Info */}
                  <div className="flex items-center space-x-8">
                    <div className="flex flex-col items-center space-y-2">
                      {getRankIcon(entry.rank)}
                      {entry.rank <= 3 && (
                        <div className="flex space-x-1">
                          <Star className="w-3 h-3 text-yellow-500 animate-pulse" />
                          <Star className="w-3 h-3 text-yellow-500 animate-pulse" style={{ animationDelay: "0.2s" }} />
                          <Star className="w-3 h-3 text-yellow-500 animate-pulse" style={{ animationDelay: "0.4s" }} />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center space-x-4 mb-3">
                        <h3 className="font-black text-2xl text-gray-900">{entry.name}</h3>
                        {getRankBadge(entry.rank)}
                      </div>
                      <p className="text-sm text-gray-600 font-medium">
                        Referral Code:{" "}
                        <code className="bg-white/80 px-3 py-2 rounded-lg text-xs font-mono border-2 border-purple-200 text-purple-700 font-bold tracking-wider">
                          {entry.referralCode}
                        </code>
                      </p>
                    </div>
                  </div>

                  {/* Donation Amount */}
                  <div className="text-right">
                    <div className="text-4xl font-black bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 bg-clip-text text-transparent mb-1">
                      ₹{entry.totalDonations.toLocaleString()}
                    </div>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">Total Raised</p>
                    <div className="flex items-center justify-end mt-2 space-x-1">
                      <Target className="w-3 h-3 text-green-500" />
                      <span className="text-xs text-green-600 font-medium">Verified</span>
                    </div>
                  </div>

                  {/* Special effects for top 3 */}
                  {entry.rank <= 3 && (
                    <>
                      <div className="absolute top-4 right-4">
                        <div className="relative">
                          <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse" />
                          <div className="absolute inset-0 w-6 h-6 bg-yellow-400 rounded-full blur-lg opacity-30 animate-ping"></div>
                        </div>
                      </div>
                      <div className="absolute bottom-4 right-4">
                        <Zap className="w-5 h-5 text-purple-500 opacity-20" />
                      </div>
                    </>
                  )}

                  {/* Rank-specific background elements */}
                  {entry.rank === 1 && (
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 to-amber-400/5 rounded-3xl"></div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
