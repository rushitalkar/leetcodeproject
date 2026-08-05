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

function generateSlug(title) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

// Create a new problem
router.post('/', async (req, res) => {
  const {
    title,
    description,
    difficulty,
    category,
    inputFormat,
    outputFormat,
    constraints,
    sampleTestCases = [],
    testCases = [],
    templateCode = [],
  } = req.body;

  if (!title || !description || !difficulty || !category) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const slug = generateSlug(title);
    const existingProblem = await Problem.findOne({ slug });
    if (existingProblem) {
      return res.status(409).json({ message: 'Problem with this title already exists' });
    }

    const problem = new Problem({
      title,
      slug,
      description,
      difficulty,
      category,
      inputFormat,
      outputFormat,
      constraints,
      sampleTestCases,
      testCases,
      templateCode,
    });

    await problem.save();

    res.status(201).json(problem);
  } catch (error) {
    console.error('Error creating problem:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
