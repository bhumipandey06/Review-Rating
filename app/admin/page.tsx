"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Feedback, FeedbackStats } from "@/lib/types"
import { getAllFeedback, deleteFeedback } from "@/lib/feedback-storage"

export default function AdminDashboard() {
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([])
  const [stats, setStats] = useState<FeedbackStats | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [filterRating, setFilterRating] = useState<"all" | "helpful" | "not-helpful">("all")

  const loadFeedback = async () => {
    setIsLoading(true)
    try {
      const allFeedback = await getAllFeedback()
      setFeedbackList(allFeedback.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()))
      calculateStats(allFeedback)
    } finally {
      setIsLoading(false)
    }
  }

  const calculateStats = (feedback: Feedback[]) => {
    const total = feedback.length
    const helpful = feedback.filter((f) => f.rating === "helpful").length
    const notHelpful = feedback.filter((f) => f.rating === "not-helpful").length

    const reasonBreakdown: Record<string, number> = {}
    const emojiBreakdown: Record<string, number> = {}

    feedback.forEach((f) => {
      if (f.reason) {
        const reasons = f.reason.split(", ")
        reasons.forEach((r) => {
          reasonBreakdown[r] = (reasonBreakdown[r] || 0) + 1
        })
      }
      if (f.emoji) {
        emojiBreakdown[f.emoji] = (emojiBreakdown[f.emoji] || 0) + 1
      }
    })

    setStats({
      total,
      helpful,
      notHelpful,
      avgRating: total > 0 ? (helpful / total) * 100 : 0,
      reasonBreakdown,
      emojiBreakdown,
    })
  }

  const handleDelete = async (id: string) => {
    await deleteFeedback(id)
    loadFeedback()
  }

  const filteredFeedback = filterRating === "all" ? feedbackList : feedbackList.filter((f) => f.rating === filterRating)

  useEffect(() => {
    loadFeedback()
  }, [])

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading feedback data...</div>
  }

  return (
    <main className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Feedback Dashboard</h1>
          <p className="text-muted-foreground">View and analyze all user feedback</p>
        </div>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Total Feedback</div>
              <div className="text-3xl font-bold">{stats.total}</div>
            </Card>
            <Card className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Helpful</div>
              <div className="text-3xl font-bold text-green-600">{stats.helpful}</div>
            </Card>
            <Card className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Not Helpful</div>
              <div className="text-3xl font-bold text-red-600">{stats.notHelpful}</div>
            </Card>
            <Card className="p-6">
              <div className="text-sm text-muted-foreground mb-2">Success Rate</div>
              <div className="text-3xl font-bold text-blue-600">{stats.avgRating.toFixed(1)}%</div>
            </Card>
          </div>
        )}

        {stats && Object.keys(stats.reasonBreakdown).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Top Issues</h2>
              <div className="space-y-3">
                {Object.entries(stats.reasonBreakdown)
                  .sort((a, b) => b[1] - a[1])
                  .slice(0, 5)
                  .map(([reason, count]) => (
                    <div key={reason} className="flex justify-between items-center">
                      <span className="text-sm">{reason}</span>
                      <span className="font-semibold">{count}</span>
                    </div>
                  ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold mb-4">Satisfaction Ratings</h2>
              <div className="space-y-3">
                {Object.entries(stats.emojiBreakdown).map(([emoji, count]) => (
                  <div key={emoji} className="flex justify-between items-center">
                    <span className="text-2xl">{emoji}</span>
                    <span className="font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        <Card className="p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Recent Feedback</h2>
            <div className="flex gap-2">
              <Button
                variant={filterRating === "all" ? "default" : "outline"}
                onClick={() => setFilterRating("all")}
                size="sm"
              >
                All
              </Button>
              <Button
                variant={filterRating === "helpful" ? "default" : "outline"}
                onClick={() => setFilterRating("helpful")}
                size="sm"
              >
                Helpful
              </Button>
              <Button
                variant={filterRating === "not-helpful" ? "default" : "outline"}
                onClick={() => setFilterRating("not-helpful")}
                size="sm"
              >
                Not Helpful
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-3 px-4 font-semibold">Date</th>
                  <th className="text-left py-3 px-4 font-semibold">Rating</th>
                  <th className="text-left py-3 px-4 font-semibold">Emoji</th>
                  <th className="text-left py-3 px-4 font-semibold">Reasons</th>
                  <th className="text-left py-3 px-4 font-semibold">Notes</th>
                  <th className="text-left py-3 px-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedback.map((feedback) => (
                  <tr key={feedback.id} className="border-b hover:bg-muted/50">
                    <td className="py-3 px-4 text-xs text-muted-foreground">
                      {new Date(feedback.createdAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          feedback.rating === "helpful" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {feedback.rating === "helpful" ? "👍 Helpful" : "👎 Not Helpful"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-xl">{feedback.emoji || "-"}</td>
                    <td className="py-3 px-4 text-xs">{feedback.reason || "-"}</td>
                    <td className="py-3 px-4 text-xs max-w-xs truncate">{feedback.additionalNotes || "-"}</td>
                    <td className="py-3 px-4">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(feedback.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredFeedback.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">No feedback yet</div>
          )}
        </Card>
      </div>
    </main>
  )
}
