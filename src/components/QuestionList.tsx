import React from 'react';

interface QuestionListProps {
  currentQuestion: number;
  totalQuestions: number;
  answers: { [key: number]: string };
  onQuestionClick: (questionNumber: number) => void;
  isDevoirMode?: boolean;
  currentSection?: string;
}

const QuestionList: React.FC<QuestionListProps> = ({
  currentQuestion,
  totalQuestions,
  answers,
  onQuestionClick,
  isDevoirMode = false,
  currentSection = 'oral'
}) => {
  const getQuestionStatus = (questionNumber: number) => {
    const questionId = questionNumber;
    const hasAnswer = answers[questionId] !== undefined;
    const isCurrent = questionNumber === currentQuestion;
    
    // Dans la section orale, on ne peut pas cliquer sur d'autres numéros de questions
    // On doit passer de manière successive 1 → 2 → 3 → 4 → ... → 30
    if (currentSection === 'oral') {
      // On ne peut cliquer que sur la question actuelle ou la suivante immédiate
      if (questionNumber !== currentQuestion && questionNumber !== currentQuestion + 1) {
        return 'disabled';
      }
    }
    
    // Si on est dans une autre section (langue/écrit), on peut retourner aux questions orales pour corriger
    // mais on ne peut pas naviguer librement dans les questions orales non répondues
    if (currentSection !== 'oral' && questionNumber <= 30) {
      // On peut cliquer sur les questions orales déjà répondues pour les corriger
      if (!hasAnswer) {
        return 'disabled';
      }
    }
    
    if (isCurrent) {
      return 'current';
    } else if (hasAnswer) {
      return 'answered';
    } else {
      return 'unanswered';
    }
  };

  const getQuestionColor = (questionNumber: number) => {
    const status = getQuestionStatus(questionNumber);
    
    switch (status) {
      case 'current':
        return 'bg-blue-500 text-white';
      case 'answered':
        return 'bg-gray-800 text-white';
      case 'unanswered':
        return 'bg-red-500 text-white';
      case 'disabled':
        return 'bg-gray-300 text-gray-400 cursor-not-allowed';
      default:
        return 'bg-gray-300 text-gray-600';
    }
  };

  return (
    <div className="w-32 bg-white rounded-xl shadow-lg p-3 mr-4 fixed left-0 top-0 h-full overflow-y-auto">
      <h3 className="text-xs font-semibold text-gray-800 mb-3 text-center">
        Questions
      </h3>
      
      {/* Section Compréhension Orale */}
      <div className="mb-3">
        <div className="text-xs font-bold text-blue-600 mb-2 text-center">
          Compréhension Orale
        </div>
        <div className="space-y-1">
          {Array.from({ length: 30 }, (_, i) => {
            const questionNumber = i + 1;
            const status = getQuestionStatus(questionNumber);
            const colorClass = getQuestionColor(questionNumber);
            
            return (
              <button
                key={questionNumber}
                onClick={() => status !== 'disabled' && onQuestionClick(questionNumber)}
                disabled={status === 'disabled'}
                className={`
                  w-full h-5 rounded text-xs font-semibold transition-all duration-200
                  ${status !== 'disabled' ? 'hover:scale-105 hover:shadow-md' : ''}
                  ${colorClass}
                  ${status === 'current' ? 'ring-2 ring-blue-300' : ''}
                  ${status === 'answered' ? 'hover:bg-gray-700' : ''}
                  ${status === 'unanswered' ? 'hover:bg-red-600' : ''}
                `}
                title={`Question ${questionNumber}${status === 'answered' ? ' (Répondue)' : status === 'current' ? ' (Actuelle)' : status === 'disabled' ? ' (Interdite dans la section orale)' : ''}`}
              >
                {questionNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Structure de la Langue */}
      <div className="mb-3">
        <div className="text-xs font-bold text-purple-600 mb-2 text-center">
          Structure de la Langue
        </div>
        <div className="space-y-1">
          {Array.from({ length: 20 }, (_, i) => {
            const questionNumber = i + 31;
            const status = getQuestionStatus(questionNumber);
            const colorClass = getQuestionColor(questionNumber);
            
            return (
              <button
                key={questionNumber}
                onClick={() => status !== 'disabled' && onQuestionClick(questionNumber)}
                disabled={status === 'disabled'}
                className={`
                  w-full h-5 rounded text-xs font-semibold transition-all duration-200
                  ${status !== 'disabled' ? 'hover:scale-105 hover:shadow-md' : ''}
                  ${colorClass}
                  ${status === 'current' ? 'ring-2 ring-blue-300' : ''}
                  ${status === 'answered' ? 'hover:bg-gray-700' : ''}
                  ${status === 'unanswered' ? 'hover:bg-red-600' : ''}
                `}
                title={`Question ${questionNumber}${status === 'answered' ? ' (Répondue)' : status === 'current' ? ' (Actuelle)' : status === 'disabled' ? ' (Interdite dans la section orale)' : ''}`}
              >
                {questionNumber}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Compréhension Écrite */}
      <div className="mb-3">
        <div className="text-xs font-bold text-green-600 mb-2 text-center">
          Compréhension Écrite
        </div>
        <div className="space-y-1">
          {Array.from({ length: 30 }, (_, i) => {
            const questionNumber = i + 51;
            const status = getQuestionStatus(questionNumber);
            const colorClass = getQuestionColor(questionNumber);
            
            return (
              <button
                key={questionNumber}
                onClick={() => status !== 'disabled' && onQuestionClick(questionNumber)}
                disabled={status === 'disabled'}
                className={`
                  w-full h-5 rounded text-xs font-semibold transition-all duration-200
                  ${status !== 'disabled' ? 'hover:scale-105 hover:shadow-md' : ''}
                  ${colorClass}
                  ${status === 'current' ? 'ring-2 ring-blue-300' : ''}
                  ${status === 'answered' ? 'hover:bg-gray-700' : ''}
                  ${status === 'unanswered' ? 'hover:bg-red-600' : ''}
                `}
                title={`Question ${questionNumber}${status === 'answered' ? ' (Répondue)' : status === 'current' ? ' (Actuelle)' : status === 'disabled' ? ' (Interdite dans la section orale)' : ''}`}
              >
                {questionNumber}
              </button>
            );
          })}
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200">
        <button className="w-full bg-red-500 text-white text-xs font-semibold py-2 rounded hover:bg-red-600 transition-colors">
          Fin Test
        </button>
      </div>
    </div>
  );
};

export default QuestionList;
