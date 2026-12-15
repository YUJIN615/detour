import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { PlanContext } from '@/types/experience';

const options = [
  { value: 'random', label: '상관없어요 / 랜덤' },
  { value: 'alone', label: '혼자' },
  { value: 'friends', label: '친구와' },
  { value: 'partner', label: '연인과' },
  { value: 'family', label: '가족과' },
] as const;

type Companion = PlanContext['companion'];

export function CompanionSelect({
  value,
  onChange,
}: {
  value: Companion;
  onChange: (value: Companion) => void;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const selected = options.findIndex((option) => option.value === value);
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !root.current?.contains(event.target)
      ) {
        setActive(null);
      }
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function choose(index: number) {
    onChange(options[index].value);
    setActive(null);
  }

  return (
    <div ref={root} className="select-label">
      <label htmlFor={id} id={id + '-label'}>
        누구와 함께하나요?
      </label>
      <button
        type="button"
        id={id}
        className="companion-trigger"
        role="combobox"
        aria-labelledby={id + '-label'}
        aria-expanded={open}
        aria-controls={id + '-options'}
        aria-activedescendant={open ? id + '-' + active : undefined}
        onBlur={() => setActive(null)}
        onClick={() => setActive(open ? null : selected)}
        onKeyDown={(event) => {
          switch (event.key) {
            case 'ArrowDown':
              setActive(
                open ? Math.min(active + 1, options.length - 1) : selected,
              );
              break;
            case 'ArrowUp':
              setActive(open ? Math.max(active - 1, 0) : selected);
              break;
            case 'Home':
              setActive(0);
              break;
            case 'End':
              setActive(options.length - 1);
              break;
            case 'Escape':
              setActive(null);
              break;
            case 'Enter':
            case ' ':
              if (open) choose(active);
              else setActive(selected);
              break;
            default:
              return;
          }
          event.preventDefault();
        }}
      >
        {options[selected].label}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {open && (
        <ul
          role="listbox"
          id={id + '-options'}
          aria-labelledby={id + '-label'}
          className="companion-options"
        >
          {options.map((option, index) => (
            <li
              role="option"
              key={option.value}
              id={id + '-' + index}
              aria-selected={index === selected}
              data-active={index === active}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(index)}
            >
              {option.label}
              {index === selected && <Check size={17} aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
