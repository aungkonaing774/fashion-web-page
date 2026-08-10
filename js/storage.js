import { FashionData } from './data.js';

export const STORAGE_KEYS = {
  user: 'fashionAssistantUser',
  guestGender: 'fashionAssistantGuestGender',
  detectedStyle: 'fashionAssistantDetectedStyle',
  selectedOccasion: 'fashionAssistantSelectedOccasion',
};

export function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadFromStorage(key, fallback = null) {
  const raw = localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

export function redirectTo(path) {
  window.location.href = path;
}

export function normalizeGender(gender) {
  const value = `${gender || ''}`.trim().toLowerCase();
  return value === 'men' ? 'Men' : 'Women';
}

export function setGenderPreference(gender, source = 'guest') {
  const normalizedGender = normalizeGender(gender);
  saveToStorage(STORAGE_KEYS.guestGender, normalizedGender);

  if (source === 'user') {
    const currentUser = loadFromStorage(STORAGE_KEYS.user, null) || {};
    saveToStorage(STORAGE_KEYS.user, { ...currentUser, gender: normalizedGender });
  }

  return normalizedGender;
}

export function getGenderPreference() {
  const guestGender = loadFromStorage(STORAGE_KEYS.guestGender, null);
  const user = loadFromStorage(STORAGE_KEYS.user, null);
  return normalizeGender(guestGender || user?.gender || 'Women');
}

export function resolveImagePath(image, gender = getGenderPreference()) {
  if (!image || /^https?:\/\//i.test(image) || image.startsWith('data:')) {
    return image;
  }

  const selectedGender = normalizeGender(gender);
  if (image.startsWith('men/')) {
    return image;
  }
  if (image.startsWith('women/')) {
    return selectedGender === 'Men' ? image.replace(/^women\//, 'men/') : image;
  }

  const folder = selectedGender === 'Men' ? 'men' : 'women';
  return `${folder}/${image}`;
}

export function getTopItems(gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  const grouped = FashionData[selectedGender]?.TOP_ITEMS || FashionData[selectedGender]?.topItems || FashionData.Women.TOP_ITEMS || FashionData.Women.topItems;
  return grouped;
}

export function getBottomItems(gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  const grouped = FashionData[selectedGender]?.BOTTOM_ITEMS || FashionData[selectedGender]?.bottomItems || FashionData.Women.BOTTOM_ITEMS || FashionData.Women.bottomItems;
  return grouped;
}

export function getOutfitItems(style, gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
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

  return FashionData[selectedGender]?.styles?.[normalizedStyle]
    || FashionData[selectedGender]?.styles?.Casual
    || FashionData.Women.styles.Casual;
}

export function getOccasionItems(occasion, gender = getGenderPreference()) {
  const selectedGender = normalizeGender(gender);
  return FashionData[selectedGender]?.occasions?.[occasion]
    || FashionData[selectedGender]?.occasions?.Office
    || FashionData.Women.occasions.Office;
}
