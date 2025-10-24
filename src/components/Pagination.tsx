import React from 'react';
import QuestionList from './QuestionList';
import UserInfo from './UserInfo';

interface PaginationProps {
  currentQuestion: number;
  totalQuestions: number;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  canGoNext: boolean;
  isLastQuestion: boolean;
  isDevoirMode?: boolean;
  currentQuestionType?: 'oral' | 'ecrit' | 'langue';
  answers?: { [key: number]: string };
  onQuestionClick?: (questionNumber: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentQuestion,
  totalQuestions,
  onPrevious,
  onNext,
  onFinish,
  canGoNext,
  isLastQuestion,
  isDevoirMode = false,
  currentQuestionType,
  answers = {},
  onQuestionClick
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Progression
          </span>
          <span className="text-sm font-medium text-gray-600">
            {currentQuestion} / {totalQuestions}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(currentQuestion / totalQuestions) * 100}%` }}
          ></div>
        </div>
        <div className="text-center mt-2">
          <span className="text-lg font-semibold text-primary-600">
            {Math.round((currentQuestion / totalQuestions) * 100)}%
          </span>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center">
        <button
          onClick={onPrevious}
          disabled={currentQuestion === 1 || (isDevoirMode && currentQuestionType === 'oral')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            currentQuestion === 1 || (isDevoirMode && currentQuestionType === 'oral')
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-secondary-500 hover:bg-secondary-600 text-white shadow-md hover:shadow-lg'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
            <span>Précédent</span>
        </button>

        {isLastQuestion ? (
          <button
            onClick={onFinish}
            disabled={!canGoNext}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              canGoNext
                ? 'bg-green-500 hover:bg-green-600 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>Terminer le test</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        ) : (
          <button
            onClick={onNext}
            disabled={!canGoNext}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
              canGoNext
                ? 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>Suivant</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          {isLastQuestion 
            ? 'Ceci est la dernière question. Cliquez sur "Terminer le test" pour voir les résultats.'
            : 'Vous pouvez naviguer entre les questions ou utiliser les flèches pour un accès rapide.'
          }
        </p>
      </div>
    </div>
  );
};

export default Pagination;



