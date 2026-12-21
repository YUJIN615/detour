import { catalog } from './catalog';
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

export function updateSavedExperience(id: string, patch: Partial<Experience>) {
  const saved = readSavedExperiences();
  const next = saved.map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  localStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event('detour-saved'));
}

export function removeSavedExperience(id: string) {
  const saved: unknown[] = JSON.parse(localStorage.getItem(key) ?? '[]');
  const remaining = saved.filter(
    (item) =>
      !(item && typeof item === 'object' && 'id' in item && item.id === id),
  );
  localStorage.setItem(key, JSON.stringify(remaining));
}

const journalPrefix = 'detour.journal.v1.';

// 조건이 섞여 있던 예전 ID('제목/성향/…')를 카탈로그 고유 ID로 옮겨요.
export function migrateLegacyIds(): [string, string][] {
  const saved = readSavedExperiences();
  const pairs: [string, string][] = [];
  const next: Experience[] = [];
  for (const item of saved) {
    let moved = item;
    if (item.id.includes('/') && !item.id.startsWith('occasion-')) {
      const activity = catalog.find((a) => a.title === item.title);
      if (activity) {
        pairs.push([item.id, activity.id]);
        moved = { ...item, id: activity.id };
      }
    }
    // 같은 활동이 조건만 달리 저장돼 있었다면 첫 기록만 남겨요.
    if (!next.some((x) => x.id === moved.id)) next.push(moved);
  }
  if (!pairs.length && next.length === saved.length) return [];
  localStorage.setItem(key, JSON.stringify(next));
  for (const [oldId, newId] of pairs) {
    const record = localStorage.getItem(journalPrefix + oldId);
    if (record !== null) {
      if (localStorage.getItem(journalPrefix + newId) === null)
        localStorage.setItem(journalPrefix + newId, record);
      localStorage.removeItem(journalPrefix + oldId);
    }
  }
  return pairs;
}
