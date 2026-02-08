import { useState, useEffect } from 'react'
import ChatInterface from '../components/ChatInterface'
import { mentalHealthChat } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import type { ChatMessage } from '../services/ai-service'
import './PageLayout.css'
import './MentalHealth.css'

const QUICK_PROMPTS = [
  "I'm worried about being rejected",
  "I feel overwhelmed by everything",
  "Everyone else seems more qualified than me",
  "My family doesn't understand why I want to study abroad",
  "I'm scared of leaving home",
  "I don't know if I'm good enough"
]

export default function MentalHealth() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>()
  const [showChat, setShowChat] = useState(false)
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  useEffect(() => {
    const lastSession = getLastSession('mental-health')
    if (lastSession && lastSession.messages.length > 0) {
      setMessages(lastSession.messages)
      setCurrentSessionId(lastSession.id)
      setShowChat(true)
    }
  }, [])

  useEffect(() => {
    if (currentSessionId && messages.length > 0) {
      const session = {
        id: currentSessionId,
        feature: 'mental-health',
        name: `Support Chat ${new Date().toLocaleDateString()}`,
        messages,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      saveSession(session)
    }
  }, [messages, currentSessionId])

  const handleMessage = async (message: string) => {
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: message }
    ]
    setMessages(newMessages)
    setIsLoading(true)
    setError(undefined)

    const response = await mentalHealthChat(newMessages)

    if (response.error) {
      setError(response.error)
    } else {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: response.content }
      ])
    }

    setIsLoading(false)
  }

  const handleQuickPrompt = (prompt: string) => {
    setShowChat(true)
    // Small delay so the chat interface renders first
    setTimeout(() => handleMessage(prompt), 100)
  }

  const resetChat = () => {
    setMessages([])
    setError(undefined)
    setShowChat(false)
  }

  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>💚 Mental Health Support</h1>
        <p>
          Applying abroad can be stressful. It's normal to feel overwhelmed, anxious, or unsure.
          You're not alone, and taking care of your mental health is part of succeeding.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>💚 It's Okay to Struggle</h2>
          <p>
            Rejection is part of the process—even the best students get rejected. A "no" from one
            school doesn't define you. Many successful people were rejected from their dream schools.
          </p>
          <p>
            If you feel stuck, talk to someone: a teacher, counselor, parent, or friend. You don't
            have to do this alone.
          </p>
        </section>

        <section className="card content-card">
          <h2>🧘 Simple Practices</h2>
          <ul>
            <li><strong>Rest.</strong> Sleep matters. Burnout hurts your applications and your health.</li>
            <li><strong>Move.</strong> A short walk or exercise can clear your head.</li>
            <li><strong>Breathe.</strong> When anxious, try 4-7-8: breathe in 4 counts, hold 7, out 8.</li>
            <li><strong>Limit comparison.</strong> Everyone's path is different. Focus on your own progress.</li>
            <li><strong>Celebrate small wins.</strong> Finished an essay? Took a practice test? That's progress!</li>
            <li><strong>Take breaks.</strong> You can't work 24/7. Rest isn't lazy—it's necessary.</li>
          </ul>
        </section>

        <section className="card content-card crisis-resources">
          <h2>🆘 Crisis Resources</h2>
          <p>
            If you're experiencing thoughts of self-harm or suicide, please reach out for help immediately:
          </p>
          <ul className="crisis-list">
            <li>
              <strong>Talk to a trusted adult:</strong> Parent, teacher, school counselor, or family member
            </li>
            <li>
              <strong>International Crisis Hotlines:</strong> Visit{' '}
              <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">
                findahelpline.com
              </a>
            </li>
            <li>
              <strong>Kyrgyzstan Crisis Line:</strong> 164 (free, confidential)
            </li>
          </ul>
          <p className="disclaimer">
            <strong>Important:</strong> This AI is not a replacement for professional mental health care.
            If you need serious help, please contact a licensed therapist or counselor.
          </p>
        </section>
      </div>

      {!showChat ? (
        <div className="ai-support-section card">
          <h2>🤖 Talk to AI Support</h2>
          <p>
            Sometimes you just need someone to listen. This AI chatbot can offer encouragement,
            perspective, and support when you're feeling stressed about the application process.
          </p>

          <h3>Quick Start - Choose a topic:</h3>
          <div className="quick-prompts">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleQuickPrompt(prompt)}
                className="quick-prompt-btn"
              >
                💭 {prompt}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowChat(true)}
            className="btn btn-primary btn-lg start-chat-btn"
          >
            💬 Start a Conversation
          </button>
        </div>
      ) : (
        <div className="card">
          <div className="chat-header">
            <h2>💬 Supportive Chat</h2>
            <button onClick={resetChat} className="btn btn-outline btn-sm">
              🔄 Start Over
            </button>
          </div>
          <p className="chat-disclaimer">
            This is a supportive AI, not a licensed therapist. For serious mental health concerns,
            please speak with a professional.
          </p>
          <ChatInterface
            feature="mental-health"
            messages={messages}
            onSendMessage={handleMessage}
            onMessagesChange={setMessages}
            onSessionChange={setCurrentSessionId}
            isLoading={isLoading}
            error={error}
            placeholder="Share what's on your mind..."
            welcomeMessage="👋 **Hi there. I'm here to listen.**

It's okay to feel stressed, worried, or overwhelmed. The college application process is hard, especially when you're aiming to study abroad.

What's on your mind today?"
          />
        </div>
      )}
    </div>
  )
}
