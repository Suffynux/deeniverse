import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { MapPin, Moon, Sun, Sunrise, Sunset } from 'lucide-react';
import MainLayout from '../Layout/MainLayout';
import CountryPicker from '../UI/CountryPicker';
import { Octagram, Stagger, rise } from '../UI/Motion';

// Calculation method per city follows the local authority's convention.
// Places from the country list have none, so the API picks the nearest authority.
const places = [
  { id: 'karachi', label: 'Karachi', country: 'Pakistan', tz: 'Asia/Karachi', method: 1 },
  { id: 'makkah', label: 'Makkah', country: 'Saudi Arabia', tz: 'Asia/Riyadh', method: 4 },
  { id: 'dubai', label: 'Dubai', country: 'United Arab Emirates', tz: 'Asia/Dubai', method: 8 },
  { id: 'london', label: 'London', country: 'United Kingdom', tz: 'Europe/London', method: 15 },
  { id: 'newyork', label: 'New York', country: 'United States', tz: 'America/New_York', method: 2 },
];

const prayers = [
  { name: 'Fajr', ar: 'الفجر', Icon: Sunrise },
  { name: 'Sunrise', ar: 'الشروق', Icon: Sun },
  { name: 'Dhuhr', ar: 'الظهر', Icon: Sun },
  { name: 'Asr', ar: 'العصر', Icon: Sun },
  { name: 'Maghrib', ar: 'المغرب', Icon: Sunset },
  { name: 'Isha', ar: 'العشاء', Icon: Moon },
];

// Minutes since midnight in the given time zone.
const minutesIn = (date, tz) => {
  const p = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', timeZone: tz }).formatToParts(date);
  const g = (t) => Number(p.find((x) => x.type === t).value);
  return g('hour') * 60 + g('minute') + g('second') / 60;
};
const toMin = (hhmm) => { const [h, m] = hhmm.slice(0, 5).split(':').map(Number); return h * 60 + m; };
const fmt12 = (hhmm) => {
  if (!hhmm) return '--:--';
  const [h, m] = hhmm.slice(0, 5).split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
};
const dateIn = (tz) => {
  const p = new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: tz }).formatToParts(new Date());
  const g = (t) => p.find((x) => x.type === t).value;
  return `${g('day')}-${g('month')}-${g('year')}`;
};

const PrayerTimes = () => {
  const [placeId, setPlaceId] = useState('karachi');
  const [extra, setExtra] = useState(null); // place chosen from the country list
  const [data, setData] = useState({});
  const [error, setError] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const cache = useRef({});
  const shown = extra ? [...places, extra] : places;
  const place = shown.find((p) => p.id === placeId);

  const pickCountry = (picked) => {
    const known = places.find((p) => p.label === picked.label && p.country === picked.country);
    if (!known) setExtra(picked);
    setPlaceId((known || picked).id);
  };

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (cache.current[placeId]) return;
    let live = true;
    setError(false);
    const query = place.coords
      ? `timings/${dateIn(place.tz)}?latitude=${place.coords[0]}&longitude=${place.coords[1]}`
      : `timingsByCity/${dateIn(place.tz)}?city=${encodeURIComponent(place.label)}&country=${encodeURIComponent(place.country)}`;
    const url = `https://api.aladhan.com/v1/${query}${place.method ? `&method=${place.method}` : ''}`;
    fetch(url)
      .then((r) => r.json())
      .then((json) => {
        if (json.code !== 200) throw new Error(json.status);
        cache.current[placeId] = json.data;
        if (live) setData((d) => ({ ...d, [placeId]: json.data }));
      })
      .catch(() => live && setError(true));
    return () => { live = false; };
  }, [placeId, place]);

  const day = data[placeId];
  const timings = day?.timings;
  const nowMin = minutesIn(now, place.tz);

  // Current = last prayer already started today (Isha carries over past midnight).
  let currentName = 'Isha', nextName = 'Fajr', untilNext = 0;
  if (timings) {
    const order = prayers.filter((p) => p.name !== 'Sunrise').map((p) => p.name);
    // Measured around the clock, because Isha can fall after midnight in northern summers.
    const until = (n) => (toMin(timings[n]) - nowMin + 1440) % 1440 || 1440;
    nextName = order.reduce((a, b) => (until(b) < until(a) ? b : a));
    currentName = order[(order.indexOf(nextName) + order.length - 1) % order.length];
    untilNext = until(nextName);
  }
  const hh = Math.floor(untilNext / 60), mm = Math.floor(untilNext % 60), ss = Math.floor((untilNext * 60) % 60);
  const localClock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: place.tz }).format(now);

  return (
    <MainLayout>
      <section className="page prayer-page">
        <Octagram size={160} className="page-octa-a" duration={34} />
        <Octagram size={70} className="page-octa-b" duration={22} delay={-6} />
        <div className="wrap">
          <div className="section-head center">
            <span className="label">Daily prayer schedule</span>
            <h1>Prayer times</h1>
            <p className="intro">Stay connected with your daily prayers, wherever your family lives.</p>
          </div>

          <LayoutGroup>
            <div className="filters city-filters" role="group" aria-label="Choose a city">
              {shown.map((p) => (
                <button key={p.id} aria-pressed={placeId === p.id} onClick={() => setPlaceId(p.id)}>
                  {placeId === p.id && <motion.span layoutId="city-pill" className="filter-pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
          <CountryPicker selectedId={placeId} onPick={pickCountry} />

          <AnimatePresence mode="wait">
            <motion.div key={placeId} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              <div className="next-prayer panel">
                <div>
                  <span className="np-place"><MapPin size={15} /> {place.label}, {place.country} &middot; {localClock}</span>
                  {day && <span className="np-date">{day.date.hijri.day} {day.date.hijri.month.en} {day.date.hijri.year} AH</span>}
                </div>
                <div className="np-main">
                  <span className="np-label">Next prayer</span>
                  <b className="np-name">{timings ? nextName : '…'}</b>
                  <span className="np-count" aria-live="off">
                    {timings ? `in ${hh}h ${String(mm).padStart(2, '0')}m ${String(ss).padStart(2, '0')}s` : error ? 'Could not load times. Please try again later.' : 'Loading times…'}
                  </span>
                </div>
              </div>

              <Stagger className="prayer-grid" key={`${placeId}-${!!timings}`}>
                {prayers.map(({ name, ar, Icon }) => (
                  <motion.div key={name} variants={rise} className={`prayer-card ${timings && currentName === name ? 'is-current' : ''} ${timings && nextName === name ? 'is-next' : ''}`}>
                    <Icon size={22} strokeWidth={1.6} className="prayer-icon" />
                    <span className="ar prayer-ar" lang="ar">{ar}</span>
                    <span className="prayer-name">{name}</span>
                    <b className="prayer-time">{fmt12(timings?.[name])}</b>
                    {timings && currentName === name && <span className="prayer-badge">Now</span>}
                    {timings && nextName === name && <span className="prayer-badge next">Next</span>}
                  </motion.div>
                ))}
              </Stagger>
              <p className="note center">Times from the Aladhan prayer times service. Please confirm with your local masjid.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </MainLayout>
  );
};

export default PrayerTimes;
