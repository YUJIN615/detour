import type { Experience } from '@/types/experience';

const key = 'detour.saved-experiences.v1';

export function readSavedExperiences(): Experience[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(data)) return [];
    return data.filter(
      (item): item is Experience =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.description === 'string' &&
        ['short', 'half', 'day'].includes(item.duration) &&
        typeof item.minutes === 'number' &&
        typeof item.estimatedCost === 'number' &&
        Array.isArray(item.quests) &&
        item.quests.every((quest: unknown) => typeof quest === 'string'),
    );
  } catch {
    return [];
  }
}

export function saveExperience(experience: Experience): void {
  const saved = readSavedExperiences();
  if (!saved.some((item) => item.id === experience.id)) {
    localStorage.setItem(key, JSON.stringify([...saved, experience]));
    window.dispatchEvent(new Event('detour-saved'));
  }
}

export function subscribeSaved(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('detour-saved', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('detour-saved', refresh);
  };
}

export function savedSnapshot() {
  try {
    return localStorage.getItem(key) ?? '[]';
  } catch {
    return '[]';
  }
}

export function removeSavedExperience(id: string) {
  const saved: unknown[] = JSON.parse(localStorage.getItem(key) ?? '[]');
  const remaining = saved.filter(
    (item) =>
      !(item && typeof item === 'object' && 'id' in item && item.id === id),
  );
  localStorage.setItem(key, JSON.stringify(remaining));
}
