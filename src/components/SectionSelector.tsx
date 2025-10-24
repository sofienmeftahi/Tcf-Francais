import React from 'react';
import { SectionData } from '../types';

interface SectionSelectorProps {
  sections: SectionData[];
  onSectionSelect: (section: 'oral' | 'ecrit' | 'langue') => void;
  onDevoirMode: () => void;
}

const SectionSelector: React.FC<SectionSelectorProps> = ({ sections, onSectionSelect, onDevoirMode }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-8">
      <div className="w-full h-full p-4">
        <div className="w-full h-full">
          <div className="text-center mb-12">
            <div className="flex justify-between items-center mb-8">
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
              Test TCF - Test de Connaissance du Français
            </h1>
            <p className="text-xl text-gray-600">
              Choisissez la section que vous souhaitez commencer
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sections.map((section, index) => (
              <div
                key={index}
                onClick={() => onSectionSelect(section.title.toLowerCase() as 'oral' | 'ecrit' | 'langue')}
                className="bg-white rounded-xl shadow-xl p-8 cursor-pointer transform transition-all duration-200 hover:scale-105 hover:shadow-2xl"
              >
                <div className={`w-20 h-20 ${section.color} rounded-full flex items-center justify-center mx-auto mb-6`}>
                  <span className="text-3xl">{section.icon}</span>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                  {section.title}
                </h3>
                
                <p className="text-gray-600 text-center mb-6 leading-relaxed">
                  {section.description}
                </p>
                
                  <div className="text-center">
                    <div className={`inline-block px-6 py-3 ${section.color} text-white rounded-lg font-semibold transition-colors duration-200`}>
                      {section.questions.length} questions
                    </div>
                  </div>
                  
                  <div className="mt-6 text-center">
                    <div className="inline-flex items-center space-x-2 text-primary-600 font-medium">
                      <span>Commencer le test</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
              </div>
            ))}
          </div>

          {/* Devoir Mode Button */}
          <div className="mt-8 text-center">
            <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl shadow-lg p-6 w-full">
              <h3 className="text-xl font-bold text-white mb-4">
                Mode Devoir - Test Complet
              </h3>
              <p className="text-red-100 mb-6">
                Test complet de 80 questions avec les règles réelles du TCF
              </p>
              <button
                onClick={onDevoirMode}
                className="bg-white text-red-600 px-8 py-3 rounded-lg font-semibold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Commencer le Devoir (80 questions)
              </button>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Instructions du test
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold">1</div>
                  <span>Choisissez la section souhaitée</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold">2</div>
                  <span>Écoutez les questions attentivement</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-semibold">3</div>
                  <span>Choisissez la bonne réponse</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionSelector;
