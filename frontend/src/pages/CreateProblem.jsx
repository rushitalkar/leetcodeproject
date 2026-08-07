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
  const [sampleCases, setSampleCases] = useState([{ input: '', output: '', explanation: '' }]);
  const [testCases, setTestCases] = useState([{ input: '', output: '' }]);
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
      const normalizedSampleCases = sampleCases
        .filter((item) => item.input.trim() || item.output.trim() || item.explanation.trim())
        .map((item) => ({
          input: item.input.trim(),
          output: item.output.trim(),
          explanation: item.explanation.trim(),
        }));

      const normalizedTestCases = testCases
        .filter((item) => item.input.trim() || item.output.trim())
        .map((item) => ({
          input: item.input.trim(),
          output: item.output.trim(),
        }));

      const problemData = {
        title: title.trim(),
        description: description.trim(),
        difficulty,
        category: category.trim(),
        inputFormat: inputFormat.trim(),
        outputFormat: outputFormat.trim(),
        constraints: constraints.trim(),
        sampleTestCases: normalizedSampleCases,
        testCases: normalizedTestCases,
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

        <div className="space-y-4 rounded-3xl border border-dark-border/70 bg-dark-bg/40 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Sample Test Cases</h2>
            <button
              type="button"
              onClick={() => setSampleCases((prev) => [...prev, { input: '', output: '', explanation: '' }])}
              className="rounded-xl border border-brand/30 bg-brand/10 px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/20"
            >
              + Add Sample Case
            </button>
          </div>

          {sampleCases.map((sampleCase, index) => (
            <div key={index} className="rounded-2xl border border-dark-border/70 bg-dark-surface/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-300">Case {index + 1}</span>
                {sampleCases.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setSampleCases((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                    className="text-sm text-red-300 transition hover:text-red-200"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid gap-4 lg:grid-cols-3">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-gray-300">Input</span>
                  <textarea
                    value={sampleCase.input}
                    onChange={(e) => setSampleCases((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, input: e.target.value } : item))}
                    rows={4}
                    className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-gray-300">Output</span>
                  <textarea
                    value={sampleCase.output}
                    onChange={(e) => setSampleCases((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, output: e.target.value } : item))}
                    rows={4}
                    className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-gray-300">Explanation</span>
                  <textarea
                    value={sampleCase.explanation}
                    onChange={(e) => setSampleCases((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, explanation: e.target.value } : item))}
                    rows={4}
                    className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
                  />
                </label>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 rounded-3xl border border-dark-border/70 bg-dark-bg/40 p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Hidden Test Cases</h2>
            <button
              type="button"
              onClick={() => setTestCases((prev) => [...prev, { input: '', output: '' }])}
              className="rounded-xl border border-brand/30 bg-brand/10 px-3 py-2 text-sm font-semibold text-brand transition hover:bg-brand/20"
            >
              + Add Test Case
            </button>
          </div>

          {testCases.map((testCase, index) => (
            <div key={index} className="rounded-2xl border border-dark-border/70 bg-dark-surface/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-300">Case {index + 1}</span>
                {testCases.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTestCases((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                    className="text-sm text-red-300 transition hover:text-red-200"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-gray-300">Input</span>
                  <textarea
                    value={testCase.input}
                    onChange={(e) => setTestCases((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, input: e.target.value } : item))}
                    rows={4}
                    className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
                  />
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-gray-300">Output</span>
                  <textarea
                    value={testCase.output}
                    onChange={(e) => setTestCases((prev) => prev.map((item, itemIndex) => itemIndex === index ? { ...item, output: e.target.value } : item))}
                    rows={4}
                    className="w-full rounded-2xl border border-dark-border bg-dark-bg/70 px-4 py-3 text-sm text-white outline-none transition focus:border-brand"
                  />
                </label>
              </div>
            </div>
          ))}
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
