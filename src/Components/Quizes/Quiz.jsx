import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Download, RotateCcw } from 'lucide-react';
import quizData from './Data';
import MainLayout from '../Layout/MainLayout';
import Confetti from '../UI/Confetti';
import { Octagram } from '../UI/Motion';
import logo from '../../assets/images/logo-light.png';

const flip = {
  initial: { rotateY: 70, opacity: 0, x: 30 },
  animate: { rotateY: 0, opacity: 1, x: 0 },
  exit: { rotateY: -70, opacity: 0, x: -30 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
};

const CERT_WIDTH = 800; // matches .cert in index.css

const Quiz = () => {
  const [certScale, setCertScale] = useState(1);
  // Shrinks the certificate to fit narrow screens, so all of it is visible.
  const fitRef = useCallback((el) => {
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setCertScale(Math.min(1, entry.contentRect.width / CERT_WIDTH)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const [userName, setUserName] = useState('');
  const [nameError, setNameError] = useState(false);
  const [stage, setStage] = useState('start'); // start | quiz | done
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(quizData.length).fill(null));
  const [saving, setSaving] = useState(false);

  const score = answers.filter((a, i) => a === quizData[i].correct).length;
  const q = quizData[current];
  const isLast = current === quizData.length - 1;

  const start = (e) => {
    e.preventDefault();
    if (!userName.trim()) return setNameError(true);
    setStage('quiz');
  };

  const answer = (i) => {
    const next = [...answers];
    next[current] = i;
    setAnswers(next);
  };

  const restart = () => {
    setAnswers(Array(quizData.length).fill(null));
    setCurrent(0);
    setStage('quiz');
  };

  const downloadCertificate = async () => {
    setSaving(true);
    try {
      // Loaded on demand: the PDF libraries are most of the bundle otherwise.
      const [{ default: html2canvas }, { default: jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);
      const canvas = await html2canvas(document.getElementById('certificate'), {
        scale: 2,
        backgroundColor: '#ffffff',
        // Drawn at full size whatever the on-screen scale; html2canvas also clips transformed elements wrongly.
        onclone: (_, el) => Object.assign(el.style, { transform: 'none', left: '0', marginLeft: '0' }),
      });
      const pdf = new jsPDF('landscape', 'pt', 'a4');
      const w = pdf.internal.pageSize.getWidth();
      const h = (canvas.height * w) / canvas.width;
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, (pdf.internal.pageSize.getHeight() - h) / 2, w, h);
      pdf.save(`${userName.trim()}_deeniverse_certificate.pdf`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <MainLayout>
      <section className="page quiz-page">
        <Octagram size={180} className="page-octa-a" duration={34} />
        <Octagram size={80} className="page-octa-b" duration={22} delay={-6} />
        <div className="wrap">
          <AnimatePresence mode="wait">
            {stage === 'start' && (
              <motion.form key="start" className="panel quiz-start" onSubmit={start} {...flip}>
                <div className="ar quiz-bismillah" lang="ar">﷽</div>
                <span className="label">Islamic knowledge quiz</span>
                <h1>Test what you know, and earn a certificate</h1>
                <p className="intro">{quizData.length} questions on the Quran, the Prophet &#xFDFA; and the basics of the deen. Take your time; there is no timer.</p>
                <label htmlFor="quiz-name" className="field-label">Your name, as it should appear on the certificate</label>
                <input
                  id="quiz-name"
                  className={`field ${nameError ? 'has-error' : ''}`}
                  placeholder="e.g. Aisha Khan"
                  value={userName}
                  onChange={(e) => { setUserName(e.target.value); setNameError(false); }}
                  autoComplete="name"
                />
                {nameError && <p className="field-error">Please enter your name to begin.</p>}
                <button type="submit" className="btn btn-orange btn-shine">Start the quiz <ArrowRight size={18} /></button>
              </motion.form>
            )}

            {stage === 'quiz' && (
              <motion.div key={`q-${current}`} className="panel quiz-card" {...flip}>
                <div className="qq-top">
                  <span>Question {current + 1} of {quizData.length}</span>
                  <span className="qq-score">{answers.filter((a) => a !== null).length} answered</span>
                </div>
                <div className="qq-bar"><motion.span initial={false} animate={{ width: `${((current + 1) / quizData.length) * 100}%` }} /></div>
                <h2>{q.question}</h2>
                <div className="qq-options">
                  {q.options.map((o, i) => (
                    <motion.button
                      key={o}
                      type="button"
                      className={`qq-opt ${answers[current] === i ? 'selected' : ''}`}
                      onClick={() => answer(i)}
                      whileHover={{ x: 6 }}
                      whileTap={{ scale: 0.97 }}
                      aria-pressed={answers[current] === i}
                    >
                      <span className="qq-letter">{'ABCD'[i]}</span>
                      <span>{o}</span>
                    </motion.button>
                  ))}
                </div>
                <div className="quiz-nav">
                  <button type="button" className="btn btn-line" onClick={() => setCurrent((c) => c - 1)} disabled={current === 0}>
                    <ArrowLeft size={18} /> Previous
                  </button>
                  <button
                    type="button"
                    className="btn btn-blue"
                    disabled={answers[current] === null}
                    onClick={() => (isLast ? setStage('done') : setCurrent((c) => c + 1))}
                  >
                    {isLast ? 'Finish' : 'Next'} <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            )}

            {stage === 'done' && (
              <motion.div key="done" className="quiz-done" {...flip}>
                <Confetti burst={1} count={40} />
                <span className="label">Quiz complete</span>
                <h1>MashaAllah, {userName.trim()}! You scored {score} out of {quizData.length}.</h1>
                <div className="cert-fit" ref={fitRef} style={{ '--cert-scale': certScale }}>
                  <div id="certificate" className="cert">
                    <div className="cert-border" />
                    <img src={logo} alt="Deeniverse" className="cert-logo" />
                    <div className="cert-bismillah">﷽</div>
                    <div className="cert-ar">شهادة إتمام</div>
                    <div className="cert-title">Certificate of Completion</div>
                    <p>This is to certify that</p>
                    <div className="cert-name">{userName.trim()}</div>
                    <p>has completed the Deeniverse Islamic Knowledge Quiz</p>
                    <p className="cert-score">Score: <b>{score} / {quizData.length}</b></p>
                    <p className="cert-date">{new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                </div>
                <div className="actions">
                  <button type="button" className="btn btn-orange" onClick={downloadCertificate} disabled={saving}>
                    <Download size={18} /> {saving ? 'Preparing PDF…' : 'Download certificate'}
                  </button>
                  <button type="button" className="btn btn-line" onClick={restart}><RotateCcw size={18} /> Try again</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MainLayout>
  );
};

export default Quiz;
