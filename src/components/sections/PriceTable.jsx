import { calculatePackagePrice, formatPrice } from '../../utils/formatPrice';
import CornerOrnaments from '../ui/CornerOrnaments';

export default function PriceTable({
  tiers = [],
  packages = [],
  selectedPackageId,
  selectedGuests,
}) {
  return (
    <div className="luxury-card rounded-2xl p-4 sm:p-6">
      <CornerOrnaments />

      <div className="mb-4">
        <h3 className="font-serif text-xl sm:text-2xl gold-text font-semibold">
          Barcha menyular bo'yicha narxlar jadvali
        </h3>
        <p className="text-xs sm:text-sm text-[#F5EBC8]/75 mt-1">
          Mehmonlar soniga qarab barcha paketlarning umumiy va kishi boshiga qiymati
        </p>
      </div>

      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E8C766]/30 text-[#E8C766]">
              <th className="py-3 pr-4 font-serif font-semibold">Menyu turi</th>
              {tiers.map((tier) => (
                <th
                  key={tier}
                  className={`py-3 px-3 font-semibold text-right whitespace-nowrap ${
                    Number(selectedGuests) === tier
                      ? 'text-[#F5D77A] bg-[#E8C766]/10 rounded-t-lg'
                      : ''
                  }`}
                >
                  {tier} kishi
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8C766]/15">
            {packages.map((pkg) => {
              const isRowActive = pkg.id === selectedPackageId;
              return (
                <tr
                  key={pkg.id}
                  className={isRowActive ? 'bg-[#E8C766]/5' : 'hover:bg-[#0B3D2E]/35'}
                >
                  <td className="py-3.5 pr-4 align-top">
                    <div className="font-medium text-[#F5EBC8]">{pkg.name}</div>
                    <div className="text-xs text-[#E8C766]/75 mt-0.5">
                      {pkg.priceType === 'perPerson'
                        ? 'Kishi boshiga narx + jami'
                        : "To'liq paket narxi"}
                    </div>
                  </td>
                  {tiers.map((tier) => {
                    const { perPerson, total } = calculatePackagePrice(pkg, tier);
                    const isCellActive =
                      isRowActive && Number(selectedGuests) === tier;
                    return (
                      <td
                        key={tier}
                        className={`py-3.5 px-3 text-right align-top whitespace-nowrap ${
                          isCellActive
                            ? 'bg-[#E8C766]/15 text-[#F5D77A] font-semibold rounded-lg'
                            : 'text-[#F5EBC8]/90'
                        }`}
                      >
                        {perPerson !== null ? (
                          <div>
                            <div className="font-medium">
                              {formatPrice(total)}
                            </div>
                            <div className="text-xs text-[#E8C766]/80">
                              {formatPrice(perPerson)} / kishi
                            </div>
                          </div>
                        ) : (
                          <div className="font-medium">{formatPrice(total)}</div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
