
// redux/features/languageSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LanguageState {
  selectedLanguage: 'English' | 'Arabic';
}

const initialState: LanguageState = {
  selectedLanguage: 'English', // Default — will be updated on client
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<'English' | 'Arabic'>) => {
      state.selectedLanguage = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', action.payload);
      }
    },
    loadLanguageFromStorage: (state) => {
      if (typeof window !== 'undefined') {
        const storedLang = localStorage.getItem('language') as 'English' | 'Arabic';
        if (storedLang) {
          state.selectedLanguage = storedLang;
        }
      }
    },
  },
});

export const { setLanguage, loadLanguageFromStorage } = languageSlice.actions;
export default languageSlice.reducer;