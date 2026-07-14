import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { Play, Send, ChevronLeft, RefreshCw, Terminal, CheckCircle, XCircle, AlertTriangle, History, AlignLeft } from 'lucide-react';
import { api } from '../utils/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Workspace() {
  const { slug } = useParams();
  const { user, openAuthModal, refreshProfile } = useAuth();
  
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Editor State
  const [language, setLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  
  // Tabs on Left Pane: 'description' | 'history'
  const [leftTab, setLeftTab] = useState('description');
  const [submissions, setSubmissions] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Execution / Results State
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [activeOutputTab, setActiveOutputTab] = useState('console'); // 'console' | 'testcase'

  // Fetch problem details
  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await api.getProblemBySlug(slug);
        setProblem(data);
        
        // Find default template
        const jsTemplate = data.templateCode.find(t => t.language === 'javascript');
        if (jsTemplate) {
          setCode(jsTemplate.code);
          setLanguage('javascript');
        } else if (data.templateCode.length > 0) {
          setCode(data.templateCode[0].code);
          setLanguage(data.templateCode[0].language);
        }
      } catch (err) {
        console.error('Error fetching problem details:', err);
        setError('Problem not found or API error');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [slug]);

  // Load submissions history when switching to history tab
  useEffect(() => {
    if (leftTab === 'history' && problem && user) {
      fetchHistory();
    }
  }, [leftTab, problem, user]);

  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const data = await api.getSubmissionHistory(problem._id);
      setSubmissions(data);
    } catch (err) {
      console.error('Error fetching submissions history:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    if (problem) {
      const template = problem.templateCode.find(t => t.language === lang);
      if (template) {
        setCode(template.code);
      }
    }
  };

  const handleResetCode = () => {
    if (window.confirm('Reset code to default template? This will erase your current code.')) {
      handleLanguageChange(language);
    }
  };

  const handleRun = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setRunning(true);
    setRunResult(null);
    setSubmitResult(null);
    setActiveOutputTab('console');
    
    try {
      const result = await api.runCode(problem._id, code, language);
      setRunResult(result);
    } catch (err) {
      console.error('Run failed:', err);
      setRunResult({
        status: 'Runtime Error',
        errorMessage: err.message || 'Unknown network error',
      });
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!user) {
      openAuthModal('login');
      return;
    }
    setSubmitting(true);
    setSubmitResult(null);
    setRunResult(null);
    setActiveOutputTab('console');

    try {
      const result = await api.submitCode(problem._id, code, language);
      setSubmitResult(result);
      // Refresh profile data to sync solved problems list and score
      await refreshProfile();
      // If we are on history tab or completed successfully, update history
      if (leftTab === 'history') {
        fetchHistory();
      }
    } catch (err) {
      console.error('Submission failed:', err);
      setSubmitResult({
        status: 'Runtime Error',
        errorMessage: err.message || 'Unknown network error',
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-dark-bg">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand border-t-transparent" />
          <p className="text-sm font-semibold text-gray-400">Loading problem environment...</p>
        </div>
      </div>
    );
  }

  if (error || !problem) {
    return (
      <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-dark-bg">
        <div className="text-center space-y-4">
          <AlertTriangle className="mx-auto text-red-500" size={48} />
          <h2 className="text-2xl font-bold text-white">Oops! Problem not found.</h2>
          <Link to="/problems" className="inline-flex items-center gap-1.5 text-brand hover:underline">
            <ChevronLeft size={16} /> Back to problem list
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-4rem)] overflow-hidden bg-dark-bg">
      
      {/* Left Pane: Description & Submissions History */}
      <div className="w-full lg:w-1/2 flex flex-col border-r border-dark-border h-1/2 lg:h-full">
        {/* Workspace Toolbar / Header */}
        <div className="flex items-center justify-between border-b border-dark-border bg-dark-surface px-4 py-2 text-xs text-gray-400 font-semibold shrink-0">
          <Link to="/problems" className="flex items-center gap-1 hover:text-white transition-colors">
            <ChevronLeft size={14} /> Problems List
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLeftTab('description')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded transition-all cursor-pointer ${
                leftTab === 'description' ? 'bg-dark-bg text-brand font-bold border border-dark-border' : 'hover:text-white'
              }`}
            >
              <AlignLeft size={12} />
              Description
            </button>
            <button
              onClick={() => setLeftTab('history')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded transition-all cursor-pointer ${
                leftTab === 'history' ? 'bg-dark-bg text-brand font-bold border border-dark-border' : 'hover:text-white'
              }`}
            >
              <History size={12} />
              Submissions
            </button>
          </div>
        </div>

        {/* Left Pane Content (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {leftTab === 'description' ? (
            <>
              {/* Header */}
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">{problem.title}</h1>
                <div className="flex flex-wrap gap-2 items-center mt-2.5">
                  <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-bold ${
                    problem.difficulty === 'Easy' ? 'text-green-400 border-green-500/20 bg-green-500/10' :
                    problem.difficulty === 'Medium' ? 'text-amber-400 border-amber-500/20 bg-amber-500/10' :
                    'text-red-400 border-red-500/20 bg-red-500/10'
                  }`}>
                    {problem.difficulty}
                  </span>
                  <span className="text-xs text-gray-500 font-medium">Category: {problem.category}</span>
                </div>
              </div>

              {/* Description Body */}
              <div className="prose prose-invert text-sm text-gray-300 max-w-none leading-relaxed space-y-4">
                {/* Parse Markdown newlines to paragraph style simply */}
                {problem.description.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Input / Output Formats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-dark-border/40 pt-4">
                {problem.inputFormat && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Input Format</h4>
                    <code className="text-xs text-brand block mt-1.5 p-2 bg-dark-surface rounded border border-dark-border">{problem.inputFormat}</code>
                  </div>
                )}
                {problem.outputFormat && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500">Output Format</h4>
                    <code className="text-xs text-green-400 block mt-1.5 p-2 bg-dark-surface rounded border border-dark-border">{problem.outputFormat}</code>
                  </div>
                )}
              </div>

              {/* Constraints */}
              {problem.constraints && (
                <div className="border-t border-dark-border/40 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Constraints</h4>
                  <pre className="text-xs bg-dark-surface text-gray-400 p-3 rounded-lg border border-dark-border overflow-x-auto leading-relaxed">
                    {problem.constraints}
                  </pre>
                </div>
              )}
            </>
          ) : (
            // Submissions History Tab
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">My Submissions</h3>
              {!user ? (
                <div className="text-center py-8">
                  <p className="text-sm text-gray-500 mb-4">Please log in to view submission history.</p>
                  <button
                    onClick={() => openAuthModal('login')}
                    className="px-4 py-2 bg-brand text-dark-bg text-xs font-bold rounded-lg hover:bg-brand-hover active:scale-95 transition-all cursor-pointer"
                  >
                    Log In
                  </button>
                </div>
              ) : loadingHistory ? (
                <div className="flex justify-center py-12">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-brand border-t-transparent" />
                </div>
              ) : submissions.length === 0 ? (
                <p className="text-center text-sm text-gray-500 py-12">No submissions yet for this problem.</p>
              ) : (
                <div className="space-y-3">
                  {submissions.map((sub) => (
                    <div
                      key={sub._id}
                      className="border border-dark-border/50 rounded-lg p-3 bg-dark-surface/40 flex items-center justify-between hover:border-dark-border transition-colors"
                    >
                      <div className="space-y-1">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          sub.status === 'Accepted' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {sub.status}
                        </span>
                        <p className="text-[11px] text-gray-500">
                          Language: <span className="text-gray-300 font-semibold">{sub.language}</span>
                        </p>
                        {sub.errorMessage && (
                          <p className="text-[10px] text-red-400 bg-red-500/5 p-1 rounded font-mono truncate max-w-xs sm:max-w-md">
                            {sub.errorMessage}
                          </p>
                        )}
                      </div>
                      <div className="text-right flex flex-col items-end">
                        <span className="text-xs text-gray-300 font-semibold">
                          {sub.testCasesPassed} / {sub.totalTestCases} passed
                        </span>
                        <span className="text-[10px] text-gray-500 mt-1">
                          {new Date(sub.createdAt).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Pane: Code Editor + Input/Output */}
      <div className="w-full lg:w-1/2 flex flex-col h-1/2 lg:h-full">
        {/* Editor Toolbar */}
        <div className="flex items-center justify-between border-b border-dark-border bg-dark-surface px-4 py-2 shrink-0">
          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="rounded bg-dark-bg border border-dark-border px-2.5 py-1 text-xs text-gray-300 outline-none cursor-pointer focus:border-brand"
            >
              <option value="javascript">JavaScript (Runnable)</option>
              <option value="python">Python (Simulated)</option>
              <option value="cpp">C++ (Simulated)</option>
            </select>
            
            <button
              onClick={handleResetCode}
              title="Reset Code Template"
              className="p-1 rounded text-gray-400 hover:text-white hover:bg-dark-bg cursor-pointer transition-colors"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleRun}
              disabled={running || submitting}
              className="flex items-center gap-1.5 rounded bg-dark-bg border border-dark-border px-3 py-1.5 text-xs font-bold text-gray-300 hover:text-white hover:bg-dark-surface disabled:opacity-40 transition-all cursor-pointer"
            >
              {running ? (
                <div className="h-3 w-3 animate-spin rounded-full border border-gray-400 border-t-transparent" />
              ) : (
                <Play size={12} className="text-green-500 fill-green-500" />
              )}
              <span>Run Code</span>
            </button>
            <button
              onClick={handleSubmit}
              disabled={running || submitting}
              className="flex items-center gap-1.5 rounded bg-brand px-3.5 py-1.5 text-xs font-bold text-dark-bg hover:bg-brand-hover active:scale-[0.98] disabled:opacity-40 transition-all cursor-pointer"
            >
              {submitting ? (
                <div className="h-3 w-3 animate-spin rounded-full border border-dark-bg border-t-transparent" />
              ) : (
                <Send size={12} />
              )}
              <span>Submit Code</span>
            </button>
          </div>
        </div>

        {/* Monaco Editor Container */}
        <div className="flex-1 min-h-0 bg-[#1e1e1e]">
          <Editor
            theme="vs-dark"
            language={language}
            value={code}
            onChange={(val) => setCode(val || '')}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              automaticLayout: true,
              scrollBeyondLastLine: false,
              padding: { top: 12, bottom: 12 },
              cursorBlinking: 'smooth',
            }}
          />
        </div>

        {/* Output Panel / Console */}
        <div className="h-1/3 border-t border-dark-border bg-dark-surface flex flex-col shrink-0">
          <div className="flex items-center justify-between px-4 py-1.5 border-b border-dark-border/60 bg-dark-surface/90 text-xs font-semibold text-gray-400 shrink-0">
            <div className="flex items-center gap-1.5">
              <Terminal size={12} className="text-brand" />
              <span>Output Console</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveOutputTab('console')}
                className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                  activeOutputTab === 'console' ? 'text-brand bg-dark-bg font-bold' : 'hover:text-white'
                }`}
              >
                Result
              </button>
              {problem.sampleTestCases && problem.sampleTestCases.length > 0 && (
                <button
                  onClick={() => setActiveOutputTab('testcase')}
                  className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                    activeOutputTab === 'testcase' ? 'text-brand bg-dark-bg font-bold' : 'hover:text-white'
                  }`}
                >
                  Testcases
                </button>
              )}
            </div>
          </div>

          {/* Console Content */}
          <div className="flex-1 overflow-y-auto p-4 text-xs font-mono">
            {activeOutputTab === 'console' ? (
              // Results Display
              <>
                {/* 1. If running or submitting */}
                {(running || submitting) && (
                  <div className="flex h-full items-center justify-center text-gray-400 italic gap-2 py-4">
                    <div className="h-4 w-4 animate-spin rounded-full border border-gray-400 border-t-transparent" />
                    <span>Evaluating your solution against test cases...</span>
                  </div>
                )}

                {/* 2. Run result (temporary execution output) */}
                {!running && runResult && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      {runResult.status === 'Success' ? (
                        <div className="flex items-center gap-1.5 text-green-400 font-bold text-sm bg-green-500/10 border border-green-500/20 px-2 py-0.5 rounded">
                          <CheckCircle size={14} />
                          <span>Finished</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-red-400 font-bold text-sm bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded">
                          <XCircle size={14} />
                          <span>{runResult.status}</span>
                        </div>
                      )}
                    </div>

                    {runResult.status === 'Success' ? (
                      <div className="space-y-2 bg-dark-bg border border-dark-border/40 p-3 rounded-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-dark-border/20 pb-2">
                          <div>
                            <span className="text-[10px] text-gray-500 block">Input Arguments</span>
                            <span className="text-gray-300 break-words">{runResult.input}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block">Expected Output</span>
                            <span className="text-green-400 font-bold break-words">{runResult.expected}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-500 block">Your Output</span>
                            <span className={`font-bold break-words ${runResult.output === runResult.expected ? 'text-green-400' : 'text-red-400'}`}>
                              {runResult.output}
                            </span>
                          </div>
                        </div>
                        <p className="text-[10px] text-gray-500">
                          * Code executed in Node.js VM context. Code evaluation matches!
                        </p>
                      </div>
                    ) : (
                      // Run error
                      <div className="bg-red-500/5 border border-red-500/10 text-red-400 p-3 rounded-lg font-mono whitespace-pre-wrap">
                        {runResult.errorMessage}
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Submit result (final submission output) */}
                {!submitting && submitResult && (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      {submitResult.status === 'Accepted' ? (
                        <div className="flex items-center gap-1.5 text-green-400 font-bold text-sm bg-green-500/10 border border-green-500/20 px-2.5 py-0.5 rounded">
                          <CheckCircle size={14} />
                          <span>Accepted</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-red-400 font-bold text-sm bg-red-500/10 border border-red-500/20 px-2.5 py-0.5 rounded">
                          <XCircle size={14} />
                          <span>{submitResult.status}</span>
                        </div>
                      )}
                      
                      <span className="text-xs text-gray-400 font-bold">
                        {submitResult.testCasesPassed} / {submitResult.totalTestCases} test cases passed.
                      </span>
                    </div>

                    {submitResult.status === 'Accepted' && (
                      <div className="rounded-lg bg-green-500/5 border border-green-500/10 p-3 text-gray-300">
                        <p className="font-bold text-green-400 mb-1">Success! Your solution is accepted.</p>
                        <p className="text-[11px] text-gray-400 leading-normal">
                          You earned <span className="text-brand font-bold">+10 points</span>. Check your updated score on the <Link to="/leaderboard" className="text-brand hover:underline">leaderboard</Link> and your active streak on your <Link to="/profile" className="text-brand hover:underline">profile</Link>.
                        </p>
                      </div>
                    )}

                    {submitResult.status !== 'Accepted' && submitResult.errorMessage && (
                      <div className="bg-red-500/5 border border-red-500/10 text-red-400 p-3 rounded-lg font-mono whitespace-pre-wrap">
                        {submitResult.errorMessage}
                      </div>
                    )}
                  </div>
                )}

                {/* 4. No result yet */}
                {!running && !submitting && !runResult && !submitResult && (
                  <div className="flex h-full items-center justify-center text-gray-500 italic py-4">
                    <span>Write code above and click "Run Code" or "Submit Code" to see the output.</span>
                  </div>
                )}
              </>
            ) : (
              // Sample Test Cases Tab
              <div className="space-y-4">
                {problem.sampleTestCases.map((tc, index) => (
                  <div key={index} className="border border-dark-border/40 rounded-lg p-3 bg-dark-bg/60 space-y-2">
                    <div className="font-bold text-brand text-xs">Example {index + 1}:</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                      <div>
                        <span className="text-gray-500 block font-semibold">Input</span>
                        <code className="text-gray-300">{tc.input}</code>
                      </div>
                      <div>
                        <span className="text-gray-500 block font-semibold">Expected Output</span>
                        <code className="text-green-400 font-bold">{tc.output}</code>
                      </div>
                    </div>
                    {tc.explanation && (
                      <div className="text-[10px] text-gray-500 italic pt-1.5 border-t border-dark-border/20">
                        Explanation: {tc.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
