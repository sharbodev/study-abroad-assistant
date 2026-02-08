import { useState, useEffect } from 'react'
import ChatInterface from '../components/ChatInterface'
import { testPrepTutor, generateStudyPlan } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import type { ChatMessage } from '../services/ai-service'
import './PageLayout.css'
import './TestPrep.css'

type Tab = 'tutor' | 'study-plan' | 'resources'

export default function TestPrep() {
  const [activeTab, setActiveTab] = useState<Tab>('resources')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>()
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  // Study plan state
  const [testType, setTestType] = useState<'SAT' | 'IELTS'>('SAT')
  const [currentLevel, setCurrentLevel] = useState('')
  const [targetScore, setTargetScore] = useState('')
  const [timelineWeeks, setTimelineWeeks] = useState(12)
  const [studyPlan, setStudyPlan] = useState('')
  const [planLoading, setPlanLoading] = useState(false)

  useEffect(() => {
    const lastSession = getLastSession('test-prep')
    if (lastSession) {
      setMessages(lastSession.messages)
      setCurrentSessionId(lastSession.id)
    }
  }, [])

  useEffect(() => {
    if (currentSessionId && messages.length > 0) {
      const session = {
        id: currentSessionId,
        feature: 'test-prep',
        name: `Test Prep ${new Date().toLocaleDateString()}`,
        messages,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      saveSession(session)
    }
  }, [messages, currentSessionId])

  const handleTutorMessage = async (message: string) => {
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: message }
    ]
    setMessages(newMessages)
    setIsLoading(true)
    setError(undefined)

    const response = await testPrepTutor(newMessages)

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

  const handleGeneratePlan = async () => {
    if (!currentLevel || !targetScore) {
      setError('Please fill in all fields.')
      return
    }

    setPlanLoading(true)
    setError(undefined)
    setStudyPlan('')

    const response = await generateStudyPlan(testType, currentLevel, targetScore, timelineWeeks)

    if (response.error) {
      setError(response.error)
    } else {
      setStudyPlan(response.content)
    }

    setPlanLoading(false)
  }

  const resetTutor = () => {
    setMessages([])
    setError(undefined)
  }

  const resetPlan = () => {
    setStudyPlan('')
    setError(undefined)
  }

  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>📚 SAT & IELTS Preparation</h1>
        <p>
          Standardized tests are part of most applications, but you don't need expensive courses.
          Use free resources and AI tutoring to prepare effectively.
        </p>
      </header>

      <div className="test-prep-tabs">
        <button
          className={`tab-button ${activeTab === 'resources' ? 'active' : ''}`}
          onClick={() => setActiveTab('resources')}
        >
          📚 Free Resources
        </button>
        <button
          className={`tab-button ${activeTab === 'study-plan' ? 'active' : ''}`}
          onClick={() => setActiveTab('study-plan')}
        >
          📅 Study Plan
        </button>
        <button
          className={`tab-button ${activeTab === 'tutor' ? 'active' : ''}`}
          onClick={() => setActiveTab('tutor')}
        >
          🤖 AI Tutor
        </button>
      </div>

      {activeTab === 'resources' && (
        <div className="content-grid">
          <section className="card content-card">
            <h2>📚 Free SAT Resources</h2>
            <ul>
              <li>
                <strong>Khan Academy</strong> – Official SAT practice, free and personalized
                <br />
                <a href="https://www.khanacademy.org/sat" target="_blank" rel="noopener noreferrer">
                  khanacademy.org/sat
                </a>
              </li>
              <li>
                <strong>College Board</strong> – Official practice tests and question bank
                <br />
                <a href="https://satsuite.collegeboard.org/" target="_blank" rel="noopener noreferrer">
                  satsuite.collegeboard.org
                </a>
              </li>
              <li>
                <strong>Bluebook app</strong> – Take full-length digital SAT practice tests
              </li>
            </ul>
            <p className="tip">💡 Tip: Many test-optional schools exist. Check if your target colleges require SAT/ACT.</p>
          </section>

          <section className="card content-card">
            <h2>🌍 Free IELTS Resources</h2>
            <ul>
              <li>
                <strong>British Council / IDP</strong> – Free sample tests and preparation materials
                <br />
                <a href="https://www.ielts.org/" target="_blank" rel="noopener noreferrer">
                  ielts.org
                </a>
              </li>
              <li>
                <strong>YouTube</strong> – Channels like E2 IELTS, IELTS Liz for strategies
              </li>
              <li>
                <strong>Cambridge IELTS Books</strong> – Practice tests from past exams
              </li>
            </ul>
            <p className="tip">💡 Tip: Duolingo English Test is accepted by many universities and is cheaper than IELTS.</p>
          </section>

          <section className="card content-card">
            <h2>📖 Study Tips</h2>
            <ul>
              <li><strong>Start early:</strong> 2–3 months before your test date</li>
              <li><strong>Consistent practice:</strong> 30–60 minutes daily beats cramming</li>
              <li><strong>Take practice tests:</strong> Under real time conditions</li>
              <li><strong>Review mistakes:</strong> Understand why you got answers wrong</li>
              <li><strong>Focus on weak areas:</strong> Don't just practice what you're already good at</li>
              <li><strong>Build vocabulary:</strong> Read English articles, books, and news</li>
            </ul>
          </section>
        </div>
      )}

      {activeTab === 'study-plan' && (
        <div className="tab-content">
          <div className="card">
            <div className="section-header">
              <h2>📅 Generate Your Study Plan</h2>
              <button onClick={resetPlan} className="btn btn-outline btn-sm">
                🔄 Clear
              </button>
            </div>

            <div className="plan-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Test Type</label>
                  <select
                    value={testType}
                    onChange={(e) => setTestType(e.target.value as 'SAT' | 'IELTS')}
                    className="input"
                  >
                    <option value="SAT">SAT</option>
                    <option value="IELTS">IELTS</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Timeline (weeks)</label>
                  <input
                    type="number"
                    value={timelineWeeks}
                    onChange={(e) => setTimelineWeeks(parseInt(e.target.value) || 12)}
                    min="4"
                    max="24"
                    className="input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Current Level</label>
                <input
                  type="text"
                  placeholder={testType === 'SAT' ? 'e.g., 1200 or "beginner"' : 'e.g., Band 5.5 or "intermediate"'}
                  value={currentLevel}
                  onChange={(e) => setCurrentLevel(e.target.value)}
                  className="input"
                />
              </div>

              <div className="form-group">
                <label>Target Score</label>
                <input
                  type="text"
                  placeholder={testType === 'SAT' ? 'e.g., 1400' : 'e.g., Band 7.0'}
                  value={targetScore}
                  onChange={(e) => setTargetScore(e.target.value)}
                  className="input"
                />
              </div>

              <button
                onClick={handleGeneratePlan}
                disabled={planLoading || !currentLevel || !targetScore}
                className="btn btn-primary btn-lg"
              >
                {planLoading ? '⏳ Creating Plan...' : '✨ Generate Study Plan'}
              </button>

              {error && (
                <div className="error-message">
                  ⚠️ {error}
                </div>
              )}

              {studyPlan && (
                <div className="study-plan-result">
                  <h3>📋 Your Personalized Study Plan</h3>
                  <div className="plan-content">
                    {studyPlan.split('\n').map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tutor' && (
        <div className="tab-content">
          <div className="card">
            <div className="section-header">
              <h2>🤖 AI Tutor</h2>
              <button onClick={resetTutor} className="btn btn-outline btn-sm">
                🔄 Start Over
              </button>
            </div>
            <p className="hint">
              Ask questions about SAT/IELTS concepts, get help solving problems, or request practice questions.
              The AI tutor will explain step-by-step and help you understand.
            </p>
            <ChatInterface
              feature="test-prep"
              messages={messages}
              onSendMessage={handleTutorMessage}
              onMessagesChange={setMessages}
              onSessionChange={setCurrentSessionId}
              isLoading={isLoading}
              error={error}
              placeholder="Ask a question or request practice problems..."
              welcomeMessage="👋 **Hi! I'm your SAT & IELTS tutor.**

I can help you with:
- Explaining concepts you don't understand
- Solving practice problems step-by-step
- Generating practice questions
- Study strategies and tips

What would you like to work on today?"
            />
          </div>
        </div>
      )}
    </div>
  )
}
