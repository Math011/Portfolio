import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

const STORAGE_KEY = 'portfolio_language';

export const LanguageProvider = ({ children, defaultLanguage }) => {
  const [language, setLanguage] = useState(() => {
    // Si defaultLanguage est fourni (pour les tests), l'utiliser
    if (defaultLanguage && (defaultLanguage === 'fr' || defaultLanguage === 'en')) {
      return defaultLanguage;
    }
    // Sinon, récupère la langue choisie lors d'une visite précédente
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'fr' || saved === 'en')) {
        return saved;
      }
    } catch (e) {}
    // Première visite : français si le navigateur est en français,
    // anglais pour tous les autres
    try {
      const browserLanguages = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];
      if (browserLanguages[0]?.toLowerCase().startsWith('fr')) {
        return 'fr';
      }
    } catch (e) {}
    return 'en';
  });

  // Sauvegarde la langue dans localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch (e) {}
    // Langue du document, pour les lecteurs d'écran et les moteurs de recherche
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'fr' ? 'en' : 'fr');
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};