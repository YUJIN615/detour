'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { BookOpen, ArrowUpRight } from 'lucide-react';
import { ChevronRight, NotebookPen } from 'lucide-react';
import { readJournal, description, slugFor, subscribeJournal } from './journal';
import type { Experience } from '@/types/experience';
import styles from './journal.module.css';
import { readSavedExperiences, savedSnapshot, subscribeSaved } from './storage';

function Row({ item, index }: { item: Experience; index: number }) {
  const snapshot = useSyncExternalStore(
    subscribeJournal,
    () => {
      try {
        const { checklist, memo, date } = readJournal(item);
        return JSON.stringify({
          done: checklist.filter((c) => c.done).length,
          total: checklist.length,
          memo: !!memo.trim(),
          date,
        });
      } catch {
        return null;
      }
    },
    () => null,
  );
  const progress = snapshot ? JSON.parse(snapshot) : null;
  return (
    <Link
      className={'saved-card ' + styles.row}
      href={'/collection/' + slugFor(item.id)}
    >
      <span className="mono">
        FIELD NOTE / {String(index + 1).padStart(3, '0')}
      </span>
      <ChevronRight className={styles.arrow} size={18} aria-hidden />
      <h2>{item.title}</h2>
      <p>{description(item)}</p>
      <div className="result-meta">
        {item.mystery &&
          (!progress || progress.done < progress.total || !progress.total) && (
            <span className={styles.mysteryChip}>미스터리</span>
          )}
        <span>{progress?.date || item.minutes + '분'}</span>
        {progress && (
          <span>
            {progress.total > 0 && progress.done === progress.total
              ? '완료'
              : '체크'}{' '}
            {progress.done}/{progress.total}
          </span>
        )}
        {progress?.memo && (
          <span>
            <NotebookPen size={12} aria-hidden /> 메모
          </span>
        )}
      </div>
    </Link>
  );
}

export function Collection() {
  const ready = useSyncExternalStore(subscribeSaved, savedSnapshot, () => null);
  const experiences = ready ? readSavedExperiences() : [];
  return (
    <div className="inner-page">
      <p className="eyebrow mono">YOUR PERSONAL FIELD NOTES</p>
      <h1>경험 도감</h1>
      <p className="page-description">
        저장한 활동을 열어 나만의 기록을 남겨보세요.
      </p>
      {experiences.length ? (
        <div className="collection-grid">
          {experiences.map((item, index) => (
            <Row key={item.id} item={item} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <BookOpen size={40} strokeWidth={1.2} aria-hidden="true" />
          <h2>아직 펼치지 않은 페이지.</h2>
          <p>마음에 드는 탐험 카드를 저장해 보세요.</p>
          <Link href="/plan" className="secondary-button">
            첫 탐험 찾아보기 <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      )}
      <p className="sample-notice">
        활동과 기록은 이 기기의 현재 브라우저에만 저장돼요.
      </p>
    </div>
  );
}
