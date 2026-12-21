import { useState, type RefObject } from 'react';
import { Share2 } from 'lucide-react';
import { ArchScene } from '@/components/arch-scene';
import { isLegacy, preferences, traits, type rankTraits } from './questions';
import styles from './result.module.css';

const names = {
  탐험가: 'THE EXPLORER',
  몽상가: 'THE DREAMER',
  탐구자: 'THE CURIOUS',
  창작자: 'THE CREATOR',
  감상가: 'THE OBSERVER',
  도전가: 'THE CHALLENGER',
  추리자: 'THE SEEKER',
  교류자: 'THE CONNECTOR',
};
type Ranking = ReturnType<typeof rankTraits>;

function Radar({ ranked }: { ranked: Ranking }) {
  const axes = traits.map((trait) =>
    ranked.find((item) => item.name === trait.name)!,
  );
  function point(index: number, radius: number) {
    const angle = (index * Math.PI) / 4;
    return [150 + Math.sin(angle) * radius, 122 - Math.cos(angle) * radius];
  }
  function polygon(scale?: number) {
    return axes
      .map(({ ratio }, index) => point(index, 86 * (scale ?? ratio)).join(','))
      .join(' ');
  }
  return (
    <svg
      viewBox="0 0 300 244"
      className={styles.chart}
      role="img"
      aria-label={axes
        .map((a) => a.name + ' ' + Math.round(a.ratio * 100) + '%')
        .join(', ')}
    >
      <g fill="none" stroke="#d1d9c7">
        {[1, 0.75, 0.5, 0.25].map((scale) => (
          <polygon key={scale} points={polygon(scale)} />
        ))}
        {axes.map(({ name }, i) => (
          <path key={name} d={'M150 122L' + point(i, 86).join(' ')} />
        ))}
      </g>
      <polygon
        points={polygon()}
        fill="#8caa78"
        fillOpacity=".45"
        stroke="#486948"
        strokeWidth="2"
      />
      {axes.map(({ name, ratio }, i) => {
        const [x, y] = point(i, ratio * 86);
        const [tx, ty] = point(i, 110);
        return (
          <g key={name}>
            {ratio > 0 && (
              <circle cx={x} cy={y} r="3.5" fill="#354a3d" stroke="#fff" />
            )}
            <text
              x={tx}
              y={ty + 4}
              textAnchor="middle"
              fontSize="12"
              fill="#354a3d"
              fontWeight={
                ranked.slice(0, 2).some((a) => a.name === name) ? 750 : 450
              }
            >
              {name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ResultCard({
  ranked,
  title,
  heading,
  answers,
}: {
  ranked: Ranking;
  title: string;
  heading: RefObject<HTMLHeadingElement | null>;
  answers: number[];
}) {
  const [primary, secondary] = ranked;
  const [notice, setNotice] = useState('');
  const number = traits.findIndex((t) => t.name === primary.name) + 1;
  async function share() {
    const text = [
      title,
      primary.description,
      secondary.description,
      'DETOUR · ' + window.location.href,
    ].join('\n');
    try {
      if (navigator.share) {
        await navigator.share({ title, text });
      } else {
        await navigator.clipboard.writeText(text);
        setNotice('결과와 테스트 링크를 복사했어요.');
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setNotice('공유할 내용을 직접 복사해 주세요. ' + text);
    }
  }
  return (
    <>
      <header className={styles.hero}>
        <p className="mono">
          YOUR DETOUR TYPE · {String(number).padStart(2, '0')}
        </p>
        <div className={styles.scene} aria-hidden="true">
          <ArchScene />
        </div>
        <h1 ref={heading} tabIndex={-1} id="quiz-heading">
          {title}
        </h1>
        <p className="mono">{names[primary.name]}</p>
        <div className={styles.pair}>
          {[primary, secondary].map((item, i) => (
            <span key={item.name}>
              <item.icon size={15} aria-hidden="true" />
              {i === 0 ? '대표' : '보조'} · {item.name}{' '}
              <b>{Math.round(item.ratio * 100)}%</b>
            </span>
          ))}
        </div>
        <p className={styles.description}>
          {primary.description} {secondary.description}
        </p>
      </header>
      <section className={styles.section}>
        <h2>나의 탐험 성향</h2>
        <Radar ranked={ranked} />
        <details>
          <summary>성향별 점수와 계산 방법</summary>
          {ranked.map(({ name, ratio, count, maximum }) => (
            <div key={name} className={styles.row}>
              <span>{name}</span>
              <b>
                {Math.round(ratio * 100)}% ({count}/{maximum})
              </b>
            </div>
          ))}
          <p>
            {isLegacy(answers)
              ? '기존 8개 성향 문항에서 각 성향을 선택한 횟수를 해당 성향이 나온 문항 수로 나눠요.'
              : '앞 12문항에서 답마다 주 성향에 3점, 보조 성향 한 가지에 2점 또는 두 가지에 1점씩 더해요. 각 성향의 점수를 문항별 최고점의 합으로 나눠요. 동점이면 주 성향으로 더 많이, 더 최근에 선택한 순으로 정해요. 마지막 4문항은 경험 방식에만 반영해요.'}
          </p>
        </details>
      </section>
      <section className={styles.section}>
        <h2>이렇게 즐기는 걸 좋아해요</h2>
        <dl>
          {preferences.map(({ name, descriptions }, index) => (
            <div key={name} className={styles.preference}>
              <dt>{name}</dt>
              <dd>
                {
                  descriptions[
                    answers[answers.length - preferences.length + index]
                  ]
                }
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className={styles.section}>
        <h2>이런 하루는 어때요?</h2>
        {[primary, secondary].map(({ idea, icon: Icon }) => (
          <p key={idea} className={styles.idea}>
            <Icon size={21} aria-hidden="true" />
            {idea}
          </p>
        ))}
      </section>
      <button type="button" onClick={share} className={styles.share}>
        <Share2 size={16} />
        나의 성향 공유하기
      </button>
      {notice && (
        <p className={styles.notice} role="status">
          {notice}
        </p>
      )}
    </>
  );
}
