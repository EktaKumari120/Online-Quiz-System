import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { questionsAPI } from '../services/api';
import QuestionForm from './QuestionForm';
import { LogOut, Plus, Edit2, Trash2, BookOpen, Users } from 'lucide-react';

interface Question {
  id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: 'A' | 'B' | 'C' | 'D';
  created_at: string;
}

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const data = await questionsAPI.getAllForAdmin();
      setQuestions(data);
    } catch (err: any) {
      setError('Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitQuestion = async (questionData: Omit<Question, 'id' | 'created_at'>) => {
    try {
      setError('');
      if (editingQuestion) {
        await questionsAPI.update(editingQuestion.id, questionData);
        setSuccessMessage('Question updated successfully!');
      } else {
        await questionsAPI.create(questionData);
        setSuccessMessage('Question created successfully!');
      }
      await fetchQuestions();
      setShowForm(false);
      setEditingQuestion(null);
    } catch (err: any) {
      setError(err.message || 'Failed to save question');
    }
  };

  const handleEdit = (question: Question) => {
    setEditingQuestion(question);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this question?')) {
      return;
    }

    try {
      await questionsAPI.delete(id);
      setSuccessMessage('Question deleted successfully!');
      await fetchQuestions();
    } catch (err: any) {
      setError('Failed to delete question');
    }
  };

  const handleAddNew = () => {
    setEditingQuestion(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingQuestion(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <BookOpen className="h-6 w-6 mr-2 text-blue-600" />
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">Welcome back, {user?.email}</p>
            </div>
            <button
              onClick={logout}
              className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Messages */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
            {successMessage}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Questions</p>
                <p className="text-2xl font-semibold text-gray-900">{questions.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Your Role</p>
                <p className="text-2xl font-semibold text-gray-900">Admin</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <Plus className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Actions</p>
                <button
                  onClick={handleAddNew}
                  className="text-sm font-medium text-purple-600 hover:text-purple-700"
                >
                  Add Question
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Question Form */}
        {showForm && (
          <div className="mb-8">
            <QuestionForm
              question={editingQuestion}
              onSubmit={handleSubmitQuestion}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Questions List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Question Management</h2>
              {!showForm && (
                <button
                  onClick={handleAddNew}
                  className="flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add New Question
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading questions...</div>
          ) : questions.length === 0 ? (
            <div className="p-8 text-center">
              <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No questions yet</h3>
              <p className="mt-1 text-sm text-gray-500">Get started by creating your first question.</p>
              <div className="mt-6">
                <button
                  onClick={handleAddNew}
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Question
                </button>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {questions.map((question) => (
                <div key={question.id} className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900 mb-3">
                        {question.question_text}
                      </h3>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className={`p-2 rounded text-sm ${question.correct_answer === 'A' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                          A: {question.option_a}
                        </div>
                        <div className={`p-2 rounded text-sm ${question.correct_answer === 'B' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                          B: {question.option_b}
                        </div>
                        <div className={`p-2 rounded text-sm ${question.correct_answer === 'C' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                          C: {question.option_c}
                        </div>
                        <div className={`p-2 rounded text-sm ${question.correct_answer === 'D' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>
                          D: {question.option_d}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500">
                        Correct Answer: Option {question.correct_answer} | 
                        Created: {new Date(question.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => handleEdit(question)}
                        className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(question.id)}
                        className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;