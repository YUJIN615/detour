'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore, useRef } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Check, Dices } from 'lucide-react';
import { CompanionSelect } from './companion-select';
import { recommend } from './recommend';
import { optional, type Filters } from './filters';
import { Match, Options } from './options';
import {
  subscribe,
  readAnswers,
  noAnswer,
  parseAnswers,
} from '../personality/answers';
import { rankTraits } from '../personality/questions';
import { readSavedExperiences } from './storage';
import { saveExperience } from './storage';

export function Planner({ random = false }: { random?: boolean }) {
  const answers = parseAnswers(
    useSyncExternalStore(subscribe, readAnswers, noAnswer),
  );
  const profile =
    !random && answers
      ? rankTraits(answers)
          .slice(0, 2)
          .map((t) => t.name)
          .join(' × ')
      : null;
  const [selection, change] = useState<Filters | null>(null);
  const context: Filters = selection ?? {
    duration: random ? 'short' : 'random',
    companion: 'random',
    match: profile ? 'close' : 'random',
    ...optional,
  };
  const [mystery, setMystery] = useState(false);
  const [card, setCard] = useState<ReturnType<typeof recommend>>(null);
  const result = card?.experience;
  const [message, setMessage] = useState('');
  const seen = useRef<string[]>([]);
  const output = useRef<HTMLElement>(null);
  function setContext(next: Filters) {
    change(next);
    setCard(null);
    seen.current = [];
    setMessage('');
  }
  function generate() {
    if (!random && !profile && context.match !== 'random' && !context.trait) {
      setMessage('오늘 끌리는 성향을 선택하거나 취향을 랜덤으로 바꿔주세요.');
      return;
    }
    const next = recommend(
      context,
      random ? null : answers,
      seen.current,
      readSavedExperiences(),
    );
    if (!next) {
      setMessage('조건에 맞는 활동이 없어요. 시간이나 예산을 바꿔 보세요.');
      return;
    }
    if (seen.current.length >= next.total) seen.current = [];
    seen.current.push(next.experience.title);
    setCard(next);
    setMessage('');
    requestAnimationFrame(() =>
      output.current?.scrollIntoView({ block: 'nearest' }),
    );
  }

  return (
    <div className={random ? 'inner-page mystery-page' : 'inner-page'}>
      <Link href="/" className="back-link">
        <ArrowLeft size={16} aria-hidden="true" /> 홈으로
      </Link>
      <p className={random ? 'eyebrow eyebrow-mystery mono' : 'eyebrow mono'}>
        {random ? 'ROUTE 02 / THE UNEXPECTED' : 'ROUTE 01 / YOUR OWN WAY'}
      </p>
      <h1>
        {random ? '우연이 이끄는 하루.' : '오늘의 작은 모험, 직접 골라볼까요?'}
      </h1>
      <p className="page-description">
        {random
          ? '시간만 알려주세요. 나머지는 잠시 우연에 맡겨요.'
          : profile
            ? '내 취향 · ' + profile
            : '오늘 끌리는 취향을 직접 고르거나 랜덤으로 시작해요.'}
      </p>
      <form
        className="planner-form"
        onSubmit={(event) => {
          event.preventDefault();
          generate();
        }}
      >
        {!random && (
          <Match value={context} change={setContext} profile={profile} />
        )}
        <fieldset>
          <legend>얼마나 시간이 있나요?</legend>
          <div className="choice-grid">
            {(
              [
                { value: 'short', label: '잠깐', sub: '1시간 이내' },
                { value: 'half', label: '반나절', sub: '2–3시간' },
                { value: 'day', label: '하루', sub: '5시간 안팎' },
                { value: 'random', label: '랜덤', sub: '시간도 자유롭게' },
              ] as const
            ).map((choice) => (
              <label key={choice.value} className="choice">
                <input
                  type="radio"
                  name="duration"
                  value={choice.value}
                  checked={context.duration === choice.value}
                  onChange={() =>
                    setContext({ ...context, duration: choice.value })
                  }
                />
                <span>
                  <b>{choice.label}</b>
                  <small>{choice.sub}</small>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {random && (
          <label className="mystery-toggle">
            <input
              type="checkbox"
              checked={mystery}
              onChange={(e) => setMystery(e.target.checked)}
            />
            <span>
              <b>미스터리 모드</b>
              <small>미션을 완료할 때마다 하나씩 공개돼요</small>
            </span>
          </label>
        )}
        {!random && (
          <CompanionSelect
            value={context.companion}
            onChange={(companion) => setContext({ ...context, companion })}
          />
        )}
        {!random && <Options value={context} change={setContext} />}
        {!card && (
          <button
            className={
              random ? 'primary-button mystery-button' : 'primary-button'
            }
            type="submit"
          >
            {random ? (
              <Dices size={19} aria-hidden="true" />
            ) : (
              <ArrowRight size={19} aria-hidden="true" />
            )}
            탐험 카드 펼치기
          </button>
        )}
        <p className="sample-notice">비용과 시간은 예상치예요.</p>
      </form>
      {!card && message && <p role="status">{message}</p>}
      {card && result && (
        <>
          <section ref={output} className="result-card" aria-live="polite">
            <p
              className={
                random ? 'eyebrow eyebrow-mystery mono' : 'eyebrow mono'
              }
            >
              {card.total}개 중 {card.total - card.remaining}번째 탐험
            </p>
            <h2>{result.title}</h2>
            <p>{result.description}</p>
            <div className="result-meta">
              <span>약 {result.minutes}분</span>
              <span>
                {result.estimatedCost === 0
                  ? '무료로 즐기기'
                  : `예상 ${result.estimatedCost.toLocaleString('ko-KR')}원`}
              </span>
            </div>
            <h3 className="plan-heading">
              {card.free
                ? '마음 가는 것만 해봐요'
                : random && mystery
                  ? '오늘의 첫 번째 미션'
                  : '오늘의 미션'}
            </h3>
            <ol className="quest-list">
              {(random && mystery
                ? result.quests.slice(0, 1)
                : result.quests
              ).map((quest) => (
                <li key={quest}>{quest}</li>
              ))}
              {random && mystery && result.quests.length > 1 && (
                <li className="quest-locked">
                  나머지 {result.quests.length - 1}단계는 진행하면서 하나씩
                  공개돼요.
                </li>
              )}
            </ol>
            {result.eventTip && (
              <p className="sample-notice">💡 {result.eventTip}</p>
            )}
            <button
              className="secondary-button"
              onClick={() => {
                try {
                  saveExperience(
                    random ? { ...result, mystery: true } : result,
                  );
                  setMessage('경험 도감에 저장했어요.');
                } catch {
                  setMessage(
                    '브라우저 저장 공간을 사용할 수 없어요. 설정을 확인해 주세요.',
                  );
                }
              }}
            >
              {message === '경험 도감에 저장했어요.' ? (
                <Check size={17} aria-hidden="true" />
              ) : (
                <Bookmark size={17} aria-hidden="true" />
              )}
              경험 도감에 저장
            </button>
            <p role="status" className="storage-message">
              {message}
            </p>
          </section>
          <button
            type="button"
            className={
              (random ? 'primary-button mystery-button' : 'primary-button') +
              ' again-button'
            }
            onClick={generate}
          >
            {random ? (
              <Dices size={19} aria-hidden="true" />
            ) : (
              <ArrowRight size={19} aria-hidden="true" />
            )}
            {card.remaining ? '다른 탐험 만나기' : '처음부터 다시 보기'}
          </button>
        </>
      )}
    </div>
  );
}
