import { configureStore } from '@reduxjs/toolkit';

import createTaskReducer from './slices/create-slice';
import historyReducer from './slices/history-slice';
import taskReducer from './slices/tasks-slice';

export const store = configureStore({
  reducer: {
    task: taskReducer,
    newTask: createTaskReducer,
    history: historyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
