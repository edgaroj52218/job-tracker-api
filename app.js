const express = require('express');
const app = express();

app.use(express.json());

let jobs = [];
let nextId = 1;

// Add a job
app.post('/jobs', (req, res) => {
  const { company, role, status } = req.body;
  if (!company || !role) {
    return res.status(400).json({ error: 'company and role are required' });
  }
  const job = { id: nextId++, company, role, status: status || 'applied' };
  jobs.push(job);
  res.status(201).json(job);
});

// Get all jobs
app.get('/jobs', (req, res) => {
  res.json(jobs);
});

// Get one job
app.get('/jobs/:id', (req, res) => {
  const job = jobs.find(j => j.id === parseInt(req.params.id));
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

// Update a job
app.put('/jobs/:id', (req, res) => {
  const job = jobs.find(j => j.id === parseInt(req.params.id));
  if (!job) return res.status(404).json({ error: 'Job not found' });
  const { company, role, status } = req.body;
  if (company) job.company = company;
  if (role) job.role = role;
  if (status) job.status = status;
  res.json(job);
});

// Delete a job
app.delete('/jobs/:id', (req, res) => {
  const index = jobs.findIndex(j => j.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Job not found' });
  jobs.splice(index, 1);
  res.status(204).send();
});

module.exports = app;