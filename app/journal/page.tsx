import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { JournalHeader } from "@/components/journal/journal-header"
import { TradeTable } from "@/components/journal/trade-table"
import { AddTradeDialog } from "@/components/journal/add-trade-dialog"

export default async function JournalPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch trades for the user
  const { data: trades } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", user.id)
    .order("entry_time", { ascending: false })

  // Fetch tags
  const { data: tags } = await supabase.from("trade_tags").select("*").eq("user_id", user.id)

  return (
    <div className="min-h-screen bg-slate-950">
      <JournalHeader userName={user.email || "Trader"} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-50 mb-2">Trade Journal</h1>
            <p className="text-slate-400">Track and analyze your trading performance</p>
          </div>
          <AddTradeDialog userId={user.id} tags={tags || []} />
        </div>
        <TradeTable trades={trades || []} tags={tags || []} />
      </main>
    </div>
  )
}
