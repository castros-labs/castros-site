// Sends the form of the contact page (RF-SITE-43, 44). The page works without it: the form is then not shown.
import { COMMIT_URL, DOCUMENTS } from '../config/firestore';
import { commitBody, newId, readDraft, type Field, type Message } from '../domain/message';
import type { Lang } from '../i18n';

type Outcome = 'sent' | 'refused' | 'failed' | 'unsure';

const TIMEOUT_MS = 15_000;

/** One id for the whole visit: sending again after a lost answer can never create a second message. */
const id = newId();
let answerLost = false;

async function send(message: Message): Promise<Outcome> {
  let response: Response;
  try {
    response = await fetch(COMMIT_URL, {
      method: 'POST',
      // text/plain, as the Firebase SDK does, avoids a CORS preflight.
      headers: { 'Content-Type': 'text/plain' },
      body: commitBody(DOCUMENTS, id, message),
      credentials: 'omit',
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    answerLost = true;
    return 'failed';
  }
  if (response.ok) return 'sent';
  if (response.status >= 500) {
    answerLost = true;
    return 'failed';
  }
  // The rules answer the same when the form is closed, the day is full or this id already arrived.
  return answerLost ? 'unsure' : 'refused';
}

function start(section: HTMLElement, form: HTMLFormElement): void {
  const find = <T extends HTMLElement>(selector: string) => section.querySelector<T>(selector)!;
  const inputs: Record<Field, HTMLInputElement | HTMLTextAreaElement> = {
    name: find('#message-name'),
    contact: find('#message-contact'),
    message: find('#message-text'),
    consent: find('#message-consent'),
  };
  const fields = Object.keys(inputs) as Field[];
  const button = find<HTMLButtonElement>('button[type="submit"]');
  const trap = find<HTMLInputElement>('[data-trap]');
  const label = button.textContent;
  let sending = false;

  const mark = (field: Field, wrong: boolean) => {
    inputs[field].setAttribute('aria-invalid', String(wrong));
    find(`#${inputs[field].id}-error`).hidden = !wrong;
  };
  const show = (outcome?: Outcome) => {
    for (const item of section.querySelectorAll<HTMLElement>('[data-outcome]')) {
      item.hidden = item.dataset.outcome !== outcome;
    }
    find('[data-whatsapp]').hidden = !outcome || outcome === 'sent';
  };
  const read = () =>
    readDraft(
      {
        name: inputs.name.value,
        contact: inputs.contact.value,
        message: inputs.message.value,
        consent: (inputs.consent as HTMLInputElement).checked,
      },
      section.dataset.lang as Lang,
    );

  for (const field of fields) inputs[field].addEventListener('input', () => mark(field, false));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (sending) return;
    show();
    const result = read();
    const errors = 'errors' in result ? result.errors : [];
    for (const field of fields) mark(field, errors.includes(field));
    if ('errors' in result) {
      inputs[result.errors[0]!].focus();
      return;
    }
    const { message } = result;
    sending = true;
    button.setAttribute('aria-disabled', 'true');
    button.textContent = button.dataset.sending ?? label;
    // A filled trap is a robot: it is told that all went well.
    void (trap.value ? Promise.resolve<Outcome>('sent') : send(message)).then((outcome) => {
      sending = false;
      button.removeAttribute('aria-disabled');
      button.textContent = label;
      if (outcome === 'sent') {
        form.hidden = true;
        show('sent');
        find('[data-outcome="sent"]').focus();
        return;
      }
      const link = find<HTMLAnchorElement>('[data-whatsapp]');
      link.href = `${link.dataset.whatsapp}?text=${encodeURIComponent(`${message.message}\n\n${message.name}`)}`;
      show(outcome);
    });
  });

  section.hidden = false;
}

const section = document.querySelector<HTMLElement>('#message');
const form = section?.querySelector('form');
if (section && form) start(section, form);
