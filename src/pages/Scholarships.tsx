import { useState, useMemo, useEffect } from 'react'
import ChatInterface from '../components/ChatInterface'
import { scholarshipChat } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import type { ChatMessage } from '../services/ai-service'
import { scholarships } from '../data/scholarships'
import type { Scholarship } from '../data/scholarships'
import './Scholarships.css'

export default function Scholarships() {
  const [search, setSearch] = useState('')
  const [countryFilter, setCountryFilter] = useState('')
  const [showAI, setShowAI] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>()
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  useEffect(() => {
    const lastSession = getLastSession('scholarships')
    if (lastSession) {
      setMessages(lastSession.messages)
      setCurrentSessionId(lastSession.id)
    }
  }, [])

  useEffect(() => {
    if (currentSessionId && messages.length > 0) {
      const session = {
        id: currentSessionId,
        feature: 'scholarships',
        name: `Scholarship Search ${new Date().toLocaleDateString()}`,
        messages,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      saveSession(session)
    }
  }, [messages, currentSessionId])

  const filtered = useMemo(() => {
    return scholarships.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase()) ||
        s.eligibility.toLowerCase().includes(search.toLowerCase())
      const matchCountry = !countryFilter || s.country.toLowerCase().includes(countryFilter.toLowerCase())
      return matchSearch && matchCountry
    })
  }, [search, countryFilter])

  const countries = useMemo(() => {
    const set = new Set(scholarships.map((s) => s.country))
    return Array.from(set).sort()
  }, [])

  const handleAIMessage = async (message: string) => {
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: message }
    ]
    setMessages(newMessages)
    setIsLoading(true)
    setError(undefined)

    const response = await scholarshipChat(newMessages)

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

  const resetAI = () => {
    setMessages([])
    setError(undefined)
  }

  return (
    <div className="scholarships-page">
      <header className="page-header">
        <h1>💰 Find Scholarships</h1>
        <p>
          Thousands of students study abroad for free every year. These scholarships can cover tuition,
          living costs, and sometimes even flights. Don't assume it's too expensive—apply.
        </p>
      </header>

      <div className="action-buttons">
        <button
          className={`mode-btn ${!showAI ? 'active' : ''}`}
          onClick={() => setShowAI(false)}
        >
          🔍 Browse Scholarships
        </button>
        <button
          className={`mode-btn ${showAI ? 'active' : ''}`}
          onClick={() => setShowAI(true)}
        >
          🤖 AI Scholarship Advisor
        </button>
      </div>

      {!showAI ? (
        <>
          <div className="filters">
            <input
              type="text"
              placeholder="Search by name, description, or eligibility..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="country-select"
            >
              <option value="">All Countries</option>
              {countries.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="results-count">
            {filtered.length} scholarship{filtered.length !== 1 ? 's' : ''} found
          </div>

          <div className="scholarship-list">
            {filtered.map((scholarship) => (
              <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="no-results">No scholarships match your search. Try different keywords.</p>
          )}
        </>
      ) : (
        <div className="card ai-advisor-section">
          <div className="section-header">
            <h2>🤖 Personal Scholarship Advisor</h2>
            <button onClick={resetAI} className="btn btn-outline btn-sm">
              🔄 Start Over
            </button>
          </div>
          <p className="hint">
            Tell the AI about your background, interests, and goals. It will help you find scholarships
            that match your profile and give you application strategies.
          </p>
          <ChatInterface
            feature="scholarships"
            messages={messages}
            onSendMessage={handleAIMessage}
            onMessagesChange={setMessages}
            onSessionChange={setCurrentSessionId}
            isLoading={isLoading}
            error={error}
            placeholder="Tell me about yourself, your goals, and what you're looking for..."
            welcomeMessage="👋 **Hi! I'm your scholarship advisor.**

I'll help you find scholarships that match your profile. To get started, tell me:

1. What country are you from?
2. What do you want to study?
3. Which countries interest you for studying abroad?
4. What are your academic strengths? (grades, test scores, extracurriculars)
5. Do you need full financial aid or partial?"
          />
        </div>
      )}
    </div>
  )
}

function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  return (
    <article className="scholarship-card card">
      <div className="scholarship-header">
        <h3>{scholarship.name}</h3>
        <span className="country-badge">{scholarship.country}</span>
      </div>
      <p className="amount">{scholarship.amount}</p>
      <p className="deadline">Deadline: {scholarship.deadline}</p>
      <p className="description">{scholarship.description}</p>
      <p className="eligibility"><strong>Eligibility:</strong> {scholarship.eligibility}</p>
    </article>
  )
}
