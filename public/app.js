const apiBase = '/api';

const searchForm = document.querySelector('#search-form');
const jobsList = document.querySelector('#jobs-list');
const jobForm = document.querySelector('#job-form');
const authResult = document.querySelector('#auth-result');
const applyForm = document.querySelector('#apply-form');
const authForm = document.querySelector('#auth-form');

const renderJobs = (jobs) => {
  jobsList.innerHTML = jobs.length
    ? jobs.map((job) => `
      <div class="job-item">
        <strong>${job.title}</strong>
        <div>${job.company} · ${job.location}</div>
        <div>${job.type} · ${job.salary}</div>
        <p>${job.description}</p>
        <small>Posted: ${job.postedAt}</small>
      </div>
    `).join('')
    : '<p>No jobs found.</p>';
};

const fetchJobs = async (query = {}) => {
  const queryString = new URLSearchParams(query).toString();
  const url = `${apiBase}/jobs${queryString ? `?${queryString}` : ''}`;

  const response = await fetch(url);
  const data = await response.json();
  renderJobs(data);
};

searchForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = document.querySelector('#title').value;
  const location = document.querySelector('#location').value;
  const company = document.querySelector('#company').value;

  await fetchJobs({ title, location, company });
});

jobForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    title: document.querySelector('#job-title').value,
    company: document.querySelector('#job-company').value,
    location: document.querySelector('#job-location').value,
    type: document.querySelector('#job-type').value,
    salary: document.querySelector('#job-salary').value,
    description: document.querySelector('#job-description').value
  };

  const response = await fetch(`${apiBase}/jobs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  if (response.ok) {
    document.querySelector('#job-form').reset();
    fetchJobs();
    alert('Job posted successfully!');
  } else {
    alert(result.error || 'Unable to post job');
  }
});

const showMessage = (target, text) => {
  target.innerHTML = `<div class="message">${text}</div>`;
};

const registerButton = document.querySelector('#register-button');
const loginButton = document.querySelector('#login-button');

registerButton.addEventListener('click', async () => {
  const payload = {
    name: document.querySelector('#user-name').value,
    email: document.querySelector('#user-email').value,
    password: document.querySelector('#user-password').value
  };

  const response = await fetch(`${apiBase}/users/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  showMessage(authResult, response.ok ? `Registered successfully: ${result.user.name}` : result.error);
});

loginButton.addEventListener('click', async () => {
  const payload = {
    email: document.querySelector('#user-email').value,
    password: document.querySelector('#user-password').value
  };

  const response = await fetch(`${apiBase}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  showMessage(authResult, response.ok ? `Login successful. Welcome, ${result.user.name}` : result.error);
});

applyForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    userId: document.querySelector('#apply-user-id').value,
    coverLetter: document.querySelector('#cover-letter').value
  };

  const jobId = document.querySelector('#apply-job-id').value;
  const response = await fetch(`${apiBase}/jobs/${jobId}/apply`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  showMessage(applyForm.querySelector('#apply-result') || applyResult, response.ok ? 'Application submitted successfully!' : result.error);
});

fetchJobs();
