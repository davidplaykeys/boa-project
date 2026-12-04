/** Central contact details. Change them here and every page updates. */
export const SITE = {
  name: 'BOA GARDEN',
  tagline: 'Be One Awesome, Build One Another.',
  url: 'https://boagarden.com',
  email: 'boagardenstudio@gmail.com',
  phoneDisplay: '+91 8197741010',
  whatsapp: '918197741010',
  defaultMessage: 'Hello BOA Garden, I would like to know more about your programmes and services.',
  // Add the full profile links when the accounts are ready; empty shows "Coming soon".
  instagram: '',
  youtube: '',
  privacy:
    'Your details are used to respond to your enquiry or arrange your order. Contact BOA Garden to request correction or deletion.',
};

/** WhatsApp chat link with a ready-written message. */
export function waLink(message: string = SITE.defaultMessage): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
