export interface Scholarship {
  id: string
  name: string
  amount: string
  deadline: string
  country: string
  eligibility: string
  description: string
}

export const scholarships: Scholarship[] = [
  {
    id: '1',
    name: 'Fullbright Scholarship',
    amount: 'Full tuition + living stipend',
    deadline: 'Varies by country',
    country: 'USA',
    eligibility: 'International students, varies by home country',
    description: 'One of the most prestigious scholarships for international students. Covers tuition, flights, and living expenses for graduate study in the US.',
  },
  {
    id: '2',
    name: 'Chevening Scholarship',
    amount: 'Full tuition + monthly stipend',
    deadline: 'November (annually)',
    country: 'UK',
    eligibility: 'International students from eligible countries',
    description: 'UK government scholarship for one-year Master\'s degree. Covers tuition fees and provides living allowance.',
  },
  {
    id: '3',
    name: 'Commonwealth Scholarship',
    amount: 'Full tuition + stipend',
    deadline: 'October (annually)',
    country: 'UK, Canada, others',
    eligibility: 'Citizens of Commonwealth countries',
    description: 'Funded by UK government. Covers tuition, flights, and living costs for Master\'s or PhD in Commonwealth nations.',
  },
  {
    id: '4',
    name: 'Need-Based Aid (US Colleges)',
    amount: 'Up to full tuition + room & board',
    deadline: 'Varies by college',
    country: 'USA',
    eligibility: 'International students with financial need',
    description: 'Many US colleges (Harvard, Yale, Princeton, MIT, Stanford, etc.) offer need-blind admission and meet 100% of demonstrated need for all admitted students.',
  },
  {
    id: '5',
    name: 'Erasmus Mundus',
    amount: 'Full tuition + €1,400/month stipend',
    deadline: 'January–February',
    country: 'Europe (multiple countries)',
    eligibility: 'International students worldwide',
    description: 'Joint Master\'s programs across European universities. Full scholarship includes tuition, travel, and living allowance.',
  },
  {
    id: '6',
    name: 'DAAD Scholarship',
    amount: '€934/month + tuition waiver',
    deadline: 'October–November',
    country: 'Germany',
    eligibility: 'International students, varies by program',
    description: 'German Academic Exchange Service funds Master\'s and PhD study in Germany. Many German universities charge no tuition.',
  },
  {
    id: '7',
    name: 'Turkiye Burslari',
    amount: 'Full tuition + stipend + housing',
    deadline: 'February',
    country: 'Turkey',
    eligibility: 'International students under 21 (undergrad) or under 30 (grad)',
    description: 'Turkish government scholarship covers everything: tuition, flights, housing, health insurance, and monthly allowance.',
  },
  {
    id: '8',
    name: 'Chinese Government Scholarship (CSC)',
    amount: 'Full tuition + stipend + accommodation',
    deadline: 'January–April',
    country: 'China',
    eligibility: 'International students, age limits vary',
    description: 'Covers tuition, accommodation, medical insurance, and monthly living allowance for degree programs in China.',
  },
]
