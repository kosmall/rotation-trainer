import { useMemo, useRef, useState } from 'react';
import { planToJson, planToMarkdown, type PlanExport } from '../../forever/plan-export';

/** A plan as plain text (Markdown or JSON) in a read-only field, with buttons that copy it (without a clipboard the text is selected). */
export function PlanText({ plan }: { plan: PlanExport }) {
  const md = useMemo(() => planToMarkdown(plan), [plan]);
  const json = useMemo(() => planToJson(plan), [plan]);
  const [format, setFormat] = useState<'md' | 'json'>('md');
  const [status, setStatus] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  const copy = async (as: 'md' | 'json'): Promise<void> => {
    setFormat(as);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(as === 'md' ? md : json);
      setStatus('Skopiowano');
    } catch {
      // the text shown is the one asked for; the player copies it by hand
      setStatus('Zaznaczono, skopiuj skrótem klawiszowym');
      setTimeout(() => {
        field.current?.focus();
        field.current?.select();
      }, 0);
    }
  };
  const text = format === 'md' ? md : json;
  return (
    <details className="fv-plan-text">
      <summary>Plan jako tekst</summary>
      <textarea ref={field} className="fv-io" readOnly aria-label="Plan jako tekst" rows={Math.min(24, text.split('\n').length + 1)} value={text} onFocus={(e) => e.currentTarget.select()} />
      <div className="fv-row">
        <button type="button" className="btn" onClick={() => void copy('md')}>
          Kopiuj
        </button>
        <button type="button" className="btn" onClick={() => void copy('json')}>
          Kopiuj JSON
        </button>
        <span role="status" className="fv-note">
          {status}
        </span>
      </div>
    </details>
  );
}
