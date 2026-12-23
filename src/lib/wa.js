// Every call to action on the site opens WhatsApp with a prefilled message.
export const WA_NUMBER = '923265566969';
export const WA_DISPLAY = '+92 326 5566969';

export const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA = {
  trial: 'Assalamu alaikum. I would like to book a free trial class at Deeniverse.',
  child: 'Assalamu alaikum. I would like to book a trial class for my child at Deeniverse.',
  sister: 'Assalamu alaikum. I am a sister and would like to book a trial class at Deeniverse.',
  newcomer: 'Assalamu alaikum. I am new to the Quran and would like to learn more about Deeniverse.',
  choose: 'Assalamu alaikum. Please help me choose the right Deeniverse programme.',
  start: 'Assalamu alaikum. I would like to start with a trial class at Deeniverse.',
  begin: 'Assalamu alaikum. I would like to begin learning with Deeniverse.',
  question: 'Assalamu alaikum. I have a question for Deeniverse.',
  general: 'Assalamu alaikum. I would like to know more about Deeniverse.',
  course: (name) => `Assalamu alaikum. I would like to ask about ${name}.`,
};
