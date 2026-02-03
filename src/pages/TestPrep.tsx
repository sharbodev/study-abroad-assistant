import './PageLayout.css'

export default function TestPrep() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>SAT & IELTS Preparation</h1>
        <p>
          Standardized tests are part of most applications, but you don't need expensive courses. 
          Free resources can get you there.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>📚 Free SAT Resources</h2>
          <ul>
            <li><strong>Khan Academy</strong> – Official SAT practice, free and personalized</li>
            <li><strong>College Board</strong> – Official practice tests and question bank</li>
            <li><strong>Bluebook app</strong> – Take full-length digital SAT practice tests</li>
          </ul>
          <p>Tip: Many test-optional schools exist. Check if your target colleges require SAT/ACT.</p>
        </section>

        <section className="card content-card">
          <h2>🌍 Free IELTS Resources</h2>
          <ul>
            <li><strong>British Council / IDP</strong> – Free sample tests and preparation materials</li>
            <li><strong>YouTube</strong> – Channels like E2 IELTS, IELTS Liz for strategies</li>
            <li><strong>IELTS.org</strong> – Official information and practice</li>
          </ul>
          <p>Tip: Duolingo English Test is accepted by many universities and is cheaper than IELTS.</p>
        </section>

        <section className="card content-card">
          <h2>Study Plan</h2>
          <p>Start 2–3 months before your test date. Practice consistently: 30–60 minutes daily beats cramming.</p>
        </section>
      </div>
    </div>
  )
}
