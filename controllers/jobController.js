const { jobs, users } = require('../models/data');

const getJobs = (req, res) => {
  res.json(jobs);
};

const searchJobs = (req, res) => {
  const { title, location, company } = req.query;
  const filtered = jobs.filter((job) => {
    const matchesTitle = title ? job.title.toLowerCase().includes(title.toLowerCase()) : true;
    const matchesLocation = location ? job.location.toLowerCase().includes(location.toLowerCase()) : true;
    const matchesCompany = company ? job.company.toLowerCase().includes(company.toLowerCase()) : true;
    return matchesTitle && matchesLocation && matchesCompany;
  });

  res.json(filtered);
};

const getJobById = (req, res) => {
  const job = jobs.find((item) => item.id === Number(req.params.id));
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }
  res.json(job);
};

const createJob = (req, res) => {
  const { title, company, location, type, salary, description } = req.body;

  if (!title || !company || !location || !type || !salary || !description) {
    return res.status(400).json({ error: 'All job fields are required' });
  }

  const newJob = {
    id: jobs.length + 1,
    title,
    company,
    location,
    type,
    salary,
    description,
    postedAt: new Date().toISOString().slice(0, 10),
    applications: []
  };

  jobs.push(newJob);
  res.status(201).json(newJob);
};

const applyForJob = (req, res) => {
  const job = jobs.find((item) => item.id === Number(req.params.id));
  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  const { userId, coverLetter } = req.body;
  const user = users.find((item) => item.id === Number(userId));
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const application = {
    id: job.applications.length + 1,
    userId: user.id,
    userName: user.name,
    appliedAt: new Date().toISOString(),
    coverLetter: coverLetter || ''
  };

  job.applications.push(application);
  res.status(201).json({ message: 'Application submitted', application });
};

module.exports = {
  getJobs,
  searchJobs,
  getJobById,
  createJob,
  applyForJob
};
