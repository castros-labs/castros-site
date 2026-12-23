import { z } from 'astro/zod';
import type { Lang } from '../i18n';
import raw from './contacts.json';

// The only place with the owner's real contacts is contacts.json (RF-SITE-05). A wrong format fails the build.
const e164 = z.string().regex(/^\+[1-9]\d{7,14}$/, 'expected E.164, e.g. +351910000001');

const perLang = (max: number) =>
  z.strictObject({ pt: z.string().min(1).max(max), en: z.string().min(1).max(max) });

const contacts = z
  .strictObject({
    name: z.string().min(1),
    phoneE164: e164,
    whatsappE164: e164,
    email: z.email(),
    area: perLang(60),
    whatsappText: perLang(200),
  })
  .parse(raw);

/** "+351910000001" → "+351 910 000 001". Other countries stay as they are. */
function displayPhone(phone: string): string {
  return phone.replace(/^(\+351)(\d{3})(\d{3})(\d{3})$/, '$1 $2 $3 $4');
}

export const area: Record<Lang, string> = contacts.area;
/** The person responsible for the data of visitors, named only in the privacy page (RF-SITE-35). */
export const ownerName = contacts.name;
export const phoneText = displayPhone(contacts.phoneE164);
export const emailText = contacts.email;

export const phoneLink = `tel:${contacts.phoneE164}`;
export const emailLink = `mailto:${contacts.email}`;

/** The chat, without a text. */
export const whatsappChat = `https://wa.me/${contacts.whatsappE164.slice(1)}`;

/** Opens the chat with the first message already written in the language of the page. */
export function whatsappLink(lang: Lang): string {
  const text = encodeURIComponent(contacts.whatsappText[lang]);
  return `${whatsappChat}?text=${text}`;
}
