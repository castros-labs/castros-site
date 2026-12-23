// Firestore of the public project, by REST and without a key: the rules decide what a visitor may do (ADR-0015).
// `npm run dev` never touches the real project, only the emulator (castros-hub/firebase/public).
const emulator = import.meta.env.DEV;
const host =
  import.meta.env.PUBLIC_FIRESTORE_HOST ??
  (emulator ? 'http://127.0.0.1:8180' : 'https://firestore.googleapis.com');
const project =
  import.meta.env.PUBLIC_FIRESTORE_PROJECT ??
  (emulator ? 'demo-castros-public' : 'castros-labs-public');

export const DOCUMENTS = `projects/${project}/databases/(default)/documents`;
export const COMMIT_URL = `${host}/v1/${DOCUMENTS}:commit`;
