"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Bino Feedback System</h1>
          <p className="text-xl text-gray-600">A lightweight feedback & ratings layer for improving search quality</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="p-8 bg-white border-2 border-blue-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">User Feedback Page</h2>
            <p className="text-gray-600 mb-6">
              Quick feedback collection in under 5 seconds with emoji reactions and reason selection.
            </p>
            <Link href="/feedback">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">Try Feedback Form</Button>
            </Link>
          </Card>

          <Card className="p-8 bg-white border-2 border-indigo-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Admin Dashboard</h2>
            <p className="text-gray-600 mb-6">
              View analytics, trends, and manage all feedback from users in one place.
            </p>
            <Link href="/admin">
              <Button className="w-full bg-indigo-600 hover:bg-indigo-700">View Dashboard</Button>
            </Link>
          </Card>
        </div>

        <Card className="p-8 bg-white">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How It Works</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">User Gets Results</h3>
                <p className="text-gray-600 text-sm">After searching on WhatsApp, Bino sends a feedback link</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Quick Rating</h3>
                <p className="text-gray-600 text-sm">User rates helpful/not helpful with optional emoji and reasons</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Data Collection</h3>
                <p className="text-gray-600 text-sm">Feedback is stored and analyzed in the admin dashboard</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Quality Improvement</h3>
                <p className="text-gray-600 text-sm">
                  Bino uses insights to improve search results and vendor rankings
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </main>
  )
}
