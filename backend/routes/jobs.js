const express = require('express');
const Job = require('../models/Job');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single job
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/employer/my-jobs', auth, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create job (for future admin features)
router.post('/', auth, async (req, res) => {
  try {
    const job = new Job({ ...req.body, postedBy: req.user.id });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/employer/create', auth, async (req, res) => {
  try {
    const { title, company, description, requirements, location, salary, type, category } = req.body;

    // Check if user is employer or admin
    if (req.user.role !== 'employer' && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Only employers can post jobs' });
    }

    if (!title || !description || !location || !type || !category) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const job = new Job({
      title,
      company: req.user.role === 'employer' ? req.user.company : company,
      description,
      requirements: Array.isArray(requirements) ? requirements : [requirements],
      location,
      salary: salary || 'Not Specified',
      type,
      category,
      postedBy: req.user.id,
      isActive: true 
    });

    await job.save();
    await job.populate('postedBy', 'name email');
    res.status(201).json(job);
  } catch (error) {
     console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error while creating job' });
  }
});

router.put('/employer/:id/status', auth, async (req, res) => {
  try {
    const { isActive } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user owns the job
    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    job.isActive = isActive;
    await job.save();

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/search', async (req, res) => {
  try {
    const { searchTerm, location, category, type, salaryRange, experience } = req.body;
    
    let query = { isActive: true };
    
    // Text search across multiple fields
    if (searchTerm) {
      query.$or = [
        { title: { $regex: searchTerm, $options: 'i' } },
        { description: { $regex: searchTerm, $options: 'i' } },
        { company: { $regex: searchTerm, $options: 'i' } },
        { requirements: { $in: [new RegExp(searchTerm, 'i')] } }
      ];
    }
    
    // Location filter
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    // Category filter
    if (category) {
      query.category = category;
    }
    
    // Job type filter
    if (type && type.length > 0) {
      query.type = { $in: type };
    }
    
    // Experience filter
    if (experience) {
      query.experience = experience;
    }

    const jobs = await Job.find(query).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/employer/my-jobs', auth, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;