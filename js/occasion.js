import { STORAGE_KEYS, loadFromStorage, saveToStorage, resolveImagePath, getOccasionItems, getGenderPreference } from './storage.js';

export function initOccasionFilter() {
  const selectedGender = getGenderPreference();
  const buttons = Array.from(document.querySelectorAll('.occasion-row .chip'));
  const grid = document.querySelector('.occasion-grid');
  const previewBackdrop = document.querySelector('.image-preview-backdrop');
  const previewClose = document.querySelector('.preview-close');
  const previewImage = document.querySelector('.preview-image');
  const savedOccasion = loadFromStorage(STORAGE_KEYS.selectedOccasion, 'Office');

  if (!buttons.length || !grid) return;

  function setActiveOccasion(occasion) {
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.occasion === occasion);
    });
  }

  function closePreview() {
    if (!previewBackdrop) return;
    previewBackdrop.classList.remove('active');
  }

  function openPreview(src, alt = '') {
    if (!previewBackdrop || !previewImage) return;
    previewImage.src = src;
    previewImage.alt = alt;
    previewBackdrop.classList.add('active');
  }

  function renderOccasion(occasion) {
    const items = getOccasionItems(occasion, selectedGender);
    grid.innerHTML = '';
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'outfit-card';
      const imagePath = resolveImagePath(item.image, selectedGender);
      card.innerHTML = `
        <div class="outfit-media" style="background-image:url('${encodeURI(imagePath)}');background-size:cover;background-position:center"></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => openPreview(imagePath, item.title));
      grid.appendChild(card);
    });
  }

  buttons.forEach((button) => {
    const occasion = button.dataset.occasion || button.textContent.trim();
    button.addEventListener('click', () => {
      setActiveOccasion(occasion);
      saveToStorage(STORAGE_KEYS.selectedOccasion, occasion);
      renderOccasion(occasion);
    });
  });

  previewClose?.addEventListener('click', closePreview);
  previewBackdrop?.addEventListener('click', (event) => {
    if (event.target === previewBackdrop) closePreview();
  });

  setActiveOccasion(savedOccasion);
  renderOccasion(savedOccasion);
}
