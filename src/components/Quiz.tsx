import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

interface Question {
  id: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
}

interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  results: Record<number, {
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }>;
  message: string;
}

interface QuizProps {
  questions: Question[];
  onSubmit: (answers: Record<number, string>) => Promise<QuizResult>;
  onReset: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onSubmit, onReset }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<QuizResult | null>(null);

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const result = await onSubmit(answers);
      setResults(result);
      setSubmitted(true);
    } catch (error) {
      console.error('Failed to submit quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setResults(null);
    onReset();
  };

  const getOptionLabel = (option: string) => {
    switch (option) {
      case 'A': return 'option_a';
      case 'B': return 'option_b';
      case 'C': return 'option_c';
      case 'D': return 'option_d';
      default: return 'option_a';
    }
  };

  if (submitted && results) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center mb-8">
          <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
            results.percentage >= 70 ? 'bg-green-100' : 'bg-red-100'
          }`}>
            {results.percentage >= 70 ? (
              <CheckCircle className="h-8 w-8 text-green-600" />
            ) : (
              <XCircle className="h-8 w-8 text-red-600" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Completed!</h2>
          <p className="text-lg text-gray-700 mb-2">{results.message}</p>
          <p className="text-3xl font-bold text-blue-600">
            {results.percentage}%
          </p>
        </div>

        <div className="space-y-6 mb-8">
          {questions.map((question, index) => {
            const result = results.results[question.id];
            const isCorrect = result?.isCorrect;
            
            return (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-medium text-gray-900">
                    {index + 1}. {question.question_text}
                  </h3>
                  {isCorrect ? (
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 ml-2" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 ml-2" />
                  )}
                </div>
                
                <div className="space-y-2 text-sm">
                  {['A', 'B', 'C', 'D'].map((option) => {
                    const optionText = question[getOptionLabel(option) as keyof Question] as string;
                    const isUserAnswer = result?.userAnswer === option;
                    const isCorrectAnswer = result?.correctAnswer === option;
                    
                    let className = 'p-2 rounded ';
                    if (isCorrectAnswer) {
                      className += 'bg-green-100 text-green-800 border border-green-200';
                    } else if (isUserAnswer && !isCorrectAnswer) {
                      className += 'bg-red-100 text-red-800 border border-red-200';
                    } else {
                      className += 'bg-gray-50 text-gray-700';
                    }
                    
                    return (
                      <div key={option} className={className}>
                        {option}: {optionText}
                        {isUserAnswer && !isCorrectAnswer && ' (Your answer)'}
                        {isCorrectAnswer && ' (Correct answer)'}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <button
            onClick={handleReset}
            className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Take Quiz Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz Questions</h2>
        <p className="text-gray-600">
          Answer all {questions.length} questions below and submit when ready.
        </p>
      </div>

      <div className="space-y-8 mb-8">
        {questions.map((question, index) => (
          <div key={question.id} className="border rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-4">
              {index + 1}. {question.question_text}
            </h3>
            
            <div className="space-y-3">
              {['A', 'B', 'C', 'D'].map((option) => {
                const optionText = question[getOptionLabel(option) as keyof Question] as string;
                return (
                  <label key={option} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name={`question_${question.id}`}
                      value={option}
                      checked={answers[question.id] === option}
                      onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      required
                    />
                    <span className="ml-3 text-gray-700">
                      {option}: {optionText}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          type="submit"
          disabled={loading || Object.keys(answers).length !== questions.length}
          className="px-8 py-3 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Submitting...' : 'Submit Quiz'}
        </button>
        <p className="text-sm text-gray-500 mt-2">
          Answered: {Object.keys(answers).length} / {questions.length}
        </p>
      </div>
    </form>
  );
};

export default Quiz;