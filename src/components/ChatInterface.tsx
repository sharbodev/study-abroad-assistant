import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import type { ChatMessage } from '../services/ai-service'
import {
    getSessionsByFeature,
    createSession,
    deleteSession,
    renameSession,
    type ChatSession
} from '../services/storage-service'
import './ChatInterface.css'

interface ChatInterfaceProps {
    feature: string // Which feature this chat is for
    messages: ChatMessage[]
    onSendMessage: (message: string) => void
    onMessagesChange?: (messages: ChatMessage[]) => void
    onSessionChange?: (sessionId: string | null) => void
    isLoading?: boolean
    placeholder?: string
    welcomeMessage?: string
    error?: string
}

export default function ChatInterface({
    feature,
    messages,
    onSendMessage,
    onMessagesChange,
    onSessionChange,
    isLoading = false,
    placeholder = 'Type your message...',
    welcomeMessage,
    error
}: ChatInterfaceProps) {
    const [input, setInput] = useState('')
    const [sessions, setSessions] = useState<ChatSession[]>([])
    const [currentSessionId, setCurrentSessionId] = useState<string | null>(null)
    const [showSessions, setShowSessions] = useState(false)
    const [isEditingName, setIsEditingName] = useState(false)
    const [editName, setEditName] = useState('')

    const messagesEndRef = useRef<HTMLDivElement>(null)
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    // Load sessions on mount
    useEffect(() => {
        loadSessions()
    }, [feature])

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, isLoading])

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
        }
    }, [input])

    const loadSessions = () => {
        const featureSessions = getSessionsByFeature(feature)
        setSessions(featureSessions)
    }

    const handleNewChat = () => {
        const newSession = createSession(feature)
        setCurrentSessionId(newSession.id)
        onMessagesChange?.([])
        onSessionChange?.(newSession.id)
        loadSessions()
        setShowSessions(false)
    }

    const handleLoadSession = (session: ChatSession) => {
        setCurrentSessionId(session.id)
        onMessagesChange?.(session.messages)
        onSessionChange?.(session.id)
        setShowSessions(false)
    }

    const handleDeleteSession = (sessionId: string, e: React.MouseEvent) => {
        e.stopPropagation()
        if (confirm('Delete this chat?')) {
            deleteSession(sessionId)
            if (currentSessionId === sessionId) {
                setCurrentSessionId(null)
                onMessagesChange?.([])
                onSessionChange?.(null)
            }
            loadSessions()
        }
    }

    const handleRenameSession = (sessionId: string) => {
        if (editName.trim()) {
            renameSession(sessionId, editName.trim())
            loadSessions()
            setIsEditingName(false)
            setEditName('')
        }
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (input.trim() && !isLoading) {
            onSendMessage(input.trim())
            setInput('')
            if (textareaRef.current) {
                textareaRef.current.style.height = 'auto'
            }
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit(e)
        }
    }

    const getCurrentSessionName = () => {
        if (!currentSessionId) return null
        const session = sessions.find(s => s.id === currentSessionId)
        return session?.name || 'Current Chat'
    }

    return (
        <div className="chat-interface">
            {/* Session Controls */}
            <div className="chat-controls">
                <button
                    className="btn-new-chat"
                    onClick={handleNewChat}
                    title="Start a new conversation"
                >
                    ➕ New Chat
                </button>

                <button
                    className="btn-sessions"
                    onClick={() => setShowSessions(!showSessions)}
                    title="View chat history"
                >
                    📚 History ({sessions.length})
                </button>

                {currentSessionId && (
                    <div className="current-session-name">
                        {isEditingName ? (
                            <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                onBlur={() => handleRenameSession(currentSessionId)}
                                onKeyDown={(e) => e.key === 'Enter' && handleRenameSession(currentSessionId)}
                                autoFocus
                                className="session-name-input"
                            />
                        ) : (
                            <span
                                onClick={() => {
                                    setIsEditingName(true)
                                    setEditName(getCurrentSessionName() || '')
                                }}
                                className="session-name-display"
                                title="Click to rename"
                            >
                                💬 {getCurrentSessionName()}
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Sessions Sidebar */}
            {showSessions && (
                <div className="sessions-sidebar">
                    <div className="sessions-header">
                        <h3>Chat History</h3>
                        <button onClick={() => setShowSessions(false)}>✕</button>
                    </div>
                    <div className="sessions-list">
                        {sessions.length === 0 ? (
                            <p className="no-sessions">No previous chats</p>
                        ) : (
                            sessions.map(session => (
                                <div
                                    key={session.id}
                                    className={`session-item ${currentSessionId === session.id ? 'active' : ''}`}
                                    onClick={() => handleLoadSession(session)}
                                >
                                    <div className="session-info">
                                        <div className="session-name">{session.name}</div>
                                        <div className="session-date">
                                            {new Date(session.updatedAt).toLocaleDateString()} · {session.messages.length} messages
                                        </div>
                                    </div>
                                    <button
                                        className="btn-delete-session"
                                        onClick={(e) => handleDeleteSession(session.id, e)}
                                        title="Delete chat"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}

            {/* Messages */}
            <div className="chat-messages">
                {welcomeMessage && messages.length === 0 && (
                    <div className="welcome-message">
                        <ReactMarkdown>{welcomeMessage}</ReactMarkdown>
                    </div>
                )}

                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`chat-message ${message.role}`}
                    >
                        <div className="message-avatar">
                            {message.role === 'user' ? '👤' : '🤖'}
                        </div>
                        <div className="message-content">
                            <ReactMarkdown>{message.content}</ReactMarkdown>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="chat-message assistant">
                        <div className="message-avatar">🤖</div>
                        <div className="message-content">
                            <div className="typing-indicator">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>
                        </div>
                    </div>
                )}

                {error && (
                    <div className="chat-error">
                        <strong>⚠️ Error:</strong> {error}
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form className="chat-input-form" onSubmit={handleSubmit}>
                <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={isLoading}
                    rows={1}
                    className="chat-input"
                />
                <button
                    type="submit"
                    disabled={!input.trim() || isLoading}
                    className="chat-send-button"
                >
                    {isLoading ? '⏳' : '✈️'}
                </button>
            </form>
        </div>
    )
}
