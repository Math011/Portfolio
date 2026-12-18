import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

const HomeMenu = ({ progress }) => {
  const { t } = useLanguage();

  // Le hero est visible dès l'arrivée sur le site (progress = 0) :
  // un visiteur pressé voit tout de suite qui je suis et peut aller aux projets.
  // Il disparaît en fin de plage pour laisser la place à "À propos".
  const heroStart = 0;
  const heroEnd = 23.5;

  const getStyles = (start, end) => {
    if (progress < start || progress >= end) return null;

    const normalizedProgress = (progress - start) / (end - start);

    if (normalizedProgress < 0.95) {
      return { transform: 'translateY(0px) scale(1)', opacity: 1 };
    }

    // Sortie : léger zoom + fondu, comme les autres cartes de la route
    const phaseProgress = (normalizedProgress - 0.95) / 0.05;
    return {
      transform: `translateY(${phaseProgress * 60}px) scale(${1 + phaseProgress * 0.3})`,
      opacity: 1 - phaseProgress,
    };
  };

  const heroStyles = getStyles(heroStart, heroEnd);
  if (!heroStyles) return null;

  return (
    <div className="roadOverlay">
      <div className="heroBlock" style={heroStyles}>
        <p className="heroKicker">{t('welcome')}</p>
        <h1 className="heroName">{t('yourName')}</h1>
        <p className="heroJob">{t('developer')}</p>
        <p className="heroTagline">{t('heroTagline')}</p>
        <div className="heroActions">
          <Link to="/projects" className="heroButton heroButtonPrimary">
            {t('heroProjectsCta')}
          </Link>
          <Link to="/contact" className="heroButton heroButtonSecondary">
            {t('heroContactCta')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeMenu;
