import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

import type { Task } from '../../types';

const initialState: Task = {
  description: '',
  id: 0,
  solution: '',
  task: '',
  title: '',
  complexity: 'easy',
};

export const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    setTask: (_, action: PayloadAction<Task>) => {
      return action.payload;
    },
  },
});

export const { setTask } = taskSlice.actions;

export default taskSlice.reducer;
