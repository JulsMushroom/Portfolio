// Messenger deep links, shared by the password gate and the contact dialog.
// Stored encoded and only decoded on click, so the handle and phone number never
// appear as text or href in the page.

export type ContactLink = { label: string; /** base64-encoded URL */ link: string };

export const messengers: ContactLink[] = [
  { label: "Telegram", link: "aHR0cHM6Ly90Lm1lL2p1X2xlc3NfdXg=" },
  { label: "WhatsApp", link: "aHR0cHM6Ly93YS5tZS85OTU1OTk2ODYxMTE=" },
];

export function openContact({ link }: ContactLink) {
  window.open(atob(link), "_blank", "noopener");
}
