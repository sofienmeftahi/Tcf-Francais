import React from 'react';
import { QuizResult as QuizResultType } from '../types';

interface QuizResultProps {
  result: QuizResultType;
  onRestart: () => void;
  questions: any[];
}

const QuizResult: React.FC<QuizResultProps> = ({ result, onRestart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="w-full h-full p-4">
        <div className="w-full h-full">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-between items-center mb-6">
              <button
                onClick={() => window.history.back()}
                className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
              >
                <span>←</span>
                <span>Retour</span>
              </button>
              <div className="flex-1"></div>
            </div>
            
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Résultats du test TCF
            </h1>
            <p className="text-xl text-gray-600">
              Félicitations pour avoir terminé le test !
            </p>
          </div>

          {/* Global Score Card */}
          <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
            <div className="text-center mb-8">
              <div className="inline-block p-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mb-4">
                <div className="text-6xl font-bold text-white">
                  {result.score}
                </div>
              </div>
              <div className="inline-block px-6 py-3 rounded-full font-bold text-xl border-2 bg-gray-100 text-gray-800 border-gray-200">
                Score Global
              </div>
            </div>
          </div>

          {/* Competences Scores */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Compréhension Orale */}
            <div className="bg-white rounded-xl shadow-xl p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">🎧</div>
                <h3 className="text-xl font-bold text-gray-800">Compréhension Orale</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Score :</span>
                  <span className="font-bold text-blue-600">{result.sections?.oral.score || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Niveau :</span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold border bg-gray-100 text-gray-800 border-gray-200">
                    {result.sections?.oral.niveau || 'Non classé'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bonnes réponses :</span>
                  <span className="font-semibold">{result.sections?.oral.correct || 0}/{result.sections?.oral.total || 30}</span>
                </div>
              </div>
            </div>

            {/* Maîtrise de la Langue */}
            <div className="bg-white rounded-xl shadow-xl p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">📝</div>
                <h3 className="text-xl font-bold text-gray-800">Maîtrise de la Langue</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Score :</span>
                  <span className="font-bold text-green-600">{result.sections?.langue.score || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Niveau :</span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold border bg-gray-100 text-gray-800 border-gray-200">
                    {result.sections?.langue.niveau || 'Non classé'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bonnes réponses :</span>
                  <span className="font-semibold">{result.sections?.langue.correct || 0}/{result.sections?.langue.total || 20}</span>
                </div>
              </div>
            </div>

            {/* Compréhension Écrite */}
            <div className="bg-white rounded-xl shadow-xl p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">📖</div>
                <h3 className="text-xl font-bold text-gray-800">Compréhension Écrite</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Score :</span>
                  <span className="font-bold text-purple-600">{result.sections?.ecrit.score || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Niveau :</span>
                  <span className="px-3 py-1 rounded-full text-sm font-semibold border bg-gray-100 text-gray-800 border-gray-200">
                    {result.sections?.ecrit.niveau || 'Non classé'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bonnes réponses :</span>
                  <span className="font-semibold">{result.sections?.ecrit.correct || 0}/{result.sections?.ecrit.total || 30}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Détails des résultats */}
          <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
            <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              Détails des résultats
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-600">Total des questions :</span>
                  <span className="font-semibold">{result.totalQuestions}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <span className="text-gray-600">Bonnes réponses :</span>
                  <span className="font-semibold text-green-600">{result.correctAnswers}</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <span className="text-gray-600">Mauvaises réponses :</span>
                  <span className="font-semibold text-red-600">{result.totalQuestions - result.correctAnswers}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                  <span className="text-gray-600">Pourcentage :</span>
                  <span className="font-semibold text-blue-600">{result.percentage}%</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                  <span className="text-gray-600">Temps total :</span>
                  <span className="font-semibold text-purple-600">{Math.floor(result.timeSpent / 60)}:{(result.timeSpent % 60).toString().padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button
              onClick={onRestart}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Recommencer le test
            </button>
            <button
              onClick={() => window.print()}
              className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Imprimer les résultats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuizResult;