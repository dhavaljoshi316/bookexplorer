import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from './favoritesslice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
  },
});