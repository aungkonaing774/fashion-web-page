import { initAuth, initHome } from './auth.js';
import { initNavigation } from './navigation.js';
import { initMixMatch } from './mix-match.js';
import { initQuiz, initHeadToToe } from './style-finder.js';
import { initOccasionFilter } from './occasion.js';

let deferredInstallPrompt;

function initAppInstall() {
  if (!document.querySelector('[data-install-app]')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'app-install';
    button.dataset.installApp = '';
    button.textContent = 'Install app';
    document.body.append(button);
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('service-worker.js'));
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    document.body.classList.add('can-install');
  });

  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    document.body.classList.remove('can-install');
  });

  document.addEventListener('click', async (event) => {
    const installButton = event.target.closest('[data-install-app]');
    if (!installButton || !deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.body.classList.remove('can-install');
  });
}

function init() {
  initAppInstall();
  initNavigation();
  if (document.querySelector('.auth-shell')) initAuth();
  if (document.getElementById('welcome-heading')) initHome();
  if (document.querySelector('.mix-section')) initMixMatch();
  if (document.querySelector('.quiz-form')) initQuiz();
  if (document.querySelector('.gallery-grid')) initHeadToToe();
  if (document.querySelector('.occasion-row')) initOccasionFilter();
}

document.addEventListener('DOMContentLoaded', init);
