import { forms } from '../content/forms';

interface FormReply {
  ok?: boolean;
  receipt?: string;
  error?: string;
}

for (const panel of document.querySelectorAll<HTMLElement>('[data-lead-panel]')) {
  const copy = forms[panel.dataset.leadPanel === 'en' ? 'en' : 'tr'];
  const status = panel.querySelector<HTMLElement>('[data-lead-status]')!;
  const roomForm = panel.querySelector<HTMLFormElement>('[data-kind="room"]');

  function announce(text: string, isError = false) {
    status.textContent = text;
    status.toggleAttribute('data-error', isError);
  }

  function finishRoom(text: string) {
    if (!roomForm) return;
    roomForm.reset();
    roomForm.hidden = true;
    announce(text);
    status.focus();
  }

  panel.querySelector('[data-skip-room]')?.addEventListener('click', () => finishRoom(copy.subscribed));

  for (const form of panel.querySelectorAll<HTMLFormElement>('form[data-kind]')) {
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (form.getAttribute('aria-busy') === 'true') return;

      const fields = new FormData(form);
      const payload: Record<string, FormDataEntryValue | boolean> = Object.fromEntries(fields);
      if (form.dataset.kind === 'subscribe') payload.consent = fields.get('consent') === 'true';

      form.setAttribute('aria-busy', 'true');
      const buttons = form.querySelectorAll<HTMLButtonElement>('button');
      buttons.forEach(button => { button.disabled = true; });
      announce(copy.sending);
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
          credentials: 'same-origin',
          redirect: 'error',
          signal: controller.signal,
        });
        const reply: FormReply = await response.json();
        if (!response.ok || reply.ok !== true) {
          if (reply.error === 'invalid_receipt' && form === roomForm) {
            finishRoom(copy.expired);
            return;
          }
          const errors: Record<string, string> = {
            invalid_email: copy.emailError,
            invalid_message: copy.messageError,
            invalid_room: copy.roomError,
            consent_required: copy.consentError,
            rate_limited: copy.rateLimit,
          };
          announce(response.status === 429 ? copy.rateLimit : errors[reply.error ?? ''] ?? copy.unavailable, true);
          return;
        }
        if (form.dataset.kind === 'subscribe') {
          const receipt = roomForm?.elements.namedItem('receipt');
          if (!(receipt instanceof HTMLInputElement) || typeof reply.receipt !== 'string' || !reply.receipt) {
            announce(copy.unavailable, true);
            return;
          }
          receipt.value = reply.receipt;
          form.reset();
          form.hidden = true;
          roomForm!.hidden = false;
          announce(copy.subscribed);
          status.focus();
        } else if (form === roomForm) {
          finishRoom(copy.replied);
        } else {
          form.reset();
          form.hidden = true;
          announce(copy.contacted);
          status.focus();
        }
      } catch {
        announce(copy.unavailable, true);
      } finally {
        window.clearTimeout(timeout);
        form.removeAttribute('aria-busy');
        buttons.forEach(button => { button.disabled = false; });
      }
    });
  }
}
