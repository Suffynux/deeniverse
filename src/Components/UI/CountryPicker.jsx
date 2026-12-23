import React, { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { countryPlaces } from '../../Data/countries';

// Button that opens a searchable list of countries.
export default function CountryPicker({ label = 'More countries', selectedId, onPick }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const root = useRef(null);
  const trigger = useRef(null);
  const search = useRef(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    search.current?.focus({ preventScroll: true });
    const onDown = (e) => { if (!root.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    setQuery('');
    trigger.current?.focus({ preventScroll: true });
  };
  const text = query.trim().toLowerCase();
  const matches = countryPlaces.filter((p) => `${p.country} ${p.label}`.toLowerCase().includes(text));

  return (
    <div className="country-picker" ref={root} onKeyDown={(e) => { if (e.key === 'Escape' && open) close(); }}>
      <button ref={trigger} type="button" className="cp-trigger" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
        {label} <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <div className="cp-panel" id={panelId}>
          <div className="cp-search">
            <Search size={16} aria-hidden="true" />
            <input ref={search} type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search country or city" aria-label="Search country or city" autoComplete="off" />
          </div>
          <ul className="cp-list">
            {matches.map((p) => (
              <li key={p.id}>
                <button type="button" aria-pressed={p.id === selectedId} onClick={() => { onPick(p); close(); }}>
                  <span>{p.country}</span><small>{p.label}</small>
                </button>
              </li>
            ))}
          </ul>
          {!matches.length && <p className="cp-empty">No match. Try a nearby country or city.</p>}
        </div>
      )}
    </div>
  );
}
