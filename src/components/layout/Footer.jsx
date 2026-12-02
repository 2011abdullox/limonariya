import { Instagram, Phone, Send } from 'lucide-react';
import { contactData } from '../../services/api';
import {
  buildTelegramLink,
  getInstagramEntries,
  getPhoneEntries,
} from '../../utils/telegramLink';

export default function Footer() {
  const phoneEntries = getPhoneEntries(contactData);
  const instagramEntries = getInstagramEntries(contactData);

  return (
    <footer className="mt-auto border-t border-[#E8C766]/20 bg-[#071F18]/85 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
          {/* Telefonlar */}
          <div className="flex items-start gap-3 text-[#F5EBC8]/90">
            <span className="w-9 h-9 rounded-lg bg-[#E8C766]/10 border border-[#E8C766]/30 flex items-center justify-center text-[#E8C766] shrink-0">
              <Phone className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs text-[#E8C766]/75">Telefon</div>
              <div className="flex flex-col gap-1 mt-0.5 font-medium">
                {phoneEntries.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="min-h-[28px] inline-flex items-center hover:text-[#E8C766] transition-colors"
                  >
                    {item.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Telegram */}
          <a
            href={buildTelegramLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] flex items-center gap-3 text-[#F5EBC8]/90 hover:text-[#E8C766] transition-colors"
          >
            <span className="w-9 h-9 rounded-lg bg-[#E8C766]/10 border border-[#E8C766]/30 flex items-center justify-center text-[#E8C766] shrink-0">
              <Send className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs text-[#E8C766]/75">Telegram</div>
              <div className="font-medium">@{contactData.telegram}</div>
            </div>
          </a>

          {/* Instagram */}
          <div className="flex items-center gap-3 text-[#F5EBC8]/90">
            <span className="w-9 h-9 rounded-lg bg-[#E8C766]/10 border border-[#E8C766]/30 flex items-center justify-center text-[#E8C766] shrink-0">
              <Instagram className="w-4 h-4" />
            </span>
            <div>
              <div className="text-xs text-[#E8C766]/75">Instagram</div>
              <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-medium">
                {instagramEntries.map((item) => (
                  <a
                    key={item.handle}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E8C766] transition-colors"
                  >
                    @{item.handle}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#E8C766]/15 flex items-center justify-center text-center text-xs text-[#F5EBC8]/60">
          <p>© {new Date().getFullYear()} Limonaria Restaurant. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
}
