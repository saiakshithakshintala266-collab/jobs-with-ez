const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');
const router = express.Router();

// Apply for job
router.post('/', auth, async (req, res) => {
  try {
    const { jobId, resume, coverLetter, additionalInfo } = req.body;

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'Already applied for this job' });
    }

    const application = new Application({
      job: jobId,
      applicant: req.user.id,
      resume,
      coverLetter,
      additionalInfo
    });

    await application.save();
    
    // Populate job details
    await application.populate('job');
    res.status(201).json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applications for employer's jobs
router.get('/employer/my-job-applications', auth, async (req, res) => {
  try {
    // Check if user is employer
    if (req.user.role !== 'employer' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only employers can access this' });
    }

    // Find all jobs posted by this employer
    const employerJobs = await Job.find({ postedBy: req.user.id });
    const jobIds = employerJobs.map(job => job._id);

    // Find applications for these jobs
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('job')
      .populate('applicant', 'name email phone')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's applications
router.get('/my-applications', auth, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user.id })
      .populate('job')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update application status
router.put('/:id', auth, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user owns the application or is the job poster
    if (application.applicant.toString() !== req.user.id && 
        application.job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = req.body.status;
    await application.save();

    res.json(application);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;