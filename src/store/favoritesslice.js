import { createSlice } from '@reduxjs/toolkit';

const loadSavedRegistry = () => {
  try {
    const data = localStorage.getItem('explorer_favorites_ledger');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: loadSavedRegistry(),
  },
  reducers: {
    toggleItem: (state, action) => {
      const match = state.items.find(element => element.id === action.payload.id);
      if (match) {
        state.items = state.items.filter(element => element.id !== action.payload.id);
      } else {
        state.items.push({
          ...action.payload,
          customNotes: '',
          customTags: ''
        });
      }
      localStorage.setItem('explorer_favorites_ledger', JSON.stringify(state.items));
    },
    patchMetadata: (state, action) => {
      const { id, notes, tags } = action.payload;
      const target = state.items.find(element => element.id === id);
      if (target) {
        target.customNotes = notes;
        target.customTags = tags;
      }
      localStorage.setItem('explorer_favorites_ledger', JSON.stringify(state.items));
    }
  }
});

export const { toggleItem, patchMetadata } = favoritesSlice.actions;
export default favoritesSlice.reducer;