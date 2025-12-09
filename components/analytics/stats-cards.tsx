"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Target, BarChart3 } from "lucide-react"

type Trade = {
  pnl: number | null
  pnl_percentage: number | null
  direction: "long" | "short"
}

export function StatsCards({ trades }: { trades: Trade[] }) {
  // Calculate statistics
  const closedTrades = trades.filter((t) => t.pnl !== null)
  const totalTrades = closedTrades.length

  const totalPnL = closedTrades.reduce((sum, t) => sum + (t.pnl || 0), 0)

  const winningTrades = closedTrades.filter((t) => (t.pnl || 0) > 0)
  const losingTrades = closedTrades.filter((t) => (t.pnl || 0) < 0)

  const winRate = totalTrades > 0 ? (winningTrades.length / totalTrades) * 100 : 0

  const avgWin =
    winningTrades.length > 0 ? winningTrades.reduce((sum, t) => sum + (t.pnl || 0), 0) / winningTrades.length : 0

  const avgLoss =
    losingTrades.length > 0 ? losingTrades.reduce((sum, t) => sum + (t.pnl || 0), 0) / losingTrades.length : 0

  const profitFactor = avgLoss !== 0 ? Math.abs(avgWin / avgLoss) : 0

  const stats = [
    {
      title: "Total P&L",
      value: new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalPnL),
      icon: totalPnL >= 0 ? TrendingUp : TrendingDown,
      color: totalPnL >= 0 ? "text-emerald-400" : "text-red-400",
      bgColor: totalPnL >= 0 ? "bg-emerald-950/50" : "bg-red-950/50",
    },
    {
      title: "Win Rate",
      value: `${winRate.toFixed(1)}%`,
      icon: Target,
      color: "text-blue-400",
      bgColor: "bg-blue-950/50",
      subtitle: `${winningTrades.length}W / ${losingTrades.length}L`,
    },
    {
      title: "Profit Factor",
      value: profitFactor.toFixed(2),
      icon: BarChart3,
      color: "text-amber-400",
      bgColor: "bg-amber-950/50",
    },
    {
      title: "Total Trades",
      value: totalTrades.toString(),
      icon: BarChart3,
      color: "text-slate-400",
      bgColor: "bg-slate-800/50",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="border-slate-800 bg-slate-900/50 backdrop-blur">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">{stat.title}</CardTitle>
              <div className={`rounded-full p-2 ${stat.bgColor}`}>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              {stat.subtitle && <p className="text-xs text-slate-500 mt-1">{stat.subtitle}</p>}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
