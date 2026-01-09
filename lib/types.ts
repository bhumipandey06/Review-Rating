export interface Feedback {
  id: string
  rating: "helpful" | "not-helpful" | 1 | 2 | 3 | 4 | 5
  emoji?: "perfect" | "good" | "neutral" | "bad" | "terrible"
  reason?: string
  additionalNotes?: string
  searchQuery?: string
  createdAt: string
  sessionId: string
}

export interface FeedbackStats {
  total: number
  helpful: number
  notHelpful: number
  avgRating: number
  reasonBreakdown: Record<string, number>
  emojiBreakdown: Record<string, number>
}
