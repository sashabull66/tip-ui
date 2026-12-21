import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Button } from '@alfalab/core-components/button';
import { Gap } from '@alfalab/core-components/gap';
import { Input } from '@alfalab/core-components/input';
import { Textarea } from '@alfalab/core-components/textarea';
import { Typography } from '@alfalab/core-components/typography';

import { RootState } from '@store/index';
import {
  addSession,
  initHistory,
  removeSession,
  ScoreValue,
  SoftScoreValue,
} from '@store/slices/history-slice';

import {
  BlockKey,
  BLOCKS,
  emptyNotes,
  emptyScores,
  Notes,
  Scores,
  THRESHOLD,
} from './constants';
import { buildCandidateFeedback, buildTeamFeedback } from './utils';

import { FeedbackBlock } from './components/feedback-block';
import { ScoreBlock } from './components/score-block';
import { ScoreTotal } from './components/score-total';
import { SessionList } from './components/session-list';

import styles from './index.module.scss';

export const HistoryPageContent = () => {
  const dispatch = useDispatch();
  const sessions = useSelector((state: RootState) => state.history);

  const [candidateName, setCandidateName] = useState('');
  const [yandexCodeUrl, setYandexCodeUrl] = useState('');
  const [scores, setScores] = useState<Scores>(emptyScores());
  const [notes, setNotes] = useState<Notes>(emptyNotes());
  const [meetsText, setMeetsText] = useState('');
  const [doesNotMeetText, setDoesNotMeetText] = useState('');
  const [feedbackType, setFeedbackType] = useState<
    'positive' | 'negative' | null
  >(null);

  useEffect(() => {
    dispatch(initHistory());
  }, [dispatch]);

  const scoredValues = BLOCKS.map((b) => scores[b.key]).filter(
    (s) => s !== null
  ) as number[];
  const allScored = scoredValues.length === BLOCKS.length;
  const totalScore = scoredValues.reduce((sum, s) => sum + s, 0);
  const softBad = scores.softSkills === -1;
  const passes = totalScore >= THRESHOLD;
  const allMedium =
    allScored &&
    scores.softSkills === 0 &&
    scores.js === 1 &&
    scores.ts === 1 &&
    scores.react === 1 &&
    scores.livecoding === 1;

  useEffect(() => {
    if (!allScored) return;
    setFeedbackType(passes && !softBad ? 'positive' : 'negative');
  }, [allScored, passes, softBad]);

  const handleScore = (key: BlockKey, value: ScoreValue | SoftScoreValue) => {
    setScores((prev) => ({ ...prev, [key]: value }));
  };

  const handleNote = (key: BlockKey, value: string) => {
    setNotes((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (!candidateName.trim()) return;
    dispatch(
      addSession({
        candidateName: candidateName.trim(),
        softSkillsScore: scores.softSkills,
        jsScore: scores.js,
        tsScore: scores.ts,
        reactScore: scores.react,
        livecodingScore: scores.livecoding,
        softSkillsNotes: notes.softSkills,
        jsNotes: notes.js,
        tsNotes: notes.ts,
        reactNotes: notes.react,
        livecodingNotes: notes.livecoding,
        meetsText,
        doesNotMeetText,
        yandexCodeUrl: yandexCodeUrl.trim(),
      })
    );
    setCandidateName('');
    setYandexCodeUrl('');
    setScores(emptyScores());
    setNotes(emptyNotes());
    setMeetsText('');
    setDoesNotMeetText('');
    setFeedbackType(null);
  };

  const candidateFeedback = feedbackType
    ? buildCandidateFeedback(
        feedbackType,
        candidateName,
        scores,
        notes,
        meetsText,
        doesNotMeetText
      )
    : '';
  const teamFeedback = feedbackType
    ? buildTeamFeedback(
        feedbackType,
        candidateName,
        scores,
        notes,
        meetsText,
        doesNotMeetText
      )
    : '';

  return (
    <div className={styles.page}>
      <Typography.Title tag='h2'>Заметки по интервью</Typography.Title>
      <Gap size='xl' />

      <div className={styles.form}>
        <div className={styles.nameRow}>
          <Input
            label='Кандидат'
            placeholder='Имя кандидата'
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            block={true}
            size='m'
          />
        </div>

        <Gap size='m' />

        <div className={styles.nameRow}>
          <Input
            label='Ссылка на комнату Яндекс.Код'
            placeholder='https://...'
            value={yandexCodeUrl}
            onChange={(e) => setYandexCodeUrl(e.target.value)}
            block={true}
            size='m'
          />
        </div>

        <Gap size='xl' />

        <div className={styles.blocksGrid}>
          {BLOCKS.map(({ key, label, isSoftSkills }) => (
            <ScoreBlock
              key={key}
              blockKey={key}
              label={label}
              isSoftSkills={isSoftSkills}
              score={scores[key]}
              note={notes[key]}
              showSoftWarning={!!isSoftSkills && softBad && passes}
              onScore={handleScore}
              onNote={handleNote}
            />
          ))}
        </div>

        <Gap size='xl' />

        {allScored && (
          <>
            <ScoreTotal
              totalScore={totalScore}
              passes={passes}
              softBad={softBad}
            />
            {allMedium && (
              <>
                <Gap size='s' />
                <div className={styles.allMediumBanner}>
                  Кандидат показал средний уровень по всем блокам — без явных
                  провалов, но и без выраженной экспертизы. Мы целенаправленно
                  ищем более сильных разработчиков. Рекомендация: продолжать
                  поиск.
                </div>
              </>
            )}
          </>
        )}

        <Gap size='l' />

        <div className={styles.extraFields}>
          <div>
            <Typography.Text view='primary-small' weight='bold'>
              Что соответствует требованиям
            </Typography.Text>
            <Gap size='xs' />
            <Textarea
              placeholder='Сильные стороны кандидата...'
              value={meetsText}
              onChange={(e) => setMeetsText(e.target.value)}
              block={true}
              minRows={2}
              maxRows={5}
            />
          </div>
          <div>
            <Typography.Text view='primary-small' weight='bold'>
              Что не соответствует
            </Typography.Text>
            <Gap size='xs' />
            <Textarea
              placeholder='Области для развития...'
              value={doesNotMeetText}
              onChange={(e) => setDoesNotMeetText(e.target.value)}
              block={true}
              minRows={2}
              maxRows={5}
            />
          </div>
        </div>

        <Gap size='xl' />

        <div className={styles.btnRow}>
          <button
            className={`${styles.toggleBtn} ${
              feedbackType === 'positive' ? styles.toggleBtnPositive : ''
            }`}
            onClick={() => setFeedbackType('positive')}
          >
            Позитивный
          </button>
          <button
            className={`${styles.toggleBtn} ${
              feedbackType === 'negative' ? styles.toggleBtnNegative : ''
            }`}
            onClick={() => setFeedbackType('negative')}
          >
            Негативный
          </button>
        </div>

        {feedbackType && (
          <>
            <Gap size='l' />
            <div className={styles.feedbackSection}>
              <FeedbackBlock title='Для кандидата' text={candidateFeedback} />
              <FeedbackBlock title='Для команды' text={teamFeedback} />
            </div>
          </>
        )}

        <Gap size='l' />

        <Button
          view='outlined'
          size='s'
          onClick={handleSave}
          disabled={!candidateName.trim()}
        >
          Сохранить запись
        </Button>
      </div>

      {sessions.length > 0 && (
        <>
          <Gap size='2xl' />
          <Typography.Title tag='h3' view='small'>
            Сохранённые записи
          </Typography.Title>
          <Gap size='m' />
          <SessionList
            sessions={sessions}
            onRemove={(id) => dispatch(removeSession(id))}
          />
        </>
      )}
    </div>
  );
};
