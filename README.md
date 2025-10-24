# TCF Quiz — Test de Connaissance du Français

Application d'entraînement au format TCF (Compréhension orale, Structures de la langue, Compréhension écrite).

Fonctionnalités
- 3 sections : oral, langue, écrit
- Mode "Devoir" (90 minutes)
- Sauvegarde locale des réponses
- Résultats provisoires avec calculs TCF
- UI responsive (Tailwind CSS)

Prérequis
- Node.js (>= 14)
- npm (Windows)

Installation
```powershell
# depuis le dossier du projet
npm install
```

Lancer l'application (développement)
```powershell
npm start


Structure du projet (essentiel)
- src/ — code source
- src/App.tsx — logique principale et calcul des scores TCF
- src/*.json — fichiers de questions et corrections
- public/ — assets statiques

Tests
```powershell
npm test
```

Build (production)
```powershell
npm run build
```

Auteur & Licence
- Auteur : Sofien Meftahi
- Licence : MIT (ajouter un fichier LICENSE si nécessaire)

Contact / Contribution
- Fork -> modifier -> PR
- Conserver le format JSON des banques de questions (id, options, answer).