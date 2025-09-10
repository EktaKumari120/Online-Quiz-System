import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { questionsAPI, quizAPI } from '../services/api';
import Quiz from './Quiz';
import { LogOut, BookOpen, Award, History, Play } from 'lucide-react';

interface Question {
  id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
}

interface QuizHistory {
  score: number;
  total_questions: number;
  completed_at: string;
}

const StudentDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [quizHistory, setQuizHistory] = useState<QuizHistory[]>([]);
  const [activeTab, setActiveTab] = useState<'quiz' | 'history'>('quiz');
  const [quizStarted, setQuizStarted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [questionsData, historyData] = await Promise.all([
        questionsAPI.getAll(),
        quizAPI.getHistory()
      ]);
      setQuestions(questionsData);
      setQuizHistory(historyData);
    } catch (err: any) {
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleQuizSubmit = async (answers: Record<number, string>) => {
    const result = await quizAPI.submit(answers);
    await fetchData(); // Refresh history
    return result;
  };

  const handleQuizReset = () => {
    setQuizStarted(false);
  };

  const startQuiz = () => {
    setQuizStarted(true);
  };

  const getAverageScore = () => {
    if (quizHistory.length === 0) return 0;
    const total = quizHistory.reduce((sum, quiz) => sum + (quiz.score / quiz.total_questions * 100), 0);
    return Math.round(total / quizHistory.length);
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
                Student Dashboard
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
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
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
                <p className="text-sm font-medium text-gray-600">Available Questions</p>
                <p className="text-2xl font-semibold text-gray-900">{questions.length}</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-2xl font-semibold text-gray-900">{getAverageScore()}%</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100">
                <History className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Quizzes Taken</p>
                <p className="text-2xl font-semibold text-gray-900">{quizHistory.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('quiz')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'quiz'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Play className="h-4 w-4 inline mr-2" />
                Take Quiz
              </button>
              <button
                onClick={() => setActiveTab('history')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'history'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <History className="h-4 w-4 inline mr-2" />
                Quiz History
              </button>
            </nav>
          </div>

          <div className="p-6">
            {loading ? (
              <div className="text-center py-8">
                <div className="text-gray-500">Loading...</div>
              </div>
            ) : activeTab === 'quiz' ? (
              <div>
                {questions.length === 0 ? (
                  <div className="text-center py-8">
                    <BookOpen className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Questions Available</h3>
                    <p className="text-gray-500">There are no quiz questions available at the moment.</p>
                  </div>
                ) : !quizStarted ? (
                  <div className="text-center py-8">
                    <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                      <Play className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-medium text-gray-900 mb-4">Ready to Take the Quiz?</h3>
                    <p className="text-gray-600 mb-6">
                      Test your knowledge with {questions.length} questions. You can review your answers before submitting.
                    </p>
                    <button
                      onClick={startQuiz}
                      className="inline-flex items-center px-6 py-3 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                    >
                      <Play className="h-5 w-5 mr-2" />
                      Start Quiz
                    </button>
                  </div>
                ) : (
                  <Quiz
                    questions={questions}
                    onSubmit={handleQuizSubmit}
                    onReset={handleQuizReset}
                  />
                )}
              </div>
            ) : (
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-6">Quiz History</h3>
                {quizHistory.length === 0 ? (
                  <div className="text-center py-8">
                    <History className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No Quiz History</h3>
                    <p className="text-gray-500">You haven't taken any quizzes yet. Start with your first quiz!</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {quizHistory.map((quiz, index) => (
                      <div key={index} className="border rounded-lg p-4 flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">
                            Quiz #{quizHistory.length - index}
                          </p>
                          <p className="text-sm text-gray-600">
                            Completed on {new Date(quiz.completed_at).toLocaleString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-blue-600">
                            {Math.round((quiz.score / quiz.total_questions) * 100)}%
                          </p>
                          <p className="text-sm text-gray-600">
                            {quiz.score}/{quiz.total_questions} correct
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;