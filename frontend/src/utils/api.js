const API_URL = 'https://leetcodeproject-2.onrender.com/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
  };
};

export const api = {
  // Auth
  async register(username, email, password) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Registration failed');
    return data;
  },

  async login(email, password) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');
    return data;
  },

  async getProfile() {
    const response = await fetch(`${API_URL}/auth/profile`, {
      headers: getHeaders(),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch profile');
    return data;
  },

  async getLeaderboard() {
    const response = await fetch(`${API_URL}/auth/leaderboard`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch leaderboard');
    return data;
  },

  // Problems
  async getProblems(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.difficulty) params.append('difficulty', filters.difficulty);
    if (filters.search) params.append('search', filters.search);

    const response = await fetch(`${API_URL}/problems?${params.toString()}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch problems');
    return data;
  },

  async getProblemBySlug(slug) {
    const response = await fetch(`${API_URL}/problems/${slug}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch problem details');
    return data;
  },

  async createProblem(problemData) {
    const response = await fetch(`${API_URL}/problems`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(problemData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to create problem');
    return data;
  },

  // Submissions
  async runCode(problemId, code, language, customInput = '') {
    const response = await fetch(`${API_URL}/submissions/run`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ problemId, code, language, customInput }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to run code');
    return data;
  },

  async submitCode(problemId, code, language) {
    const response = await fetch(`${API_URL}/submissions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ problemId, code, language }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to submit code');
    return data;
  },

  async getSubmissionHistory(problemId) {
    const response = await fetch(`${API_URL}/submissions/history/${problemId}`, {
      headers: getHeaders(),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch submission history');
    return data;
  },

  async getRecentSubmissions() {
    const response = await fetch(`${API_URL}/submissions/recent`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch recent submissions');
    return data;
  },
};
