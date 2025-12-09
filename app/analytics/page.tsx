import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { JournalHeader } from "@/components/journal/journal-header"
import { StatsCards } from "@/components/analytics/stats-cards"
import { EquityCurveChart } from "@/components/analytics/equity-curve-chart"
import { WinRateChart } from "@/components/analytics/win-rate-chart"
import { SymbolPerformance } from "@/components/analytics/symbol-performance"

export default async function AnalyticsPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch all trades for analytics
  const { data: trades } = await supabase
    .from("trades")
    .select("*")
    .eq("user_id", user.id)
    .order("entry_time", { ascending: true })

  return (
    <div className="min-h-screen bg-slate-950">
      <JournalHeader userName={user.email || "Trader"} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-50 mb-2">Performance Analytics</h1>
          <p className="text-slate-400">Track your trading performance with detailed metrics</p>
        </div>

        <StatsCards trades={trades || []} />

        <div className="grid gap-6 mt-6 md:grid-cols-2">
          <EquityCurveChart trades={trades || []} />
          <WinRateChart trades={trades || []} />
        </div>

        <div className="mt-6">
          <SymbolPerformance trades={trades || []} />
        </div>
      </main>
    </div>
  )
}
