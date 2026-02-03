import './PageLayout.css'

export default function TimeManagement() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>Time Management</h1>
        <p>
          Applying abroad involves many deadlines. Stay organized so you don't miss important dates.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>📅 Key Deadlines (US)</h2>
          <ul>
            <li><strong>Early Decision / Early Action:</strong> Usually November 1</li>
            <li><strong>Regular Decision:</strong> January 1–15</li>
            <li><strong>Financial aid (CSS Profile, FAFSA):</strong> Often same as or close to admission deadlines</li>
            <li><strong>Scholarships:</strong> Varies—some as early as September, many in winter</li>
          </ul>
        </section>

        <section className="card content-card">
          <h2>🌍 Key Deadlines (UK / Europe)</h2>
          <ul>
            <li><strong>UCAS (UK):</strong> October 15 (Oxford/Cambridge), January 31 (most others)</li>
            <li><strong>Chevening:</strong> November</li>
            <li><strong>Erasmus Mundus:</strong> January–February</li>
          </ul>
        </section>

        <section className="card content-card">
          <h2>Coming Soon</h2>
          <p>We'll add a customizable timeline and checklist so you can track your progress and never miss a deadline.</p>
        </section>
      </div>
    </div>
  )
}
