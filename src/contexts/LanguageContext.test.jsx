import React from 'react';
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { LanguageProvider, useLanguage } from './LanguageContext';

const ShowLanguage = () => {
  const { language } = useLanguage();
  return <span>{language}</span>;
};

const mockBrowserLanguages = (languages) => {
  vi.spyOn(navigator, 'languages', 'get').mockReturnValue(languages);
};

describe('LanguageProvider - langue au premier chargement', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  test('uses French when the browser is in French', () => {
    mockBrowserLanguages(['fr-FR', 'en']);
    render(<LanguageProvider><ShowLanguage /></LanguageProvider>);
    expect(screen.getByText('fr')).toBeInTheDocument();
  });

  test('uses English for any other browser language', () => {
    mockBrowserLanguages(['fi-FI', 'fr']);
    render(<LanguageProvider><ShowLanguage /></LanguageProvider>);
    expect(screen.getByText('en')).toBeInTheDocument();
  });

  test('keeps the language chosen on a previous visit', () => {
    localStorage.setItem('portfolio_language', 'en');
    mockBrowserLanguages(['fr-FR']);
    render(<LanguageProvider><ShowLanguage /></LanguageProvider>);
    expect(screen.getByText('en')).toBeInTheDocument();
  });
});
