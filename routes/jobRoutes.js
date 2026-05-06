const express = require('express');
const {
  getJobs,
  getJobById,
  createJob,
  applyForJob,
  searchJobs
} = require('../controllers/jobController');

const router = express.Router();

router.get('/', searchJobs);
router.get('/:id', getJobById);
router.post('/', createJob);
router.post('/:id/apply', applyForJob);

module.exports = router;
