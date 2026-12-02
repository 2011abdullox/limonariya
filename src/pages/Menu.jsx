import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Phone, Send, Users } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import Tabs from '../components/ui/Tabs';
import Button from '../components/ui/Button';
import CornerOrnaments from '../components/ui/CornerOrnaments';
import DishList from '../components/sections/DishList';
import MenuSkeleton from '../components/skeletons/MenuSkeleton';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { useAsyncData } from '../hooks/useAsyncData';
import { contactData, getPackages } from '../services/api';
import { calculatePackagePrice, formatPrice } from '../utils/formatPrice';
import { buildTelegramLink, getPhoneEntries } from '../utils/telegramLink';

export default function Menu() {
  const { data, loading, error, retry } = useAsyncData(getPackages);
  const prefersReducedMotion = useReducedMotion();

  const packages = data?.packages || [];
  const tiers = data?.tiers || [];
  const phoneEntries = getPhoneEntries(contactData);

  const [activeTab, setActiveTab] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(108);

  useEffect(() => {
    if (packages.length > 0 && !packages.some((p) => p.id === activeTab)) {
      setActiveTab(packages[0].id);
    }
    if (tiers.length > 0 && !tiers.includes(selectedGuests)) {
      setSelectedGuests(tiers[0]);
    }
  }, [packages, tiers, activeTab, selectedGuests]);

  const activePackage = useMemo(
    () => packages.find((p) => p.id === activeTab) || packages[0],
    [packages, activeTab]
  );

  const { perPerson, total } = useMemo(
    () => calculatePackagePrice(activePackage, selectedGuests),
    [activePackage, selectedGuests]
  );

  const tabItems = useMemo(
    () => packages.map((pkg) => ({ id: pkg.id, label: pkg.name })),
    [packages]
  );

  const telegramHref = useMemo(() => {
    if (!activePackage) return buildTelegramLink();
    const msg = `Assalomu alaykum! "${activePackage.name}" bo'yicha ${selectedGuests} kishilik menyu narxi (${formatPrice(total)}) haqida ma'lumot olmoqchi edim.`;
    return buildTelegramLink(msg);
  }, [activePackage, selectedGuests, total]);

  return (
    <PageLayout>
      <PageHeader
        title="Taomlar menyusi"
        subtitle="Har bir mehmon uchun did va sifat uyg'unligida tayyorlangan to'y dasturxoni paketlari"
      />

      {loading ? (
        <MenuSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : packages.length === 0 ? (
        <EmptyState
          title="Menyular topilmadi"
          description="Hozircha taomlar menyusi ro'yxati bo'sh."
        />
      ) : (
        <div className="space-y-7">
          {/* 4 ta animatsiyali tab */}
          <Tabs
            items={tabItems}
            activeId={activePackage?.id}
            onChange={setActiveTab}
          />

          {/* Mehmonlar sonini tanlash */}
          <div className="luxury-card rounded-2xl p-4 sm:p-5">
            <CornerOrnaments />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-sm sm:text-base font-medium text-[#E8C766]">
                <Users className="w-5 h-5" aria-hidden="true" />
                <span>Mehmonlar sonini tanlang:</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {tiers.map((tier) => {
                  const isSelected = Number(selectedGuests) === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedGuests(tier)}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#F5D77A] to-[#C9A227] text-[#071F18] font-semibold shadow-gold'
                          : 'bg-[#071F18]/75 border border-[#E8C766]/30 text-[#F5EBC8] hover:border-[#E8C766]'
                      }`}
                    >
                      {tier} kishilik
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Tanlangan tab kontenti */}
          {activePackage && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activePackage.id}-${selectedGuests}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                {/* Narx kartasi */}
                <div className="luxury-card rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <CornerOrnaments />
                  <div>
                    <span className="inline-block text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#E8C766]/15 border border-[#E8C766]/35 text-[#E8C766] mb-2">
                      {activePackage.name} — {selectedGuests} kishilik
                    </span>

                    {activePackage.priceType === 'perPerson' && perPerson !== null ? (
                      <div className="space-y-1">
                        <div className="text-sm sm:text-base text-[#F5EBC8]/85">
                          1 kishi uchun:{' '}
                          <span className="font-semibold text-[#E8C766]">
                            {formatPrice(perPerson)}
                          </span>
                        </div>
                        <div className="font-serif text-2xl sm:text-3xl font-bold gold-text">
                          Jami: {formatPrice(total)}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <div className="text-sm text-[#F5EBC8]/80">
                          To'liq paket umumiy narxi:
                        </div>
                        <div className="font-serif text-2xl sm:text-3xl font-bold gold-text">
                          {formatPrice(total)}
                        </div>
                      </div>
                    )}
                  </div>

                  <Button
                    as="a"
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="gold"
                    size="lg"
                    className="shrink-0"
                  >
                    <Send className="w-4 h-4" />
                    <span>Narxni Telegramda so'rash</span>
                  </Button>
                </div>

                {/* Taomlar va qo'shimcha xizmatlar */}
                <DishList
                  items={activePackage.items}
                  extras={activePackage.extras}
                />

                {/* Har bir tab ostida bog'lanish chizig'i */}
                <div className="luxury-card rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row flex-wrap items-start sm:items-center justify-between gap-4 text-sm">
                  <CornerOrnaments />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    {phoneEntries.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        className="min-h-[44px] inline-flex items-center gap-2 text-[#F5EBC8] hover:text-[#E8C766] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#E8C766]" />
                        <span>{item.display}</span>
                      </a>
                    ))}
                  </div>

                  <a
                    href={buildTelegramLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 text-[#F5EBC8] hover:text-[#E8C766] transition-colors"
                  >
                    <Send className="w-4 h-4 text-[#E8C766]" />
                    <span>Telegram: @{contactData.telegram}</span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      )}
    </PageLayout>
  );
}
