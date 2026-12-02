import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Building,
  Coins,
  Instagram,
  Menu as MenuIcon,
  Phone,
  Play,
  Send,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import GoldBackground from '../components/layout/GoldBackground';
import Logo from '../components/ui/Logo';
import Modal from '../components/ui/Modal';
import { contactData } from '../services/api';
import {
  buildTelegramLink,
  getInstagramEntries,
  getPhoneEntries,
} from '../utils/telegramLink';

const menuContainerVariants = {
  hidden: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
      when: 'afterChildren',
    },
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const menuItemVariants = {
  hidden: {
    opacity: 0,
    y: 16,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: 'easeOut' },
  },
};

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(Boolean(location.state?.openMenu));
  const [isPhoneSheetOpen, setIsPhoneSheetOpen] = useState(false);

  const phoneEntries = getPhoneEntries(contactData);
  const instagramEntries = getInstagramEntries(contactData);
  const primaryInstagram = instagramEntries[0];

  useEffect(() => {
    if (location.state?.openMenu) {
      setIsOpen(true);
    }
  }, [location.state]);

  useEffect(() => {
    if (!isOpen || isPhoneSheetOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPhoneSheetOpen]);

  const itemBaseClass =
    'w-full min-h-[50px] px-4 py-3 rounded-xl border border-[#E8C766]/35 bg-[#071F18]/75 backdrop-blur-sm text-[#F5EBC8] flex items-center justify-between gap-3 transition-all duration-200 hover:border-[#E8C766] hover:text-[#F5D77A] hover:shadow-gold hover:scale-[1.02] active:scale-[0.99] cursor-pointer';

  const internalItems = [
    { label: 'Taomlar menyusi', icon: UtensilsCrossed, to: '/menu' },
    { label: 'Xizmatlar', icon: Sparkles, to: '/services' },
    { label: 'Videolar', icon: Play, to: '/videos' },
    { label: "Zal sig'imi", icon: Building, to: '/halls' },
    { label: 'Xarajatlar', icon: Coins, to: '/costs' },
  ];

  return (
    <GoldBackground showSparkles>
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-md mx-auto flex flex-col items-center">
          {/* Markaziy logotip */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="w-full flex justify-center"
          >
            <Logo size="lg" />
          </motion.div>

          {/* Yagona katta oltin "Menyu" / "Yopish" tugmasi */}
          <div className="mt-7 sm:mt-8 w-full max-w-[280px]">
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-controls="home-navigation-menu"
              className="w-full min-h-[54px] px-7 py-3.5 rounded-2xl bg-gradient-to-b from-[#F5D77A] via-[#E8C766] to-[#C9A227] text-[#071F18] font-semibold text-base sm:text-lg border border-[#F5D77A]/80 shadow-gold-strong hover:brightness-105 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer"
            >
              {isOpen ? (
                <>
                  <X className="w-5 h-5" aria-hidden="true" />
                  <span>Yopish</span>
                </>
              ) : (
                <>
                  <MenuIcon className="w-5 h-5" aria-hidden="true" />
                  <span>Menyu</span>
                </>
              )}
            </button>
          </div>

          {/* Bosilganda ochiladigan menyu bandlari */}
          <AnimatePresence>
            {isOpen && (
              <motion.nav
                id="home-navigation-menu"
                aria-label="Asosiy sahifalar menyusi"
                variants={prefersReducedMotion ? undefined : menuContainerVariants}
                initial={prefersReducedMotion ? false : 'hidden'}
                animate="visible"
                exit="hidden"
                className="mt-5 w-full max-w-sm space-y-2.5"
              >
                {/* 1-5: Ichki sahifalar */}
                {internalItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.to}
                      variants={prefersReducedMotion ? undefined : menuItemVariants}
                    >
                      <button
                        type="button"
                        onClick={() => navigate(item.to)}
                        className={itemBaseClass}
                      >
                        <span className="flex items-center gap-3 font-medium">
                          <Icon
                            className="w-5 h-5 text-[#E8C766] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item.label}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#E8C766]/70"
                        >
                          →
                        </span>
                      </button>
                    </motion.div>
                  );
                })}

                {/* 6: Telegram */}
                <motion.div
                  variants={prefersReducedMotion ? undefined : menuItemVariants}
                >
                  <a
                    href={buildTelegramLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={itemBaseClass}
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <Send
                        className="w-5 h-5 text-[#E8C766] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Telegram</span>
                    </span>
                    <span className="text-xs text-[#E8C766]/80">
                      @{contactData.telegram}
                    </span>
                  </a>
                </motion.div>

                {/* 7: Telefon (2 ta raqam uchun animatsiyali oyna ochadi) */}
                <motion.div
                  variants={prefersReducedMotion ? undefined : menuItemVariants}
                >
                  <button
                    type="button"
                    onClick={() => setIsPhoneSheetOpen(true)}
                    className={itemBaseClass}
                  >
                    <span className="flex items-center gap-3 font-medium">
                      <Phone
                        className="w-5 h-5 text-[#E8C766] shrink-0"
                        aria-hidden="true"
                      />
                      <span>Telefon</span>
                    </span>
                    <span className="text-xs text-[#E8C766]/80">
                      {phoneEntries.length} ta raqam
                    </span>
                  </button>
                </motion.div>

                {/* 8: Instagram */}
                {primaryInstagram && (
                  <motion.div
                    variants={prefersReducedMotion ? undefined : menuItemVariants}
                  >
                    <a
                      href={primaryInstagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={itemBaseClass}
                    >
                      <span className="flex items-center gap-3 font-medium">
                        <Instagram
                          className="w-5 h-5 text-[#E8C766] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Instagram</span>
                      </span>
                      <span className="text-xs text-[#E8C766]/80">
                        @{primaryInstagram.handle}
                      </span>
                    </a>
                  </motion.div>
                )}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Telefon raqamlari uchun animatsiyali oyna */}
      <Modal
        isOpen={isPhoneSheetOpen}
        onClose={() => setIsPhoneSheetOpen(false)}
        title="Qo'ng'iroq qilish"
        maxWidth="max-w-sm"
      >
        <div className="space-y-3">
          <p className="text-xs sm:text-sm text-[#F5EBC8]/75">
            Qo'ng'iroq qilish uchun raqamlardan birini tanlang:
          </p>
          {phoneEntries.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="w-full min-h-[56px] px-4 py-3.5 rounded-xl bg-gradient-to-b from-[#F5D77A] via-[#E8C766] to-[#C9A227] text-[#071F18] font-semibold text-base border border-[#F5D77A]/80 shadow-gold hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{item.display}</span>
            </a>
          ))}
        </div>
      </Modal>
    </GoldBackground>
  );
}
