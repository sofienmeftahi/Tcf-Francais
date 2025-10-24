// Utilitaire pour calculer les scores TCF selon les niveaux CECR

export interface TCFScore {
  rawScore: number;
  scaleScore: number;
  level: string;
}

export interface TCFResults {
  oral: TCFScore;
  langue: TCFScore;
  ecrit: TCFScore;
  global: {
    score: number;
    level: string;
  };
}

// Conversion du raw score vers le scale score (100-699)
export function calculateScaleScore(rawScore: number, totalQuestions: number): number {
  if (rawScore === 0) return 100;
  if (rawScore === totalQuestions) return 699;
  
  // Formule TCF : score = 100 + ((699-100)/totalQuestions) * rawScore
  const scaleScore = 100 + ((699 - 100) / totalQuestions) * rawScore;
  return Math.round(scaleScore);
}

// Déterminer le niveau CECR selon le score
export function getCECRLevel(score: number): string {
  if (score >= 600) return 'C2';
  if (score >= 500) return 'C1';
  if (score >= 400) return 'B2';
  if (score >= 300) return 'B1';
  if (score >= 200) return 'A2';
  return 'A1';
}

// Calculer le score pour une compétence
export function calculateCompetenceScore(
  correctAnswers: number, 
  totalQuestions: number
): TCFScore {
  const scaleScore = calculateScaleScore(correctAnswers, totalQuestions);
  const level = getCECRLevel(scaleScore);
  
  return {
    rawScore: correctAnswers,
    scaleScore,
    level
  };
}

// Calculer les résultats globaux TCF
export function calculateTCFResults(
  oralCorrect: number,
  langueCorrect: number,
  ecritCorrect: number,
  oralTotal: number = 30,
  langueTotal: number = 20,
  ecritTotal: number = 30
): TCFResults {
  // Calculer les scores pour chaque compétence
  const oral = calculateCompetenceScore(oralCorrect, oralTotal);
  const langue = calculateCompetenceScore(langueCorrect, langueTotal);
  const ecrit = calculateCompetenceScore(ecritCorrect, ecritTotal);
  
  // Calculer la moyenne globale
  const globalScore = Math.round((oral.scaleScore + langue.scaleScore + ecrit.scaleScore) / 3);
  const globalLevel = getCECRLevel(globalScore);
  
  return {
    oral,
    langue,
    ecrit,
    global: {
      score: globalScore,
      level: globalLevel
    }
  };
}

// Fonction pour obtenir la description du niveau
export function getLevelDescription(level: string): string {
  const descriptions: { [key: string]: string } = {
    'A1': 'Utilisateur élémentaire (niveau introductif ou de découverte)',
    'A2': 'Utilisateur élémentaire (niveau intermédiaire ou de survie)',
    'B1': 'Utilisateur indépendant (niveau seuil)',
    'B2': 'Utilisateur indépendant (niveau avancé ou indépendant)',
    'C1': 'Utilisateur expérimenté (niveau autonome)',
    'C2': 'Utilisateur expérimenté (niveau maîtrise)'
  };
  
  return descriptions[level] || 'Niveau non défini';
}

// Fonction pour obtenir la couleur du niveau
export function getLevelColor(level: string): string {
  const colors: { [key: string]: string } = {
    'A1': 'bg-red-100 text-red-800 border-red-200',
    'A2': 'bg-orange-100 text-orange-800 border-orange-200',
    'B1': 'bg-yellow-100 text-yellow-800 border-yellow-200',
    'B2': 'bg-green-100 text-green-800 border-green-200',
    'C1': 'bg-blue-100 text-blue-800 border-blue-200',
    'C2': 'bg-purple-100 text-purple-800 border-purple-200'
  };
  
  return colors[level] || 'bg-gray-100 text-gray-800 border-gray-200';
}





