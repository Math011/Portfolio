import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import styles from './RichContent.module.css';
import { RichParagraph, Divider, SectionHeading, FeatureList, InfoTable } from './RichBlocks';

// =============================================================================
// CONTENU RICHE — PROJET 1 (ce portfolio)
// =============================================================================

const STACK = [
  { role: 'project1_stack1', tools: 'React 18, React Router 7, CSS Modules' },
  { role: 'project1_stack2', tools: 'Vite' },
  { role: 'project1_stack3', tools: 'Vitest, Testing Library' },
  { role: 'project1_stack4', tools: 'EmailJS, reCAPTCHA' },
  { role: 'project1_stack5', tools: 'GitHub Pages (gh-pages)' },
];

const Project1Content = () => {
  const { t } = useLanguage();

  return (
    <div className={styles.richContent}>
      <RichParagraph className={styles.lead} html={t('project1_fullDescription')} />

      <Divider />

      <SectionHeading>{t('project1_featuresTitle')}</SectionHeading>
      <FeatureList prefix="project1_feature" count={4} t={t} />

      <SectionHeading>{t('project1_stackTitle')}</SectionHeading>
      <InfoTable
        headers={[t('project1_stackColRole'), t('project1_stackColTools')]}
        rows={STACK.map((r) => ({ label: t(r.role), value: r.tools }))}
      />

      <SectionHeading>{t('project1_stepsTitle')}</SectionHeading>
      <FeatureList prefix="project1_step" count={4} t={t} />
    </div>
  );
};

export default Project1Content;
