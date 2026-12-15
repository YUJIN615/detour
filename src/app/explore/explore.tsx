'use client';
import { useState, useSyncExternalStore } from 'react';
import { Bookmark, Check, ChevronDown, Clock3 } from 'lucide-react';
import {
  readSavedExperiences,
  subscribeSaved,
  saveExperience,
} from '@/features/experiences/storage';
import { occasions, type Occasion, toExperience } from './occasions';
import { Postcard } from './postcard';
import styles from './explore.module.css';

function Activity({ item }: { item: Occasion }) {
  const id = 'occasion-' + item.id;
  const [status, setStatus] = useState('');
  const stored = useSyncExternalStore(
    subscribeSaved,
    () => readSavedExperiences().some((s) => s.id === id),
    () => false,
  );
  const saved = stored;
  function save() {
    try {
      saveExperience(toExperience(item));
      setStatus('');
    } catch {
      setStatus('저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.');
    }
  }
  return (
    <article className={styles.card}>
      <Postcard id={item.id} />
      <div className={styles.copy}>
        <div className={styles.meta}>
          <span>
            {item.day} · {item.who}
          </span>
          <span>
            <Clock3 size={14} aria-hidden />
            {item.minutes}분
          </span>
        </div>
        <h2>{item.title}</h2>
        <p>{item.description}</p>
        <details>
          <summary>
            이렇게 해봐요 <ChevronDown size={17} aria-hidden />
          </summary>
          <p>
            <b>준비물</b>　{item.supplies}
          </p>
          <ol className="quest-list">
            {item.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>
        {status && !saved && <p role="alert">{status}</p>}
      </div>
      <button
        className={styles.save}
        onClick={save}
        disabled={saved}
        aria-label={
          item.title + (saved ? ' 도감에 저장됨' : ' 경험 도감에 저장')
        }
      >
        {saved ? <Check size={18} /> : <Bookmark size={18} />}
      </button>
      {saved && (
        <span role="status" className={styles.saved}>
          도감에 저장됨
        </span>
      )}
    </article>
  );
}

const filters = [
  '전체',
  '시즌',
  '기념일',
  '친구와',
  '연인과',
  '가족과',
  '혼자',
];
export function Explore() {
  const [filter, setFilter] = useState('전체');
  const shown = occasions.filter(
    (o) => filter === '전체' || o.kind === filter || o.who === filter,
  );
  return (
    <div className={'inner-page ' + styles.page}>
      <p className="eyebrow mono">EXPLORE / SPECIAL DAYS</p>
      <h1>어떤 날을 준비하고 있나요?</h1>
      <div className={styles.filters} role="group" aria-label="추천 활동 필터">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className={styles.list}>
        {shown.map((item) => (
          <Activity key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
