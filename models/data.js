const users = [
  {
    id: 1,
    name: 'Admin Recruiter',
    email: 'admin@smartjob.com',
    password: 'admin123',
    role: 'recruiter'
  }
];

const jobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechPulse',
    location: 'Remote',
    type: 'Full-time',
    salary: '80k - 100k',
    description: 'Build modern user interfaces with React and TypeScript.',
    postedAt: '2026-04-25',
    applications: []
  },
  {
    id: 2,
    title: 'Data Analyst',
    company: 'Insight Labs',
    location: 'New York, NY',
    type: 'Contract',
    salary: '60k - 75k',
    description: 'Analyze hiring trends and deliver actionable reports.',
    postedAt: '2026-04-24',
    applications: []
  }
];

module.exports = { users, jobs };
