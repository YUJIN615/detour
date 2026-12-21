'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  ArrowLeft,
  Camera,
  Check,
  ImagePlus,
  ListChecks,
  Lock,
  NotebookPen,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { Experience } from '@/types/experience';
import {
  readSavedExperiences,
  savedSnapshot,
  subscribeSaved,
  updateSavedExperience,
} from './storage';
import {
  addPhotos,
  deleteEntry,
  description,
  loadPhotos,
  readJournal,
  removePhoto,
  saveJournal,
  slugFor,
  type Journal,
  type Photo,
} from './journal';
import styles from './journal.module.css';

export function Entry({ slug }: { slug: string }) {
  const snapshot = useSyncExternalStore(
    subscribeSaved,
    savedSnapshot,
    () => null,
  );
  const item =
    snapshot !== null
      ? readSavedExperiences().find((x) => slugFor(x.id) === slug)
      : null;
  return (
    <div className={'inner-page ' + styles.page}>
      <Link href="/collection" className="back-link">
        <ArrowLeft size={16} aria-hidden />
        경험 도감
      </Link>
      {snapshot === null ? (
        <p>기록을 열고 있어요.</p>
      ) : item ? (
        <Editor item={item} />
      ) : (
        <p>이 브라우저에 저장된 활동을 찾지 못했어요.</p>
      )}
    </div>
  );
}

