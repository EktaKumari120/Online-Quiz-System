import React, { useState, useEffect } from 'react';
import { Plus, Edit2, X } from 'lucide-react';

interface Question {
  id?: number;
  question_text: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: 'A' | 'B' | 'C' | 'D';
}

interface QuestionFormProps {
  question?: Question;
  onSubmit: (question: Omit<Question, 'id'>) => Promise<void>;
  onCancel: () => void;
}

const QuestionForm: React.FC<QuestionFormProps> = ({ question, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Omit<Question, 'id'>>({
    question_text: '',
    option_a: '',
    option_b: '',
    option_c: '',
    option_d: '',
    correct_answer: 'A',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (question) {
      setFormData({
        question_text: question.question_text,
        option_a: question.option_a,
        option_b: question.option_b,
        option_c: question.option_c,
        option_d: question.option_d,
        correct_answer: question.correct_answer,
      });
    }
  }, [question]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      if (!question) {
        setFormData({
          question_text: '',
          option_a: '',
          option_b: '',
          option_c: '',
          option_d: '',
          correct_answer: 'A',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof Omit<Question, 'id'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          {question ? <Edit2 className="h-5 w-5 mr-2" /> : <Plus className="h-5 w-5 mr-2" />}
          {question ? 'Edit Question' : 'Add New Question'}
        </h3>
        <button
          onClick={onCancel}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="question_text" className="block text-sm font-medium text-gray-700 mb-2">
            Question Text
          </label>
          <textarea
            id="question_text"
            value={formData.question_text}
            onChange={(e) => handleChange('question_text', e.target.value)}
            required
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter your question here..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="option_a" className="block text-sm font-medium text-gray-700 mb-2">
              Option A
            </label>
            <input
              id="option_a"
              type="text"
              value={formData.option_a}
              onChange={(e) => handleChange('option_a', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter option A"
            />
          </div>

          <div>
            <label htmlFor="option_b" className="block text-sm font-medium text-gray-700 mb-2">
              Option B
            </label>
            <input
              id="option_b"
              type="text"
              value={formData.option_b}
              onChange={(e) => handleChange('option_b', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter option B"
            />
          </div>

          <div>
            <label htmlFor="option_c" className="block text-sm font-medium text-gray-700 mb-2">
              Option C
            </label>
            <input
              id="option_c"
              type="text"
              value={formData.option_c}
              onChange={(e) => handleChange('option_c', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter option C"
            />
          </div>

          <div>
            <label htmlFor="option_d" className="block text-sm font-medium text-gray-700 mb-2">
              Option D
            </label>
            <input
              id="option_d"
              type="text"
              value={formData.option_d}
              onChange={(e) => handleChange('option_d', e.target.value)}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter option D"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Correct Answer
          </label>
          <div className="flex space-x-4">
            {['A', 'B', 'C', 'D'].map((option) => (
              <label key={option} className="flex items-center">
                <input
                  type="radio"
                  name="correct_answer"
                  value={option}
                  checked={formData.correct_answer === option}
                  onChange={(e) => handleChange('correct_answer', e.target.value as 'A' | 'B' | 'C' | 'D')}
                  className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm font-medium text-gray-700">Option {option}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : (question ? 'Update Question' : 'Add Question')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default QuestionForm;