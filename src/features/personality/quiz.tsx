'use client';

import Link from 'next/link';
import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { ArchScene } from '@/components/arch-scene';
import { interests, rankTraits, isLegacy, originalCount } from './questions';
import { ResultCard } from './result-card';
import styles from './quiz.module.css';

import {
  questions,
  key,
  noAnswer,
  subscribe,
  readAnswers,
  parseAnswers,
} from './answers';
export function PersonalityQuiz() {
  const saved = useSyncExternalStore(subscribe, readAnswers, noAnswer);
  const [upgrade, setUpgrade] = useState(false);
  const [step, setStep] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [completed, setCompleted] = useState<number[] | null>(null);
  const [saveFailed, setSaveFailed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const result = completed ?? parseAnswers(saved);

  function move(next: number | null) {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }

  function choose(index: number) {
    if (step === null) return;
    const next = [...answers];
    next[step] = index;
    setAnswers(next);

    if (step < (upgrade ? interests.length : questions.length) - 1) {
      move(step + 1);
      return;
    }

    try {
      localStorage.setItem(key, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
    setCompleted(next);
    move(null);
  }

  if (step !== null) {
    const question = questions[step];
    const start = upgrade ? originalCount : 0;
    const total = upgrade ? interests.length - start : questions.length;
    const current = step - start + 1;
    return (
      <section className={styles.page} aria-labelledby="quiz-heading">
        <div className={styles.progress}>
          <span>
            {upgrade
              ? '추가 질문'
              : step < interests.length
                ? 'PART 1. 당신이 끌리는 세계'
                : 'PART 2. 당신의 경험 방식'}
          </span>
          <span>
            {current} / {total}
          </span>
        </div>
        <progress aria-label="문항 진행" value={current} max={total} />
        <h1 id="quiz-heading" tabIndex={-1} ref={heading}>
          {question.prompt}
        </h1>
        <div
          key={step}
          className={styles.options}
          aria-labelledby="quiz-heading"
          role="group"
        >
          {question.options.map((option, index) => {
            return (
              <button
                type="button"
                key={index}
                onClick={() => choose(index)}
                className={styles.option}
                data-selected={answers[step] === index}
              >
                <b>{'ABCD'[index]}.</b>
                <span>
                  {typeof option === 'string' ? option : option.label}
                  {answers[step] === index && (
                    <span className="sr-only"> (이전 선택)</span>
                  )}
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className={styles.textButton}
          onClick={() => move(step === start ? null : step - 1)}
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {step === start ? '테스트 나가기' : '이전 문항'}
        </button>
      </section>
    );
  }

  if (result) {
    const ranked = rankTraits(result);
    const [primary, secondary] = ranked;
    const title =
      primary.name === '감상가' && secondary.name === '탐험가'
        ? '낯선 순간을 수집하는 감상가'
        : secondary.modifier + ' ' + primary.name;
    return (
      <section className={styles.page} aria-labelledby="quiz-heading">
        {isLegacy(result) && (
          <div>
            <p className={styles.lead}>
              이전 테스트 결과예요. 추가 질문에 답하면 기존 답변과 함께 새로운
              방식으로 계산해요.
            </p>
            <button
              type="button"
              className={styles.primary}
              onClick={() => {
                setAnswers([
                  ...result.slice(0, originalCount),
                  ...Array(interests.length - originalCount).fill(-1),
                  ...result.slice(originalCount),
                ]);
                setUpgrade(true);
                move(originalCount);
              }}
            >
              새 질문 4개만 답하기 <ArrowRight size={17} aria-hidden />
            </button>
          </div>
        )}
        <ResultCard
          ranked={ranked}
          title={title}
          heading={heading}
          answers={result}
        />
        {saveFailed && (
          <p role="status">
            브라우저에 결과를 저장하지 못했어요. 이 화면에서 결과를 확인할 수
            있어요.
          </p>
        )}
        <Link className={styles.primary} href="/plan">
          나의 첫 번째 모험 시작하기 <ArrowRight size={17} aria-hidden="true" />
        </Link>
        <button
          className={styles.textButton}
          type="button"
          onClick={() => {
            setUpgrade(false);
            setAnswers([]);
            move(0);
          }}
        >
          다시 테스트하기
        </button>
      </section>
    );
  }

  return (
    <section className={styles.page} aria-labelledby="quiz-heading">
      <div className={styles.introScene}>
        <ArchScene />
      </div>
      <h1 id="quiz-heading" tabIndex={-1} ref={heading}>
        나는 어떤 탐험가일까?
      </h1>
      <p className={styles.lead}>
        익숙한 일상에서도 마음이 먼저 향하는 길이 있어요.
        <br />
        열여섯 가지 선택으로 내가 좋아하는 경험을 찾아보세요.
      </p>
      <button
        className={styles.primary}
        type="button"
        onClick={() => {
          setUpgrade(false);
          setAnswers([]);
          move(0);
        }}
      >
        <Compass size={19} aria-hidden="true" /> 나의 성향 발견하기
      </button>
      <p className={styles.kicker}>약 3분 · 정답은 없어요</p>
      <Link href="/random" className={styles.textButton}>
        먼저 탐험 떠나기 <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
