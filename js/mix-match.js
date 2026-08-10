import { getGenderPreference, getTopItems, getBottomItems, resolveImagePath } from './storage.js';

export function initMixMatch() {
  const selectedGender = getGenderPreference();
  const topItems = getTopItems(selectedGender);
  const bottomItems = getBottomItems(selectedGender);
  const topButtons = Array.from(document.querySelectorAll('.mix-section:first-of-type .chip'));
  const bottomButtons = Array.from(document.querySelectorAll('.mix-section:last-of-type .chip'));
  const topCards = document.querySelectorAll('.top-card-row .product-card');
  const bottomCards = document.querySelectorAll('.bottom-card-row .product-card');
  const topPrev = document.querySelector('.mix-section:first-of-type .top-prev');
  const topNext = document.querySelector('.mix-section:first-of-type .top-next');
  const bottomPrev = document.querySelector('.mix-section:last-of-type .bottom-prev');
  const bottomNext = document.querySelector('.mix-section:last-of-type .bottom-next');

  let topIndex = 0;
  let bottomIndex = 0;

  function getTopFilteredItems() {
    const activeFilter = topButtons.find((button) => button.classList.contains('active'))?.dataset.filter || 'All';
    return topItems[activeFilter] || topItems.All || [];
  }

  function getBottomFilteredItems() {
    const activeFilter = bottomButtons.find((button) => button.classList.contains('active'))?.dataset.filter || 'All';
    return bottomItems[activeFilter] || bottomItems.All || [];
  }

  function renderTop() {
    const filtered = getTopFilteredItems();
    const safeIndex = filtered.length ? topIndex % filtered.length : 0;
    topIndex = safeIndex;
    topCards.forEach((card, idx) => {
      const item = filtered[(safeIndex + idx) % filtered.length];
      if (!item) return;
      const media = card.querySelector('.product-media');
      card.querySelector('h3').textContent = item.name || 'Top item';
      card.querySelector('p').textContent = item.category ? `${item.category} • ${item.price || ''}`.trim() : activeFilterText(topButtons);
      media.style.backgroundImage = `url('${resolveImagePath(item.image, selectedGender)}')`;
      media.style.backgroundSize = 'cover';
      media.style.backgroundPosition = 'center';
    });
  }

  function renderBottom() {
    const filtered = getBottomFilteredItems();
    const safeIndex = filtered.length ? bottomIndex % filtered.length : 0;
    bottomIndex = safeIndex;
    bottomCards.forEach((card, idx) => {
      const item = filtered[(safeIndex + idx) % filtered.length];
      if (!item) return;
      const media = card.querySelector('.product-media');
      card.querySelector('h3').textContent = item.name || 'Bottom item';
      card.querySelector('p').textContent = item.category ? `${item.category} • ${item.price || ''}`.trim() : activeFilterText(bottomButtons);
      media.style.backgroundImage = `url('${resolveImagePath(item.image, selectedGender)}')`;
      media.style.backgroundSize = 'cover';
      media.style.backgroundPosition = 'center';
    });
  }

  function activeFilterText(buttonList) {
    return buttonList.find((button) => button.classList.contains('active'))?.dataset.filter || 'All';
  }

  topButtons.forEach((button) => {
    button.addEventListener('click', () => {
      topButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      topIndex = 0;
      renderTop();
    });
  });

  bottomButtons.forEach((button) => {
    button.addEventListener('click', () => {
      bottomButtons.forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      bottomIndex = 0;
      renderBottom();
    });
  });

  topPrev?.addEventListener('click', () => {
    const filtered = getTopFilteredItems();
    const size = filtered.length || 1;
    topIndex = (topIndex - 1 + size) % size;
    renderTop();
  });

  topNext?.addEventListener('click', () => {
    const filtered = getTopFilteredItems();
    const size = filtered.length || 1;
    topIndex = (topIndex + 1) % size;
    renderTop();
  });

  bottomPrev?.addEventListener('click', () => {
    const filtered = getBottomFilteredItems();
    const size = filtered.length || 1;
    bottomIndex = (bottomIndex - 1 + size) % size;
    renderBottom();
  });

  bottomNext?.addEventListener('click', () => {
    const filtered = getBottomFilteredItems();
    const size = filtered.length || 1;
    bottomIndex = (bottomIndex + 1) % size;
    renderBottom();
  });

  renderTop();
  renderBottom();
}
