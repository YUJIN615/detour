import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { traits } from '../personality/questions';
import { events, optional, type Filters } from './filters';

type Props = { value: Filters; change: (next: Filters) => void };
function Pills<T extends string>({
  title,
  items,
  current,
  select,
}: {
  title: string;
  items: readonly (readonly [T, string])[];
  current: T | undefined;
  select: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend>{title}</legend>
      <div className="plan-pills">
        {items.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={current === id}
            onClick={() => select(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
export function Match({
  value,
  change,
  profile,
}: Props & { profile: string | null }) {
  return (
    <>
      <Pills
        title="취향을 얼마나 반영할까요?"
        items={[
          ['close', '내 취향 위주'],
          ['mixed', '골고루'],
          ['random', '랜덤'],
        ]}
        current={value.match}
        select={(match) => change({ ...value, match })}
      />
      {!profile && value.match !== 'random' && (
        <Pills
          title="오늘 끌리는 성향을 하나 골라주세요"
          items={[
            ...traits.map((t) => [t.name, t.name] as const),
            ['random', '랜덤'],
          ]}
          current={value.trait}
          select={(trait) =>
            change(
              trait === 'random'
                ? { ...value, trait: undefined, match: 'random' }
                : { ...value, trait },
            )
          }
        />
      )}
    </>
  );
}
export function Options({ value, change }: Props) {
  const count = Object.keys(optional).filter(
    (k) => value[k as keyof typeof optional] !== 'random',
  ).length;
  const novelty = value.novelty;
  return (
    <details className="plan-options">
      <summary>
        <SlidersHorizontal size={16} aria-hidden />
        세부 옵션 <span>{count ? count + '개 선택' : '선택 사항'}</span>
        <ChevronDown size={18} aria-hidden />
      </summary>
      <p>랜덤은 해당 조건에 제한을 두지 않아요.</p>
      <Pills
        title="어디서 즐길까요?"
        items={[
          ['outdoor', '야외'],
          ['indoor', '실내'],
          ['random', '랜덤'],
        ]}
        current={value.place}
        select={(place) => change({ ...value, place })}
      />
      <div className="plan-range">
        <div>
          <label htmlFor="novelty">얼마나 새로운 걸 해볼까요?</label>
          <button
            type="button"
            aria-pressed={novelty === 'random'}
            onClick={() => change({ ...value, novelty: 'random' })}
          >
            랜덤
          </button>
        </div>
        <input
          id="novelty"
          type="range"
          min={0}
          max={100}
          step={10}
          value={novelty === 'random' ? 50 : novelty}
          aria-valuetext={
            novelty === 'random' ? '랜덤' : '새로움 ' + novelty + '%'
          }
          onClick={(e) =>
            change({ ...value, novelty: e.currentTarget.valueAsNumber })
          }
          onChange={(e) =>
            change({ ...value, novelty: e.target.valueAsNumber })
          }
        />
        <div>
          <span>익숙함</span>
          <output htmlFor="novelty">
            {novelty === 'random' ? '랜덤' : '새로움 ' + novelty + '%'}
          </output>
          <span>새로움</span>
        </div>
      </div>
      <Pills
        title="한 사람당 예산은 얼마인가요?"
        items={[
          ['low', '1만 원 이하'],
          ['high', '1만 원 초과'],
          ['random', '랜덤'],
        ]}
        current={value.budget}
        select={(budget) => change({ ...value, budget })}
      />
      <Pills
        title="날씨는 어떤가요?"
        items={[
          ['sun', '맑음'],
          ['cloud', '흐림'],
          ['rain', '비'],
          ['snow', '눈'],
          ['random', '랜덤'],
        ]}
        current={value.weather}
        select={(weather) => change({ ...value, weather })}
      />
      <Pills
        title="어떤 날인가요?"
        items={[
          ...(Object.keys(events) as (keyof typeof events)[]).map(
            (k) => [k, k] as const,
          ),
          ['random', '랜덤'],
        ]}
        current={value.event}
        select={(event) => change({ ...value, event })}
      />
      <button
        type="button"
        className="plan-reset"
        onClick={() => change({ ...value, ...optional })}
      >
        세부 옵션 초기화
      </button>
    </details>
  );
}
