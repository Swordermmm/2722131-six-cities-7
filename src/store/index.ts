import { configureStore } from '@reduxjs/toolkit';
import { reducer, initialState } from './reducer';

export const store = configureStore({
  reducer: {
    OFFER: reducer,
  },
  preloadedState: {
    OFFER: initialState,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;