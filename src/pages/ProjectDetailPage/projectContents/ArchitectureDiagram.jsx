import React from 'react';
import { useLanguage } from '../../../contexts/LanguageContext';
import styles from './ArchitectureDiagram.module.css';

// =============================================================================
// SCHÉMA D'ARCHITECTURE — openDesk (projet 4)
// -----------------------------------------------------------------------------
// Dessiné en HTML/CSS plutôt qu'en image : le texte est traduit (FR/EN),
// net à toutes les tailles, lisible par les lecteurs d'écran, et le schéma
// se réorganise sur mobile. Les textes viennent des clés `arch_*` des
// traductions des projets.
// =============================================================================

const APPS = [
  { fn: 'arch_appFiles',    name: 'Nextcloud',    sub: 'arch_appFilesSub' },
  { fn: 'arch_appMail',     name: 'Open-Xchange', sub: 'arch_appMailSub' },
  { fn: 'arch_appChat',     name: 'Element',      sub: 'arch_appChatSub' },
  { fn: 'arch_appVideo',    name: 'Jitsi',        sub: 'arch_appVideoSub' },
  { fn: 'arch_appWiki',     name: 'XWiki',        sub: 'arch_appWikiSub' },
  { fn: 'arch_appProjects', name: 'OpenProject',  sub: 'arch_appProjectsSub', off: true },
];

const Arrow = ({ label }) => (
  <div className={styles.arrow} aria-hidden={!label}>
    <span className={styles.arrowLine} />
    {label && <span className={styles.arrowLabel}>{label}</span>}
  </div>
);

const ArchitectureDiagram = () => {
  const { t } = useLanguage();

  return (
    <figure className={styles.diagram} aria-label={t('arch_title')}>
      {/* Évolution prévue : une IA au-dessus de la suite */}
      <div className={styles.future}>
        <span className={styles.futureTag}>{t('arch_futureTag')}</span>
        <strong>{t('arch_futureTitle')}</strong>
        <span className={styles.futureText}>{t('arch_futureText')}</span>
      </div>
      <Arrow />

      {/* Utilisateur */}
      <div className={styles.browser}>
        <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
        <div>
          <strong>{t('arch_browser')}</strong>
          <span className={styles.mono}>portal · files · webmail · chat … .opendesk.test</span>
        </div>
      </div>
      <Arrow label={t('arch_https')} />

      {/* Machine locale */}
      <div className={styles.machine}>
        <div className={styles.boxTitle}>{t('arch_machine')}</div>

        <div className={styles.cluster}>
          <div className={`${styles.boxTitle} ${styles.clusterTitle}`}>
            {t('arch_cluster')} <span className={styles.mono}>{t('arch_clusterSub')}</span>
          </div>

          <div className={styles.infra}>
            <div className={styles.chip}><strong>haproxy-ingress</strong><span className={styles.mono}>{t('arch_ingress')}</span></div>
            <div className={styles.chip}><strong>cert-manager</strong><span className={styles.mono}>{t('arch_certs')}</span></div>
            <div className={styles.chip}><strong>CoreDNS</strong><span className={styles.mono}>{t('arch_dns')}</span></div>
          </div>

          <div className={styles.namespace}>
            <div className={styles.nsHeader}>
              <div className={`${styles.boxTitle} ${styles.nsTitle}`}>
                openDesk <span className={styles.mono}>namespace opendesk</span>
              </div>
              <span className={styles.badge}>{t('arch_sovereign')}</span>
            </div>

            <div className={styles.identity}>
              <strong>Univention Nubus + Keycloak</strong>
              <span>{t('arch_identity')}</span>
            </div>
            <div className={styles.sso}>▲ {t('arch_sso')} ▲</div>

            <ul className={styles.apps}>
              {APPS.map((app) => (
                <li key={app.name} className={app.off ? `${styles.app} ${styles.appOff}` : styles.app}>
                  <span className={styles.fn}>{t(app.fn)}</span>
                  <strong>{app.name}</strong>
                  <span className={app.off ? styles.offNote : styles.sub}>{t(app.sub)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.storage}>{t('arch_storage')}</div>
        </div>
      </div>

      {/* Déploiement et suite */}
      <div className={styles.side}>
        <div className={`${styles.card} ${styles.deploy}`}>
          <div className={styles.cardTitle}>{t('arch_deployTitle')}</div>
          <ol className={styles.steps}>
            <li dangerouslySetInnerHTML={{ __html: t('arch_deploy1') }} />
            <li dangerouslySetInnerHTML={{ __html: t('arch_deploy2') }} />
            <li dangerouslySetInnerHTML={{ __html: t('arch_deploy3') }} />
            <li dangerouslySetInnerHTML={{ __html: t('arch_deploy4') }} />
          </ol>
        </div>
        <div className={styles.card}>
          <div className={styles.cardTitle}>{t('arch_nextTitle')}</div>
          <ul className={styles.nextList}>
            <li>{t('arch_next1')}</li>
            <li>{t('arch_next2')}</li>
            <li>{t('arch_next3')}</li>
            <li>{t('arch_next4')}</li>
            <li>{t('arch_next5')}</li>
          </ul>
        </div>
      </div>

      <figcaption className={styles.caption}>{t('arch_caption')}</figcaption>
    </figure>
  );
};

export default ArchitectureDiagram;
