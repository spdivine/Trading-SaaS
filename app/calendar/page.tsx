import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { JournalHeader } from "@/components/journal/journal-header"
import { EventsTimeline } from "@/components/calendar/events-timeline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarIcon } from "lucide-react"

export default async function CalendarPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Fetch upcoming economic events
  const { data: events } = await supabase
    .from("economic_events")
    .select("*")
    .gte("event_date", new Date().toISOString())
    .order("event_date", { ascending: true })
    .limit(20)

  return (
    <div className="min-h-screen bg-slate-950">
      <JournalHeader userName={user.email || "Trader"} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-50 mb-2">Economic Calendar</h1>
          <p className="text-slate-400">Track important economic events that may impact your trades</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-6">
          <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">High Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-400">
                {events?.filter((e) => e.impact === "high").length || 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">Upcoming events</p>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Medium Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-amber-400">
                {events?.filter((e) => e.impact === "medium").length || 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">Upcoming events</p>
            </CardContent>
          </Card>

          <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-400">Low Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-400">
                {events?.filter((e) => e.impact === "low").length || 0}
              </div>
              <p className="text-xs text-slate-500 mt-1">Upcoming events</p>
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
          <CardHeader>
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-emerald-500" />
              <CardTitle className="text-slate-50">Upcoming Events</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <EventsTimeline events={events || []} />
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
