"use client"

import { Badge } from "@/components/ui/badge"
import { format, formatDistanceToNow } from "date-fns"

type EconomicEvent = {
  id: string
  title: string
  country: string
  impact: "low" | "medium" | "high"
  actual: string | null
  forecast: string | null
  previous: string | null
  event_date: string
}

export function EventsTimeline({ events }: { events: EconomicEvent[] }) {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "bg-red-950/50 border-red-700 text-red-400"
      case "medium":
        return "bg-amber-950/50 border-amber-700 text-amber-400"
      case "low":
        return "bg-slate-800/50 border-slate-700 text-slate-400"
      default:
        return "bg-slate-800/50 border-slate-700 text-slate-400"
    }
  }

  const getCountryFlag = (country: string) => {
    const flags: Record<string, string> = {
      USD: "🇺🇸",
      EUR: "🇪🇺",
      GBP: "🇬🇧",
      JPY: "🇯🇵",
      AUD: "🇦🇺",
      CAD: "🇨🇦",
      CHF: "🇨🇭",
      CNY: "🇨🇳",
    }
    return flags[country] || "🌍"
  }

  if (events.length === 0) {
    return (
      <div className="py-12 text-center text-slate-400">
        No upcoming economic events found. Check back later or add some events.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const eventDate = new Date(event.event_date)
        const isToday = new Date().toLocaleDateString() === eventDate.toLocaleDateString()

        return (
          <div key={event.id} className="relative">
            {index !== events.length - 1 && <div className="absolute left-[19px] top-10 bottom-0 w-px bg-slate-800" />}

            <div className="flex gap-4">
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    event.impact === "high"
                      ? "border-red-700 bg-red-950/50"
                      : event.impact === "medium"
                        ? "border-amber-700 bg-amber-950/50"
                        : "border-slate-700 bg-slate-800/50"
                  }`}
                >
                  <span className="text-lg">{getCountryFlag(event.country)}</span>
                </div>
              </div>

              <div className="flex-1 pb-8">
                <div className="rounded-lg border border-slate-800 bg-slate-950/50 p-4 hover:bg-slate-900/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-slate-50 mb-1">{event.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span>{format(eventDate, "MMM d, yyyy")}</span>
                        <span>•</span>
                        <span>{format(eventDate, "h:mm a")}</span>
                        {isToday && (
                          <>
                            <span>•</span>
                            <span className="text-emerald-400 font-medium">Today</span>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge variant="outline" className={getImpactColor(event.impact)}>
                      {event.impact.toUpperCase()}
                    </Badge>
                  </div>

                  {(event.forecast || event.previous || event.actual) && (
                    <div className="grid grid-cols-3 gap-4 mt-3 pt-3 border-t border-slate-800">
                      {event.previous && (
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Previous</p>
                          <p className="text-sm font-medium text-slate-300">{event.previous}</p>
                        </div>
                      )}
                      {event.forecast && (
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Forecast</p>
                          <p className="text-sm font-medium text-slate-300">{event.forecast}</p>
                        </div>
                      )}
                      {event.actual && (
                        <div>
                          <p className="text-xs text-slate-500 mb-1">Actual</p>
                          <p className="text-sm font-medium text-emerald-400">{event.actual}</p>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-3 text-xs text-slate-500">
                    {formatDistanceToNow(eventDate, { addSuffix: true })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
