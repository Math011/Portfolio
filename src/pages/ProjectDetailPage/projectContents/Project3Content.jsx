import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import styles from './RichContent.module.css';
import { RichParagraph, Divider, SectionHeading, FeatureList, InfoTable } from './RichBlocks';

// =============================================================================
// CONTENU RICHE — PROJET 3 (template Docker Symfony)
// =============================================================================

const STACK = [
  { role: 'project3_stack1', tools: 'PHP 8.5-FPM, Symfony' },
  { role: 'project3_stack2', tools: 'Nginx' },
  { role: 'project3_stack3', tools: 'PostgreSQL 17' },
  { role: 'project3_stack4', tools: 'API Platform (Swagger)' },
  { role: 'project3_stack5', tools: 'Node 22, Vite, React, TypeScript' },
];

const MODULES = [
  { name: 'PHPUnit', key: 'project3_phpunit_desc' },
  { name: 'GrumPHP', key: 'project3_grumphp_desc' },
  { name: 'CI', key: 'project3_ci_desc' },
];

const Project3Content = () => {
  const { t } = useLanguage();

  return (
    <div className={styles.richContent}>
      <RichParagraph className={styles.lead} html={t('project3_fullDescription')} />

      <Divider />

      <p className={styles.subLead}>{t('project3_subLead')}</p>
      <FeatureList prefix="project3_feature" count={2} t={t} />

      <SectionHeading>{t('project3_questionsTitle')}</SectionHeading>
      <FeatureList prefix="project3_question" count={5} t={t} />

      <SectionHeading>{t('project3_stackTitle')}</SectionHeading>
      <InfoTable
        headers={[t('project3_stackColRole'), t('project3_stackColTools')]}
        rows={STACK.map((r) => ({ label: t(r.role), value: r.tools }))}
      />

      <SectionHeading>{t('project3_modulesTitle')}</SectionHeading>
      <InfoTable
        headers={[t('project3_modulesColModule'), t('project3_modulesColDescription')]}
        rows={MODULES.map((m) => ({ label: m.name, value: t(m.key) }))}
      />

      <SectionHeading>{t('project3_practicesTitle')}</SectionHeading>
      <FeatureList prefix="project3_practice" count={5} t={t} />
    </div>
  );
};

export default Project3Content;
