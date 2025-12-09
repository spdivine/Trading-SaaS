"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"

type Trade = {
  pnl: number | null
}

export function WinRateChart({ trades }: { trades: Trade[] }) {
  const closedTrades = trades.filter((t) => t.pnl !== null)
  const winningTrades = closedTrades.filter((t) => (t.pnl || 0) > 0).length
  const losingTrades = closedTrades.filter((t) => (t.pnl || 0) < 0).length

  const data = [
    { name: "Wins", value: winningTrades, color: "#10b981" },
    { name: "Losses", value: losingTrades, color: "#ef4444" },
  ]

  return (
    <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-slate-50">Win/Loss Distribution</CardTitle>
      </CardHeader>
      <CardContent>
        {closedTrades.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#f1f5f9",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-slate-400">
            No closed trades yet. Add some trades to see your win rate distribution.
          </div>
        )}
        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-sm text-slate-300">Wins: {winningTrades}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sm text-slate-300">Losses: {losingTrades}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
