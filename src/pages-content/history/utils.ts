import { ScoreValue } from '@store/slices/history-slice';

import { BLOCKS, Notes, SCORE_LABELS, Scores } from './constants';

export const buildCandidateFeedback = (
  type: 'positive' | 'negative',
  name: string,
  scores: Scores,
  notes: Notes,
  meetsText: string,
  doesNotMeetText: string,
  allMedium = false
): string => {
  const goodTopics = BLOCKS.filter(
    (b) => !b.isSoftSkills && scores[b.key] === 2
  ).map((b) => b.label);

  const weakTopics = BLOCKS.filter(
    (b) => !b.isSoftSkills && (scores[b.key] ?? 0) < 1
  ).map((b) => b.label);

  const topicDetails = BLOCKS.filter((b) => notes[b.key].trim()).map(
    (b) => `— ${b.label}: ${notes[b.key].trim()}`
  );

  if (type === 'positive') {
    return [
      `Кандидат ${
        name || '[Имя]'
      } продемонстрировал хороший уровень понимания технологий${
        goodTopics.length ? `, особенно в области ${goodTopics.join(', ')}` : ''
      }.`,
      topicDetails.length ? topicDetails.join('\n') : '',
      meetsText.trim() ? `Сильные стороны: ${meetsText.trim()}` : '',
      'Интервью прошло позитивно. Спасибо за участие!',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  return [
    `Кандидат ${
      name || '[Имя]'
    } продемонстрировал общее понимание технологий, однако для текущей позиции требуется более глубокие знания${
      weakTopics.length ? ` в области: ${weakTopics.join(', ')}` : ''
    }.`,
    topicDetails.length ? topicDetails.join('\n') : '',
    doesNotMeetText.trim()
      ? `Области для развития: ${doesNotMeetText.trim()}`
      : '',
    allMedium
      ? 'Кандидат продемонстрировал стабильный средний уровень по всем направлениям. При других обстоятельствах это могло бы быть достаточным результатом, однако в рамках текущего поиска мы ориентируемся на кандидата с сильными техническими компетенциями. К сожалению, не можем продолжить процесс по данной вакансии. Желаем успехов в дальнейшем развитии!'
      : 'По итогам интервью мы не можем продолжить процесс по данной вакансии. Кандидат оставил позитивное впечатление, желаем успехов в дальнейшем развитии.',
  ]
    .filter(Boolean)
    .join('\n\n');
};

export const buildTeamFeedback = (
  type: 'positive' | 'negative',
  name: string,
  scores: Scores,
  notes: Notes,
  meetsText: string,
  doesNotMeetText: string,
  allMedium = false
): string => {
  const scoreLines = BLOCKS.filter((b) => scores[b.key] !== null).map(
    (b) => `${b.label}: ${SCORE_LABELS[scores[b.key] as ScoreValue]}`
  );

  const notesLines = BLOCKS.filter((b) => notes[b.key].trim()).map(
    (b) => `${b.label}: ${notes[b.key].trim()}`
  );

  const softBad = scores.softSkills === -1;

  if (type === 'positive') {
    return [
      `Кандидат ${
        name || '[Имя]'
      } показал уверенный уровень владения основами языка и современными фреймворками.`,
      scoreLines.length ? `Оценки:\n${scoreLines.join('\n')}` : '',
      notesLines.length ? `Детали:\n${notesLines.join('\n')}` : '',
      meetsText.trim()
        ? `Что соответствует требованиям: ${meetsText.trim()}`
        : '',
      softBad
        ? '⚠️ Обратите внимание: кандидат показал слабые soft skills.'
        : '',
      'В целом кандидат выглядит мотивированным и хорошо подходит команде. Рекомендуется к следующему этапу.',
    ]
      .filter(Boolean)
      .join('\n\n');
  }

  return [
    `Кандидат ${
      name || '[Имя]'
    } справлялся с вопросами с разной степенью уверенности. Для текущей позиции уровень недостаточен.`,
    scoreLines.length ? `Оценки:\n${scoreLines.join('\n')}` : '',
    notesLines.length ? `Детали:\n${notesLines.join('\n')}` : '',
    doesNotMeetText.trim()
      ? `Что не соответствует требованиям: ${doesNotMeetText.trim()}`
      : '',
    allMedium
      ? 'Кандидат показал стабильный средний уровень по всем блокам — без явных провалов, но и без сильных сторон. В рамках текущего поиска нам важен кандидат с выраженной экспертизой хотя бы в ключевых областях. Рекомендуем не продолжать процесс по данной вакансии.'
      : 'По техническим показателям кандидат не дотягивает до требований текущей позиции.',
  ]
    .filter(Boolean)
    .join('\n\n');
};

export const copyText = (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text);
  } else {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(el);
    }
  }
};
