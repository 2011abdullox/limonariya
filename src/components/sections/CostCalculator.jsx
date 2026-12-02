import { useMemo, useState } from 'react';
import { Calculator, Check, Sparkles, Users } from 'lucide-react';
import CornerOrnaments from '../ui/CornerOrnaments';
import PriceTable from './PriceTable';
import { calculatePackagePrice, formatPrice } from '../../utils/formatPrice';

const EXTRA_OUTSIDE_SERVICES = [
  'Avtobus xizmati',
  'Mers 222 va 2 ta Vito',
  'Afarmleniya kuyov uyi',
  'Karnay surnay',
  'Video foto albom',
  'Sanatkorlar + boshlovchi',
  'Raqqosalar',
];

export default function CostCalculator({ packagesData }) {
  const tiers = packagesData?.tiers || [];
  const packages = packagesData?.packages || [];

  const [selectedPkgId, setSelectedPkgId] = useState(packages[0]?.id || '');
  const [selectedGuests, setSelectedGuests] = useState(tiers[0] || 108);

  const activePkg = useMemo(
    () => packages.find((p) => p.id === selectedPkgId) || packages[0],
    [packages, selectedPkgId]
  );

  const { perPerson, total } = useMemo(
    () => calculatePackagePrice(activePkg, selectedGuests),
    [activePkg, selectedGuests]
  );

  if (!activePkg) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 1- va 2-qadamlar */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1-qadam: Paket tanlash */}
          <section className="luxury-card rounded-2xl p-5 sm:p-6">
            <CornerOrnaments />
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#E8C766] text-[#071F18] text-sm font-bold flex items-center justify-center">
                1
              </span>
              <h2 className="font-serif text-xl text-[#F5EBC8]">
                Paketni tanlang
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {packages.map((pkg) => {
                const isSelected = pkg.id === activePkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setSelectedPkgId(pkg.id)}
                    aria-pressed={isSelected}
                    className={`min-h-[56px] p-4 rounded-xl text-left border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-[#E8C766]/15 border-[#E8C766] shadow-gold text-[#F5EBC8]'
                        : 'bg-[#071F18]/65 border-[#E8C766]/25 text-[#F5EBC8]/80 hover:border-[#E8C766]/60'
                    }`}
                  >
                    <div>
                      <div className="font-medium text-base">{pkg.name}</div>
                      <div className="text-xs text-[#E8C766]/80 mt-0.5">
                        {pkg.priceType === 'perPerson'
                          ? 'Kishi boshiga hisoblanadi'
                          : "To'liq paket narxi"}
                      </div>
                    </div>
                    {isSelected && (
                      <span className="w-6 h-6 rounded-full bg-[#E8C766] text-[#071F18] flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2-qadam: Mehmonlar sonini tanlash */}
          <section className="luxury-card rounded-2xl p-5 sm:p-6">
            <CornerOrnaments />
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#E8C766] text-[#071F18] text-sm font-bold flex items-center justify-center">
                2
              </span>
              <h2 className="font-serif text-xl text-[#F5EBC8]">
                Mehmonlar sonini tanlang
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              {tiers.map((tier) => {
                const isSelected = Number(selectedGuests) === tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setSelectedGuests(tier)}
                    aria-pressed={isSelected}
                    className={`min-h-[48px] px-5 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#F5D77A] to-[#C9A227] text-[#071F18] shadow-gold font-semibold'
                        : 'bg-[#071F18]/65 border border-[#E8C766]/25 text-[#F5EBC8] hover:border-[#E8C766]/65'
                    }`}
                  >
                    <Users className="w-4 h-4" aria-hidden="true" />
                    <span>{tier} kishilik</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* 3-qadam: Jonli natija */}
        <section className="luxury-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <CornerOrnaments />
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-7 h-7 rounded-full bg-[#E8C766] text-[#071F18] text-sm font-bold flex items-center justify-center">
                3
              </span>
              <h2 className="font-serif text-xl text-[#F5EBC8]">
                Umumiy hisob
              </h2>
            </div>

            <div className="space-y-3.5 text-sm border-b border-[#E8C766]/20 pb-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#F5EBC8]/70">Tanlangan menyu:</span>
                <span className="font-medium text-[#F5EBC8] text-right">
                  {activePkg.name}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#F5EBC8]/70">Mehmonlar soni:</span>
                <span className="font-medium text-[#F5EBC8]">
                  {selectedGuests} kishi
                </span>
              </div>
              {perPerson !== null ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5EBC8]/70">1 kishi uchun:</span>
                  <span className="font-medium text-[#E8C766]">
                    {formatPrice(perPerson)}
                  </span>
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#F5EBC8]/70">Hisob turi:</span>
                  <span className="font-medium text-[#E8C766]">
                    Belgilangan paket narxi
                  </span>
                </div>
              )}
            </div>

            <div className="py-5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#E8C766]/80">
                <Calculator className="w-4 h-4" aria-hidden="true" />
                <span>Jami summa</span>
              </div>
              <div className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold gold-text">
                {formatPrice(total)}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Paketdan tashqari xizmatlar */}
      <section className="luxury-card rounded-2xl p-5 sm:p-6">
        <CornerOrnaments />
        <div className="flex items-center gap-2.5 mb-3">
          <Sparkles className="w-5 h-5 text-[#E8C766]" aria-hidden="true" />
          <h3 className="font-serif text-lg sm:text-xl text-[#F5EBC8]">
            Paketdan tashqari qo'shimcha xizmatlar
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#F5EBC8]/75 mb-4">
          Agar tanlangan menyuga kiritilmagan qo'shimcha xizmatlar kerak bo'lsa, ularning qiymati alohida kelishiladi:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {EXTRA_OUTSIDE_SERVICES.map((item) => (
            <div
              key={item}
              className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#071F18]/65 border border-[#E8C766]/20 text-sm"
            >
              <span className="text-[#F5EBC8]/90">{item}</span>
              <span className="text-xs font-medium text-[#E8C766] whitespace-nowrap">
                Narx kelishiladi
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* To'liq narxlar jadvali */}
      <PriceTable
        tiers={tiers}
        packages={packages}
        selectedPackageId={activePkg.id}
        selectedGuests={selectedGuests}
      />
    </div>
  );
}
