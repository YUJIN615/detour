import { catalog } from './catalog';
import {
  migrateLegacyIds,
  removeSavedExperience,
  saveExperience,
} from './storage';
import type { Experience } from '@/types/experience';
import { events } from './filters';

export type Journal = {
  checklist: { id: string; text: string; done: boolean }[];
  memo: string;
  date: string;
};

// 기존 추천 ID에는 경로 구분자가 들어갈 수 있어요.
export function slugFor(id: string) {
  return btoa(String.fromCharCode(...new TextEncoder().encode(id)))
    .replaceAll('/', '_')
    .replaceAll('+', '-')
    .replace(/=+$/, '');
}

export function description(item: Experience) {
  const text = item.description.replaceAll('연구자', '탐구자');
  return Object.hasOwn(events, text.split(' · ')[0])
    ? text
    : text.replace(/^[^·]+ · (?=(실내|야외) · )/, '');
}

const key = (id: string) => 'detour.journal.v1.' + id;
export function readJournal(item: Experience): Journal {
  const raw = localStorage.getItem(key(item.id));
  const activity =
    catalog.find((a) => a.id === item.id) ??
    catalog.find((a) => a.title === item.title);
  const steps = activity?.steps ?? item.quests;
  if (raw) {
    const saved: Journal = JSON.parse(raw);
    const untouched =
      saved.checklist.length === item.quests.length &&
      saved.checklist.every(
        (c, i) => !c.done && c.text === item.quests[i] && c.id === String(i),
      );
    if (!activity || !untouched) return saved;
    return {
      ...saved,
      checklist: steps.map((text, i) => ({ id: String(i), text, done: false })),
    };
  }
  return {
    checklist: steps.map((text, i) => ({
      id: String(i),
      text,
      done: false,
    })),
    memo: '',
    date: '',
  };
}
export function saveJournal(id: string, record: Journal) {
  localStorage.setItem(key(id), JSON.stringify(record));
  window.dispatchEvent(new Event('detour-journal'));
}
export function subscribeJournal(refresh: () => void) {
  window.addEventListener('storage', refresh);
  window.addEventListener('detour-journal', refresh);
  return () => {
    window.removeEventListener('storage', refresh);
    window.removeEventListener('detour-journal', refresh);
  };
}

export type Photo = { id: string; entry: string; file: File };
async function photos<T>(
  mode: IDBTransactionMode,
  run: (store: IDBObjectStore) => () => T,
) {
  const db = await new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('detour.journal', 1);
    request.onupgradeneeded = () =>
      request.result
        .createObjectStore('photos', { keyPath: 'id' })
        .createIndex('entry', 'entry');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
  try {
    return await new Promise<T>((resolve, reject) => {
      const tx = db.transaction('photos', mode);
      tx.onabort = () => reject(tx.error);
      const result = run(tx.objectStore('photos'));
      tx.oncomplete = () => resolve(result());
    });
  } finally {
    db.close();
  }
}
export function loadPhotos(entry: string) {
  return photos('readonly', (store) => {
    const query = store.index('entry').getAll(entry);
    return () => query.result as Photo[];
  });
}
export function addPhotos(items: Photo[]) {
  return photos('readwrite', (store) => {
    for (const item of items) store.add(item);
    return () => undefined;
  });
}
export function removePhoto(id: string) {
  return photos('readwrite', (store) => {
    store.delete(id);
    return () => undefined;
  });
}

// 사진 삭제 트랜잭션이 중단되면 먼저 지운 브라우저 기록을 복구해요.
export async function deleteEntry(item: Experience) {
  const id = item.id;
  let restore: (() => void) | undefined;
  try {
    await photos('readwrite', (store) => {
      const request = store.index('entry').getAllKeys(id);
      request.onsuccess = () => {
        try {
          for (const photoKey of request.result) store.delete(photoKey);
          const previous = localStorage.getItem(key(id));
          removeSavedExperience(id);
          restore = () => {
            saveExperience(item);
            if (previous !== null) localStorage.setItem(key(id), previous);
          };
          localStorage.removeItem(key(id));
        } catch {
          store.transaction.abort();
        }
      };
      return () => undefined;
    });
  } catch (error) {
    restore?.();
    throw error;
  }
  window.dispatchEvent(new Event('detour-saved'));
}

// 예전 ID로 저장된 사진의 연결(entry)을 새 ID로 옮겨요.
export async function migratePhotoEntries(pairs: [string, string][]) {
  if (!pairs.length) return;
  await photos('readwrite', (store) => {
    const byEntry = store.index('entry');
    for (const [oldId, newId] of pairs) {
      const request = byEntry.getAll(oldId);
      request.onsuccess = () => {
        for (const photo of request.result as Photo[])
          store.put({ ...photo, entry: newId });
      };
    }
    return () => undefined;
  });
}

// 레거시 ID 이전을 실행해요. 사진 연결 이전이 실패하면 보류 목록으로 남겨
// 다음 방문에 다시 시도해요.
const pendingKey = 'detour.photo-migration.v1';
export function runIdMigration() {
  let pairs: [string, string][] = [];
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(pendingKey) ?? '[]',
    );
    if (Array.isArray(stored)) pairs = stored as [string, string][];
  } catch {
    pairs = [];
  }
  const moved = migrateLegacyIds();
  if (moved.length) {
    pairs = [...pairs, ...moved];
    localStorage.setItem(pendingKey, JSON.stringify(pairs));
    window.dispatchEvent(new Event('detour-saved'));
    window.dispatchEvent(new Event('detour-journal'));
  }
  if (!pairs.length) return;
  migratePhotoEntries(pairs)
    .then(() => localStorage.removeItem(pendingKey))
    .catch(() => undefined);
}
