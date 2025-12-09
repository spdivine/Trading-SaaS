"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

type Trade = {
  entry_time: string
  pnl: number | null
}

export function EquityCurveChart({ trades }: { trades: Trade[] }) {
  // Calculate cumulative P&L for equity curve
  const closedTrades = trades.filter((t) => t.pnl !== null)

  let cumulativePnL = 0
  const equityData = closedTrades.map((trade) => {
    cumulativePnL += trade.pnl || 0
    return {
      date: new Date(trade.entry_time).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      equity: cumulativePnL,
    }
  })

  // Add starting point
  if (equityData.length > 0) {
    equityData.unshift({ date: "Start", equity: 0 })
  }

  return (
    <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-slate-50">Equity Curve</CardTitle>
      </CardHeader>
      <CardContent>
        {equityData.length > 1 ? (
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={equityData}>
              <defs>
                <linearGradient id="equityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="date" stroke="#94a3b8" style={{ fontSize: "12px" }} />
              <YAxis stroke="#94a3b8" style={{ fontSize: "12px" }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#f1f5f9",
                }}
              />
              <Area type="monotone" dataKey="equity" stroke="#10b981" fill="url(#equityGradient)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[300px] flex items-center justify-center text-slate-400">
            No closed trades yet. Add some trades to see your equity curve.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
