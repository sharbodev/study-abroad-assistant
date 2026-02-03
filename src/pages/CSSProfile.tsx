import { Link } from 'react-router-dom'
import './PageLayout.css'

export default function CSSProfile() {
  return (
    <div className="page-layout">
      <header className="page-header">
        <h1>CSS Profile Guide</h1>
        <p>
          The CSS Profile is used by many US colleges to determine your financial need. 
          It's more detailed than the FAFSA and is required for need-based aid at most private universities.
        </p>
      </header>

      <div className="content-grid">
        <section className="card content-card">
          <h2>What You'll Need</h2>
          <ul>
            <li>Tax returns (yours and your parents')</li>
            <li>Bank statements</li>
            <li>Records of assets (property, investments)</li>
            <li>Information about family size and number in college</li>
          </ul>
          <p>Gather these documents before you start. The form asks for detailed financial information.</p>
        </section>

        <section className="card content-card">
          <h2>Fee Waivers</h2>
          <p>If your family income is low, you may qualify for a fee waiver. The first application costs around $25; each additional school is about $16. Check College Board's fee waiver criteria—many students qualify.</p>
        </section>

        <section className="card content-card">
          <h2>Step-by-Step</h2>
          <ol>
            <li>Create an account at <a href="https://cssprofile.collegeboard.org" target="_blank" rel="noopener noreferrer">cssprofile.collegeboard.org</a></li>
            <li>Add the schools that require the CSS Profile</li>
            <li>Complete the form with your family's financial data</li>
            <li>Submit and pay (or request a fee waiver)</li>
          </ol>
          <p>Deadlines vary by school—often aligned with admission deadlines. Don't wait until the last minute.</p>
        </section>
      </div>
    </div>
  )
}
