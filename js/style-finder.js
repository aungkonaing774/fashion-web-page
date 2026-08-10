import { FashionData } from './data.js';
import { STORAGE_KEYS, loadFromStorage, redirectTo, saveToStorage, getGenderPreference } from './storage.js';

function detectStyle(answers) {
  const score = {
    'Old Money': 0,
    Elegant: 0,
    Y2K: 0,
    Streetwear: 0,
    Minimalist: 0,
    Casual: 0,
  };

  const [q1, q2, q3, q4, q5, q6, q7] = answers;

  if (q1 === 'A') {
    score.Casual += 2;
    score.Streetwear += 1;
  }
  if (q1 === 'B') {
    score['Old Money'] += 2;
    score.Elegant += 1;
  }
  if (q1 === 'C') {
    score.Y2K += 2;
    score.Streetwear += 1;
  }
  if (q1 === 'D') {
    score.Minimalist += 2;
    score.Elegant += 1;
  }

  if (q2 === 'A') {
    score.Minimalist += 2;
    score['Old Money'] += 1;
  }
  if (q2 === 'B') {
    score['Old Money'] += 2;
  }
  if (q2 === 'C') {
    score.Y2K += 2;
  }
  if (q2 === 'D') {
    score.Casual += 1;
  }

  if (q3 === 'A') {
    score.Streetwear += 2;
    score.Y2K += 1;
  }
  if (q3 === 'B') {
    score.Casual += 2;
  }
  if (q3 === 'C') {
    score.Elegant += 2;
    score['Old Money'] += 1;
  }
  if (q3 === 'D') {
    score.Minimalist += 2;
  }

  if (q4 === 'A') {
    score.Streetwear += 2;
  }
  if (q4 === 'B') {
    score['Old Money'] += 2;
  }
  if (q4 === 'C') {
    score.Y2K += 2;
  }
  if (q4 === 'D') {
    score.Minimalist += 2;
  }
  if (q4 === 'E') {
    score.Casual += 2;
  }

  if (q5 === 'A') {
    score.Y2K += 3;
  }
  if (q5 === 'B') {
    score['Old Money'] += 3;
  }
  if (q5 === 'C') {
    score.Streetwear += 3;
  }
  if (q5 === 'D') {
    score.Minimalist += 2;
    score.Elegant += 1;
  }
  if (q5 === 'E') {
    score.Elegant += 3;
  }

  if (q6 === 'A') {
    score.Y2K += 2;
  }
  if (q6 === 'B') {
    score['Old Money'] += 2;
    score.Elegant += 1;
  }
  if (q6 === 'C') {
    score.Streetwear += 2;
  }
  if (q6 === 'D') {
    score.Minimalist += 2;
  }

  if (q7 === 'A') {
    score.Streetwear += 2;
  }
  if (q7 === 'B') {
    score['Old Money'] += 2;
  }
  if (q7 === 'C') {
    score.Y2K += 2;
  }
  if (q7 === 'D') {
    score.Elegant += 2;
  }
  if (q7 === 'E') {
    score.Minimalist += 2;
  }
  if (q7 === 'F') {
    score.Casual += 2;
  }

  const styles = ['Old Money', 'Elegant', 'Y2K', 'Streetwear', 'Minimalist', 'Casual'];
  return styles.reduce((bestStyle, style) => score[style] > score[bestStyle] ? style : bestStyle, 'Minimalist');
}

function getStyleDescription(style) {
  const descriptions = {
    'Old Money': 'Your result feels timeless, polished, and quietly luxurious.',
    Elegant: 'Your result feels refined, sophisticated, and softly elevated.',
    Y2K: 'Your result feels playful, trend-led, and full of personality.',
    Streetwear: 'Your result feels cool, urban, and effortlessly bold.',
    Minimalist: 'Your result feels clean, calm, and beautifully simple.',
    Casual: 'Your result feels easygoing, comfortable, and naturally relaxed.',
  };

  return descriptions[style] || 'Your result is a fresh, personal style blend.';
}

