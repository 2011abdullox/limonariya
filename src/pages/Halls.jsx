import { motion, useReducedMotion } from 'framer-motion';
import { Building2, CheckCircle2, Sparkles, Users } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import CornerOrnaments from '../components/ui/CornerOrnaments';
import HallsSkeleton from '../components/skeletons/HallsSkeleton';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getHall } from '../services/api';

const SEATING_OPTIONS = [108, 156, 204, 252, 300];

export default function Halls() {
  const { data: hall, loading, error, retry } = useAsyncData(getHall);
  const prefersReducedMotion = useReducedMotion();

  return (
    <PageLayout>
      <PageHeader
        title="Zal sig'imi"
        subtitle="Qulay joylashuv va hashamatli muhitga ega tantanalar zali"
      />

      {loading ? (
        <HallsSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : !hall ? (
        <EmptyState
          title="Zal ma'lumoti topilmadi"
          description="Hozircha zal sig'imi haqida ma'lumot mavjud emas."
        />
      ) : (
        <div className="space-y-8">
          {/* Zal haqida asosiy ma'lumot kartasi */}
          <motion.section
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="luxury-card rounded-2xl p-6 sm:p-8"
          >
            <CornerOrnaments />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E8C766]/20 pb-6">
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-xl bg-[#E8C766]/15 border border-[#E8C766]/40 flex items-center justify-center text-[#E8C766] shrink-0">
                  <Building2 className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl gold-text font-bold">
                    {hall.name}
                  </h2>
                  <p className="text-sm sm:text-base text-[#F5EBC8]/75 mt-1">
                    To'y, bazm va tantanali tadbirlar uchun zamonaviy banket zali
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 rounded-xl bg-[#071F18]/80 border border-[#E8C766]/40 text-center shrink-0">
                <div className="text-xs uppercase tracking-wider text-[#E8C766]/80">
                  Maksimal sig'im
                </div>
                <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F5D77A] mt-0.5">
                  {hall.maxCapacity} kishi
                </div>
              </div>
            </div>

            {/* Zal qulayliklari */}
            {hall.features?.length > 0 && (
              <div className="mt-6">
                <div className="flex items-center gap-2 text-sm font-medium text-[#E8C766] mb-4">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Zal jihozlari va qulayliklari:</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {hall.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#071F18]/65 border border-[#E8C766]/25 text-sm sm:text-base text-[#F5EBC8]"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#E8C766] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.section>

          {/* Joylashuv variantlari */}
          <section className="space-y-4">
            <h2 className="font-serif text-xl sm:text-2xl gold-text text-center">
              O'rinlar soni bo'yicha joylashtirish variantlari
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SEATING_OPTIONS.map((seats, index) => (
                <motion.div
                  key={seats}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  className="luxury-card rounded-2xl p-5 text-center flex flex-col items-center justify-center gap-2.5"
                >
                  <CornerOrnaments />
                  <span className="w-11 h-11 rounded-full bg-[#E8C766]/15 border border-[#E8C766]/35 flex items-center justify-center text-[#E8C766]">
                    <Users className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="font-serif text-2xl font-bold gold-text">
                    {seats}
                  </div>
                  <div className="text-sm text-[#F5EBC8]/85">kishilik joy</div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      )}
    </PageLayout>
  );
}
