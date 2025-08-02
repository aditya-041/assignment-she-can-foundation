import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Sparkles, TrendingUp, Users, Zap, Star, Rocket } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-800/30 via-slate-900/60 to-slate-900"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-gradient-to-r from-violet-500 to-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Center container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Main Card with Glassmorphism */}
          <Card className="bg-white/10 dark:bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.4)] p-6">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-20 h-20 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-3xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(147,51,234,0.6)]">
                <Sparkles className="w-10 h-10 text-white animate-pulse" />
              </div>
              <CardTitle className="text-4xl font-extrabold text-white mb-2">Intern Portal</CardTitle>
              <CardDescription className="text-gray-300 text-lg">Elevate your internship experience</CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Launch Dashboard Button */}
              <Link href="/login" className="w-full block">
                <Button className="w-full h-14 bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:from-purple-700 hover:via-pink-700 hover:to-cyan-700 text-white text-lg font-bold rounded-xl shadow-lg hover:shadow-purple-500/40 transform hover:scale-105 transition-all duration-300">
                  <Rocket className="w-5 h-5 mr-2" /> Launch Dashboard
                </Button>
              </Link>

              {/* Join Elite Button */}
              <Link href="/signup" className="w-full block">
                <Button
                  className="w-full h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 text-lg font-semibold shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
                >
                  <Star className="w-4 h-4 mr-2" /> Join the Elite
                </Button>
              </Link>


              {/* Features */}
              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-xl mx-auto flex items-center justify-center mb-3">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-300">Analytics</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl mx-auto flex items-center justify-center mb-3">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-300">Network</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 text-center">
                  <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl mx-auto flex items-center justify-center mb-3">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xs text-gray-300">Rewards</p>
                </div>
              </div>

              {/* Demo Link */}
              <div className="text-center pt-6 border-t border-white/10">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-cyan-300 hover:text-cyan-200 hover:bg-cyan-500/10 transition-all duration-300"
                >
                  Skip to Dashboard <Sparkles className="w-4 h-4 ml-2 animate-pulse" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
