import React from 'react';

interface DevoirModeProps {
  onStartDevoir: () => void;
}

const DevoirMode: React.FC<DevoirModeProps> = ({ onStartDevoir }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-8">
      <div className="w-full h-full p-4">
        <div className="w-full h-full">
          <div className="bg-white rounded-xl shadow-2xl p-8 text-center">
            {/* Header */}
            <div className="mb-8">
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
              
              <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">
                Mode Devoir
              </h1>
              <p className="text-xl text-gray-600">
                Test complet TCF - 80 questions
              </p>
            </div>

            {/* Quiz Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  30
                </div>
                <div className="text-blue-800 font-medium">
                  Compréhension Orale
                </div>
                <div className="text-blue-600 text-sm">
                  Q1 → Q30
                </div>
              </div>
              <div className="bg-purple-50 rounded-lg p-6">
                <div className="text-3xl font-bold text-purple-600 mb-2">
                  20
                </div>
                <div className="text-purple-800 font-medium">
                  Structures de la Langue
                </div>
                <div className="text-purple-600 text-sm">
                  Q31 → Q50
                </div>
              </div>
              <div className="bg-green-50 rounded-lg p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  30
                </div>
                <div className="text-green-800 font-medium">
                  Compréhension Écrite
                </div>
                <div className="text-green-600 text-sm">
                  Q51 → Q80
                </div>
              </div>
            </div>

            {/* Rules */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Règles du Devoir
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Compréhension Orale (Q1-Q30)</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Vous écoutez l'audio une seule fois</li>
                    <li>• Pas de retour aux questions précédentes</li>
                    <li>• Passage automatique après 15-20 secondes</li>
                    <li>• Navigation limitée</li>
                  </ul>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-green-800 mb-2">Structures + Écrit (Q31-Q80)</h4>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Navigation libre entre les questions</li>
                    <li>• Retour possible aux questions précédentes</li>
                    <li>• Avancement libre vers les suivantes</li>
                    <li>• Liberté complète de navigation</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Warning */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
              <div className="flex items-center justify-center space-x-2 text-red-800">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="font-semibold">Attention : Ce mode simule les conditions réelles du test TCF</span>
              </div>
            </div>

            {/* Start Button */}
            <button
              onClick={onStartDevoir}
              className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-12 py-4 rounded-lg text-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Commencer le Devoir
            </button>

            {/* Footer */}
            <div className="mt-8 text-sm text-gray-500">
              <p>Mode d'entraînement pour simuler les conditions réelles du test TCF</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevoirMode;




