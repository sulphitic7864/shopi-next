'use client';

import en from '@/locales/en.json';
import ar from '@/locales/ar.json';
import { useSelector } from 'react-redux';
import { RootState } from '@/redux/rootReducer';

const translations = {
  en,
  ar,
};

export const useTranslation = () => {
  const locale = useSelector((state: RootState) => state.language.locale);

  const t = (key: keyof typeof en) => {
    return translations[locale]?.[key] || key;
  };

  return { t };
};
