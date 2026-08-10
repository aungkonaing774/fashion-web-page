import {
  STORAGE_KEYS,
  loadFromStorage,
  redirectTo,
  saveToStorage,
  setGenderPreference,
} from './storage.js';

export function initAuth() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const toggleButtons = document.querySelectorAll('.auth-toggle-btn');
  const guestButton = document.querySelector('.guest-open');
  const guestModal = document.querySelector('.guest-modal');
  const guestClose = document.querySelector('.guest-close');
  const accountStatus = document.getElementById('account-status');
  const saveGenderButton = document.getElementById('save-gender');
  const logoutButton = document.getElementById('logout-button');

  function renderAccountSettings() {
    const user = loadFromStorage(STORAGE_KEYS.user, null);
    const guestGender = loadFromStorage(STORAGE_KEYS.guestGender, null);
    const gender = user?.gender || guestGender || 'Women';
    const isSignedIn = Boolean(user);
    const genderInput = document.querySelector(`input[name="settings-gender"][value="${gender}"]`);
    if (genderInput) genderInput.checked = true;
    document.querySelector('.auth-toggle')?.classList.toggle('hidden', isSignedIn);
    document.querySelector('.auth-panels')?.classList.toggle('hidden', isSignedIn);
    document.querySelector('.guest-row')?.classList.toggle('hidden', isSignedIn);
    if (accountStatus) {
      accountStatus.textContent = user?.name
        ? `Signed in as ${user.name}.`
        : 'You are browsing as a guest.';
    }
    if (logoutButton) logoutButton.textContent = user ? 'Log out' : 'Reset guest session';
  }

  function setAuthMode(mode) {
    const isRegister = mode === 'register';
    loginForm?.classList.toggle('hidden', isRegister);
    registerForm?.classList.toggle('hidden', !isRegister);
    toggleButtons.forEach((button) => {
      button.classList.toggle('active', button.dataset.mode === mode);
    });
  }

  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => setAuthMode(button.dataset.mode));
  });

  if (loginForm) {
    loginForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const email = loginForm.querySelector('input[type="email"]').value.trim();
      const password = loginForm.querySelector('input[type="password"]').value.trim();
      const user = loadFromStorage(STORAGE_KEYS.user, null);

      if (!user || user.email !== email || user.password !== password) {
        alert('No matching account found. Please register first.');
        return;
      }

      redirectTo('index.html');
    });
  }

  if (registerForm) {
    registerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = registerForm.querySelector('input[type="text"]').value.trim();
      const email = registerForm.querySelector('input[type="email"]')?.value.trim();
      const gender = registerForm.querySelector('input[name="gender"]:checked')?.value || 'Women';
      const password = 'default123';
      const normalizedGender = setGenderPreference(gender, 'user');
      saveToStorage(STORAGE_KEYS.user, { name, email, gender: normalizedGender, password });
      redirectTo('index.html');
    });
  }

  if (guestButton && guestModal && guestClose) {
    guestButton.addEventListener('click', () => {
      guestModal.classList.add('active');
    });

    guestClose.addEventListener('click', () => {
      guestModal.classList.remove('active');
    });

    guestModal.addEventListener('click', (event) => {
      if (event.target === guestModal) {
        guestModal.classList.remove('active');
      }
    });

    guestModal.querySelector('a.primary-btn')?.addEventListener('click', (event) => {
      event.preventDefault();
      const selectedGender = guestModal.querySelector('input[name="guest-gender"]:checked')?.value || 'Women';
      setGenderPreference(selectedGender, 'guest');
      redirectTo('index.html');
    });
  }

  saveGenderButton?.addEventListener('click', () => {
    const selectedGender = document.querySelector('input[name="settings-gender"]:checked')?.value || 'Women';
    const user = loadFromStorage(STORAGE_KEYS.user, null);
    setGenderPreference(selectedGender, user ? 'user' : 'guest');
    renderAccountSettings();
    redirectTo('index.html');
  });

  logoutButton?.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEYS.user);
    localStorage.removeItem(STORAGE_KEYS.guestGender);
    localStorage.removeItem(STORAGE_KEYS.detectedStyle);
    localStorage.removeItem(STORAGE_KEYS.selectedOccasion);
    renderAccountSettings();
  });

  setAuthMode('login');
  renderAccountSettings();
}

export function initHome() {
  const welcomeHeading = document.getElementById('welcome-heading');
  const user = loadFromStorage(STORAGE_KEYS.user, null);
  const guestGender = loadFromStorage(STORAGE_KEYS.guestGender, null);
  const genderLabel = user?.gender || guestGender || 'Women';

  if (welcomeHeading) {
    welcomeHeading.textContent = 'Welcome back!';
    welcomeHeading.dataset.gender = genderLabel;
  }

  const genderBadge = document.querySelector('.gender-badge');
  if (genderBadge) {
    genderBadge.textContent = `👗 ${genderLabel}`;
    genderBadge.dataset.gender = genderLabel;
  }
}
