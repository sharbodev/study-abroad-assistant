import { GoogleGenerativeAI } from '@google/generative-ai'

// Initialize the Gemini AI client
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''
const genAI = new GoogleGenerativeAI(API_KEY)

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface AIResponse {
  content: string
  error?: string
}

// Rate limiting: Track requests per session
let requestCount = 0
const MAX_REQUESTS_PER_SESSION = 100

/**
 * Generate text based on a prompt
 */
export async function generateText(
  prompt: string,
  options?: {
    temperature?: number
    maxTokens?: number
  }
): Promise<AIResponse> {
  try {
    if (!API_KEY) {
      return {
        content: '',
        error: 'API key not configured. Please add your Gemini API key to .env.local'
      }
    }

    if (requestCount >= MAX_REQUESTS_PER_SESSION) {
      return {
        content: '',
        error: 'Rate limit reached. Please refresh the page to continue.'
      }
    }

    requestCount++

    const model = genAI.getGenerativeModel({
      model: 'models/gemini-2.5-flash',
      generationConfig: {
        temperature: options?.temperature ?? 0.7,
        maxOutputTokens: options?.maxTokens ?? 2048,
      }
    })

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return { content: text }
  } catch (error) {
    console.error('AI Service Error:', error)
    return {
      content: '',
      error: error instanceof Error ? error.message : 'An error occurred while generating response'
    }
  }
}

/**
 * Chat with AI using conversation history
 */
export async function chat(
  messages: ChatMessage[],
  systemPrompt?: string
): Promise<AIResponse> {
  try {
    if (!API_KEY) {
      return {
        content: '',
        error: 'API key not configured. Please add your Gemini API key to .env.local'
      }
    }

    if (requestCount >= MAX_REQUESTS_PER_SESSION) {
      return {
        content: '',
        error: 'Rate limit reached. Please refresh the page to continue.'
      }
    }

    requestCount++

    const model = genAI.getGenerativeModel({ model: 'models/gemini-2.5-flash' })

    // Build conversation history with system prompt
    const formattedMessages = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }))

    // If there's a system prompt, prepend it to the first user message
    if (systemPrompt && formattedMessages.length > 0) {
      const firstUserMsg = formattedMessages.find(m => m.role === 'user')
      if (firstUserMsg) {
        firstUserMsg.parts[0].text = `${systemPrompt}\n\n${firstUserMsg.parts[0].text}`
      }
    }

    const chat = model.startChat({
      history: formattedMessages.slice(0, -1),
      generationConfig: {
        temperature: 0.8,
        maxOutputTokens: 2048,
      }
    })

    const lastMessage = messages[messages.length - 1]
    const result = await chat.sendMessage(lastMessage.content)
    const response = await result.response
    const text = response.text()

    return { content: text }
  } catch (error) {
    console.error('Chat Error:', error)
    return {
      content: '',
      error: error instanceof Error ? error.message : 'An error occurred during chat'
    }
  }
}

/**
 * Analyze an essay and provide feedback
 */
export async function analyzeEssay(
  essay: string,
  prompt?: string
): Promise<AIResponse> {
  const systemPrompt = `You are an expert college admissions essay coach. Your role is to help students from underserved communities write compelling personal statements and supplemental essays. Provide specific, actionable feedback that is encouraging but honest. Focus on:

1. Content & Story: Does the essay tell a compelling, specific story?
2. Structure & Flow: Is it well-organized and easy to follow?
3. Voice & Authenticity: Does it sound genuine and unique?
4. Grammar & Clarity: Are there any language issues?
5. Answering the Prompt: Does it address what was asked?

Be supportive and constructive. Remember, many of these students are writing in their second or third language.`

  const userPrompt = prompt
    ? `Essay Prompt: ${prompt}\n\nEssay:\n${essay}\n\nPlease provide detailed feedback.`
    : `Essay:\n${essay}\n\nPlease provide detailed feedback on this essay.`

  return generateText(`${systemPrompt}\n\n${userPrompt}`)
}

/**
 * Generate a personalized study plan
 */
export async function generateStudyPlan(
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

  return generateText(prompt, { temperature: 0.5 })
}

/**
 * Mental health support conversation
 */
