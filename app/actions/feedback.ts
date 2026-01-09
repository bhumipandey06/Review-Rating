'use server'

import { prisma } from '@/lib/db'
import { Feedback } from '@/lib/types'

export async function createFeedback(data: Omit<Feedback, 'id' | 'createdAt'>) {
    try {
        const feedback = await prisma.feedback.create({
            data: {
                rating: String(data.rating),
                emoji: data.emoji || null,
                reason: data.reason || null,
                additionalNotes: data.additionalNotes || null,
                searchQuery: data.searchQuery || null,
                sessionId: data.sessionId || null,
            },
        })
        return { success: true, data: feedback }
    } catch (error) {
        console.error('Failed to create feedback:', error)
        return { success: false, error: 'Failed to create feedback' }
    }
}

export async function fetchAllFeedback() {
    try {
        const feedback = await prisma.feedback.findMany({
            orderBy: { createdAt: 'desc' },
        })
        return { success: true, data: feedback }
    } catch (error) {
        console.error('Failed to fetch feedback:', error)
        return { success: false, error: 'Failed to fetch feedback' }
    }
}

export async function fetchFeedbackBySessionId(sessionId: string) {
    try {
        const feedback = await prisma.feedback.findMany({
            where: { sessionId },
            orderBy: { createdAt: 'desc' },
        })
        return { success: true, data: feedback }
    } catch (error) {
        console.error('Failed to fetch feedback by session:', error)
        return { success: false, error: 'Failed to fetch feedback' }
    }
}

export async function removeFeedback(id: string) {
    try {
        await prisma.feedback.delete({
            where: { id },
        })
        return { success: true }
    } catch (error) {
        console.error('Failed to delete feedback:', error)
        return { success: false, error: 'Failed to delete feedback' }
    }
}
