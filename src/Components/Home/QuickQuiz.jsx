import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, RotateCcw, X } from 'lucide-react';
import quizData from '../Quizes/Data';
import Confetti from '../UI/Confetti';
import { Octagram, Reveal } from '../UI/Motion';

const ROUND = 5;
const pickRound = () => [...quizData].sort(() => Math.random() - 0.5).slice(0, ROUND);

const verdict = (s) =>
  s === ROUND ? 'MashaAllah, a perfect round!' : s >= 3 ? 'Well done, keep going!' : 'A great start. Every scholar began somewhere.';

export default function QuickQuiz() {
  const [round, setRound] = useState(pickRound);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [burst, setBurst] = useState(0);
  const done = idx >= ROUND;
  const q = round[idx];

  const choose = (i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correct) {
      setScore((s) => s + 1);
      setBurst((b) => b + 1);
    }
  };
  const next = () => { setPicked(null); setIdx((n) => n + 1); };
  const again = () => { setRound(pickRound()); setIdx(0); setPicked(null); setScore(0); };

  return (
    <section className="quick-quiz" id="quiz" aria-labelledby="qq-title">
      <Octagram size={140} className="qq-octa-a" duration={30} />
      <Octagram size={70} className="qq-octa-b" duration={20} delay={-5} />
      <div className="wrap qq-grid">
        <Reveal>
          <span className="label">Test yourself</span>
          <h2 id="qq-title">Five quick questions. How many can you get?</h2>
          <p className="intro">A small taste of what learning feels like here: friendly, encouraging, and always explained. Finish the full quiz to download your own certificate.</p>
          <Link to="/quizzes" className="btn btn-line qq-full">Take the full quiz</Link>
        </Reveal>

        <div className="qq-stage">
          <Confetti burst={burst} />
          <div className="qq-stack" aria-hidden="true"><span /><span /></div>
          <AnimatePresence mode="wait">
            {!done ? (
              <motion.div
                key={`q-${idx}-${round[0].question}`}
                className="qq-card"
                initial={{ rotateY: 80, opacity: 0, x: 40 }}
                animate={{ rotateY: 0, opacity: 1, x: 0 }}
                exit={{ rotateY: -80, opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="qq-top">
                  <span>Question {idx + 1} of {ROUND}</span>
                  <span className="qq-score">Score {score}</span>
                </div>
                <div className="qq-bar"><motion.span animate={{ width: `${(idx / ROUND) * 100}%` }} /></div>
                <h3>{q.question}</h3>
                <div className="qq-options">
                  {q.options.map((o, i) => {
                    const state = picked === null ? '' : i === q.correct ? 'right' : i === picked ? 'wrong' : 'muted';
                    return (
                      <motion.button
                        key={o}
                        type="button"
                        className={`qq-opt ${state}`}
                        onClick={() => choose(i)}
                        disabled={picked !== null}
                        whileHover={picked === null ? { x: 6 } : undefined}
                        whileTap={picked === null ? { scale: 0.97 } : undefined}
                        animate={state === 'wrong' ? { x: [0, -8, 8, -5, 5, 0] } : {}}
                        transition={{ duration: 0.4 }}
                      >
                        <span className="qq-letter">{'ABCD'[i]}</span>
                        <span>{o}</span>
                        {state === 'right' && <Check size={18} className="qq-mark" />}
                        {state === 'wrong' && <X size={18} className="qq-mark" />}
                      </motion.button>
                    );
                  })}
                </div>
                <div className="qq-foot">
                  <AnimatePresence>
                    {picked !== null && (
                      <motion.div className="qq-feedback" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                        <span>{picked === q.correct ? 'Correct! Alhamdulillah.' : `The answer is ${q.options[q.correct]}.`}</span>
                        <button type="button" className="btn btn-blue btn-sm" onClick={next}>
                          {idx === ROUND - 1 ? 'See my score' : 'Next question'}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                className="qq-card qq-result"
                initial={{ rotateY: 80, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <svg className="qq-ring" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" className="qq-ring-bg" />
                  <motion.circle
                    cx="60" cy="60" r="52" className="qq-ring-fg"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: score / ROUND }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
                  />
                </svg>
                <div className="qq-result-score"><b>{score}</b>/{ROUND}</div>
                <h3>{verdict(score)}</h3>
                <p>Ready to go further? The full quiz ends with a certificate you can download and share.</p>
                <div className="qq-result-actions">
                  <Link to="/quizzes" className="btn btn-orange">Get my certificate</Link>
                  <button type="button" className="btn btn-line" onClick={again}><RotateCcw size={16} /> Play again</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
