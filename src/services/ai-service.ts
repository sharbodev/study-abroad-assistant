export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AIResponse {
  content: string
  error?: string
}

// Rate limiting: Track requests per page load
let requestCount = 0
const MAX_REQUESTS_PER_SESSION = 100

// The server accepts at most 40 messages and 40,000 characters
const MAX_HISTORY = 30
const MAX_HISTORY_CHARS = 30_000

/** Keeps the newest messages that fit, starting with a user message. */
function recentMessages(messages: ChatMessage[]): ChatMessage[] {
  let start = messages.length - 1
  let chars = messages[start]?.content.length ?? 0
  while (start > 0 && messages.length - start < MAX_HISTORY) {
    chars += messages[start - 1].content.length
    if (chars > MAX_HISTORY_CHARS) break
    start--
  }
  while (start < messages.length - 1 && messages[start].role !== 'user') start++
  return messages.slice(start).map(({ role, content }) => ({ role, content }))
}

/** Calls our own server (api/ai.ts), which holds the Gemini key and the prompts. */
async function askAI(mode: string, messages: ChatMessage[]): Promise<AIResponse> {
  if (requestCount >= MAX_REQUESTS_PER_SESSION) {
    return { content: '', error: 'Rate limit reached. Please refresh the page to continue.' }
  }
  requestCount++

  try {
    const response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, messages: recentMessages(messages) }),
    })
    const data = await response.json()
    if (!response.ok) return { content: '', error: data.error ?? 'Something went wrong. Please try again.' }
    return { content: data.content }
  } catch (error) {
    console.error('AI Service Error:', error)
    return { content: '', error: 'Could not reach the AI service. Please try again.' }
  }
}

const ask = (mode: string, content: string) => askAI(mode, [{ role: 'user', content }])

/** Analyze an essay and provide feedback */
export function analyzeEssay(essay: string, prompt?: string): Promise<AIResponse> {
  return ask('essay-feedback', `${prompt ? `Essay Prompt: ${prompt}\n\n` : ''}Essay:\n${essay}\n\nPlease provide detailed feedback.`)
}

/** Generate a personalized study plan */
export function generateStudyPlan(
  testType: 'SAT' | 'IELTS',
  currentLevel: string,
  targetScore: string,
  timelineWeeks: number
): Promise<AIResponse> {
  const prompt = `Create a detailed ${timelineWeeks}-week study plan for a student preparing for the ${testType}.

Current Level: ${currentLevel}
Target Score: ${targetScore}
Available Time: ${timelineWeeks} weeks

Please provide:
1. Weekly breakdown of what to study
2. Recommended free resources
3. Practice test schedule
4. Tips for improvement
5. Realistic expectations

Format the plan in a clear, easy-to-follow structure with specific daily tasks.`

  return ask('study-plan', prompt)
}

export const mentalHealthChat = (messages: ChatMessage[]) => askAI('mental-health', messages)
export const scholarshipChat = (messages: ChatMessage[]) => askAI('scholarships', messages)
export const brainstormEssay = (messages: ChatMessage[]) => askAI('essay-brainstorm', messages)
export const testPrepTutor = (messages: ChatMessage[]) => askAI('test-prep', messages)
export const timeManagementChat = (messages: ChatMessage[]) => askAI('time-management', messages)
export const cssProfileChat = (messages: ChatMessage[]) => askAI('css-profile', messages)