export function initQuiz() {
  const quizForm = document.querySelector('.quiz-form');
  const modal = document.querySelector('.quiz-modal');
  const resultText = document.getElementById('quiz-result');
  const modalButtons = document.querySelectorAll('.quiz-modal [data-action]');
  const closeButton = document.querySelector('.quiz-close');

  if (!quizForm || !modal || !resultText) return;

  quizForm.querySelector('.quiz-submit')?.addEventListener('click', () => {
    const answers = [
      quizForm.querySelector('input[name="q1"]:checked')?.value || '',
      quizForm.querySelector('input[name="q2"]:checked')?.value || '',
      quizForm.querySelector('input[name="q3"]:checked')?.value || '',
      quizForm.querySelector('input[name="q4"]:checked')?.value || '',
      quizForm.querySelector('input[name="q5"]:checked')?.value || '',
      quizForm.querySelector('input[name="q6"]:checked')?.value || '',
      quizForm.querySelector('input[name="q7"]:checked')?.value || '',
    ];

    const detectedStyle = detectStyle(answers);
    resultText.innerHTML = `<strong>${detectedStyle}</strong><br>${getStyleDescription(detectedStyle)}`;
    modal.dataset.style = detectedStyle;
    modal.classList.add('active');
  });

  closeButton?.addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('active');
  });

  modalButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      const style = modal.dataset.style || 'Casual';
      if (action === 'ok') {
        saveToStorage(STORAGE_KEYS.detectedStyle, style);
        redirectTo('head-to-toe.html');
      } else {
        modal.classList.remove('active');
      }
    });
  });
}

export function initHeadToToe() {
  const styleSelect = document.getElementById('style-select');
  const grid = document.querySelector('.gallery-grid');
  const modal = document.querySelector('.breakdown-modal');
  const modalTitle = document.getElementById('breakdown-title');
  const breakdownModel = document.querySelector('.breakdown-model');
  const closeButton = document.querySelector('.breakdown-close');
  const savedStyle = loadFromStorage(STORAGE_KEYS.detectedStyle, null);

  const initialStyle = savedStyle || 'Casual';
  if (styleSelect) {
    styleSelect.value = initialStyle;
  }

  function setModalContent(item) {
    if (!modal || !modalTitle || !breakdownModel) return;

    modalTitle.textContent = item.title;
    const imagePath = item.image;
    breakdownModel.style.backgroundImage = `url('${encodeURI(imagePath)}')`;
    breakdownModel.style.backgroundSize = 'cover';
    breakdownModel.style.backgroundPosition = 'center center';
  }

  function renderOutfits(style) {
    const selectedGender = getGenderPreference();
    const normalizedStyle = style === 'Minimalist'
      ? 'Minimalist'
      : style === 'Elegant'
        ? 'Elegant'
        : style === 'Old Money'
          ? 'Old Money'
          : style === 'Streetwear'
            ? 'Streetwear'
            : style === 'Y2K'
              ? 'Y2K'
              : 'Casual';

    const styleItems = FashionData[selectedGender]?.styles?.[normalizedStyle]
      || FashionData[selectedGender]?.styles?.Casual
      || FashionData.Women.styles.Casual;

    if (!grid) return;
    grid.innerHTML = '';
    styleItems.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'outfit-card';
      card.innerHTML = `
        <div class="outfit-media" style="background-image:url('${encodeURI(item.image)}');background-size:cover;background-position:center center"></div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      card.addEventListener('click', () => {
        setModalContent(item);
        if (modal) {
          modal.classList.add('active');
        }
      });
      grid.appendChild(card);
    });
  }

  styleSelect?.addEventListener('change', (event) => {
    renderOutfits(event.target.value);
  });

  closeButton?.addEventListener('click', () => modal?.classList.remove('active'));
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) modal.classList.remove('active');
  });

  renderOutfits(initialStyle);
}
