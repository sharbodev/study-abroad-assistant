import { useState, useEffect } from 'react'
import { timeManagementChat } from '../services/ai-service'
import { saveSession, getLastSession } from '../services/storage-service'
import ChatInterface from '../components/ChatInterface'
import type { ChatMessage } from '../services/ai-service'
import './TimeManagement.css'

export default function TimeManagement() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)

  useEffect(() => {
    // Load last session if exists
    const lastSession = getLastSession('time-management')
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
        feature: 'time-management',
        name: `Time Plan ${new Date().toLocaleDateString()}`,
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
      const response = await timeManagementChat([...messages, userMessage])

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

  const welcomeMessage = `# ⏰ Time Management Assistant

I'm here to help you manage your study abroad application journey! I can help you with:

📅 **Track Deadlines** - Early Action, Regular Decision, scholarship deadlines, etc.
📚 **Create Study Schedules** - Balance SAT/IELTS prep, essays, and schoolwork
✅ **Prioritize Tasks** - Figure out what to focus on first
🎯 **Break Down Big Tasks** - Make overwhelming projects manageable
💡 **Time Management Tips** - Strategies to stay organized and reduce stress

Current Date: ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}

**Try asking:**
- "Help me create a schedule for the next 3 months"
- "I have 5 deadlines in November, how should I prioritize?"
- "How much time should I spend on essays vs test prep?"
- "What are the typical application deadlines for US universities?"`

  return (
    <div className="time-management-page">
      <div className="page-header">
        <h1>⏰ Time Management</h1>
        <p>Stay organized, meet deadlines, and reduce stress</p>
      </div>

      <div className="content-grid">
        <div className="chat-section">
          <ChatInterface
            feature="time-management"
            messages={messages}
            onSendMessage={handleSendMessage}
            onMessagesChange={setMessages}
            onSessionChange={setCurrentSessionId}
            isLoading={isLoading}
            error={error}
            welcomeMessage={welcomeMessage}
            placeholder="Ask about deadlines, schedules, or priorities..."
          />
        </div>

        <div className="resources-section">
          <div className="resource-card">
            <h3>📅 Important Deadlines</h3>
            <ul>
              <li><strong>Early Action/Decision:</strong> Nov 1</li>
              <li><strong>Regular Decision:</strong> Jan 1-15</li>
              <li><strong>Common App Opens:</strong> Aug 1</li>
              <li><strong>CSS Profile Opens:</strong> Oct 1</li>
              <li><strong>SAT Test Dates:</strong> Monthly (check collegeboard.org)</li>
              <li><strong>IELTS:</strong> Multiple dates monthly</li>
            </ul>
          </div>

          <div className="resource-card">
            <h3>✅ Application Checklist</h3>
            <ul>
              <li>☐ Research colleges (June-August)</li>
              <li>☐ Prepare for SAT/IELTS (ongoing)</li>
              <li>☐ Write Common App essay (Aug-Oct)</li>
              <li>☐ Request recommendation letters (Sept)</li>
              <li>☐ Complete CSS Profile (Oct-Nov)</li>
              <li>☐ Write supplemental essays (Oct-Dec)</li>
              <li>☐ Submit applications (Nov-Jan)</li>
            </ul>
          </div>

          <div className="resource-card">
            <h3>💡 Time Management Tips</h3>
            <ul>
              <li>Start early - give yourself extra time</li>
              <li>Set weekly goals and track progress</li>
              <li>Use a calendar app for deadlines</li>
              <li>Break large tasks into small steps</li>
              <li>Schedule specific times for applications</li>
              <li>Don't procrastinate on essays!</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
