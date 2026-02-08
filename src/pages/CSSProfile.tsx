import { useState, useEffect } from 'react'
import { cssProfileChat } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import ChatInterface from '../components/ChatInterface'
import type { ChatMessage } from '../services/ai-service'
import './CSSProfile.css'

export default function CSSProfile() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  useEffect(() => {
    // Load last session if exists
    const lastSession = getLastSession('css-profile')
    if (lastSession) {
      setMessages(lastSession.messages)
      setCurrentSessionId(lastSession.id)
    }
  }, [])

  // Auto-save messages to current session
  useEffect(() => {
    if (currentSessionId && messages.length > 0) {
      const session = {
        id: currentSessionId,
        feature: 'css-profile',
        name: `CSS Profile Help ${new Date().toLocaleDateString()}`,
        messages,
        createdAt: Date.now(),
        updatedAt: Date.now()
      }
      saveSession(session)
    }
  }, [messages, currentSessionId])

  const handleSendMessage = async (content: string) => {
    const userMessage: ChatMessage = { role: 'user', content }
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setError('')

    try {
      const response = await cssProfileChat([...messages, userMessage])

      if (response.error) {
        setError(response.error)
      } else {
        const assistantMessage: ChatMessage = {
          role: 'assistant',
          content: response.content
        }
        setMessages(prev => [...prev, assistantMessage])
      }
    } catch (err) {
      setError('Failed to get response. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const welcomeMessage = `# 💰 CSS Profile Assistant

The CSS Profile helps determine your financial aid eligibility at many U.S. colleges. I'm here to help you understand and complete it!

**I can help you with:**
📋 Understanding what the CSS Profile is and why you need it
📄 Explaining what documents you'll need
💡 Answering confusing questions (especially for international students)
💵 Understanding fee waivers and how to apply
⚠️ Avoiding common mistakes
🏫 Finding which schools require CSS Profile

**Try asking:**
- "What's the difference between CSS Profile and FAFSA?"
- "What documents do I need to complete the CSS Profile?"
- "How do I answer questions about my parents' assets?"
- "Can I get a fee waiver for the CSS Profile?"
- "What if my parents are divorced or separated?"`

  return (
    <div className="css-profile-page">
      <div className="page-header">
        <h1>💰 CSS Profile Guide</h1>
        <p>Get help completing your financial aid application</p>
      </div>

      <div className="content-grid">
        <div className="info-section">
          <div className="info-card highlight-card">
            <h3>⚠️ Important Info</h3>
            <p><strong>What is it?</strong> The CSS Profile is a financial aid form required by many private colleges to determine your aid eligibility.</p>
            <p><strong>Cost:</strong> ~$25 for first school, ~$16 per additional school (fee waivers available!)</p>
            <p><strong>Deadline:</strong> Varies by school (often Oct-Nov for Early Action, Feb for Regular Decision)</p>
            <p><strong>Website:</strong> <a href="https://cssprofile.collegeboard.org" target="_blank" rel="noopener noreferrer">cssprofile.collegeboard.org</a></p>
          </div>

          <div className="info-card">
            <h3>📄 Documents You'll Need</h3>
            <ul>
              <li>✓ Tax returns (yours and parents')</li>
              <li>✓ Bank statements</li>
              <li>✓ Records of assets (property, investments)</li>
              <li>✓ Business/farm information (if applicable)</li>
              <li>✓ Untaxed income records</li>
              <li>✓ Information about family size</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>💡 Pro Tips</h3>
            <ul>
              <li>Start gathering documents early</li>
              <li>Be honest and accurate - don't guess!</li>
              <li>Check if you qualify for a fee waiver</li>
              <li>Save your work frequently</li>
              <li>Submit before each school's deadline</li>
              <li>Keep copies of everything you submit</li>
            </ul>
          </div>
        </div>

        <div className="chat-section">
          <ChatInterface
            feature="css-profile"
            messages={messages}
            onSendMessage={handleSendMessage}
            onMessagesChange={setMessages}
            onSessionChange={setCurrentSessionId}
            isLoading={isLoading}
            error={error}
            welcomeMessage={welcomeMessage}
            placeholder="Ask about CSS Profile questions..."
          />
        </div>
      </div>
    </div>
  )
}
