const API_BASE = 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Questions API
export const questionsAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE}/questions`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch questions');
    return response.json();
  },

  getAllForAdmin: async () => {
    const response = await fetch(`${API_BASE}/questions/admin`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch questions');
    return response.json();
  },

  create: async (questionData: any) => {
    const response = await fetch(`${API_BASE}/questions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(questionData),
    });
    if (!response.ok) throw new Error('Failed to create question');
    return response.json();
  },

  update: async (id: number, questionData: any) => {
    const response = await fetch(`${API_BASE}/questions/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(questionData),
    });
    if (!response.ok) throw new Error('Failed to update question');
    return response.json();
  },

  delete: async (id: number) => {
    const response = await fetch(`${API_BASE}/questions/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Failed to delete question');
    return response.json();
  },
};

// Quiz API
export const quizAPI = {
  submit: async (answers: Record<number, string>) => {
    const response = await fetch(`${API_BASE}/quiz/submit`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ answers }),
    });
    if (!response.ok) throw new Error('Failed to submit quiz');
    return response.json();
  },

  getHistory: async () => {
    const response = await fetch(`${API_BASE}/quiz/history`, {
      headers: getAuthHeaders(),
    });
    if (!response.ok) throw new Error('Failed to fetch quiz history');
    return response.json();
  },
};