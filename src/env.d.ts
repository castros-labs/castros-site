/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Only to try a build against the emulator. `site:check` refuses such a build. */
  readonly PUBLIC_FIRESTORE_HOST?: string;
  readonly PUBLIC_FIRESTORE_PROJECT?: string;
}
