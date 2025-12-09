"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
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
  setup: string | null
  notes: string | null
}

type Tag = {
  id: string
  name: string
  color: string | null
}

export function EditTradeDialog({ trade, tags, onClose }: { trade: Trade; tags: Tag[]; onClose: () => void }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    const symbol = formData.get("symbol") as string
    const direction = formData.get("direction") as "long" | "short"
    const quantity = Number.parseFloat(formData.get("quantity") as string)
    const entryPrice = Number.parseFloat(formData.get("entry_price") as string)
    const exitPrice = formData.get("exit_price") as string
    const entryTime = formData.get("entry_time") as string
    const exitTime = formData.get("exit_time") as string
    const setup = formData.get("setup") as string
    const notes = formData.get("notes") as string

    let pnl = null
    let pnlPercentage = null

    if (exitPrice) {
      const exitPriceNum = Number.parseFloat(exitPrice)
      if (direction === "long") {
        pnl = (exitPriceNum - entryPrice) * quantity
        pnlPercentage = ((exitPriceNum - entryPrice) / entryPrice) * 100
      } else {
        pnl = (entryPrice - exitPriceNum) * quantity
        pnlPercentage = ((entryPrice - exitPriceNum) / entryPrice) * 100
      }
    }

    const supabase = createClient()

    const { error } = await supabase
      .from("trades")
      .update({
        symbol: symbol.toUpperCase(),
        direction,
        quantity,
        entry_price: entryPrice,
        exit_price: exitPrice ? Number.parseFloat(exitPrice) : null,
        entry_time: new Date(entryTime).toISOString(),
        exit_time: exitTime ? new Date(exitTime).toISOString() : null,
        pnl,
        pnl_percentage: pnlPercentage,
        setup: setup || null,
        notes: notes || null,
      })
      .eq("id", trade.id)

    setIsSubmitting(false)

    if (!error) {
      onClose()
      router.refresh()
    }
  }

  const formatDateTimeLocal = (dateString: string) => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    return `${year}-${month}-${day}T${hours}:${minutes}`
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] bg-slate-900 border-slate-800 text-slate-50 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-slate-50">Edit Trade</DialogTitle>
          <DialogDescription className="text-slate-400">Update the details of your trade</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="symbol" className="text-slate-200">
                Symbol
              </Label>
              <Input
                id="symbol"
                name="symbol"
                defaultValue={trade.symbol}
                required
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="direction" className="text-slate-200">
                Direction
              </Label>
              <Select name="direction" defaultValue={trade.direction} required>
                <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-100">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="long">Long</SelectItem>
                  <SelectItem value="short">Short</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity" className="text-slate-200">
                Quantity
              </Label>
              <Input
                id="quantity"
                name="quantity"
                type="number"
                step="0.01"
                defaultValue={trade.quantity}
                required
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="entry_price" className="text-slate-200">
                Entry Price
              </Label>
              <Input
                id="entry_price"
                name="entry_price"
                type="number"
                step="0.01"
                defaultValue={trade.entry_price}
                required
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="entry_time" className="text-slate-200">
                Entry Time
              </Label>
              <Input
                id="entry_time"
                name="entry_time"
                type="datetime-local"
                defaultValue={formatDateTimeLocal(trade.entry_time)}
                required
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="exit_time" className="text-slate-200">
                Exit Time (Optional)
              </Label>
              <Input
                id="exit_time"
                name="exit_time"
                type="datetime-local"
                defaultValue={trade.exit_time ? formatDateTimeLocal(trade.exit_time) : ""}
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="exit_price" className="text-slate-200">
              Exit Price (Optional)
            </Label>
            <Input
              id="exit_price"
              name="exit_price"
              type="number"
              step="0.01"
              defaultValue={trade.exit_price || ""}
              className="bg-slate-950 border-slate-700 text-slate-100"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="setup" className="text-slate-200">
              Setup
            </Label>
            <Input
              id="setup"
              name="setup"
              defaultValue={trade.setup || ""}
              className="bg-slate-950 border-slate-700 text-slate-100"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-slate-200">
              Notes
            </Label>
            <Textarea
              id="notes"
              name="notes"
              defaultValue={trade.notes || ""}
              className="bg-slate-950 border-slate-700 text-slate-100 min-h-[100px]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="border-slate-700 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="bg-emerald-600 hover:bg-emerald-700">
              {isSubmitting ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
