import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { Task } from '../../types';

type InitiaslStateProps = Task & { topic: string };

const initialState: InitiaslStateProps = {
  description: '',
  id: 0,
  solution: '',
  task: '',
  title: '',
  complexity: 'easy',
  topic: '',
  explanation: '',
};

export const createTaskSlice = createSlice({
  name: 'create-task',
  initialState,
  reducers: {
    createTask: (_, action: PayloadAction<InitiaslStateProps>) => {
      return action.payload;
    },
  },
});

export const { createTask } = createTaskSlice.actions;

export default createTaskSlice.reducer;
