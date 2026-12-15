import { interests, preferences } from './questions';
export const questions = [...interests, ...preferences];
export const key = 'detour.personality.v2';
export const noAnswer = () => null;

export function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}

export function readAnswers() {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function parseAnswers(raw: string | null): number[] | null {
  if (raw === null) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (
      Array.isArray(value) &&
      value.length === questions.length &&
      value.every(
        (answer, index) =>
          Number.isInteger(answer) &&
          answer >= 0 &&
          answer < questions[index].options.length,
      )
    ) {
      return value;
    }
  } catch {
    return null;
  }
  return null;
}
