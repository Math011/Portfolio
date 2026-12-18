import React from 'react';
import styles from './RichContent.module.css';

// =============================================================================
// BRIQUES PARTAGÉES DES PAGES PROJET
// -----------------------------------------------------------------------------
// Les textes viennent des fichiers de traduction et peuvent contenir des
// balises <strong> : on les rend via dangerouslySetInnerHTML (contenu maîtrisé,
// jamais d'input utilisateur).
// =============================================================================

export const RichSpan = ({ html, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

export const RichParagraph = ({ html, className }) => (
  <p className={className} dangerouslySetInnerHTML={{ __html: html }} />
);

export const Divider = () => (
  <div className={styles.divider}>
    <span className={styles.dividerOrnament}>⋄⋄</span>
  </div>
);

export const SectionHeading = ({ children }) => (
  <h3 className={styles.sectionHeading}>
    <span className={styles.headingOrnament}>✦</span>
    {children}
  </h3>
);

// Liste à puces : clés `${prefix}1_title`, `${prefix}1_desc`, etc.
export const FeatureList = ({ prefix, count, t }) => (
  <ul className={styles.featureList}>
    {Array.from({ length: count }, (_, i) => (
      <li key={i}>
        <strong>{t(`${prefix}${i + 1}_title`)}</strong>
        <RichSpan className={styles.featureDesc} html={t(`${prefix}${i + 1}_desc`)} />
      </li>
    ))}
  </ul>
);

// Tableau à deux colonnes : rows = [{ label, value }] (textes déjà traduits)
export const InfoTable = ({ headers, rows }) => (
  <div className={styles.tableWrapper}>
    <table className={styles.modulesTable}>
      <thead>
        <tr>
          {headers.map((h) => <th key={h}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <td>
              <strong>{row.label}</strong>
            </td>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
