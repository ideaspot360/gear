/**
 * H-GEAR STUDIO Engineering — Contact & Guestbook external integration config.
 *
 * 1) Public Guestbook / Technical Q&A / Errata: Giscus (GitHub Discussions on ideaspot360/gear)
 *    - Enable Discussions on https://github.com/ideaspot360/gear/settings
 *    - Install the giscus GitHub App: https://github.com/apps/giscus
 *    - Obtain repoId and categoryId from https://giscus.app and fill them below
 *      (or set PUBLIC_GISCUS_REPO_ID / PUBLIC_GISCUS_CATEGORY_ID).
 *
 * 2) Private Inquiry Form: Web3Forms (https://web3forms.com)
 *    - Create an access key bound to the admin inbox email (email is never exposed in HTML).
 *    - Fill accessKey below (or set PUBLIC_WEB3FORMS_ACCESS_KEY).
 */

export const GISCUS_CONFIG = {
  repo: 'ideaspot360/gear',
  repoId: (import.meta.env.PUBLIC_GISCUS_REPO_ID as string | undefined)?.trim() || 'R_kgDOVoWy8A',
  category: (import.meta.env.PUBLIC_GISCUS_CATEGORY as string | undefined)?.trim() || 'General',
  categoryId:
    (import.meta.env.PUBLIC_GISCUS_CATEGORY_ID as string | undefined)?.trim() || 'DIC_kwDOVoWy8M4DOkDV',
  mapping: 'specific',
  term: 'hgear-guestbook-v1',
  strict: '0',
  reactionsEnabled: '1',
  emitMetadata: '0',
  inputPosition: 'top',
  loading: 'lazy',
} as const;

export const WEB3FORMS_CONFIG = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: (import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() || '',
} as const;

export const isGiscusReady = Boolean(GISCUS_CONFIG.repoId && GISCUS_CONFIG.categoryId);
export const isWeb3FormsReady = Boolean(WEB3FORMS_CONFIG.accessKey);
