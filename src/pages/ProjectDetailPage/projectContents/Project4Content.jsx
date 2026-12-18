import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import styles from './RichContent.module.css';
import ArchitectureDiagram from './ArchitectureDiagram';

// =============================================================================
// CONTENU RICHE — PROJET 4 (openDesk sur Kubernetes, stage Solita)
// -----------------------------------------------------------------------------
// Même principe que Project2Content : les textes viennent des traductions et
// peuvent contenir des balises <strong> (contenu maîtrisé, pas d'input user).
// =============================================================================

const RichSpan = ({ html, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

const RichParagraph = ({ html, className }) => (
  <p className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

// Les 8 applications de la stack : besoin, composant openDesk, équivalent
const STACK = [
  { icon: '🔐', need: 'project4_need1', component: 'Keycloak / Univention', equivalent: 'Entra ID' },
  { icon: '📁', need: 'project4_need2', component: 'Nextcloud', equivalent: 'OneDrive / Google Drive' },
  { icon: '📝', need: 'project4_need3', component: 'Collabora Online', equivalent: 'Office Online / Google Docs' },
  { icon: '📧', need: 'project4_need4', component: 'Open-Xchange', equivalent: 'Outlook / Gmail' },
  { icon: '💬', need: 'project4_need5', component: 'Element (Matrix)', equivalent: 'Teams Chat' },
  { icon: '🎥', need: 'project4_need6', component: 'Jitsi', equivalent: 'Teams / Google Meet' },
  { icon: '📚', need: 'project4_need7', component: 'XWiki', equivalent: 'SharePoint / Confluence' },
  { icon: '📋', need: 'project4_need8', component: 'OpenProject', equivalent: 'MS Project / Planner' },
];

const FeatureList = ({ prefix, count, t }) => (
  <ul className={styles.featureList}>
    {Array.from({ length: count }, (_, i) => (
      <li key={i}>
        <strong>{t(`${prefix}${i + 1}_title`)}</strong>
        <RichSpan className={styles.featureDesc} html={t(`${prefix}${i + 1}_desc`)} />
      </li>
    ))}
  </ul>
);

const Project4Content = () => {
  const { t } = useLanguage();

  return (
    <div className={styles.richContent}>
      {/* Contexte : le stage et l'objectif */}
      <RichParagraph className={styles.lead} html={t('project4_fullDescription')} />

      <div className={styles.divider}>
        <span className={styles.dividerOrnament}>⋄⋄</span>
      </div>

      {/* La stack déployée */}
      <h3 className={styles.sectionHeading}>
        <span className={styles.headingOrnament}>✦</span>
        {t('project4_stackTitle')}
      </h3>

      <div className={styles.tableWrapper}>
        <table className={styles.modulesTable}>
          <thead>
            <tr>
              <th>{t('project4_stackColNeed')}</th>
              <th>{t('project4_stackColComponent')}</th>
              <th>{t('project4_stackColEquivalent')}</th>
            </tr>
          </thead>
          <tbody>
            {STACK.map((row) => (
              <tr key={row.component}>
                <td>
                  <span className={styles.moduleIcon}>{row.icon}</span>
                  <strong>{t(row.need)}</strong>
                </td>
                <td>{row.component}</td>
                <td>{row.equivalent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Architecture technique */}
      <h3 className={styles.sectionHeading}>
        <span className={styles.headingOrnament}>✦</span>
        {t('project4_archTitle')}
      </h3>
      <ArchitectureDiagram />
      <FeatureList prefix="project4_arch" count={4} t={t} />

      {/* Difficultés et apprentissages */}
      <h3 className={styles.sectionHeading}>
        <span className={styles.headingOrnament}>✦</span>
        {t('project4_lessonsTitle')}
      </h3>
      <FeatureList prefix="project4_lesson" count={4} t={t} />

      {/* Évaluation pour une PME */}
      <h3 className={styles.sectionHeading}>
        <span className={styles.headingOrnament}>✦</span>
        {t('project4_evalTitle')}
      </h3>
      <p className={styles.subLead}>{t('project4_evalStrengths')}</p>
      <FeatureList prefix="project4_pro" count={3} t={t} />
      <p className={styles.subLead}>{t('project4_evalLimits')}</p>
      <FeatureList prefix="project4_con" count={3} t={t} />
      <RichParagraph className={styles.subLead} html={t('project4_evalVerdict')} />

      {/* Résultat */}
      <h3 className={styles.sectionHeading}>
        <span className={styles.headingOrnament}>✦</span>
        {t('project4_resultTitle')}
      </h3>
      <RichParagraph className={styles.subLead} html={t('project4_resultText')} />
    </div>
  );
};

export default Project4Content;
