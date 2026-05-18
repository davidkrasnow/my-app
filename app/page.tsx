'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

type Message = {
  id: number
  name: string
  message: string
  created_at: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchMessages()
  }, [])

  async function fetchMessages() {
    const { data } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false })
    if (data) setMessages(data)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !message) return
    setLoading(true)
    await supabase.from('messages').insert({ name, message })
    setName('')
    setMessage('')
    await fetchMessages()
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Shoutbox</h1>
        <p className="text-gray-400 mb-8">Leave a message for the world.</p>

        <form onSubmit={handleSubmit} className="bg-gray-900 rounded-xl p-6 mb-8 space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your message..."
            value={message}
            onChange={e => setMessage(e.target.value)}
            rows={3}
            className="w-full bg-gray-800 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-lg py-2 font-semibold transition-colors"
          >
            {loading ? 'Posting...' : 'Post Message'}
          </button>
        </form>

        <div className="space-y-4">
          {messages.length === 0 && (
            <p className="text-gray-500 text-center">No messages yet. Be the first!</p>
          )}
          {messages.map(msg => (
            <div key={msg.id} className="bg-gray-900 rounded-xl p-4">
              <div className="flex justify-between items-start mb-1">
                <span className="font-semibold text-blue-400">{msg.name}</span>
                <span className="text-xs text-gray-500">
                  {new Date(msg.created_at).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-300">{msg.message}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
