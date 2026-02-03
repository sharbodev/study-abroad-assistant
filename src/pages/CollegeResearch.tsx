import { Link } from 'react-router-dom'
import './PageLayout.css'


export default function CollegeResearch() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>College Research</h1>
        <p>
          Many universities offer generous financial aid to international students. 
          Harvard, Yale, Princeton, MIT, Stanford, and dozens more meet 100% of demonstrated need—no loans required.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>🇺🇸 US Colleges with Full Need-Based Aid</h2>
          <ul>
            <li><strong>Ivy League:</strong> Harvard, Yale, Princeton, Columbia, Penn, Brown, Dartmouth, Cornell</li>
            <li><strong>Stanford & MIT</strong> – meet full need for all admitted students</li>
            <li><strong>Amherst, Williams, Pomona</strong> – small liberal arts colleges, generous aid</li>
            <li><strong>Duke, Northwestern, Vanderbilt</strong> – offer substantial need-based aid</li>
          </ul>
          <p>These schools are "need-blind" for US citizens; some extend the same to internationals. Check each college's financial aid page.</p>
        </section>

        <section className="card content-card">
          <h2>🇪🇺 European Options (Low/No Tuition)</h2>
          <ul>
            <li><strong>Germany:</strong> Public universities—often €0–€400/semester for internationals</li>
            <li><strong>Norway:</strong> Free tuition for EU/EEA; some programs free for all</li>
            <li><strong>Netherlands:</strong> Lower tuition than US/UK, many programs in English</li>
            <li><strong>France:</strong> Low tuition at public universities</li>
          </ul>
        </section>

        <section className="card content-card">
          <h2>Next Steps</h2>
          <p>1. Create a list of 10–15 schools that match your goals and offer aid.</p>
          <p>2. Check deadlines—US Early Decision is often Nov 1, Regular Decision Jan 1–15.</p>
          <p>3. Use the <Link to="/scholarships">Scholarships</Link> and <Link to="/css-profile">CSS Profile</Link> tools to fund your applications.</p>
        </section>
      </div>
    </div>
  )
}
