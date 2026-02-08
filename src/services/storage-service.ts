import type { ChatMessage } from './ai-service'

export interface ChatSession {
    id: string
    name: string
    feature: string // 'essay', 'mental-health', 'scholarships', 'test-prep', 'css-profile', 'time-management'
    messages: ChatMessage[]
    createdAt: number
    updatedAt: number
}

const STORAGE_KEY = 'study-abroad-chat-sessions'
const MAX_SESSIONS_PER_FEATURE = 10

/**
 * Get all chat sessions
 */
export function getAllSessions(): ChatSession[] {
    try {
        const data = localStorage.getItem(STORAGE_KEY)
        return data ? JSON.parse(data) : []
    } catch (error) {
        console.error('Error loading sessions:', error)
        return []
    }
}

/**
 * Get sessions for a specific feature
 */
export function getSessionsByFeature(feature: string): ChatSession[] {
    const allSessions = getAllSessions()
    return allSessions
        .filter(s => s.feature === feature)
        .sort((a, b) => b.updatedAt - a.updatedAt)
}

/**
 * Get a specific session by ID
 */
export function getSession(id: string): ChatSession | null {
    const sessions = getAllSessions()
    return sessions.find(s => s.id === id) || null
}

/**
 * Save or update a chat session
 */
export function saveSession(session: ChatSession): void {
    try {
        const sessions = getAllSessions()
        const existingIndex = sessions.findIndex(s => s.id === session.id)

        session.updatedAt = Date.now()

        if (existingIndex >= 0) {
            sessions[existingIndex] = session
        } else {
            sessions.push(session)

            // Clean up old sessions for this feature
            const featureSessions = sessions.filter(s => s.feature === session.feature)
            if (featureSessions.length > MAX_SESSIONS_PER_FEATURE) {
                // Sort by update time and remove oldest
                featureSessions.sort((a, b) => b.updatedAt - a.updatedAt)
                const toRemove = featureSessions.slice(MAX_SESSIONS_PER_FEATURE)
                toRemove.forEach(old => {
                    const idx = sessions.findIndex(s => s.id === old.id)
                    if (idx >= 0) sessions.splice(idx, 1)
                })
            }
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
    } catch (error) {
        console.error('Error saving session:', error)
    }
}

/**
 * Create a new chat session
 */
export function createSession(feature: string, name?: string): ChatSession {
    const session: ChatSession = {
        id: `${feature}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: name || `Chat ${new Date().toLocaleDateString()}`,
        feature,
        messages: [],
        createdAt: Date.now(),
        updatedAt: Date.now()
    }

    saveSession(session)
    return session
}

/**
 * Delete a chat session
 */
export function deleteSession(id: string): void {
    try {
        const sessions = getAllSessions()
        const filtered = sessions.filter(s => s.id !== id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    } catch (error) {
        console.error('Error deleting session:', error)
    }
}

/**
 * Rename a chat session
 */
export function renameSession(id: string, newName: string): void {
    const session = getSession(id)
    if (session) {
        session.name = newName
        saveSession(session)
    }
}

/**
 * Export sessions as JSON file
 */
export function exportSessions(): void {
    const sessions = getAllSessions()
    const dataStr = JSON.stringify(sessions, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })

    const link = document.createElement('a')
    link.href = URL.createObjectURL(dataBlob)
    link.download = `study-abroad-chats-${new Date().toISOString().split('T')[0]}.json`
    link.click()
}

/**
 * Import sessions from JSON file
 */
export function importSessions(file: File): Promise<number> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = (e) => {
            try {
                const imported = JSON.parse(e.target?.result as string) as ChatSession[]
                const existing = getAllSessions()

                // Merge, avoiding duplicates
                let addedCount = 0
                imported.forEach(session => {
                    if (!existing.find(s => s.id === session.id)) {
                        existing.push(session)
                        addedCount++
                    }
                })

                localStorage.setItem(STORAGE_KEY, JSON.stringify(existing))
                resolve(addedCount)
            } catch (error) {
                reject(error)
            }
        }

        reader.onerror = () => reject(reader.error)
        reader.readAsText(file)
    })
}

/**
 * Clear all sessions (use with caution!)
 */
export function clearAllSessions(): void {
    if (confirm('Are you sure you want to delete all chat history? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY)
    }
}

/**
 * Get the most recent session for a feature
 */
export function getLastSession(feature: string): ChatSession | null {
    const sessions = getSessionsByFeature(feature)
    return sessions.length > 0 ? sessions[0] : null
}
