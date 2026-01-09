"use client"

import { useEffect, useState } from "react"
import { FeedbackForm } from "@/components/feedback-form"

export default function FeedbackPage() {
  const [searchQuery, setSearchQuery] = useState<string | null>(null)

  useEffect(() => {
    // Get search query from URL params
    const params = new URLSearchParams(window.location.search)
    const query = params.get("q")
    setSearchQuery(query)

    // Initialize session ID if not present
    if (!window.sessionStorage.getItem("sessionId")) {
      window.sessionStorage.setItem("sessionId", `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`)
    }
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bino Feedback</h1>
          <p className="text-gray-600">Help us improve your search experience</p>
        </div>

        <FeedbackForm searchQuery={searchQuery || undefined} />

        <div className="text-center mt-8 text-xs text-gray-500">
          <p>Your feedback takes less than 5 seconds and helps us serve you better.</p>
        </div>
      </div>
    </main>
  )
}
