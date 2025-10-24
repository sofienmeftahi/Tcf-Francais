import React, { useState, useEffect, useCallback } from 'react';
import { QuizState, QuizResult as QuizResultType, SectionData, Question } from './types';
import QuestionCard from './components/QuestionCard';
import QuizResult from './components/QuizResult';
import SectionSelector from './components/SectionSelector';
import DevoirMode from './components/DevoirMode';
import CandidateForm from './components/CandidateForm';
import ProvisionalResults from './components/ProvisionalResults';
import oralQuestionsData from './oral.json';
import ecritQuestionsData from './ecrit.json';
import langueQuestionsData from './langue.json';
import correctionData from './correction.json';

function App() {
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [showSectionSelector, setShowSectionSelector] = useState<boolean>(false);
  const [showDevoirMode, setShowDevoirMode] = useState<boolean>(false);
  const [quizState, setQuizState] = useState<QuizState>({
    questions: [],
    currentQuestionIndex: 0,
    answers: {},
    isCompleted: false,
    score: 0,
    timeSpent: 0,
    currentSection: 'oral',
    isDevoirMode: false,
    oralCompleted: false,
    audioPlayed: false
  });
  const [startTime, setStartTime] = useState<number>(0);
  const [showTimeWarning, setShowTimeWarning] = useState<boolean>(false);
  const [devoirTimeLimit] = useState<number>(90 * 60); // 90 minutes en secondes
  const [candidateInfo, setCandidateInfo] = useState({
    nom: '',
    prenom: '',
    id: '',
    dateNaissance: '',
    nationalite: '',
    paysNaissance: '',
    langueUsuelle: ''
  });
  const [showCandidateForm, setShowCandidateForm] = useState<boolean>(false);
  const [showProvisionalResults, setShowProvisionalResults] = useState<boolean>(false);

  // Prepare sections data
  const sections: SectionData[] = [
    {
      questions: (oralQuestionsData as Question[]).map(q => ({ ...q, type: 'oral' as const })),
      title: 'Compréhension Orale',
      description: '30 questions d\'écoute',
      icon: '🎧',
      color: 'bg-blue-500'
    },
    {
      questions: (langueQuestionsData as Question[]).map(q => ({ ...q, type: 'langue' as const })),
      title: 'Structures de la Langue',
      description: '20 questions de grammaire',
      icon: '📚',
      color: 'bg-green-500'
    },
    {
      questions: (ecritQuestionsData as Question[]).map(q => ({ ...q, type: 'ecrit' as const })),
      title: 'Compréhension Écrite',
      description: '30 questions de lecture',
      icon: '📝',
      color: 'bg-purple-500'
    }
  ];

  // Fonction pour terminer le quiz
  const finishQuiz = useCallback(() => {
    // Calculer les bonnes réponses en utilisant les corrections
    let correctAnswers = 0;
    let oralCorrect = 0;
    let langueCorrect = 0;
    let ecritCorrect = 0;
    
    // Compter les questions par section
    let oralTotal = 0;
    let langueTotal = 0;
    let ecritTotal = 0;
    
    // Utiliser un Set pour éviter les doublons
    const processedQuestions = new Set();
    
    quizState.questions.forEach(question => {
      // Éviter les doublons
      if (processedQuestions.has(question.id)) return;
      processedQuestions.add(question.id);
      
      const userAnswer = quizState.answers[question.id];
      if (question.type && ['oral', 'langue', 'ecrit'].includes(question.type)) {
        // Utiliser le format Q1, Q2, etc. du fichier correction.json
        const questionKey = `Q${question.id}`;
        const correctAnswer = (correctionData as any)[questionKey];
        
        // Compter les questions par section
        if (question.type === 'oral') oralTotal++;
        else if (question.type === 'langue') langueTotal++;
        else if (question.type === 'ecrit') ecritTotal++;
        
        if (userAnswer === correctAnswer) {
          correctAnswers++;
          if (question.type === 'oral') oralCorrect++;
          else if (question.type === 'langue') langueCorrect++;
          else if (question.type === 'ecrit') ecritCorrect++;
        }
      }
    });
    
    const totalQuestions = quizState.questions.length;
    
    // Debug logs
    console.log('=== DEBUG CALCUL SCORES ===');
    console.log('Total questions:', totalQuestions);
    console.log('Correct answers:', correctAnswers);
    console.log('Oral:', oralCorrect, '/', oralTotal);
    console.log('Écrit:', ecritCorrect, '/', ecritTotal);
    console.log('Langue:', langueCorrect, '/', langueTotal);
    
    // Vérifier les questions traitées
    console.log('Questions traitées:', Array.from(processedQuestions));
    console.log('Réponses utilisateur:', quizState.answers);
    
    // Calculer les scores TCF pour chaque section
    const oralScore = calculateTCFScore(oralCorrect, oralTotal);
    const ecritScore = calculateTCFScore(ecritCorrect, ecritTotal);
    const langueScore = calculateTCFScore(langueCorrect, langueTotal);
    
    // Calculer le score global avec les poids officiels TCF
    const globalScore = calculateGlobalTCFScore(oralCorrect, langueCorrect, ecritCorrect);
    
    console.log('=== VRAIE LOGIQUE TCF ===');
    console.log('Oral:', oralCorrect, '/', oralTotal, '→', oralScore);
    console.log('Langue:', langueCorrect, '/', langueTotal, '→', langueScore);
    console.log('Écrit:', ecritCorrect, '/', ecritTotal, '→', ecritScore);
    console.log('Score global TCF:', globalScore);
    console.log('========================');
    
    const result: QuizResultType = {
      totalQuestions,
      correctAnswers,
      score: globalScore.score, // Score global TCF officiel
      percentage: Math.round(globalScore.global100), // Pourcentage sur 100
      timeSpent: quizState.timeSpent,
      answers: quizState.answers,
      sections: {
        oral: { total: oralTotal, correct: oralCorrect, score: oralScore.score, niveau: oralScore.niveau },
        ecrit: { total: ecritTotal, correct: ecritCorrect, score: ecritScore.score, niveau: ecritScore.niveau },
        langue: { total: langueTotal, correct: langueCorrect, score: langueScore.score, niveau: langueScore.niveau }
      }
    };

    setQuizState(prev => ({
      ...prev,
      isCompleted: true,
      score: globalScore.score, // Score global TCF officiel
      sections: {
        oral: { total: oralTotal, correct: oralCorrect, score: oralScore.score, niveau: oralScore.niveau },
        ecrit: { total: ecritTotal, correct: ecritCorrect, score: ecritScore.score, niveau: ecritScore.niveau },
        langue: { total: langueTotal, correct: langueCorrect, score: langueScore.score, niveau: langueScore.niveau }
      }
    }));

    // Store result in localStorage
    localStorage.setItem('tcf-quiz-result', JSON.stringify(result));
    
    // Aller directement aux résultats provisoires (supprimer la page finale)
    setShowProvisionalResults(true);
  }, [quizState.questions, quizState.answers, quizState.timeSpent, setShowProvisionalResults]);

  // Timer effect
  useEffect(() => {
    if (!showWelcome && !quizState.isCompleted) {
      const timer = setInterval(() => {
        const currentTime = Math.floor((Date.now() - startTime) / 1000);
        setQuizState(prev => ({ ...prev, timeSpent: currentTime }));
        
        if (quizState.isDevoirMode) {
          const timeRemaining = devoirTimeLimit - currentTime;
          if (timeRemaining <= 300 && timeRemaining > 0) { // 5 minutes restantes
            setShowTimeWarning(true);
          } else if (timeRemaining <= 0) {
            // Terminer automatiquement le quiz après 90 minutes
            finishQuiz();
          }
        }
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showWelcome, quizState.isCompleted, startTime, quizState.isDevoirMode, devoirTimeLimit, showTimeWarning, finishQuiz]);

  // Real-time clock effect
  useEffect(() => {
    const clockTimer = setInterval(() => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
      });
      document.title = `TCF Quiz - ${timeString}`;
    }, 1000);

    return () => clearInterval(clockTimer);
  }, []);

  const startQuiz = () => {
    setShowWelcome(false);
    setShowCandidateForm(true);
  };

  const handleCandidateSubmit = (info: { 
    nom: string; 
    prenom: string; 
    id: string;
    dateNaissance: string;
    nationalite: string;
    paysNaissance: string;
    langueUsuelle: string;
  }) => {
    setCandidateInfo(info);
    setShowCandidateForm(false);
    setShowSectionSelector(true);
  };

  const quitCurrentSection = () => {
    if (quizState.currentSection === 'oral') {
      // Passer à la section langue (20 questions)
      const langueQuestions = (langueQuestionsData as Question[]).slice(0, 20).map((q, index) => ({ 
        ...q, 
        id: index + 1, 
        type: 'langue' as const 
      }));
      
      setQuizState(prev => ({
        ...prev,
        questions: langueQuestions,
        currentSection: 'langue',
        currentQuestionIndex: 0,
        oralCompleted: true
      }));
    } else if (quizState.currentSection === 'langue') {
      // Passer à la section écrite (30 questions)
      const ecritQuestions = (ecritQuestionsData as Question[]).slice(0, 30).map((q, index) => ({ 
        ...q, 
        id: index + 1, 
        type: 'ecrit' as const 
      }));
      
      setQuizState(prev => ({
        ...prev,
        questions: ecritQuestions,
        currentSection: 'ecrit',
        currentQuestionIndex: 0
      }));
    } else if (quizState.currentSection === 'ecrit') {
      // Dernière section, terminer le test
      finishQuiz();
    }
  };

  const quitEntireTest = () => {
    finishQuiz();
  };

  const selectSection = (section: 'oral' | 'ecrit' | 'langue') => {
    let selectedQuestions: Question[] = [];
    
    if (section === 'oral') {
      selectedQuestions = (oralQuestionsData as Question[]).slice(0, 30).map((q, index) => ({ 
        ...q, 
        id: index + 1, 
        type: 'oral' as const 
      }));
    } else if (section === 'langue') {
      selectedQuestions = (langueQuestionsData as Question[]).slice(0, 20).map((q, index) => ({ 
        ...q, 
        id: index + 1, 
        type: 'langue' as const 
      }));
    } else if (section === 'ecrit') {
      selectedQuestions = (ecritQuestionsData as Question[]).slice(0, 30).map((q, index) => ({ 
        ...q, 
        id: index + 1, 
        type: 'ecrit' as const 
      }));
    }
    
    setQuizState(prev => ({
      ...prev,
      questions: selectedQuestions,
        currentSection: section,
        currentQuestionIndex: 0,
        answers: {},
        isCompleted: false,
        score: 0,
        timeSpent: 0,
        isDevoirMode: false,
        oralCompleted: false,
        audioPlayed: false
      }));
      setShowSectionSelector(false);
      setStartTime(Date.now());
  };

  const startDevoirMode = () => {
    // Créer les 80 questions pour le mode Devoir
    const oralQuestions = (oralQuestionsData as Question[]).slice(0, 30).map((q, index) => ({ 
      ...q, 
      id: index + 1, 
      type: 'oral' as const 
    }));
    
    const langueQuestions = (langueQuestionsData as Question[]).slice(0, 20).map((q, index) => ({ 
      ...q, 
      id: index + 31, 
      type: 'langue' as const 
    }));
    
    const ecritQuestions = (ecritQuestionsData as Question[]).slice(0, 30).map((q, index) => ({ 
      ...q, 
      id: index + 51, 
      type: 'ecrit' as const 
    }));
    
    const allQuestions = [...oralQuestions, ...langueQuestions, ...ecritQuestions];
    
    setQuizState(prev => ({
      ...prev,
      questions: allQuestions,
      currentQuestionIndex: 0,
      answers: {},
      isCompleted: false,
      score: 0,
      timeSpent: 0,
      isDevoirMode: true,
      currentSection: 'oral',
      oralCompleted: false,
      audioPlayed: false
    }));
    
    setShowDevoirMode(false);
    setStartTime(Date.now());
  };

  const handleAnswer = (questionId: number, answer: string) => {
    setQuizState(prev => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answer
      }
    }));
  };

  const goToNext = () => {
    if (quizState.currentQuestionIndex < quizState.questions.length - 1) {
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        audioPlayed: false
      }));
    } else {
      // Dernière question, terminer le quiz
      finishQuiz();
    }
  };

  const goToPrevious = () => {
    if (quizState.currentQuestionIndex > 0) {
      setQuizState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1,
        audioPlayed: false
      }));
    }
  };

  const goToQuestion = (questionIndex: number) => {
    // Interdire la navigation dans les questions orales
    if (quizState.currentSection === 'oral') {
      return;
    }
    
    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: questionIndex,
      audioPlayed: false
    }));
  };

  const restartQuiz = () => {
    setQuizState({
      questions: [],
      currentQuestionIndex: 0,
      answers: {},
      isCompleted: false,
      score: 0,
      timeSpent: 0,
      currentSection: 'oral',
      isDevoirMode: false,
      oralCompleted: false,
      audioPlayed: false
    });
    setShowWelcome(true);
  };

  // VRAIE LOGIQUE TCF OFFICIELLE
  const calculateTCFScore = (correct: number, total: number) => {
    if (total === 0) return { score: 0, niveau: 'Non classé' };
    
    // 1. Calculer le pourcentage de la section
    const percentage = (correct / total) * 100;
    
    // 2. Conversion linéaire vers échelle TCF (100-699)
    const scoreTCF = Math.round(100 + (percentage / 100) * 599);
    
    // 3. Conversion en niveau CECRL
    let niveau = '';
    if (scoreTCF >= 600) niveau = 'C2';
    else if (scoreTCF >= 500) niveau = 'C1';
    else if (scoreTCF >= 400) niveau = 'B2';
    else if (scoreTCF >= 300) niveau = 'B1';
    else if (scoreTCF >= 200) niveau = 'A2';
    else if (scoreTCF >= 100) niveau = 'A1';
    else niveau = 'Non classé';
    
    return { score: scoreTCF, niveau };
  };

  // CALCUL DU SCORE GLOBAL TCF AVEC LES VRAIS POIDS
  const calculateGlobalTCFScore = (oralCorrect: number, langueCorrect: number, ecritCorrect: number) => {
    // 1. Calculer les pourcentages par section
    const oralPercentage = (oralCorrect / 30) * 100;
    const languePercentage = (langueCorrect / 20) * 100;
    const ecritPercentage = (ecritCorrect / 30) * 100;
    
    // 2. Score global sur 100 avec les poids officiels TCF
    const global100 = (oralPercentage * 0.33) + (languePercentage * 0.22) + (ecritPercentage * 0.45);
    
    // 3. Conversion vers échelle TCF (100-699)
    const scoreTCF = Math.round(100 + (global100 / 100) * 599);
    
    // 4. Conversion en niveau CECRL
    let niveau = '';
    if (scoreTCF >= 600) niveau = 'C2';
    else if (scoreTCF >= 500) niveau = 'C1';
    else if (scoreTCF >= 400) niveau = 'B2';
    else if (scoreTCF >= 300) niveau = 'B1';
    else if (scoreTCF >= 200) niveau = 'A2';
    else if (scoreTCF >= 100) niveau = 'A1';
    else niveau = 'Non classé';
    
    return { score: scoreTCF, niveau, global100 };
  };

  const currentQuestion = quizState.questions[quizState.currentQuestionIndex];
  const selectedAnswer = currentQuestion ? quizState.answers[currentQuestion.id] : null;

  // Candidate Form Screen
  if (showCandidateForm) {
    return (
      <CandidateForm
        onSubmit={handleCandidateSubmit}
      />
    );
  }

  // Devoir Mode Screen
  if (showDevoirMode) {
    return (
      <DevoirMode
        onStartDevoir={startDevoirMode}
      />
    );
  }

  // Section Selector Screen
  if (showSectionSelector) {
    return (
      <SectionSelector
        sections={sections}
        onSectionSelect={selectSection}
        onDevoirMode={() => {
          setShowSectionSelector(false);
          setShowDevoirMode(true);
        }}
      />
    );
  }

  // Welcome Screen
  if (showWelcome) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-0 m-0">
        <div className="w-full h-full p-4">
          <div className="w-full h-full">
            <div className="bg-white rounded-xl shadow-2xl p-8 text-center">
              {/* Header */}
              <div className="mb-8">
                <div className="flex justify-center mb-6">
                  <img 
                    src="/images/cc.jpg" 
                    alt="TCF Logo" 
                    className="w-20 h-20 object-contain rounded-lg shadow-lg"
                  />
                </div>
                <h1 className="text-5xl font-bold text-gray-800 mb-4">
                  Test de Connaissance du Français
                </h1>
                <p className="text-2xl text-gray-600 mb-2">
                  Version d'entraînement officielle
                </p>
                <p className="text-lg text-gray-500">
                  Préparez-vous au TCF avec des questions authentiques
                </p>
              </div>

              {/* Quiz Info Cards */}
              <div className="grid grid-cols-4 gap-4 mb-8">
                <div className="bg-blue-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-600">80</div>
                  <div className="text-sm text-blue-800">Questions totales</div>
                </div>
                <div className="bg-green-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-600">3</div>
                  <div className="text-sm text-green-800">Sections</div>
                </div>
                <div className="bg-purple-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-600">🎧</div>
                  <div className="text-sm text-purple-800">Audio inclus</div>
                </div>
                <div className="bg-orange-100 rounded-lg p-4">
                  <div className="text-2xl font-bold text-orange-600">90min</div>
                  <div className="text-sm text-orange-800">Durée max</div>
                </div>
              </div>

              {/* Instructions */}
              <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Instructions importantes :</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>Chaque section doit être complétée dans l'ordre : Oral → Langue → Écrit</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>Vous pouvez naviguer librement dans chaque section</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>Le mode Devoir simule l'examen complet (80 questions, 90 minutes)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    <span>Vos réponses sont sauvegardées automatiquement</span>
                  </li>
                </ul>
              </div>

              {/* Start Button */}
              <div className="space-y-4">
                <button
                  onClick={startQuiz}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-lg text-xl font-semibold hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                   Commencer le Test
                </button>
                
                <div className="text-sm text-gray-500">
                  <p>Développé Par Sofien Meftahi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Provisional Results Screen
  if (showProvisionalResults) {
    // Calculer les scores TCF avec la vraie logique
    const oralCorrect = quizState.sections?.oral?.correct || 0;
    const langueCorrect = quizState.sections?.langue?.correct || 0;
    const ecritCorrect = quizState.sections?.ecrit?.correct || 0;
    
    const oralScore = calculateTCFScore(oralCorrect, 30);
    const langueScore = calculateTCFScore(langueCorrect, 20);
    const ecritScore = calculateTCFScore(ecritCorrect, 30);
    
    // Calculer le score global avec les poids officiels TCF
    const globalScore = calculateGlobalTCFScore(oralCorrect, langueCorrect, ecritCorrect);
    
    return (
      <ProvisionalResults
        candidateInfo={candidateInfo}
        results={{
          scoreGlobal: globalScore.score,
          niveauGlobal: globalScore.niveau,
          comprehensionOrale: {
            score: oralScore.score,
            niveau: oralScore.niveau
          },
          structuresLangue: {
            score: langueScore.score,
            niveau: langueScore.niveau
          },
          comprehensionEcrit: {
            score: ecritScore.score,
            niveau: ecritScore.niveau
          }
        }}
        onBack={() => setShowProvisionalResults(false)}
      />
    );
  }

  // Page des résultats finaux supprimée - on garde seulement les résultats provisoires

  // Quiz Screen - Interface comme dans la photo
  return (
    <div className="min-h-screen bg-white">
      <div className="flex h-screen">
        {/* Liste des questions à gauche */}
        <div className="w-1/4 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Questions</h3>
            <div className="space-y-2">
              {quizState.questions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => goToQuestion(index)}
                  disabled={quizState.currentSection === 'oral'}
                  className={`w-full p-3 text-left rounded-lg border-2 transition-all ${
                    index === quizState.currentQuestionIndex
                      ? 'bg-blue-500 text-white border-blue-500'
                      : quizState.answers[question.id]
                      ? 'bg-green-100 text-green-800 border-green-300'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                  } ${
                    quizState.currentSection === 'oral' ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Question {index + 1}</span>
                    {quizState.answers[question.id] && (
                      <span className="text-xs">✓</span>
                    )}
                  </div>
                </button>
              ))}
            </div>
            
            {/* Section actuelle */}
            <div className="mt-6 p-3 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">
                {quizState.currentSection === 'oral' && '🎧 Compréhension Orale'}
                {quizState.currentSection === 'langue' && '📚 Structures de la Langue'}
                {quizState.currentSection === 'ecrit' && '📝 Compréhension Écrite'}
              </h4>
              <p className="text-sm text-blue-600">
                {quizState.currentSection === 'oral' && 'Navigation interdite - Questions séquentielles'}
                {quizState.currentSection === 'langue' && 'Navigation libre autorisée'}
                {quizState.currentSection === 'ecrit' && 'Navigation libre autorisée'}
              </p>
            </div>
          </div>
        </div>

        {/* Zone centrale - Question */}
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <div className="bg-white border-b border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Test TCF</h1>
                <p className="text-sm text-gray-600">Test de Connaissance du Français</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 px-4 py-2 rounded-lg">
                  <span className="text-blue-800 font-semibold">
                    Question {quizState.currentQuestionIndex + 1} sur {quizState.questions.length}
                  </span>
                </div>
                <div className="bg-green-100 px-4 py-2 rounded-lg">
                  <span className="text-green-800 font-semibold">
                    ⏱️ {Math.floor(quizState.timeSpent / 60)}:{(quizState.timeSpent % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <div className="bg-purple-100 px-4 py-2 rounded-lg">
                  <span className="text-purple-800 font-semibold">
                    {quizState.currentSection === 'oral' && 'Oral'}
                    {quizState.currentSection === 'langue' && 'Langue'}
                    {quizState.currentSection === 'ecrit' && 'Écrit'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Question Content */}
          <div className="flex-1 p-6">
            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                selectedAnswer={selectedAnswer}
                onAnswerSelect={(answer) => handleAnswer(currentQuestion.id, answer)}
                questionNumber={quizState.currentQuestionIndex + 1}
                totalQuestions={quizState.questions.length}
                timeSpent={quizState.timeSpent}
                isDevoirMode={quizState.isDevoirMode}
                currentSection={quizState.currentSection}
              />
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="bg-gray-50 border-t border-gray-200 p-4">
            <div className="flex justify-between items-center">
              <button
                onClick={goToPrevious}
                disabled={quizState.currentQuestionIndex === 0 || quizState.currentSection === 'oral'}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                ← Précédent
              </button>

              <div className="flex space-x-4">
                <button
                  onClick={() => setShowSectionSelector(true)}
                  className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
                >
                  📋 Sections
                </button>
                
                <button
                  onClick={finishQuiz}
                  className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  ✅ Terminer
                </button>
              </div>

              <button
                onClick={goToNext}
                disabled={quizState.currentQuestionIndex === quizState.questions.length - 1}
                className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Suivant →
              </button>
            </div>
          </div>
        </div>

        {/* Panneau d'informations à droite */}
        <div className="w-1/4 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4">
            {/* Logo TCF */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-xl">TCF</span>
              </div>
              <h2 className="text-lg font-bold text-gray-800">Test TCF</h2>
              <p className="text-sm text-gray-600">Test de Connaissance du Français</p>
            </div>

            {/* Informations candidat */}
            <div className="space-y-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Candidat</h4>
                <p className="text-sm text-blue-600">{candidateInfo.prenom} {candidateInfo.nom}</p>
                <p className="text-xs text-blue-500">ID: {candidateInfo.id}</p>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">Date & Heure</h4>
                <p className="text-sm text-green-600">
                  {new Date().toLocaleDateString('fr-FR')} {new Date().toLocaleTimeString('fr-FR')}
                </p>
              </div>

              <div className="bg-purple-50 p-3 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">Temps écoulé</h4>
                <p className="text-lg font-bold text-purple-600">
                  {Math.floor(quizState.timeSpent / 60)}:{(quizState.timeSpent % 60).toString().padStart(2, '0')}
                </p>
              </div>

              <div className="bg-orange-50 p-3 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">Temps restant</h4>
                <p className="text-lg font-bold text-orange-600">
                  {Math.floor((90 * 60 - quizState.timeSpent) / 60)}:{((90 * 60 - quizState.timeSpent) % 60).toString().padStart(2, '0')}
                </p>
              </div>

              {/* Boutons d'action */}
              <div className="space-y-2">
                <button
                  onClick={quitCurrentSection}
                  className="w-full bg-orange-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-orange-600 transition-colors"
                >
                  ← Quitter cette partie
                </button>
                
                <button
                  onClick={quitEntireTest}
                  className="w-full bg-red-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors"
                >
                  ✕ Quitter le test
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;