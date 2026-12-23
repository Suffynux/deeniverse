import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import { cities } from '../../Data/site';
import CountryPicker from '../UI/CountryPicker';
import { Reveal, TiltCard } from '../UI/Motion';

const partsIn = (date, timeZone) => {
  const p = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23', timeZone }).formatToParts(date);
  const get = (t) => Number(p.find((x) => x.type === t).value);
  return { h: get('hour'), m: get('minute'), s: get('second') };
};

function Dial({ h, m, s }) {
  // Hands rotate from 12 o'clock; the second hand ticks rather than sweeps.
  return (
    <svg className="dial" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" className="dial-face" />
      {[...Array(12)].map((_, i) => (
        <line key={i} x1="20" y1="3.5" x2="20" y2={i % 3 ? 5 : 6.5} className="dial-tick" transform={`rotate(${i * 30} 20 20)`} />
      ))}
      <line x1="20" y1="20" x2="20" y2="10.5" className="dial-h" style={{ transform: `rotate(${(h % 12) * 30 + m * 0.5}deg)` }} />
      <line x1="20" y1="20" x2="20" y2="7" className="dial-m" style={{ transform: `rotate(${m * 6 + s * 0.1}deg)` }} />
      <line x1="20" y1="22" x2="20" y2="6" className="dial-s" style={{ transform: `rotate(${s * 6}deg)` }} />
      <circle cx="20" cy="20" r="1.6" className="dial-pin" />
    </svg>
  );
}

function FlipLang({ front, back, note }) {
  return (
    <TiltCard className="lang" max={6}>
      <div className="lang-flip">
        <div className="lang-face">{front}</div>
        <div className="lang-face lang-back">{back}</div>
      </div>
      <p>{note}</p>
    </TiltCard>
  );
}

export default function World() {
  const [extra, setExtra] = useState(null); // place chosen from the country list
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="world tint" aria-labelledby="w-title">
      <div className="wrap world-grid">
        <Reveal>
          <span className="label">International by design</span>
          <h2 id="w-title">Learn in the language your heart understands</h2>
          <p className="intro">The Arabic of the Quran stays the same. The explanation meets you in your own words, at a time that suits your family.</p>
          <div className="langs">
            <FlipLang
              front={<b className="lang-name">English</b>}
              back={<b className="lang-name">Assalamu alaikum</b>}
              note="For families in the UK, North America, Australia, Europe and beyond."
            />
            <FlipLang
              front={<span className="ur lang-ur" lang="ur">اردو</span>}
              back={<span className="ur lang-ur" lang="ur">السلام علیکم</span>}
              note="For Urdu-speaking families at home and across the diaspora."
            />
          </div>
          <p className="hint">Hover or tap a card to say salaam.</p>
        </Reveal>

        <Reveal className="clock-list" delay={0.15}>
          <h3>Classes arranged around your day</h3>
          <p>We schedule around your local time and school hours. Right now it is:</p>
          <div>
            {(extra ? [[`${extra.label}, ${extra.country}`, extra.tz], ...cities] : cities).map(([city, tz]) => {
              const t = partsIn(now, tz);
              const day = t.h >= 6 && t.h < 18;
              return (
                <div className="clock-row" key={city}>
                  <Dial {...t} />
                  <span className="clock-city">
                    {city}
                    <small>{day ? <Sun size={13} /> : <Moon size={13} />} {day ? 'Daytime' : 'Night'}</small>
                  </span>
                  <b>{String(t.h).padStart(2, '0')}:{String(t.m).padStart(2, '0')}</b>
                </div>
              );
            })}
          </div>
          <CountryPicker label={extra ? 'Change country' : 'Find your country'} selectedId={extra?.id} onPick={setExtra} />
          <Link to="/prayer-times" className="text-link">See today&rsquo;s prayer times &rarr;</Link>
        </Reveal>
      </div>
    </section>
  );
}
