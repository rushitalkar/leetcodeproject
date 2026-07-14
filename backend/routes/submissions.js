import express from 'express';
import vm from 'vm';
import { authMiddleware } from '../middleware/auth.js';
import Problem from '../models/Problem.js';
import Submission from '../models/Submission.js';
import User from '../models/User.js';

const router = express.Router();

// Helper to execute Javascript code in VM
function executeJavascript(code, functionName, args) {
  const scriptCode = `
    ${code}
    const result = ${functionName}(...${JSON.stringify(args)});
    JSON.stringify(result);
  `;
  
  const context = vm.createContext({});
  const script = new vm.Script(scriptCode);
  // Run with 1.5s timeout
  const output = script.runInContext(context, { timeout: 1500 });
  return JSON.parse(output);
}

// Submit code
router.post('/', authMiddleware, async (req, res) => {
  const { problemId, code, language } = req.body;
  const userId = req.user.id;

  try {
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    const template = problem.templateCode.find(t => t.language === language);
    const functionName = template ? template.functionName : 'solve';

    let status = 'Accepted';
    let testCasesPassed = 0;
    const totalTestCases = problem.testCases.length;
    let errorMessage = '';

    if (language === 'javascript') {
      try {
        for (let i = 0; i < totalTestCases; i++) {
          const tc = problem.testCases[i];
          const args = JSON.parse(tc.input);
          const expected = JSON.parse(tc.output);

          const result = executeJavascript(code, functionName, args);

          // Compare result with expected
          if (JSON.stringify(result) === JSON.stringify(expected)) {
            testCasesPassed++;
          } else {
            status = 'Wrong Answer';
            // We can stop at first failing test case or check all. Let's check all to show progress (e.g. 3/5 passed).
          }
        }
      } catch (err) {
        testCasesPassed = 0;
        if (err.code === 'ERR_SCRIPT_EXECUTION_TIMEOUT' || err.message.includes('timeout')) {
          status = 'Time Limit Exceeded';
          errorMessage = 'Time Limit Exceeded (Execution exceeded 1500ms)';
        } else {
          status = 'Runtime Error';
          errorMessage = err.stack ? err.stack.split('\n')[0] : err.message;
        }
      }
    } else {
      // Mock execution for other languages
      status = 'Accepted';
      testCasesPassed = totalTestCases;
    }

    // Create Submission
    const submission = new Submission({
      user: userId,
      problem: problemId,
      code,
      language,
      status,
      testCasesPassed,
      totalTestCases,
      errorMessage: errorMessage || undefined,
    });

    await submission.save();

    // If accepted, update user's solvedProblems and points
    if (status === 'Accepted') {
      const user = await User.findById(userId);
      if (user) {
        const hasSolved = user.solvedProblems.includes(problemId);
        if (!hasSolved) {
          user.solvedProblems.push(problemId);
          // 10 points for solving a problem
          user.points += 10;
          await user.save();
        }
      }
    }

    res.status(201).json(submission);
  } catch (error) {
    console.error('Submission error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Run code (temporary execution, doesn't save submission)
router.post('/run', authMiddleware, async (req, res) => {
  const { problemId, code, language, customInput } = req.body;

  try {
    const problem = await Problem.findById(problemId);
    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    const template = problem.templateCode.find(t => t.language === language);
    const functionName = template ? template.functionName : 'solve';

    // We run the code on the first sample testcase or customInput if provided
    let inputArgs;
    let expectedOutput;

    if (customInput) {
      try {
        inputArgs = JSON.parse(customInput);
      } catch (e) {
        return res.status(400).json({ message: 'Custom input must be a valid JSON array of arguments, e.g. [[2,7,11,15], 9]' });
      }
    } else if (problem.testCases && problem.testCases.length > 0) {
      inputArgs = JSON.parse(problem.testCases[0].input);
      expectedOutput = JSON.parse(problem.testCases[0].output);
    } else {
      return res.status(400).json({ message: 'No test cases available to run' });
    }

    let output;
    let runStatus = 'Success';
    let errorMessage = '';

    if (language === 'javascript') {
      try {
        output = executeJavascript(code, functionName, inputArgs);
      } catch (err) {
        runStatus = 'Runtime Error';
        errorMessage = err.message;
      }
    } else {
      output = expectedOutput || 'Execution simulated success';
    }

    res.json({
      status: runStatus,
      input: JSON.stringify(inputArgs),
      expected: expectedOutput ? JSON.stringify(expectedOutput) : undefined,
      output: JSON.stringify(output),
      errorMessage,
    });
  } catch (error) {
    console.error('Run code error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get submissions history for current user for a specific problem
router.get('/history/:problemId', authMiddleware, async (req, res) => {
  try {
    const submissions = await Submission.find({
      user: req.user.id,
      problem: req.params.problemId,
    })
    .sort({ createdAt: -1 })
    .limit(20);

    res.json(submissions);
  } catch (error) {
    console.error('Error fetching submissions history:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get global list of submissions (recent submissions across platform)
router.get('/recent', async (req, res) => {
  try {
    const submissions = await Submission.find()
      .populate('user', 'username')
      .populate('problem', 'title slug')
      .sort({ createdAt: -1 })
      .limit(10);
      
    res.json(submissions);
  } catch (error) {
    console.error('Error fetching recent submissions:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