function Editor({ item }: { item: Experience }) {
  const [record, setRecord] = useState<Journal | null>(() => {
    try {
      return readJournal(item);
    } catch {
      return null;
    }
  });
  const [status, setStatus] = useState<'initial' | 'saved' | 'error'>(
    'initial',
  );
  const [busy, setBusy] = useState(true);
  const [editing, setEditing] = useState(false);
  const [focusId, setFocusId] = useState('');
  function update(next: Journal) {
    setRecord(next);
    try {
      saveJournal(item.id, next);
      setStatus('saved');
    } catch {
      setStatus('error');
    }
  }
  if (!record)
    return <p>기록을 불러오지 못했어요. 브라우저 저장 설정을 확인해 주세요.</p>;
  const { checklist, memo, date } = record;
  const count = checklist.filter((c) => c.done).length;
  const firstUndone = checklist.findIndex((c) => !c.done);
  const concealed =
    item.mystery && firstUndone !== -1
      ? checklist.filter((c, i) => !c.done && i > firstUndone).length
      : 0;
  const shown = concealed
    ? checklist.filter((c, i) => c.done || i <= firstUndone)
    : checklist;
  function add() {
    const id = crypto.randomUUID();
    setFocusId(id);
    setEditing(true);
    update({
      checklist: [...checklist, { id, text: '', done: false }],
      memo,
      date,
    });
  }
  return (
    <>
      <p className="eyebrow mono">FIELD NOTES / MY RECORD</p>
      <h1>{item.title}</h1>
      <p className="page-description">{description(item)}</p>
      {item.eventTip && <p className="page-description">💡 {item.eventTip}</p>}
      <div className={styles.date}>
        <label htmlFor="activity-date">활동 날짜</label>
        <input
          id="activity-date"
          type="date"
          value={date}
          onChange={(e) => update({ ...record, date: e.target.value })}
        />
      </div>
      <section className={styles.panel}>
        <div className={styles.heading}>
          <h2>
            <ListChecks size={19} aria-hidden />
            체크리스트{' '}
            <small>
              {count}/{checklist.length}
            </small>
            {concealed > 0 && <em className={styles.mysteryTag}>미스터리</em>}
          </h2>
          {concealed === 0 && (
            <button
              type="button"
              onClick={() => {
                if (editing)
                  update({
                    ...record,
                    checklist: checklist.filter((c) => c.text.trim()),
                  });
                setFocusId('');
                setEditing(!editing);
              }}
            >
              {editing ? <Check size={14} /> : <Pencil size={14} />}
              {editing ? '완료' : '수정'}
            </button>
          )}
        </div>
        <progress
          aria-label="체크리스트 진행률"
          max={checklist.length || 1}
          value={count}
        />
        <ul>
          {shown.map((c, i) => {
            const patch = (changes: Partial<typeof c>) =>
              update({
                ...record,
                checklist: checklist.map((x) =>
                  x.id === c.id ? { ...x, ...changes } : x,
                ),
              });
            return (
              <li key={c.id}>
                {editing ? (
                  <div className={styles.edit}>
                    <textarea
                      autoFocus={focusId === c.id}
                      aria-label={`항목 ${i + 1}`}
                      placeholder="할 일을 적어주세요"
                      rows={2}
                      value={c.text}
                      onChange={(e) => patch({ text: e.target.value })}
                    />
                    <button
                      aria-label={`항목 ${i + 1} 삭제`}
                      onClick={() =>
                        update({
                          ...record,
                          checklist: checklist.filter((x) => x.id !== c.id),
                        })
                      }
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ) : (
                  <label className={styles.task}>
                    <input
                      type="checkbox"
                      checked={c.done}
                      onChange={(e) => patch({ done: e.target.checked })}
                    />
                    <span>{c.text || '수정에서 항목을 입력해 주세요.'}</span>
                  </label>
                )}
              </li>
            );
          })}
        </ul>
        {concealed > 0 && (
          <div className={styles.lockedRow}>
            <Lock size={15} aria-hidden />
            아직 공개되지 않은 {concealed}단계 — 지금 단계를 완료하면 다음이
            열려요.
          </div>
        )}
        {concealed > 0 && (
          <button
            type="button"
            className={styles.reveal}
            onClick={() => {
              if (
                window.confirm(
                  '남은 단계를 모두 공개할까요? 미스터리가 풀려요.',
                )
              )
                updateSavedExperience(item.id, { mystery: false });
            }}
          >
            미리 전체 보기
          </button>
        )}
        {concealed === 0 && (
          <button className={styles.add} onClick={add}>
            <Plus size={16} />
            항목 추가
          </button>
        )}
      </section>
      <section className={styles.panel}>
        <h2>
          <NotebookPen size={18} aria-hidden />
          <label htmlFor="memo">메모</label>
        </h2>
        <textarea
          id="memo"
          rows={4}
          value={memo}
          placeholder="기억하고 싶은 순간을 적어보세요."
          onChange={(e) => update({ ...record, memo: e.target.value })}
        />
      </section>
      <Gallery entry={item.id} busy={busy} setBusy={setBusy} />
      <p role="status" className={styles.notice}>
        {status === 'error'
          ? '변경 내용을 저장하지 못했어요. 저장 공간을 확인해 주세요.'
          : status === 'saved'
            ? '체크리스트와 메모, 날짜를 저장했어요.'
            : '변경 사항은 이 브라우저에 자동 저장돼요.'}
      </p>
      {status === 'error' && (
        <button className="secondary-button" onClick={() => update(record)}>
          다시 저장
        </button>
      )}
      <DeleteEntry item={item} busy={busy} />
    </>
  );
}

