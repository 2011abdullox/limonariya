import packagesData from '../data/packages.json';
import servicesData from '../data/services.json';
import videosData from '../data/videos.json';
import contactData from '../data/contact.json';
import hallData from '../data/hall.json';

const DEFAULT_DELAY_MS = 550;

function delay(ms = DEFAULT_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Kelajakda haqiqiy REST API bilan almashtirish uchun yagona ma'lumot qatlami.
 * Har bir funksiya { data } qaytaradi yoki xatolik bo'lsa standart Error tashlaydi.
 */
async function simulateRequest(loader, errorMessage, delayMs = DEFAULT_DELAY_MS) {
  await delay(delayMs);
  try {
    const data = typeof loader === 'function' ? loader() : loader;
    if (data === undefined || data === null) {
      throw new Error(errorMessage);
    }
    return data;
  } catch (err) {
    const error = new Error(err?.message || errorMessage);
    error.code = 'DATA_LOAD_ERROR';
    throw error;
  }
}

export async function getPackages() {
  return simulateRequest(
    () => packagesData,
    "Menyu ma'lumotlarini yuklashda xatolik yuz berdi.",
    550
  );
}

export async function getServices() {
  return simulateRequest(
    () => servicesData,
    "Xizmatlar ma'lumotlarini yuklashda xatolik yuz berdi.",
    550
  );
}

export async function getVideos() {
  return simulateRequest(
    () => videosData,
    "Videolarni yuklashda xatolik yuz berdi.",
    600
  );
}

export async function getContact() {
  return simulateRequest(
    () => contactData,
    "Bog'lanish ma'lumotlarini yuklashda xatolik yuz berdi.",
    420
  );
}

export async function getHall() {
  return simulateRequest(
    () => hallData,
    "Zal ma'lumotlarini yuklashda xatolik yuz berdi.",
    480
  );
}

/**
 * Ilova yuklanayotganda asosiy resurslar va shriftlarni tayyorlaydi.
 */
export async function preloadInitialData() {
  const fontPromise =
    typeof document !== 'undefined' && document.fonts?.ready
      ? document.fonts.ready.catch(() => null)
      : Promise.resolve();

  const [contact] = await Promise.all([getContact(), fontPromise]);
  return { contact };
}

export { contactData };
