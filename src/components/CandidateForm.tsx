import React, { useState } from 'react';

interface CandidateFormProps {
  onSubmit: (info: { 
    nom: string; 
    prenom: string; 
    id: string;
    dateNaissance: string;
    nationalite: string;
    paysNaissance: string;
    langueUsuelle: string;
  }) => void;
}

const CandidateForm: React.FC<CandidateFormProps> = ({ onSubmit }) => {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [id, setId] = useState('');
  const [dateNaissance, setDateNaissance] = useState('');
  const [nationalite, setNationalite] = useState('');
  const [paysNaissance, setPaysNaissance] = useState('');
  const [langueUsuelle, setLangueUsuelle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nom.trim() && prenom.trim() && id.trim() && dateNaissance.trim() && nationalite.trim() && paysNaissance.trim() && langueUsuelle.trim()) {
      onSubmit({ 
        nom: nom.trim(), 
        prenom: prenom.trim(), 
        id: id.trim(),
        dateNaissance: dateNaissance.trim(),
        nationalite: nationalite.trim(),
        paysNaissance: paysNaissance.trim(),
        langueUsuelle: langueUsuelle.trim()
      });
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-8">
      <div className="w-full h-full p-4">
        <div className="w-full h-full">
          <div className="bg-white rounded-xl shadow-2xl p-8">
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
              
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Informations du Candidat
              </h1>
              <p className="text-gray-600">
                Veuillez saisir vos informations avant de commencer le test
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom *
                </label>
                <input
                  type="text"
                  id="nom"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre nom"
                  required
                />
              </div>

              <div>
                <label htmlFor="prenom" className="block text-sm font-medium text-gray-700 mb-2">
                  Prénom *
                </label>
                <input
                  type="text"
                  id="prenom"
                  value={prenom}
                  onChange={(e) => setPrenom(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre prénom"
                  required
                />
              </div>

              <div>
                <label htmlFor="id" className="block text-sm font-medium text-gray-700 mb-2">
                  ID Candidat *
                </label>
                <input
                  type="text"
                  id="id"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre ID candidat"
                  required
                />
              </div>

              <div>
                <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700 mb-2">
                  Date de naissance *
                </label>
                <input
                  type="date"
                  id="dateNaissance"
                  value={dateNaissance}
                  onChange={(e) => setDateNaissance(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="nationalite" className="block text-sm font-medium text-gray-700 mb-2">
                  Nationalité *
                </label>
                <input
                  type="text"
                  id="nationalite"
                  value={nationalite}
                  onChange={(e) => setNationalite(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre nationalité"
                  required
                />
              </div>

              <div>
                <label htmlFor="paysNaissance" className="block text-sm font-medium text-gray-700 mb-2">
                  Pays de naissance *
                </label>
                <input
                  type="text"
                  id="paysNaissance"
                  value={paysNaissance}
                  onChange={(e) => setPaysNaissance(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre pays de naissance"
                  required
                />
              </div>

              <div>
                <label htmlFor="langueUsuelle" className="block text-sm font-medium text-gray-700 mb-2">
                  Langue usuelle *
                </label>
                <input
                  type="text"
                  id="langueUsuelle"
                  value={langueUsuelle}
                  onChange={(e) => setLangueUsuelle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Votre langue usuelle"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Continuer vers le test
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateForm;
