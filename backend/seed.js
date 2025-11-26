const mongoose = require('mongoose');
const Job = require('./models/Job');

const seedJobs = async () => {
  try {
    const MONGODB_URI = 'mongodb+srv://saiakshithakshintala266_db_user:aksh123@portaldata.2shll09.mongodb.net/jobs-with-ez?retryWrites=true&w=majority';
    
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding');

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs');

    // Add sample jobs
    const sampleJobs = [
      {
        title: 'Frontend Developer',
        company: 'Tech Solutions Inc',
        description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building responsive web applications using Angular and TypeScript.',
        requirements: ['Angular', 'TypeScript', 'HTML/CSS', 'JavaScript'],
        location: 'Remote',
        salary: '$80,000 - $100,000',
        type: 'Full-time',
        category: 'Software Development'
      },
      {
        title: 'Backend Developer',
        company: 'Data Systems LLC',
        description: 'Join our backend team to develop scalable APIs and services. Experience with Node.js and MongoDB is required.',
        requirements: ['Node.js', 'MongoDB', 'Express.js', 'REST APIs'],
        location: 'New York, NY',
        salary: '$90,000 - $110,000',
        type: 'Full-time',
        category: 'Software Development'
      },
      {
        title: 'UX Designer',
        company: 'Creative Minds',
        description: 'We need a talented UX Designer to create beautiful and intuitive user interfaces for our products.',
        requirements: ['Figma', 'UI/UX Design', 'User Research', 'Prototyping'],
        location: 'San Francisco, CA',
        salary: '$70,000 - $90,000',
        type: 'Full-time',
        category: 'Design'
      },
      {
        title: 'DevOps Engineer',
        company: 'Cloud Services Corp',
        description: 'Looking for a DevOps Engineer to manage our cloud infrastructure and CI/CD pipelines.',
        requirements: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
        location: 'Remote',
        salary: '$100,000 - $130,000',
        type: 'Full-time',
        category: 'DevOps'
      },
      {
        title: 'Product Manager',
        company: 'Innovation Labs',
        description: 'Lead product development and work with cross-functional teams to deliver amazing products.',
        requirements: ['Product Management', 'Agile', 'User Stories', 'Roadmapping'],
        location: 'Boston, MA',
        salary: '$95,000 - $120,000',
        type: 'Full-time',
        category: 'Product'
      }
    ];

    await Job.insertMany(sampleJobs);
    console.log('Sample jobs added successfully');
    
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedJobs();