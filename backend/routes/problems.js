import express from 'express';
import Problem from '../models/Problem.js';

const router = express.Router();

// Get all problems
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, search } = req.query;
    let query = {};

    if (category) {
      query.category = category;
    }
    if (difficulty) {
      query.difficulty = difficulty;
    }
    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    // Select fields to return in list view (exclude testCases)
    const problems = await Problem.find(query).select('title slug difficulty category sampleTestCases templateCode');
    res.json(problems);
  } catch (error) {
    console.error('Error fetching problems:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a single problem by slug
router.get('/:slug', async (req, res) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug })
      .select('-testCases'); // Exclude hidden test cases

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json(problem);
  } catch (error) {
    console.error('Error fetching problem details:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
