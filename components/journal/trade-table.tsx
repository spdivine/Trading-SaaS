"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ArrowDown, ArrowUp, Edit, Trash2 } from "lucide-react"
import { useState } from "react"
import { EditTradeDialog } from "./edit-trade-dialog"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type Trade = {
  id: string
  symbol: string
  direction: "long" | "short"
  quantity: number
  entry_price: number
  exit_price: number | null
  entry_time: string
  exit_time: string | null
  pnl: number | null
  pnl_percentage: number | null
  setup: string | null
  tags: string[] | null
  notes: string | null
}

type Tag = {
  id: string
  name: string
  color: string | null
}

export function TradeTable({ trades, tags }: { trades: Trade[]; tags: Tag[] }) {
  const [editingTrade, setEditingTrade] = useState<Trade | null>(null)
  const router = useRouter()

  const handleDelete = async (tradeId: string) => {
    if (!confirm("Are you sure you want to delete this trade?")) return

    const supabase = createClient()
    const { error } = await supabase.from("trades").delete().eq("id", tradeId)

    if (!error) {
      router.refresh()
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value)
  }

  return (
    <>
      <div className="rounded-lg border border-slate-800 bg-slate-900/50 backdrop-blur overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-800 hover:bg-slate-800/50">
              <TableHead className="text-slate-300">Symbol</TableHead>
              <TableHead className="text-slate-300">Direction</TableHead>
              <TableHead className="text-slate-300">Entry</TableHead>
              <TableHead className="text-slate-300">Exit</TableHead>
              <TableHead className="text-slate-300">P&L</TableHead>
              <TableHead className="text-slate-300">Date</TableHead>
              <TableHead className="text-slate-300">Setup</TableHead>
              <TableHead className="text-slate-300">Tags</TableHead>
              <TableHead className="text-slate-300 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-12 text-slate-400">
                  No trades yet. Add your first trade to get started.
                </TableCell>
              </TableRow>
            ) : (
              trades.map((trade) => (
                <TableRow key={trade.id} className="border-slate-800 hover:bg-slate-800/30">
                  <TableCell className="font-medium text-slate-100">{trade.symbol}</TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={
                        trade.direction === "long"
                          ? "border-emerald-700 text-emerald-400 bg-emerald-950/50"
                          : "border-red-700 text-red-400 bg-red-950/50"
                      }
                    >
                      {trade.direction === "long" ? (
                        <ArrowUp className="h-3 w-3 mr-1" />
                      ) : (
                        <ArrowDown className="h-3 w-3 mr-1" />
                      )}
                      {trade.direction.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-300">{formatCurrency(trade.entry_price)}</TableCell>
                  <TableCell className="text-slate-300">
                    {trade.exit_price ? formatCurrency(trade.exit_price) : <span className="text-slate-500">Open</span>}
                  </TableCell>
                  <TableCell>
                    {trade.pnl !== null ? (
                      <span className={trade.pnl >= 0 ? "text-emerald-400" : "text-red-400"}>
                        {formatCurrency(trade.pnl)} ({trade.pnl_percentage?.toFixed(2)}%)
                      </span>
                    ) : (
                      <span className="text-slate-500">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-slate-300">{formatDate(trade.entry_time)}</TableCell>
                  <TableCell className="text-slate-300">{trade.setup || "-"}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {trade.tags && trade.tags.length > 0 ? (
                        trade.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                            {tag}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-slate-500 text-sm">-</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setEditingTrade(trade)}
                        className="h-8 w-8 text-slate-400 hover:text-slate-50"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(trade.id)}
                        className="h-8 w-8 text-slate-400 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {editingTrade && <EditTradeDialog trade={editingTrade} tags={tags} onClose={() => setEditingTrade(null)} />}
    </>
  )
}
