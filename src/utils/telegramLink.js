import contactData from '../data/contact.json';

/**
 * contact.json asosida Telegram havolasini yaratadi.
 * Xabar berilsa ?text=... parametri bilan qaytaradi.
 */
export function buildTelegramLink(message = '') {
  const cleanUser = String(contactData.telegram || 'limonaria_restaurant')
    .replace(/^@+/, '')
    .trim();
  const baseUrl = String(
    contactData.telegramUrl || `https://t.me/${cleanUser}`
  ).replace(/\/+$/, '');

  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Telefon raqamini tel: havolasiga moslaydi.
 */
export function buildPhoneLink(phone) {
  const cleaned = String(phone || '').replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * contact obyektidan barcha telefon raqamlarini { href, display } ko'rinishida qaytaradi.
 */
export function getPhoneEntries(contact = contactData) {
  const phones = Array.isArray(contact?.phones) ? contact.phones : [];
  const displays = Array.isArray(contact?.phonesDisplay)
    ? contact.phonesDisplay
    : [];

  return phones
    .filter(Boolean)
    .map((num, index) => ({
      href: buildPhoneLink(num),
      display: displays[index] || num,
    }));
}

/**
 * Instagram profil havolasini yaratadi.
 */
export function buildInstagramLink(handle) {
  const cleanHandle = String(handle || '').replace(/^@+/, '').trim();
  return `https://instagram.com/${cleanHandle}`;
}

/**
 * contact obyektidan asosiy Instagram hisobini qaytaradi.
 */
export function getInstagramEntries(contact = contactData) {
  const accounts = Array.isArray(contact?.instagram) ? contact.instagram : [];
  return accounts
    .filter(Boolean)
    .slice(0, 1)
    .map((handle) => {
      const cleanHandle = String(handle).replace(/^@+/, '').trim();
      return {
        handle: cleanHandle,
        url: buildInstagramLink(cleanHandle),
      };
    });
}
