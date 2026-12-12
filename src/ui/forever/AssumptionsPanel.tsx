import { useMemo } from 'react';
import { BLUE_POSTS, plDate } from '../../forever/blue-posts';
import { collectVerify } from '../../forever/verify';

/** Every data point still flagged `verify: true`: the results are only as good as these. */
export function AssumptionsPanel() {
  const items = useMemo(() => collectVerify(), []);
  return (
    <>
      <p className="fv-note">
        Hotfixy Blizzarda uwzględnione w modelu:{' '}
        {BLUE_POSTS.applied.map((h, i) => (
          <span key={h.date}>
            {i > 0 && ', '}
            <a href={h.url} target="_blank" rel="noopener noreferrer">
              {plDate(h.date)}
            </a>
          </span>
        ))}{' '}
        (co każdy zmienia w modelu, opisuje <code>docs/forever-data-ledger.md</code>). Blue posty sprawdzone {plDate(BLUE_POSTS.checkedOn)}.
      </p>
      <p className="fv-note">
        {items.length} założeń czeka na weryfikację. Wyniki symulacji są tylko tak dokładne jak te dane (HP mobów, sprzęt, regeneracja, część talentów).
      </p>
      <div className="fv-scroll">
        <table className="fv-table" aria-label="Założenia do weryfikacji">
          <thead>
            <tr>
              <th scope="col">Plik</th>
              <th scope="col">Pozycja</th>
              <th scope="col">Źródło / uwaga</th>
            </tr>
          </thead>
          <tbody>
            {items.map((a, i) => (
              <tr key={`${a.file}:${a.name}:${i}`}>
                <td>{a.file}</td>
                <th scope="row">{a.name}</th>
                <td>{a.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
