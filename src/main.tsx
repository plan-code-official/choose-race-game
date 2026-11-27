import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import bgImg from './assets/BG.png';
import questionImg from './assets/question.png';
import answerImg from './assets/answer.png';
import { preloadAllCoreAssets } from './utils/preloadAssets';

const rootStyle = document.documentElement.style;
rootStyle.setProperty('--game-bg-url', `url("${bgImg}")`);
rootStyle.setProperty('--question-card-bg-url', `url("${questionImg}")`);
rootStyle.setProperty('--answer-btn-bg-url', `url("${answerImg}")`);

// Start preloading Welcome screen, background, celebration, and results assets immediately
void preloadAllCoreAssets();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