function Gallery({
  entry,
  busy,
  setBusy,
}: {
  entry: string;
  busy: boolean;
  setBusy: (value: boolean) => void;
}) {
  const [items, setItems] = useState<Photo[]>([]);

  const [message, setMessage] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    let active = true;
    loadPhotos(entry)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) setMessage('사진을 불러오지 못했어요.');
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, [entry, setBusy]);
  async function upload(files: File[]) {
    if (!files.length) return;
    setBusy(true);
    setMessage('');
    try {
      const added: Photo[] = [];
      for (const file of files) {
        const url = URL.createObjectURL(file);
        try {
          const preview = new window.Image();
          preview.src = url;
          await preview.decode();
        } catch {
          setMessage(
            '읽을 수 없는 사진이 있어요. JPG 또는 PNG 사진으로 다시 선택해 주세요.',
          );
          return;
        } finally {
          URL.revokeObjectURL(url);
        }
        added.push({
          id:
            Date.now() +
            '-' +
            String(added.length).padStart(5, '0') +
            '-' +
            crypto.randomUUID(),
          entry,
          file,
        });
      }
      await addPhotos(added);
      setItems((current) => [...current, ...added]);
      setMessage('사진을 저장했어요.');
    } catch {
      setMessage('사진을 저장하지 못했어요. 저장 공간을 확인해 주세요.');
    } finally {
      setBusy(false);
    }
  }
  async function discard(id: string) {
    setBusy(true);
    try {
      await removePhoto(id);
      setItems((current) => current.filter((p) => p.id !== id));
      setMessage('사진을 삭제했어요.');
    } catch {
      setMessage('사진을 삭제하지 못했어요.');
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className={styles.panel}>
      <h2>
        <Camera size={19} aria-hidden />
        사진 <small>{items.length}장</small>
      </h2>
      <div className={styles.gallery}>
        {items.map((p, i) => (
          <Thumbnail key={p.id} photo={p} index={i} discard={discard} />
        ))}
        <button
          className={styles.upload}
          disabled={busy}
          onClick={() => input.current?.click()}
        >
          <ImagePlus size={22} />
          {busy ? '처리 중' : '사진 추가'}
        </button>
      </div>
      <input
        hidden
        ref={input}
        type="file"
        accept="image/*"
        multiple
        aria-label="사진 선택"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          e.target.value = '';
          void upload(files);
        }}
      />
      <p role="status" className="storage-message">
        {message}
      </p>
    </section>
  );
}

function Thumbnail({
  photo,
  index,
  discard,
}: {
  photo: Photo;
  index: number;
  discard: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [url, setUrl] = useState('');
  useEffect(() => {
    const src = URL.createObjectURL(photo.file);
    const preview = new window.Image();
    preview.onload = () => setUrl(src);
    preview.src = src;
    return () => {
      preview.onload = null;
      URL.revokeObjectURL(src);
    };
  }, [photo.file]);
  if (!url) return null;
  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        aria-label={`사진 ${index + 1} 크게 보기`}
      >
        <Image unoptimized fill src={url} alt="" />
      </button>
      <dialog ref={dialog} className={styles.viewer} aria-label="사진 보기">
        <div>
          <Image unoptimized fill src={url} alt={`활동 사진 ${index + 1}`} />
        </div>
        <footer>
          <button
            onClick={() => {
              if (window.confirm('이 사진을 기록에서 삭제할까요?')) {
                dialog.current?.close();
                discard(photo.id);
              }
            }}
          >
            <Trash2 size={16} />
            삭제
          </button>
          <button onClick={() => dialog.current?.close()}>
            <X size={17} />
            닫기
          </button>
        </footer>
      </dialog>
    </>
  );
}

function DeleteEntry({ item, busy }: { item: Experience; busy: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [state, setState] = useState<'idle' | 'deleting' | 'failed'>('idle');
  const pending = state === 'deleting';
  async function confirm() {
    if (pending || busy) return;
    setState('deleting');
    try {
      await deleteEntry(item);
      router.replace('/collection');
    } catch {
      setState('failed');
    }
  }
  return (
    <>
      <button
        className={styles.deleteEntry}
        disabled={busy || pending}
        onClick={() => {
          setState('idle');
          dialog.current?.showModal();
        }}
      >
        <Trash2 size={16} aria-hidden />
        도감에서 삭제
      </button>
      <dialog
        className={styles.confirm}
        ref={dialog}
        aria-labelledby="delete-title"
        aria-describedby="delete-info"
        onCancel={(e) => {
          if (pending) e.preventDefault();
        }}
      >
        <h2 id="delete-title">도감에서 삭제할까요?</h2>
        <p id="delete-info">
          <strong>{item.title}</strong> 활동과 저장한 체크리스트, 날짜, 메모,
          사진이 모두 삭제돼요. 삭제한 기록은 복구할 수 없어요.
        </p>
        {state === 'failed' && (
          <p role="alert">
            삭제하지 못했어요. 브라우저 저장 설정을 확인하고 다시 시도해 주세요.
          </p>
        )}
        <footer>
          <button disabled={pending} onClick={() => dialog.current?.close()}>
            취소
          </button>
          <button disabled={pending} onClick={confirm}>
            {pending ? '삭제 중…' : '삭제하기'}
          </button>
        </footer>
      </dialog>
    </>
  );
}
