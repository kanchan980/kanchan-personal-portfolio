/** Lets any part of the page pre-fill the contact form's subject. */
const EVENT = "portfolio:contact-request";

export function requestContact(subject: string) {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: subject }));
}

export function onContactRequest(handler: (subject: string) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
