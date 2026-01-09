import { createFeedback, fetchAllFeedback, fetchFeedbackBySessionId, removeFeedback } from "@/app/actions/feedback"
import type { Feedback } from "./types"

export async function saveFeedback(feedback: Feedback): Promise<string> {
  const { id, createdAt, ...data } = feedback
  // We ignore the client-generated ID and createdAt in favor of server-side defaults
  const result = await createFeedback(data)
  if (!result.success || !result.data) {
    throw new Error(result.error || "Failed to save feedback")
  }
  return result.data.id
}

export async function getAllFeedback(): Promise<Feedback[]> {
  const result = await fetchAllFeedback()
  if (!result.success || !result.data) {
    return []
  }
  return result.data.map(mapPrismaFeedbackToType)
}

export async function getFeedbackBySessionId(sessionId: string): Promise<Feedback[]> {
  const result = await fetchFeedbackBySessionId(sessionId)
  if (!result.success || !result.data) {
    return []
  }
  return result.data.map(mapPrismaFeedbackToType)
}

export async function deleteFeedback(id: string): Promise<void> {
  const result = await removeFeedback(id)
  if (!result.success) {
    throw new Error(result.error || "Failed to delete feedback")
  }
}

// Helper to map Prisma result (with Date objects) to Feedback interface (with string dates)
function mapPrismaFeedbackToType(item: any): Feedback {
  return {
    ...item,
    createdAt: item.createdAt.toISOString(),
    // Ensure rating is cast correctly if needed, though they should match via string
    rating: item.rating as any,
    emoji: item.emoji as any,
  }
}
