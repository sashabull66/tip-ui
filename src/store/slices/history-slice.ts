import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export type ScoreValue = 0 | 1 | 2;
export type SoftScoreValue = -1 | 0 | 1;

export type InterviewSession = {
  id: string;
  date: string;
  candidateName: string;
  // Scores
  softSkillsScore: SoftScoreValue | null;
  jsScore: ScoreValue | null;
  tsScore: ScoreValue | null;
  reactScore: ScoreValue | null;
  livecodingScore: ScoreValue | null;
  // Notes per topic
  softSkillsNotes: string;
  jsNotes: string;
  tsNotes: string;
  reactNotes: string;
  livecodingNotes: string;
  // Feedback helpers
  meetsText: string;
  doesNotMeetText: string;
  // Room
  yandexCodeUrl: string;
};

const STORAGE_KEY = 'tip_history';

const loadFromStorage = (): InterviewSession[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (sessions: InterviewSession[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
  } catch {
    // ignore
  }
};

const initialState: InterviewSession[] = [];

export const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    initHistory: () => {
      return loadFromStorage();
    },
    addSession: (
      state,
      action: PayloadAction<Omit<InterviewSession, 'id' | 'date'>>
    ) => {
      const session: InterviewSession = {
        id: Date.now().toString(),
        date: new Date().toLocaleString('ru-RU'),
        ...action.payload,
      };
      const updated = [session, ...state];
      saveToStorage(updated);
      return updated;
    },
    removeSession: (state, action: PayloadAction<string>) => {
      const updated = state.filter((s) => s.id !== action.payload);
      saveToStorage(updated);
      return updated;
    },
  },
});

export const { initHistory, addSession, removeSession } = historySlice.actions;

export default historySlice.reducer;
