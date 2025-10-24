import React from 'react';

interface ProvisionalResultsProps {
  candidateInfo: {
    nom: string;
    prenom: string;
    id: string;
    dateNaissance?: string;
    nationalite?: string;
    paysNaissance?: string;
    langueUsuelle?: string;
  };
  results: {
    scoreGlobal: number;
    niveauGlobal: string;
    comprehensionOrale: {
      score: number;
      niveau: string;
    };
    structuresLangue: {
      score: number;
      niveau: string;
    };
    comprehensionEcrit: {
      score: number;
      niveau: string;
    };
  };
  onBack: () => void;
}

const ProvisionalResults: React.FC<ProvisionalResultsProps> = ({
  candidateInfo,
  results,
  onBack
}) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="w-full h-full bg-white shadow-lg">
        {/* Document Header */}
        <div className="p-8">
          {/* Navigation Button */}
          <div className="flex justify-between items-center mb-6">
            <button
              onClick={onBack}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center space-x-2"
            >
              <span>←</span>
              <span>Retour</span>
            </button>
            <div className="flex-1"></div>
          </div>
          
          {/* Top Section - Institution Info */}
          <div className="flex justify-between items-start mb-8">
            <div className="text-sm">
              <div className="font-semibold">Centre international d'études pédagogiques</div>
              <div>Établissement public du ministère de Sofien nationale</div>
              <div>de Etude de ligne et passe tcf </div>
            </div>
            
            {/* TCF Logo */}
           {/* TCF Logo */}
<div className="flex items-center">
  <img
    src="/images/cc.jpg"
    alt="Logo TCF"
    className="w-20 h-20 rounded-full border-2 border-black object-cover bg-white"
  />
</div>

          </div>

          {/* Main Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">Fiche de résultats provisoires</h1>
            <h2 className="text-xl font-bold">TCF - Test de connaissance du français</h2>
          </div>

          {/* Candidate Information */}
          <div className="mb-8">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex justify-between">
                <span className="font-semibold">Centre:</span>
                <span>En ligne</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Date de la session :</span>
                <span>{new Date().toLocaleDateString('fr-FR')}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="font-semibold">Nom:</span>
                <span className="uppercase">{candidateInfo.nom}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Prénom(s):</span>
                <span className="uppercase">{candidateInfo.prenom}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="font-semibold">Code candidat:</span>
                <span>{candidateInfo.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Date de naissance:</span>
                <span>{candidateInfo.dateNaissance}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="font-semibold">Nationalité:</span>
                <span className="uppercase">{candidateInfo.nationalite}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">Pays de naissance:</span>
                <span className="uppercase">{candidateInfo.paysNaissance}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="font-semibold">Langue usuelle:</span>
                <span className="uppercase">{candidateInfo.langueUsuelle}</span>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="mb-8 relative">
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-8xl font-bold text-gray-200 transform -rotate-45 opacity-30">
                provisoire
              </div>
            </div>
            
            <h3 className="text-lg font-bold mb-4">Résultats au Test:</h3>
            
            {/* Global Score */}
            <div className="mb-6">
              <div className="font-semibold mb-2">Score global et niveau global obtenus</div>
              <div className="flex gap-8 text-lg">
                <span className="font-bold">{results.scoreGlobal}</span>
                <span className="font-bold">{results.niveauGlobal}</span>
              </div>
            </div>

            {/* Detailed Scores Table */}
            <div className="border border-gray-300">
              <div className="grid grid-cols-3 bg-gray-100">
                <div className="p-3 font-bold border-r border-gray-300">Épreuves obligatoires</div>
                <div className="p-3 font-bold border-r border-gray-300 text-center">Score</div>
                <div className="p-3 font-bold text-center">Niveau</div>
              </div>
              
              <div className="grid grid-cols-3 border-t border-gray-300">
                <div className="p-3 border-r border-gray-300">Compréhension orale</div>
                <div className="p-3 border-r border-gray-300 text-center font-semibold">{results.comprehensionOrale.score}</div>
                <div className="p-3 text-center font-semibold">{results.comprehensionOrale.niveau}</div>
              </div>
              
              <div className="grid grid-cols-3 border-t border-gray-300">
                <div className="p-3 border-r border-gray-300">Maîtrise des structures de la langue</div>
                <div className="p-3 border-r border-gray-300 text-center font-semibold">{results.structuresLangue.score}</div>
                <div className="p-3 text-center font-semibold">{results.structuresLangue.niveau}</div>
              </div>
              
              <div className="grid grid-cols-3 border-t border-gray-300">
                <div className="p-3 border-r border-gray-300">Compréhension écrite</div>
                <div className="p-3 border-r border-gray-300 text-center font-semibold">{results.comprehensionEcrit.score}</div>
                <div className="p-3 text-center font-semibold">{results.comprehensionEcrit.niveau}</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-300 pt-6">
            {/* Disclaimer */}
            <div className="text-sm mb-6">
              <div className="mb-2">
                <strong>Le bureau du TCF se réserve le droit d'annuler ces résultats en cas d'anomalie avérée.</strong>
              </div>
              <div>
                <strong>Seule l'attestation définitive, sur papier sécurisé, fait foi.</strong>
              </div>
            </div>

            {/* Contact Information */}
            <div className="flex justify-between items-start text-xs">
              <div>
                <div className="flex items-center mb-2">
                  <div className="w-8 h-8 border border-gray-400 rounded mr-2 flex items-center justify-center">
                    <span className="text-xs font-semibold">Ciep</span>
                  </div>
                  <div>
                    <div>1, avenue Wed mlize - 8100   Tunis</div>
                    <div>Téléphone: +216 20975894</div>
                    
                    <div>Courriel: tcf@sofien.tnfr</div>
                    <div>Site internet: http://www.fr/tcf</div>
                  </div>
                </div>
              </div>
              
              {/* Institut Français Stamp */}
              <div className="w-24 h-24 border-2 border-black rounded-full flex flex-col items-center justify-center">
                <div className="text-xs text-center">
                  <div className="font-semibold">Institut De sofien etude Français</div>
                  <div className="font-semibold">de Tunisie</div>
                  <div className="mt-1">Centre de Langue de sofien </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="p-6 bg-gray-50 border-t">
          <button
            onClick={onBack}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
          >
            Retour au test
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProvisionalResults;
