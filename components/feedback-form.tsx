"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Feedback } from "@/lib/types"
import { saveFeedback } from "@/lib/feedback-storage"

const EMOJI_OPTIONS = [
  { value: "perfect", emoji: "😍", label: "Perfect" },
  { value: "good", emoji: "👍", label: "Good" },
  { value: "neutral", emoji: "😐", label: "Okay" },
  { value: "bad", emoji: "👎", label: "Bad" },
  { value: "terrible", emoji: "😤", label: "Terrible" },
]

const REASON_OPTIONS = [
  "Not relevant",
  "Too expensive",
  "Location mismatch",
  "Limited selection",
  "Poor quality",
  "Other",
]

interface FeedbackFormProps {
  searchQuery?: string
  onSubmitSuccess?: () => void
}

export function FeedbackForm({ searchQuery, onSubmitSuccess }: FeedbackFormProps) {
  const [step, setStep] = useState<"rating" | "details">("rating")
  const [selectedRating, setSelectedRating] = useState<"helpful" | "not-helpful" | null>(null)
  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null)
  const [selectedReasons, setSelectedReasons] = useState<string[]>([])
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleRatingSelect = (rating: "helpful" | "not-helpful") => {
    setSelectedRating(rating)
    setStep("details")
  }

  const handleEmojiToggle = (emoji: string) => {
    setSelectedEmoji(selectedEmoji === emoji ? null : emoji)
  }

  const handleReasonToggle = (reason: string) => {
    setSelectedReasons((prev) => (prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const feedback: Feedback = {
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        rating: selectedRating as "helpful" | "not-helpful",
        emoji: selectedEmoji as "perfect" | "good" | "neutral" | "bad" | "terrible" | undefined,
        reason: selectedReasons.length > 0 ? selectedReasons.join(", ") : undefined,
        additionalNotes: notes || undefined,
        searchQuery: searchQuery || undefined,
        createdAt: new Date().toISOString(),
        sessionId: typeof window !== "undefined" ? window.sessionStorage.getItem("sessionId") || "" : "",
      }

      await saveFeedback(feedback)
      setSubmitted(true)

      setTimeout(() => {
        setStep("rating")
        setSelectedRating(null)
        setSelectedEmoji(null)
        setSelectedReasons([])
        setNotes("")
        setSubmitted(false)
        onSubmitSuccess?.()
      }, 2000)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <Card className="w-full max-w-md bg-green-50 border-green-200 p-6 text-center">
        <p className="text-lg font-semibold text-green-800">Thank you for your feedback!</p>
        <p className="mt-2 text-sm text-green-700">We use your input to improve our search results.</p>
      </Card>
    )
  }

  return (
    <div className="w-full max-w-md space-y-6">
      {step === "rating" ? (
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Was this result helpful?</h2>
          <div className="flex gap-3">
            <Button
              onClick={() => handleRatingSelect("helpful")}
              variant={selectedRating === "helpful" ? "default" : "outline"}
              className="flex-1 h-12 text-base"
            >
              👍 Yes
            </Button>
            <Button
              onClick={() => handleRatingSelect("not-helpful")}
              variant={selectedRating === "not-helpful" ? "default" : "outline"}
              className="flex-1 h-12 text-base"
            >
              👎 No
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6 space-y-5">
          <div>
            <h3 className="text-sm font-semibold mb-3">How would you rate your experience?</h3>
            <div className="grid grid-cols-5 gap-2">
              {EMOJI_OPTIONS.map(({ value, emoji }) => (
                <button
                  key={value}
                  onClick={() => handleEmojiToggle(value)}
                  className={`p-3 rounded-lg text-2xl transition-all ${
                    selectedEmoji === value
                      ? "bg-blue-100 border-2 border-blue-500"
                      : "bg-gray-100 border border-gray-300"
                  }`}
                  title={value}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold mb-3">What's the issue? (Optional)</h3>
            <div className="space-y-2">
              {REASON_OPTIONS.map((reason) => (
                <label key={reason} className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedReasons.includes(reason)}
                    onChange={() => handleReasonToggle(reason)}
                    className="w-4 h-4 rounded"
                  />
                  <span className="text-sm">{reason}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold mb-2 block">Additional feedback (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us more..."
              className="w-full p-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
          </div>

          <div className="flex gap-2 pt-2">
            <Button variant="outline" onClick={() => setStep("rating")} className="flex-1">
              Back
            </Button>
            <Button onClick={handleSubmit} disabled={isSubmitting} className="flex-1">
              {isSubmitting ? "Submitting..." : "Submit Feedback"}
            </Button>
          </div>
        </Card>
      )}
    </div>
  )
}
