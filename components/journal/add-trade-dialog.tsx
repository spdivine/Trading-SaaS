"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Plus } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"

type Tag = {
  id: string
  name: string
  color: string | null
}

export function AddTradeDialog({ userId, tags }: { userId: string; tags: Tag[] }) {
  const [open, setOpen] = useState(false)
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

    // Calculate P&L if exit price is provided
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

    const { error } = await supabase.from("trades").insert({
      user_id: userId,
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

    setIsSubmitting(false)

    if (!error) {
      setOpen(false)
      router.refresh()
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
          <Plus className="h-4 w-4" />
          Add Trade
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] bg-slate-900 border-slate-800 text-slate-50 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-slate-50">Add New Trade</DialogTitle>
          <DialogDescription className="text-slate-400">
            Record the details of your trade for analysis
          </DialogDescription>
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
                placeholder="AAPL"
                required
                className="bg-slate-950 border-slate-700 text-slate-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="direction" className="text-slate-200">
                Direction
              </Label>
              <Select name="direction" required>
                <SelectTrigger className="bg-slate-950 border-slate-700 text-slate-100">
                  <SelectValue placeholder="Select direction" />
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
                placeholder="100"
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
                placeholder="150.50"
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
              placeholder="155.75"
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
              placeholder="Breakout, Pullback, etc."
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
              placeholder="Trade notes, observations, emotions..."
              className="bg-slate-950 border-slate-700 text-slate-100 min-h-[100px]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="border-slate-700">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="bg-emerald-600 hover:bg-emerald-700">
              {isSubmitting ? "Adding..." : "Add Trade"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
