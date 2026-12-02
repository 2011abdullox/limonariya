import { motion, useReducedMotion } from 'framer-motion';
import { Flower2, Mail, RefreshCw, Send } from 'lucide-react';
import PageLayout from '../components/layout/PageLayout';
import PageHeader from '../components/ui/PageHeader';
import CornerOrnaments from '../components/ui/CornerOrnaments';
import Button from '../components/ui/Button';
import ServiceCard from '../components/sections/ServiceCard';
import ServicesSkeleton from '../components/skeletons/ServicesSkeleton';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import { useAsyncData } from '../hooks/useAsyncData';
import { getServices } from '../services/api';
import { buildTelegramLink } from '../utils/telegramLink';

const EXTRA_ICON_SERVICES = [
  { id: 'aylanish-joyi', title: 'Aylanish joyi', icon: RefreshCw },
  { id: 'taklifnoma', title: 'Taklifnoma', icon: Mail },
  { id: 'gul', title: 'Kelinga va onaga gul', icon: Flower2 },
];

export default function Services() {
  const { data: services, loading, error, retry } = useAsyncData(getServices);
  const prefersReducedMotion = useReducedMotion();

  return (
    <PageLayout>
      <PageHeader
        title="Barcha xizmatlarimiz"
        subtitle="To'yingiz unutilmas va benuqson o'tishi uchun qo'shimcha premium xizmatlar"
      />

      {loading ? (
        <ServicesSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : !services || services.length === 0 ? (
        <EmptyState
          title="Xizmatlar topilmadi"
          description="Hozircha qo'shimcha xizmatlar ro'yxati kiritilmagan."
        />
      ) : (
        <div className="space-y-10">
          {/* 8 ta rasmli xizmat kartasi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>

          {/* 3 ta ikonkali qo'shimcha xizmat */}
          <section aria-labelledby="extra-services-title" className="space-y-4">
            <h2
              id="extra-services-title"
              className="font-serif text-xl sm:text-2xl gold-text text-center"
            >
              Qo'shimcha qulayliklar
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {EXTRA_ICON_SERVICES.map((item, index) => {
                const Icon = item.icon;
                const href = buildTelegramLink(
                  `Assalomu alaykum, ${item.title} xizmati narxini bilmoqchiman`
                );
                return (
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: index * 0.06 }}
                    className="luxury-card rounded-2xl p-5 flex flex-col items-center text-center justify-between gap-4"
                  >
                    <CornerOrnaments />
                    <div className="flex flex-col items-center gap-3">
                      <span className="w-12 h-12 rounded-full bg-[#E8C766]/15 border border-[#E8C766]/40 flex items-center justify-center text-[#E8C766]">
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </span>
                      <h3 className="font-serif text-lg text-[#F5EBC8]">
                        {item.title}
                      </h3>
                    </div>

                    <Button
                      as="a"
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="sm"
                      className="w-full"
                    >
                      <Send className="w-4 h-4" />
                      <span>Narxini so'rash</span>
                    </Button>
                  </motion.div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </PageLayout>
  );
}
