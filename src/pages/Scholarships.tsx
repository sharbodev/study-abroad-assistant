import { useState, useMemo } from 'react'
import { scholarships } from '../data/scholarships'
import type { Scholarship } from '../data/scholarships'
import './Scholarships.css'

export default function Scholarships() {
  const [search, setSearch] = useState('')
  const [countryFilter, setCountryFilter] = useState('')

  const filtered = useMemo(() => {
    return scholarships.filter((s) => {
      const matchSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.description.toLowerCase().includes(search.toLowerCase()) ||
        s.eligibility.toLowerCase().includes(search.toLowerCase())
      const matchCountry = !countryFilter || s.country.toLowerCase().includes(countryFilter.toLowerCase())
      return matchSearch && matchCountry
    })
  }, [search, countryFilter])

  const countries = useMemo(() => {
    const set = new Set(scholarships.map((s) => s.country))
    return Array.from(set).sort()
  }, [])

  return (
    <div className="scholarships-page">
      <header className="page-header">
        <h1>Find Scholarships</h1>
        <p>
          Thousands of students study abroad for free every year. These scholarships can cover tuition, 
          living costs, and sometimes even flights. Don't assume it's too expensive—apply.
        </p>
      </header>

      <div className="filters">
        <input
          type="text"
          placeholder="Search by name, description, or eligibility..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <select
          value={countryFilter}
          onChange={(e) => setCountryFilter(e.target.value)}
          className="country-select"
        >
          <option value="">All Countries</option>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="results-count">
        {filtered.length} scholarship{filtered.length !== 1 ? 's' : ''} found
      </div>

      <div className="scholarship-list">
        {filtered.map((scholarship) => (
          <ScholarshipCard key={scholarship.id} scholarship={scholarship} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-results">No scholarships match your search. Try different keywords.</p>
      )}
    </div>
  )
}

function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  return (
    <article className="scholarship-card card">
      <div className="scholarship-header">
        <h3>{scholarship.name}</h3>
        <span className="country-badge">{scholarship.country}</span>
      </div>
      <p className="amount">{scholarship.amount}</p>
      <p className="deadline">Deadline: {scholarship.deadline}</p>
      <p className="description">{scholarship.description}</p>
      <p className="eligibility"><strong>Eligibility:</strong> {scholarship.eligibility}</p>
    </article>
  )
}
