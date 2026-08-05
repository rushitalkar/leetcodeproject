import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api.js';

export default function CreateProblem() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [category, setCategory] = useState('Array');
  const [inputFormat, setInputFormat] = useState('');
  const [outputFormat, setOutputFormat] = useState('');
  const [constraints, setConstraints] = useState('');
  const [sampleInput, setSampleInput] = useState('');
  const [sampleOutput, setSampleOutput] = useState('');
  const [sampleExplanation, setSampleExplanation] = useState('');
  const [templateCode, setTemplateCode] = useState(`function solution() {\n  // Write your code here\n}`);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!title.trim() || !description.trim()) {
      setError('Please complete the title and description.');
      return;
    }

    setSubmitting(true);

    try {
      const problemData = {
        title: title.trim(),
        description: description.trim(),
        difficulty,
        category: category.trim(),
        inputFormat: inputFormat.trim(),
        outputFormat: outputFormat.trim(),
        constraints: constraints.trim(),
        sampleTestCases: sampleInput.trim() && sampleOutput.trim() ? [{ input: sampleInput.trim(), output: sampleOutput.trim(), explanation: sampleExplanation.trim() }] : [],
        testCases: [],
        templateCode: [{ language: 'javascript', code: templateCode }],
      };

      const created = await api.createProblem(problemData);
      setSuccess('Problem created successfully. Redirecting to problems list...');
      setTimeout(() => {
        navigate(`/problems/${created.slug}`);
      }, 1200);
    } catch (err) {
      setError(err.message || 'Failed to create problem.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold text-white">Create New Problem</h1>
        <p className="text-sm text-gray-400">Use the schema below to add a problem that appears in the challenge list.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 rounded-3xl border border-dark-border bg-dark-surface/80 p-8 shadow-xl shadow-black/10">
        <div className="grid gap-6 lg:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Example: Two Sum"
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Difficulty</span>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand cursor-pointer"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Category</span>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Example: Array"
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Input Format</span>
            <input
              value={inputFormat}
              onChange={(e) => setInputFormat(e.target.value)}
              placeholder="Example: First line contains n..."
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Output Format</span>
            <input
              value={outputFormat}
              onChange={(e) => setOutputFormat(e.target.value)}
              placeholder="Example: Print the number of pairs"
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Constraints</span>
            <input
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              placeholder="Example: 1 <= n <= 10^5"
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-gray-300">Description</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={8}
            placeholder="Describe the problem, examples, and any additional notes."
            className="w-full rounded-3xl border border-dark-border bg-dark-bg/70 px-4 py-4 text-sm text-white outline-none transition focus:border-brand"
          />
        </label>

        <div className="grid gap-6 lg:grid-cols-3">
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Sample Input</span>
            <input
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Sample Output</span>
            <input
              value={sampleOutput}
              onChange={(e) => setSampleOutput(e.target.value)}
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-gray-300">Explanation</span>
            <input
              value={sampleExplanation}
              onChange={(e) => setSampleExplanation(e.target.value)}
              className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
            />
          </label>
        </div>

        <label className="space-y-2">
          <span className="text-sm font-medium text-gray-300">Template Code</span>
          <textarea
            value={templateCode}
            onChange={(e) => setTemplateCode(e.target.value)}
            rows={8}
            className="w-full rounded-3xl border border-dark-border bg-dark-bg/70 px-4 py-4 text-sm font-mono text-white outline-none transition focus:border-brand"
          />
        </label>

        {error && <p className="rounded-2xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-200">{error}</p>}
        {success && <p className="rounded-2xl bg-green-500/10 border border-green-500/20 px-4 py-3 text-sm text-green-200">{success}</p>}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-gray-400">Create a new problem record using the problem schema.</p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-2xl bg-brand px-6 py-3 text-sm font-bold text-dark-bg transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Creating...' : 'Create Problem'}
          </button>
        </div>
      </form>
    </div>
  );
}
