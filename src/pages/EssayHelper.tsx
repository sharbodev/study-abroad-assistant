import { useState, useEffect } from 'react'
import ChatInterface from '../components/ChatInterface'
import { brainstormEssay, analyzeEssay } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import type { ChatMessage } from '../services/ai-service'
import './PageLayout.css'
import './EssayHelper.css'

type Tab = 'brainstorm' | 'feedback' | 'tips'

export default function EssayHelper() {
  const [activeTab, setActiveTab] = useState<Tab>('brainstorm')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>()
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  // Feedback tab state
  const [essay, setEssay] = useState('')
  const [prompt, setPrompt] = useState('')
  const [feedback, setFeedback] = useState('')
  const [feedbackLoading, setFeedbackLoading] = useState(false)

  useEffect(() => {
    const lastSession = getLastSession('essay')
    if (lastSession) {
      setMessages(lastSession.messages)
      setCurrentSessionId(lastSession.id)
    }
  }, [])

  useEffect(() => {
    if (currentSessionId && messages.length > 0) {
      const session = {
        id: currentSessionId,
        feature: 'essay',
        name: `Essay Brainstorm ${new Date().toLocaleDateString()}`,
        messages,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      saveSession(session)
    }
  }, [messages, currentSessionId])

  const handleBrainstormMessage = async (message: string) => {
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: message }
    ]
    setMessages(newMessages)
    setIsLoading(true)
    setError(undefined)

    const response = await brainstormEssay(newMessages)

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

  const handleGetFeedback = async () => {
    if (!essay.trim()) {
      setError('Please paste your essay first.')
      return
    }

    setFeedbackLoading(true)
    setError(undefined)
    setFeedback('')

    const response = await analyzeEssay(essay, prompt || undefined)

    if (response.error) {
      setError(response.error)
    } else {
      setFeedback(response.content)
    }

    setFeedbackLoading(false)
  }

  const resetBrainstorm = () => {
    setMessages([])
    setError(undefined)
  }

  const resetFeedback = () => {
    setEssay('')
    setPrompt('')
    setFeedback('')
    setError(undefined)
  }

  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>✍️ Essay Helper</h1>
        <p>
          Your personal statement and supplemental essays matter. Use AI to brainstorm ideas,
          get feedback, and write essays that show who you really are.
        </p>
      </header>

      <div className="essay-tabs">
        <button
          className={`tab-button ${activeTab === 'brainstorm' ? 'active' : ''}`}
          onClick={() => setActiveTab('brainstorm')}
        >
          💭 Brainstorm
        </button>
        <button
          className={`tab-button ${activeTab === 'feedback' ? 'active' : ''}`}
          onClick={() => setActiveTab('feedback')}
        >
          📝 Get Feedback
        </button>
        <button
          className={`tab-button ${activeTab === 'tips' ? 'active' : ''}`}
          onClick={() => setActiveTab('tips')}
        >
          💡 Tips
        </button>
      </div>

      {activeTab === 'brainstorm' && (
        <div className="tab-content">
          <div className="card">
            <div className="section-header">
              <h2>Brainstorm Essay Ideas</h2>
              <button onClick={resetBrainstorm} className="btn btn-outline btn-sm">
                🔄 Start Over
              </button>
            </div>
            <p className="hint">Not sure what to write about? Chat with the AI about your experiences, and it will help you discover compelling stories.</p>
            <ChatInterface
              feature="essay"
              messages={messages}
              onSendMessage={handleBrainstormMessage}
              onMessagesChange={setMessages}
              onSessionChange={setCurrentSessionId}
              isLoading={isLoading}
              error={error}
              placeholder="Tell me about yourself, your experiences, challenges you've faced..."
              welcomeMessage="👋 **Hi! I'm here to help you find your story.**

I'll ask you questions about your life, experiences, and passions to help you discover compelling essay topics.

To start, tell me a bit about yourself: Where are you from? What do you love doing?"
            />
          </div>
        </div>
      )}

      {activeTab === 'feedback' && (
        <div className="tab-content">
          <div className="card">
            <div className="section-header">
              <h2>Get AI Feedback on Your Essay</h2>
              <button onClick={resetFeedback} className="btn btn-outline btn-sm">
                🔄 Clear
              </button>
            </div>

            <div className="feedback-form">
              <div className="form-group">
                <label htmlFor="prompt">Essay Prompt (Optional)</label>
                <input
                  id="prompt"
                  type="text"
                  placeholder="e.g., 'Why this college?' or 'Personal Statement'"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="essay">Your Essay</label>
                <textarea
                  id="essay"
                  placeholder="Paste your essay here..."
                  value={essay}
                  onChange={(e) => setEssay(e.target.value)}
                  className="essay-textarea"
                  rows={12}
                />
                <div className="word-count">
                  {essay.trim().split(/\s+/).filter(w => w).length} words
                </div>
              </div>

              <button
                onClick={handleGetFeedback}
                disabled={feedbackLoading || !essay.trim()}
                className="btn btn-primary btn-lg"
              >
                {feedbackLoading ? '⏳ Analyzing...' : '🔍 Get Feedback'}
              </button>

              {error && (
                <div className="error-message">
                  ⚠️ {error}
                </div>
              )}

              {feedback && (
                <div className="feedback-result">
                  <h3>📋 Feedback</h3>
                  <div className="feedback-content">
                    {feedback.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tips' && (
        <div className="tab-content content-grid">
          <section className="card content-card">
            <h2>✍️ Tips for Strong Essays</h2>
            <ul>
              <li><strong>Be specific.</strong> Tell a real story with concrete details—not generic statements.</li>
              <li><strong>Show, don't tell.</strong> Instead of "I'm resilient," describe a moment you overcame a challenge.</li>
              <li><strong>Be yourself.</strong> Your voice matters. Don't try to sound like someone else.</li>
              <li><strong>Answer the prompt.</strong> Stay focused on what they're asking.</li>
              <li><strong>Start with a hook.</strong> Open with something that grabs attention.</li>
              <li><strong>End with reflection.</strong> What did you learn? How did you grow?</li>
            </ul>
          </section>

          <section className="card content-card">
            <h2>📚 Common Prompts</h2>
            <div className="prompt-example">
              <h3>Personal Statement (650 words)</h3>
              <p>Share a story that reveals something meaningful about you. Focus on a specific moment or experience.</p>
            </div>
            <div className="prompt-example">
              <h3>Why this school?</h3>
              <p>Research specific programs, professors, or opportunities. Be genuine about why you're a good fit.</p>
            </div>
            <div className="prompt-example">
              <h3>Why this major?</h3>
              <p>Connect your past experiences to your future goals. Show your passion and preparation.</p>
            </div>
            <div className="prompt-example">
              <h3>Overcoming a challenge</h3>
              <p>Don't just describe the problem—focus on what you did and what you learned.</p>
            </div>
          </section>

          <section className="card content-card">
            <h2>⚠️ Common Mistakes</h2>
            <ul>
              <li>Writing what you think they want to hear instead of being authentic</li>
              <li>Using too many fancy words instead of clear language</li>
              <li>Telling instead of showing with specific examples</li>
              <li>Not proofreading for grammar and spelling errors</li>
              <li>Making it too general instead of focusing on one story</li>
              <li>Forgetting to answer the actual question asked</li>
            </ul>
          </section>
        </div>
      )}
    </div>
  )
}
