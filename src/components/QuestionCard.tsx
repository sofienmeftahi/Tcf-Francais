import React from 'react';
import { Question } from '../types';
import AudioPlayer from './AudioPlayer';
import ImageDisplay from './ImageDisplay';
import QuestionList from './QuestionList';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  onAnswerSelect: (answer: string) => void;
  questionNumber: number;
  totalQuestions: number;
  isDevoirMode?: boolean;
  onAutoNext?: () => void;
  answers?: { [key: number]: string };
  onQuestionClick?: (questionNumber: number) => void;
  timeSpent?: number;
  timeRemaining?: number;
  currentSection?: string;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onAnswerSelect,
  questionNumber,
  totalQuestions,
  isDevoirMode = false,
  onAutoNext,
  answers = {},
  onQuestionClick,
  timeSpent = 0,
  timeRemaining = 0,
  currentSection = 'oral'
}) => {
  // État pour suivre les questions orales déjà écoutées
  const [audioPlayed, setAudioPlayed] = React.useState<{ [key: number]: boolean }>({});
  
  const getAudioFileName = (questionId: number) => {
    // Map question IDs to audio files
    const audioMap: { [key: number]: string } = {
      1: 'TCF_P37_TCFblanc_question1.mp3',
      2: 'TCF_P38_TCFblanc_question2.mp3',
      3: 'TCF_P39_TCFblanc_question3.mp3',
      4: 'TCF_P40_TCFblanc_question4.mp3',
      5: 'TCF_P41_TCFblanc_question5.mp3',
      6: 'TCF_P42_TCFblanc_question6.mp3',
      7: 'TCF_P43_TCFblanc_question7.mp3',
      8: 'TCF_P44_TCFblanc_question8.mp3',
      9: 'TCF_P45_TCFblanc_question9.mp3',
      10: 'TCF_P46_TCFblanc_question10.mp3',
      11: 'TCF_P47_TCFblanc_question11.mp3',
      12: 'TCF_P48_TCFblanc_question12.mp3',
      13: 'TCF_P49_TCFblanc_question13.mp3',
      14: 'TCF_P50_TCFblanc_question14.mp3',
      15: 'TCF_P51_TCFblanc_question15.mp3',
      16: 'TCF_P52_TCFblanc_question16.mp3',
      17: 'TCF_P53_TCFblanc_question17.mp3',
      18: 'TCF_P54_TCFblanc_question18.mp3',
      19: 'TCF_P55_TCFblanc_question19.mp3',
      20: 'TCF_P56_TCFblanc_question20.mp3',
      21: 'TCF_P57_TCFblanc_question21.mp3',
      22: 'TCF_P58_TCFblanc_question22.mp3',
      23: 'TCF_P59_TCFblanc_question23.mp3',
      24: 'TCF_P60_TCFblanc_question24.mp3',
      25: 'TCF_P61_TCFblanc_question25.mp3',
      26: 'TCF_P62_TCFblanc_question26.mp3',
      27: 'TCF_P63_TCFblanc_question27.mp3',
      28: 'TCF_P64_TCFblanc_question28.mp3',
      29: 'TCF_P65_TCFblanc_question29.mp3',
      30: 'TCF_P66_TCFblanc_question30.mp3',
    };
    return audioMap[questionId];
  };

  const audioFile = getAudioFileName(question.id);
  const getImagePath = (questionId: number) => {
    // Map question IDs to image files for écrit section
    if (question.type === 'ecrit') {
      return `/images/q${questionId}.png`;
    }
    return null;
  };

  const imagePath = getImagePath(question.id);

  return (
    <div className="flex w-full">
      {/* Question List - Left Side */}
      {onQuestionClick && (
        <QuestionList
          currentQuestion={questionNumber}
          totalQuestions={totalQuestions}
          answers={answers}
          onQuestionClick={onQuestionClick}
          isDevoirMode={isDevoirMode}
          currentSection={currentSection}
        />
      )}
      
      {/* Question Content - Center */}
      <div className="flex-1 bg-white rounded-xl shadow-xl p-6 mr-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="bg-primary-100 text-primary-800 px-4 py-2 rounded-lg font-semibold">
            Question {questionNumber} sur {totalQuestions}
          </div>
          {question.type && (
            <div className={`px-4 py-2 rounded-lg font-medium text-white ${
              question.type === 'oral' ? 'bg-blue-500' :
              question.type === 'ecrit' ? 'bg-green-500' : 'bg-purple-500'
            }`}>
              {question.type === 'oral' ? 'Oral' : 
               question.type === 'ecrit' ? 'Écrit' : 'Langue'}
            </div>
          )}
        </div>

        {/* Audio Player */}
        {audioFile && (
          <div className="mb-6">
            <AudioPlayer 
              src={`/audio/${audioFile}`}
              title="Écoutez la question"
              className="mb-4"
              autoPlay={isDevoirMode && question.type === 'oral' && !audioPlayed[question.id]}
              onAudioEnded={() => {
                if (isDevoirMode && question.type === 'oral') {
                  setAudioPlayed(prev => ({ ...prev, [question.id]: true }));
                  if (onAutoNext) {
                    onAutoNext();
                  }
                }
              }}
            />
          </div>
        )}

        {/* Image Display */}
        {imagePath && (
          <div className="mb-6">
            <ImageDisplay 
              src={imagePath}
              alt={`Image de la question ${question.id}`}
              className="mb-4"
            />
          </div>
        )}

        {/* Question Prompt */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 leading-relaxed text-center">
            {question.prompt}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => (
            <button
              key={option.key}
              onClick={() => onAnswerSelect(option.key)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 text-left hover:shadow-md ${
                selectedAnswer === option.key
                  ? 'border-primary-500 bg-primary-50 text-primary-800'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-primary-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                  selectedAnswer === option.key
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {option.key}
                </div>
                <span className="flex-1">{option.text}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Instructions */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-800 text-sm text-center">
            💡 Cliquez sur la réponse que vous pensez correcte
          </p>
        </div>
      </div>

    </div>
  );
};

export default QuestionCard;



