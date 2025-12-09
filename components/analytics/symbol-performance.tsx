"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type Trade = {
  symbol: string
  pnl: number | null
}

export function SymbolPerformance({ trades }: { trades: Trade[] }) {
  // Group trades by symbol and calculate performance
  const symbolStats = trades.reduce(
    (acc, trade) => {
      if (trade.pnl === null) return acc

      if (!acc[trade.symbol]) {
        acc[trade.symbol] = {
          symbol: trade.symbol,
          totalPnL: 0,
          trades: 0,
          wins: 0,
          losses: 0,
        }
      }

      acc[trade.symbol].totalPnL += trade.pnl
      acc[trade.symbol].trades += 1
      if (trade.pnl > 0) {
        acc[trade.symbol].wins += 1
      } else if (trade.pnl < 0) {
        acc[trade.symbol].losses += 1
      }

      return acc
    },
    {} as Record<
      string,
      {
        symbol: string
        totalPnL: number
        trades: number
        wins: number
        losses: number
      }
    >,
  )

  const symbolArray = Object.values(symbolStats).sort((a, b) => b.totalPnL - a.totalPnL)

  return (
    <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
      <CardHeader>
        <CardTitle className="text-slate-50">Performance by Symbol</CardTitle>
      </CardHeader>
      <CardContent>
        {symbolArray.length > 0 ? (
          <div className="rounded-lg border border-slate-800 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-800 hover:bg-slate-800/50">
                  <TableHead className="text-slate-300">Symbol</TableHead>
                  <TableHead className="text-slate-300">Total P&L</TableHead>
                  <TableHead className="text-slate-300">Trades</TableHead>
                  <TableHead className="text-slate-300">Win Rate</TableHead>
                  <TableHead className="text-slate-300">Avg P&L</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {symbolArray.map((stat) => {
                  const winRate = stat.trades > 0 ? (stat.wins / stat.trades) * 100 : 0
                  const avgPnL = stat.trades > 0 ? stat.totalPnL / stat.trades : 0

                  return (
                    <TableRow key={stat.symbol} className="border-slate-800 hover:bg-slate-800/30">
                      <TableCell className="font-medium text-slate-100">{stat.symbol}</TableCell>
                      <TableCell className={stat.totalPnL >= 0 ? "text-emerald-400" : "text-red-400"}>
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(stat.totalPnL)}
                      </TableCell>
                      <TableCell className="text-slate-300">{stat.trades}</TableCell>
                      <TableCell className="text-slate-300">{winRate.toFixed(1)}%</TableCell>
                      <TableCell className={avgPnL >= 0 ? "text-emerald-400" : "text-red-400"}>
                        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(avgPnL)}
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="py-12 text-center text-slate-400">
            No closed trades yet. Add some trades to see symbol performance.
          </div>
        )}
      </CardContent>
    </Card>
  )
}
