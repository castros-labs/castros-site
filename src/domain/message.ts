// A message from the contact page (RF-SITE-43), as in contracts/site-message.schema.json of castros-hub.
// The rules of the public project check everything again: this only helps the visitor.
import type { Lang } from '../i18n';

export const MAX_NAME = 80;
export const MAX_MESSAGE = 1000;

export type Contact =
  | { contactBy: 'email'; email: string }
  | { contactBy: 'phone'; phoneE164: string };

export type Field = 'name' | 'contact' | 'message' | 'consent';

export type Draft = { name: string; contact: string; message: string; consent: boolean };

export type Message = Contact & { name: string; message: string; lang: Lang };

/** One field for both: "Cliente@Example.com" → e-mail, "910 000 001" → +351910000001. */
export function parseContact(input: string): Contact | undefined {
  const text = input.trim();
  if (text.includes('@')) {
    const email = text.toLowerCase();
    return email.length <= 254 && /^[^\s@A-Z]+@[^\s@A-Z]+\.[^\s@A-Z]+$/.test(email)
      ? { contactBy: 'email', email }
      : undefined;
  }
  const digits = text.replace(/[\s().-]/g, '').replace(/^00/, '+');
  // Portuguese numbers have 9 digits; any other country needs its prefix.
  const phoneE164 = /^[239]\d{8}$/.test(digits) ? `+351${digits}` : digits;
  return /^\+[1-9]\d{7,14}$/.test(phoneE164) ? { contactBy: 'phone', phoneE164 } : undefined;
}

/** The message ready to send, or the fields to correct in the order of the page. */
export function readDraft(draft: Draft, lang: Lang): { message: Message } | { errors: Field[] } {
  const name = draft.name.trim();
  const text = draft.message.trim();
  const contact = parseContact(draft.contact);
  const errors: Field[] = [];
  if (!name || name.length > MAX_NAME) errors.push('name');
  if (!contact) errors.push('contact');
  if (!text || text.length > MAX_MESSAGE) errors.push('message');
  if (!draft.consent) errors.push('consent');
  if (!contact || errors.length > 0) return { errors };
  return { message: { ...contact, name, message: text, lang } };
}

const ID_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/** 20 letters and digits, as the rules ask. */
export function newId(): string {
  let id = '';
  while (id.length < 20) {
    for (const byte of crypto.getRandomValues(new Uint8Array(40))) {
      // 248 is the last multiple of 62 in a byte: above it, some characters would be more likely.
      if (byte < 248 && id.length < 20) id += ID_CHARS.charAt(byte % 62);
    }
  }
  return id;
}

/** Firestore commit: the message and today's counter, both or none. The server writes the date. */
export function commitBody(documents: string, id: string, message: Message, now = new Date()): string {
  const { name, message: text, lang } = message;
  const contact = message.contactBy === 'email' ? { email: message.email } : { phoneE164: message.phoneE164 };
  const texts = { name, contactBy: message.contactBy, ...contact, message: text, lang, status: 'received' };
  // UTC day, as today() in the rules.
  const day = now.toISOString().slice(0, 10);
  return JSON.stringify({
    writes: [
      {
        update: {
          name: `${documents}/messages/${id}`,
          fields: {
            ...Object.fromEntries(Object.entries(texts).map(([key, value]) => [key, { stringValue: value }])),
            consent: { booleanValue: true },
            schemaVersion: { integerValue: '1' },
          },
        },
        updateTransforms: [{ fieldPath: 'createdAt', setToServerValue: 'REQUEST_TIME' }],
        currentDocument: { exists: false },
      },
      {
        update: { name: `${documents}/messageLimits/${day}`, fields: { lastMessageId: { stringValue: id } } },
        updateMask: { fieldPaths: ['lastMessageId'] },
        updateTransforms: [{ fieldPath: 'count', increment: { integerValue: '1' } }],
      },
    ],
  });
}
