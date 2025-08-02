"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  Gift,
  Users,
  DollarSign,
  Copy,
  LogOut,
  Sparkles,
  TrendingUp,
  Target,
  Zap,
  Star,
  Crown,
} from "lucide-react"
import { toast } from "sonner"

interface UserData {
  name: string
  referralCode: string
  totalDonations: number
}

interface Reward {
  id: number
  title: string
  description: string
  requirement: number
  unlocked: boolean
}

export default function DashboardPage() {
  const [userData, setUserData] = useState<UserData | null>(null)
  const [rewards, setRewards] = useState<Reward[]>([])
  const [loading, setLoading] = useState(true)
//   const { toast } = useToast()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userResponse, rewardsResponse] = await Promise.all([fetch("/api/user"), fetch("/api/rewards")])

        const userData = await userResponse.json()
        const rewardsData = await rewardsResponse.json()

        setUserData(userData)
        setRewards(rewardsData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const copyReferralCode = () => {
    if (userData?.referralCode) {
      navigator.clipboard.writeText(userData.referralCode)
      toast("✨ Referral code copied to clipboard!") // ✅ Updated toast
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
            <Sparkles className="w-8 h-8 text-purple-600 absolute top-6 left-6 animate-pulse" />
          </div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2">
            Loading Dashboard
          </h3>
          <p className="text-gray-600 font-medium">Preparing your personalized experience...</p>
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
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-5 animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Header */}
      <header className="relative z-50 bg-white/80 backdrop-blur-2xl shadow-xl border-b border-white/50 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 rounded-2xl flex items-center justify-center animate-glow">
                <Sparkles className="w-6 h-6 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-black bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 bg-clip-text text-transparent">
                  Intern Portal
                </h1>
                <p className="text-xs text-gray-500 font-medium">Elite Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/leaderboard">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-gradient-to-r from-purple-50 to-cyan-50 border-purple-200 hover:from-purple-100 hover:to-cyan-100 hover:border-purple-300 transition-all duration-300 font-semibold"
                >
                  <Trophy className="w-4 h-4 mr-2 text-purple-600" />
                  Leaderboard
                </Button>
              </Link>
              <Link href="/">
                <Button
                  variant="ghost"
                  size="sm"
                  className="hover:bg-red-50 hover:text-red-600 transition-all duration-300 font-semibold"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-cyan-100 px-6 py-3 rounded-full mb-6">
            <Crown className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-bold text-purple-800">Elite Member</span>
          </div>
          <h2 className="text-5xl font-black bg-gradient-to-r from-gray-900 via-purple-900 to-cyan-900 bg-clip-text text-transparent mb-4">
            Welcome back, {userData?.name}! ✨
          </h2>
          <p className="text-gray-600 text-xl font-medium max-w-2xl mx-auto">
            Your personalized internship command center
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Donations Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group">
            <div className="absolute inset-0 bg-gradient-to-r from-green-400/10 to-emerald-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardHeader className="relative z-10 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-green-800 uppercase tracking-wider">
                  Total Raised
                </CardTitle>
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl shadow-lg">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-4xl font-black text-green-700 mb-2">
                ₹{userData?.totalDonations.toLocaleString()}
              </div>
              <div className="flex items-center text-green-600">
                <TrendingUp className="w-4 h-4 mr-2" />
                <span className="text-sm font-bold">Outstanding performance!</span>
              </div>
            </CardContent>
            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
              <Zap className="w-16 h-16 text-green-500" />
            </div>
          </Card>

          {/* Referral Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-violet-50 to-purple-100 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/10 to-violet-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardHeader className="relative z-10 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-purple-800 uppercase tracking-wider">
                  Referral Code
                </CardTitle>
                <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl shadow-lg">
                  <Users className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="flex items-center space-x-3 mb-3">
                <code className="text-xl font-black bg-white/80 px-4 py-3 rounded-xl border-2 border-purple-200 text-purple-700 font-mono tracking-wider">
                  {userData?.referralCode}
                </code>
                <Button
                  size="sm"
                  onClick={copyReferralCode}
                  className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-purple-600 font-bold">Share & earn rewards</p>
            </CardContent>
            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
              <Star className="w-16 h-16 text-purple-500" />
            </div>
          </Card>

          {/* Rewards Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-cyan-100 border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <CardHeader className="relative z-10 pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-bold text-cyan-800 uppercase tracking-wider">Achievements</CardTitle>
                <div className="p-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl shadow-lg">
                  <Gift className="h-6 w-6 text-white" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10">
              <div className="text-4xl font-black text-cyan-700 mb-2">
                {rewards.filter((r) => r.unlocked).length}/{rewards.length}
              </div>
              <div className="flex items-center text-cyan-600">
                <Target className="w-4 h-4 mr-2" />
                <span className="text-sm font-bold">
                  {rewards.length - rewards.filter((r) => r.unlocked).length} more to unlock
                </span>
              </div>
            </CardContent>
            <div className="absolute top-4 right-4 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
              <Trophy className="w-16 h-16 text-cyan-500" />
            </div>
          </Card>
        </div>

        {/* Achievement Center - Improved Design */}
        <div className="relative">
          {/* Section Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-cyan-100 px-8 py-4 rounded-2xl mb-6 border border-purple-200/50">
              <Trophy className="w-6 h-6 text-purple-600" />
              <span className="text-lg font-black text-purple-800 uppercase tracking-wider">Achievement Center</span>
            </div>
            <h3 className="text-3xl font-black bg-gradient-to-r from-gray-900 via-purple-900 to-cyan-900 bg-clip-text text-transparent mb-3">
              Unlock Exclusive Rewards
            </h3>
            <p className="text-gray-600 text-lg font-medium max-w-2xl mx-auto">
              Showcase your success and earn recognition for your achievements
            </p>
          </div>

          {/* Achievement Cards Grid */}
          <div className="grid gap-6">
            {rewards.map((reward, index) => (
              <Card
                key={reward.id}
                className={`relative overflow-hidden transition-all duration-500 hover:shadow-2xl transform hover:scale-[1.02] border-0 ₹{
                  reward.unlocked
                    ? "bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 shadow-xl shadow-green-500/10"
                    : "bg-white/70 backdrop-blur-xl shadow-lg hover:shadow-purple-500/10"
                }`}
              >
                {/* Animated background for unlocked rewards */}
                {reward.unlocked && (
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400/5 via-emerald-400/5 to-teal-400/5"></div>
                )}

                <CardContent className="relative z-10 p-8">
                  <div className="flex items-start space-x-6">
                    {/* Achievement Icon */}
                    <div className="flex-shrink-0">
                      <div
                        className={`w-20 h-20 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-300 ₹{
                          reward.unlocked
                            ? "bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 animate-glow"
                            : "bg-gradient-to-r from-gray-300 to-slate-400"
                        }`}
                      >
                        <Trophy className={`w-10 h-10 ₹{reward.unlocked ? "text-white" : "text-gray-500"}`} />
                      </div>
                      {reward.unlocked && (
                        <div className="flex justify-center mt-3">
                          <div className="flex space-x-1">
                            {[...Array(3)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-3 h-3 text-yellow-500 animate-pulse"
                                style={{ animationDelay: `₹{i * 0.2}s` }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Achievement Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-2xl font-black text-gray-900 mb-2">{reward.title}</h4>
                          {reward.unlocked ? (
                            <Badge className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 hover:from-green-600 hover:via-emerald-600 hover:to-teal-600 text-white border-0 text-sm font-bold px-4 py-2 shadow-lg">
                              ✨ UNLOCKED
                            </Badge>
                          ) : (
                            <Badge
                              variant="secondary"
                              className="bg-gray-200 text-gray-700 text-sm font-bold px-4 py-2"
                            >
                              🔒 LOCKED
                            </Badge>
                          )}
                        </div>
                        {reward.unlocked && (
                          <div className="relative">
                            <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
                            <div className="absolute inset-0 w-8 h-8 bg-yellow-400 rounded-full blur-lg opacity-30 animate-ping"></div>
                          </div>
                        )}
                      </div>

                      <p className="text-gray-600 mb-6 text-lg leading-relaxed font-medium">{reward.description}</p>

                      {/* Progress Section */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Progress</span>
                          <span className="text-lg font-black text-gray-700">
                            ₹{userData?.totalDonations.toLocaleString()} / ₹{reward.requirement.toLocaleString()}
                          </span>
                        </div>
                        <div className="relative">
                          <Progress
                            value={Math.min(((userData?.totalDonations || 0) / reward.requirement) * 100, 100)}
                            className="h-4 bg-gray-200 rounded-full overflow-hidden"
                          />
                          {reward.unlocked && (
                            <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full animate-pulse"></div>
                          )}
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500 font-medium">
                            {Math.round(((userData?.totalDonations || 0) / reward.requirement) * 100)}% Complete
                          </span>
                          {!reward.unlocked && (
                            <span className="text-purple-600 font-bold">
                              ₹{(reward.requirement - (userData?.totalDonations || 0)).toLocaleString()} to go
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
