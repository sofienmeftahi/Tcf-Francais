import React, { useRef, useState, useEffect } from 'react';

interface AudioPlayerProps {
  src: string;
  title?: string;
  className?: string;
  autoPlay?: boolean;
  onAudioEnded?: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, title, className = '', autoPlay = false, onAudioEnded }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [showCountdown, setShowCountdown] = useState(false);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      // Reset states when component mounts or src changes
      setHasPlayed(false);
      setIsPlaying(false);
      setShowCountdown(false);
      setCountdown(0);
      
      // Délai de 1 seconde avant de lancer l'audio pour simuler l'examen
      const timer = setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(console.error);
          setIsPlaying(true);
          setHasPlayed(true);
        }
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, [autoPlay, src]); // Changé hasPlayed par src pour détecter les changements de question

  const handleEnded = () => {
    setIsPlaying(false);
    
    // Lancer le compte à rebours de 20 secondes après la fin de l'audio
    if (autoPlay) {
      setShowCountdown(true);
      setCountdown(20);
      
      // Déclencher le passage automatique après 20 secondes
      if (onAudioEnded) {
        onAudioEnded();
      }
    }
  };

  // Compte à rebours
  useEffect(() => {
    let timer: NodeJS.Timeout;
    
    if (showCountdown && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    } else if (showCountdown && countdown === 0) {
      // Le compte à rebours est terminé, on peut déclencher une action
      setShowCountdown(false);
    }
    
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [showCountdown, countdown]);

  return (
    <div className={`bg-white rounded-lg shadow-lg p-4 ${className}`}>
      {title && (
        <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
          {title}
        </h3>
      )}
      
      <audio
        ref={audioRef}
        src={src}
        onEnded={handleEnded}
        preload="auto"
      />
      
      {/* Affichage du statut audio et du compte à rebours */}
      <div className="flex items-center justify-center space-x-3">
        {showCountdown ? (
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-lg font-bold text-red-600 animate-pulse">
              ⏰ {countdown} secondes restantes
            </span>
          </div>
        ) : (
          <>
            <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
            <span className="text-sm text-gray-600">
              {isPlaying ? '🎵 Audio en cours...' : hasPlayed ? '✅ Audio terminé' : '⏳ Chargement...'}
            </span>
          </>
        )}
      </div>
      
      {/* Instructions pour l'examen */}
      <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-blue-800 text-sm text-center">
          {showCountdown ? 
            '⚠️ Répondez rapidement ! Passage automatique à la question suivante dans quelques secondes...' :
            autoPlay ? 
              '📢 L\'audio se lance automatiquement comme dans un vrai examen TCF' : 
              '🎧 Cliquez sur le bouton pour écouter la question'
          }
        </p>
      </div>
    </div>
  );
};

export default AudioPlayer;



