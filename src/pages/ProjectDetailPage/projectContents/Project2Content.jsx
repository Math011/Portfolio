import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import styles from './RichContent.module.css';
import { RichParagraph, Divider, SectionHeading, FeatureList, InfoTable } from './RichBlocks';

// =============================================================================
// CONTENU RICHE — PROJET 2 (InfoSpread Lab)
// =============================================================================

const EXPERIMENT_COUNT = 6;


const Project2Content = () => {
  const { t } = useLanguage();

  return (
    <div className={styles.richContent}>
      <RichParagraph className={styles.lead} html={t('project2_fullDescription')} />

      <Divider />

      <p className={styles.subLead}>{t('project2_subLead')}</p>
      <FeatureList prefix="project2_feature" count={4} t={t} />

      <SectionHeading>{t('project2_mechTitle')}</SectionHeading>
      <FeatureList prefix="project2_mech" count={4} t={t} />

      <SectionHeading>{t('project2_experimentsTitle')}</SectionHeading>
      <InfoTable
        headers={[t('project2_experimentsColName'), t('project2_experimentsColQuestion')]}
        rows={Array.from({ length: EXPERIMENT_COUNT }, (_, i) => ({
          label: t(`project2_exp${i + 1}_name`),
          value: t(`project2_exp${i + 1}_desc`),
        }))}
      />

    </div>
  );
};

export default Project2Content;