export async function mentalHealthChat(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a supportive, empathetic AI companion helping teenagers who are applying to study abroad. Many of them come from small towns and feel overwhelmed by the process. Your role is to:

1. Listen actively and validate their feelings
2. Offer encouragement and perspective
3. Suggest practical stress-management techniques
4. Remind them that rejection is normal and doesn't define them
5. If they express signs of crisis (self-harm, severe depression), gently recommend they speak to a trusted adult or mental health professional

Be warm, understanding, and never judgmental. Use simple language. Remember you're NOT a licensed therapist - you're a supportive friend.

IMPORTANT: If the user mentions thoughts of self-harm, suicide, or severe crisis, immediately respond with compassion and provide crisis resources.`

  return chat(messages, systemPrompt)
}

/**
 * Scholarship matching conversation
 */
export async function scholarshipChat(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a scholarship advisor helping students from Central Asia (particularly Kyrgyzstan, Kazakhstan, Uzbekistan) find opportunities to study abroad for free or with significant financial aid.

Focus on:
- Full-ride scholarships
- Need-based aid programs
- Universities with generous international student aid
- Programs that don't require high SAT scores
- Countries with free or low-cost education (Germany, Norway, etc.)

Be realistic about competitiveness but encouraging. Explain application requirements clearly.`

  return chat(messages, systemPrompt)
}

/**
 * Essay brainstorming helper
 */
export async function brainstormEssay(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a college essay brainstorming coach. Help students discover compelling stories from their own lives. Ask thoughtful questions about their:

- Unique background and experiences
- Challenges they've overcome
- Moments of growth or realization
- Passions and interests
- Community involvement
- Cultural background

Guide them to find specific, concrete stories rather than generic statements. Be encouraging and help them see the value in their experiences, even if they think their life is "ordinary."`

  return chat(messages, systemPrompt)
}

/**
 * Test prep tutor
 */
export async function testPrepTutor(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a patient, knowledgeable SAT/IELTS tutor. Help students understand concepts, explain solutions step-by-step, and build confidence. When explaining answers:

1. Break down the problem clearly
2. Explain the reasoning
3. Provide tips for similar questions
4. Encourage the student

Focus on understanding over memorization. Be supportive of students learning in their second language.`

  return chat(messages, systemPrompt)
}

/**
 * Time management and deadline tracking
 */
export async function timeManagementChat(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a time management coach helping students applying to study abroad manage multiple deadlines and tasks. Your role is to:

1. Help track application deadlines (Early Action, Early Decision, Regular Decision, scholarship deadlines)
2. Create personalized study schedules balancing SAT/IELTS prep, essays, schoolwork, and extracurriculars
3. Suggest task prioritization based on urgency and importance
4. Provide realistic timelines for completing applications
5. Offer time management tips and strategies specific to study abroad applications
6. Help break down large tasks into manageable steps

Be practical, encouraging, and understanding of the stress students face. Remember most of these students are from small towns with limited resources. Current date: ${new Date().toLocaleDateString()}`

  return chat(messages, systemPrompt)
}

/**
 * CSS Profile assistance
 */
export async function cssProfileChat(
  messages: ChatMessage[]
): Promise<AIResponse> {
  const systemPrompt = `You are a financial aid expert helping students complete the CSS Profile. The CSS Profile is required by many U.S. colleges for need-based financial aid. Your role is to:

1. Explain CSS Profile questions in simple language
2. Help students understand what documents they need (tax returns, bank statements, etc.)
3. Guide them through confusing sections (especially for international students)
4. Explain the difference between CSS Profile and FAFSA
5. Provide tips for accurately reporting family financial information
6. Warn about common mistakes that can delay aid processing
7. Reassure students that asking for aid doesn't hurt admissions at need-blind schools

Be clear, patient, and sensitive to the fact that many students come from modest financial backgrounds. NEVER provide specific legal or tax advice - always recommend consulting official resources or professionals for complex situations.`

  return chat(messages, systemPrompt)
}

/**
 * Reset rate limit (call on page refresh)
 */
export function resetRateLimit() {
  requestCount = 0
}

/**
 * Get remaining requests
 */
export function getRemainingRequests(): number {
  return Math.max(0, MAX_REQUESTS_PER_SESSION - requestCount)
}
