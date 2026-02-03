import './PageLayout.css'

export default function MentalHealth() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>Mental Health</h1>
        <p>
          Applying abroad can be stressful. It's normal to feel overwhelmed, anxious, or unsure. 
          Taking care of your mental health is part of succeeding.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>💚 It's Okay to Struggle</h2>
          <p>Rejection is part of the process—even the best students get rejected. A "no" from one school doesn't define you. Many successful people were rejected from their dream schools.</p>
          <p>If you feel stuck, talk to someone: a teacher, counselor, parent, or friend. You don't have to do this alone.</p>
        </section>

        <section className="card content-card">
          <h2>Simple Practices</h2>
          <ul>
            <li><strong>Rest.</strong> Sleep matters. Burnout hurts your applications and your health.</li>
            <li><strong>Move.</strong> A short walk or exercise can clear your head.</li>
            <li><strong>Breathe.</strong> When anxious, try 4-7-8: breathe in 4 counts, hold 7, out 8.</li>
            <li><strong>Limit comparison.</strong> Everyone's path is different. Focus on your own progress.</li>
          </ul>
        </section>

        <section className="card content-card">
          <h2>Coming Soon: AI Support</h2>
          <p>We're building a supportive AI chat that can listen and offer encouragement. It won't replace professional help, but it can be a safe space when you need to vent or get perspective.</p>
          <p><em>If you're in crisis, please reach out to a mental health professional or helpline in your country.</em></p>
        </section>
      </div>
    </div>
  )
}
