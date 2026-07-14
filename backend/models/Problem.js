import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
  },
  description: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  inputFormat: String,
  outputFormat: String,
  constraints: String,
  sampleTestCases: [{
    input: { type: String, required: true },
    output: { type: String, required: true },
    explanation: String,
  }],
  testCases: [{
    input: { type: String, required: true },
    output: { type: String, required: true },
  }],
  templateCode: [{
    language: { type: String, required: true },
    code: { type: String, required: true },
    functionName: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Problem = mongoose.model('Problem', problemSchema);
export default Problem;
