import './PageLayout.css'

export default function EssayHelper() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>Essay Helper</h1>
        <p>
          Your personal statement and supplemental essays matter. They help admissions officers see 
          who you are beyond your grades and test scores.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>✍️ Tips for Strong Essays</h2>
          <ul>
            <li><strong>Be specific.</strong> Tell a real story with concrete details—not generic statements.</li>
            <li><strong>Show, don't tell.</strong> Instead of "I'm resilient," describe a moment you overcame a challenge.</li>
            <li><strong>Be yourself.</strong> Your voice matters. Don't try to sound like someone else.</li>
            <li><strong>Answer the prompt.</strong> Stay focused on what they're asking.</li>
          </ul>
        </section>

        <section className="card content-card">
          <h2>Common Prompts</h2>
          <p><strong>Personal Statement (650 words):</strong> Share a story that reveals something meaningful about you.</p>
          <p><strong>Why this school?</strong> Research specific programs, professors, or opportunities. Be genuine.</p>
          <p><strong>Why this major?</strong> Connect your past experiences to your future goals.</p>
        </section>

        <section className="card content-card">
          <h2>Coming Soon</h2>
          <p>AI-powered essay feedback and brainstorming will be added here. For now, share drafts with teachers, counselors, or trusted friends for feedback.</p>
        </section>
      </div>
    </div>
  )
}
