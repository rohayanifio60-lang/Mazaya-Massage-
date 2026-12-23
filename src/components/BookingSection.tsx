import { useState } from 'react';
import { Check, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BookingInput, BookingValidationResult, DurationMinutes, Language } from '../types/mazaya';
import { AREAS, SERVICES, UI_COPY } from '../data/content';
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  validateBookingInput,
  WHATSAPP_NUMBER_LOCAL,
} from '../utils/booking';

interface BookingSectionProps {
  lang: Language;
  booking: BookingInput;
  onChangeBooking: (next: BookingInput) => void;
}

const DURATIONS: DurationMinutes[] = [60, 90, 120];

export function BookingSection({ lang, booking, onChangeBooking }: BookingSectionProps) {
  const copy = UI_COPY[lang];
  const [errors, setErrors] = useState<BookingValidationResult['errors']>({});
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedService = SERVICES.find((s) => s.id === booking.serviceId) ?? SERVICES[0];
  const selectedArea = AREAS.find((a) => a.id === booking.areaId) ?? AREAS[0];

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const result = validateBookingInput(booking, lang);
    setErrors(result.errors);
    if (!result.valid) {
      setPreparedMessage(null);
      return;
    }
    const msg = buildBookingMessage(
      booking,
      selectedService.name[lang],
      selectedArea.name[lang],
      lang
    );
    setPreparedMessage(msg);
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputBaseClass =
    'w-full px-3.5 py-2.5 text-[14px] rounded-md bg-[#F7F8F7] dark:bg-[#1B221F] text-[#121413] dark:text-[#F1F3F1] border border-[#D4D9D6] dark:border-[#2C3631] focus:outline-none focus:ring-2 focus:ring-[#1F4E43] dark:focus:ring-[#4CA68E]';

  return (
    <section id="contact" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Booking Intro & Direct Contact Facts */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[13px] font-medium text-[#1F4E43] dark:text-[#69BDAA]">{copy.contact.eyebrow}</p>
              <h2
                className="mt-2 font-display font-semibold tracking-[-0.02em] leading-[1.12] text-[#121413] dark:text-[#F4F6F4] text-balance"
                style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
              >
                {copy.contact.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#525A56] dark:text-[#A5B0AA]">
                {copy.contact.subtitle}
              </p>
            </div>

            <div className="space-y-5 pt-6 border-t border-[#DCE0DD] dark:border-[#242C28]">
              <div className="flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#1F4E43] dark:text-[#69BDAA] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12px] text-[#5E6662] dark:text-[#96A19B]">{copy.contact.infoPhoneLabel}</p>
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'id'
                        ? 'Halo Mazaya Massage, saya ingin memesan pijat panggilan 24 jam.'
                        : 'Hello Mazaya Massage, I would like to book a 24-hour on-call massage.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[18px] font-semibold tabular-nums text-[#121413] dark:text-[#F1F3F1] hover:text-[#1F4E43] dark:hover:text-[#6CC2AC]"
                  >
                    {WHATSAPP_NUMBER_LOCAL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-[#1F4E43] dark:text-[#69BDAA] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12px] text-[#5E6662] dark:text-[#96A19B]">{copy.contact.infoHoursLabel}</p>
                  <p className="text-[15px] font-medium text-[#121413] dark:text-[#F1F3F1]">
                    {copy.contact.infoHoursValue}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#1F4E43] dark:text-[#69BDAA] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-[12px] text-[#5E6662] dark:text-[#96A19B]">{copy.contact.infoCoverageLabel}</p>
                  <p className="text-[15px] font-medium text-[#121413] dark:text-[#F1F3F1]">
                    {AREAS.map((a) => a.name[lang]).join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#ECEFEE] dark:bg-[#151B18] border border-[#DCE0DD] dark:border-[#242C28]">
              <p className="text-[12px] text-[#5A625E] dark:text-[#9CA7A1]">{copy.contact.summaryTitle}</p>
              <p className="mt-1.5 font-display text-[26px] font-semibold leading-tight text-[#121413] dark:text-[#F4F6F4]">
                {selectedService.name[lang]}
              </p>
              <p className="mt-1.5 text-[13px] text-[#4C5450] dark:text-[#A9B3AD] tabular-nums">
                {booking.duration} {lang === 'id' ? 'menit' : 'minutes'} · {selectedArea.name[lang]}
              </p>
              <p className="mt-2.5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#1F4E43] dark:text-[#6CC2AC]">
                <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.contact.freeTransportIncluded}</span>
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form / Ready Preview */}
          <div className="lg:col-span-7 bg-[#FFFFFF] dark:bg-[#151A18] border border-[#DCE0DD] dark:border-[#242C28] rounded-xl p-6 sm:p-8">
            {preparedMessage ? (
              <div className="space-y-6 animate-fade-in">
                <div>
                  <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#1F4E43] dark:text-[#6CC2AC]">
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.contact.confirmedTitle}</span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#525A56] dark:text-[#A5B0AA]">
                    {copy.contact.confirmedDesc}
                  </p>
                </div>

                <pre className="p-5 rounded-lg bg-[#F5F7F6] dark:bg-[#1B221F] border border-[#DCE0DD] dark:border-[#29332E] text-[13px] leading-[1.65] text-[#1C211F] dark:text-[#E2E8E5] whitespace-pre-wrap font-sans">
                  {preparedMessage}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(preparedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-[14px] font-semibold text-white bg-[#1F4E43] hover:bg-[#163A31] dark:bg-[#2F7866] dark:hover:bg-[#3A8C78] rounded-md transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.contact.sendWhatsApp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-semibold border border-[#CFD5D1] dark:border-[#2D3832] text-[#121413] dark:text-[#F1F3F1] hover:bg-[#EFF2F0] dark:hover:bg-[#202824] rounded-md transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-[#1F4E43] dark:text-[#6CC2AC]" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? copy.contact.copied : copy.contact.copyMessage}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreparedMessage(null)}
                    className="px-3 py-2 text-[13px] font-medium text-[#525A56] dark:text-[#A5B0AA] hover:text-[#121413] dark:hover:text-white cursor-pointer"
                  >
                    {copy.contact.editAgain}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-name" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                      {copy.contact.nameLabel} *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={booking.customerName}
                      onChange={(e) => {
                        onChangeBooking({ ...booking, customerName: e.target.value });
                        if (errors.customerName) setErrors({ ...errors, customerName: undefined });
                      }}
                      placeholder={copy.contact.namePlaceholder}
                      aria-invalid={Boolean(errors.customerName)}
                      className={inputBaseClass}
                    />
                    {errors.customerName && (
                      <p role="alert" className="mt-1.5 text-[12px] font-medium text-[#B42318] dark:text-[#F97066]">
                        {errors.customerName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="booking-area" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                      {copy.contact.areaLabel} *
                    </label>
                    <select
                      id="booking-area"
                      value={booking.areaId}
                      onChange={(e) => onChangeBooking({ ...booking, areaId: e.target.value })}
                      className={inputBaseClass}
                    >
                      {AREAS.map((area) => (
                        <option key={area.id} value={area.id}>
                          {area.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="booking-service" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                      {copy.contact.serviceLabel} *
                    </label>
                    <select
                      id="booking-service"
                      value={booking.serviceId}
                      onChange={(e) => onChangeBooking({ ...booking, serviceId: e.target.value })}
                      className={inputBaseClass}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                      {copy.contact.durationLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#EFF2F0] dark:bg-[#1B221F] border border-[#D4D9D6] dark:border-[#2C3631] rounded-md">
                      {DURATIONS.map((dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => onChangeBooking({ ...booking, duration: dur })}
                          aria-pressed={booking.duration === dur}
                          className={`py-1.5 text-[12px] font-semibold rounded-sm transition-colors tabular-nums cursor-pointer ${
                            booking.duration === dur
                              ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                              : 'text-[#525A56] dark:text-[#A3AEA8]'
                          }`}
                        >
                          {dur} m
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="booking-address" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                    {copy.contact.addressLabel} *
                  </label>
                  <input
                    id="booking-address"
                    type="text"
                    value={booking.address}
                    onChange={(e) => {
                      onChangeBooking({ ...booking, address: e.target.value });
                      if (errors.address) setErrors({ ...errors, address: undefined });
                    }}
                    placeholder={copy.contact.addressPlaceholder}
                    aria-invalid={Boolean(errors.address)}
                    className={inputBaseClass}
                  />
                  {errors.address && (
                    <p role="alert" className="mt-1.5 text-[12px] font-medium text-[#B42318] dark:text-[#F97066]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
                  <div>
                    <span className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                      {copy.contact.scheduleLabel}
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EFF2F0] dark:bg-[#1B221F] border border-[#D4D9D6] dark:border-[#2C3631] rounded-md">
                      <button
                        type="button"
                        onClick={() => onChangeBooking({ ...booking, scheduleType: 'now' })}
                        aria-pressed={booking.scheduleType === 'now'}
                        className={`py-2 text-[12px] font-semibold rounded-sm transition-colors cursor-pointer ${
                          booking.scheduleType === 'now'
                            ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                            : 'text-[#525A56] dark:text-[#A3AEA8]'
                        }`}
                      >
                        {copy.contact.scheduleNow}
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeBooking({ ...booking, scheduleType: 'scheduled' })}
                        aria-pressed={booking.scheduleType === 'scheduled'}
                        className={`py-2 text-[12px] font-semibold rounded-sm transition-colors cursor-pointer ${
                          booking.scheduleType === 'scheduled'
                            ? 'bg-[#FFFFFF] dark:bg-[#2F7866] text-[#121413] dark:text-white shadow-xs'
                            : 'text-[#525A56] dark:text-[#A3AEA8]'
                        }`}
                      >
                        {copy.contact.scheduleLater}
                      </button>
                    </div>
                  </div>

                  {booking.scheduleType === 'scheduled' && (
                    <div>
                      <label htmlFor="booking-time" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                        {copy.contact.timeLabel} *
                      </label>
                      <input
                        id="booking-time"
                        type="text"
                        value={booking.preferredTime}
                        onChange={(e) => {
                          onChangeBooking({ ...booking, preferredTime: e.target.value });
                          if (errors.preferredTime) setErrors({ ...errors, preferredTime: undefined });
                        }}
                        placeholder={copy.contact.timePlaceholder}
                        aria-invalid={Boolean(errors.preferredTime)}
                        className={inputBaseClass}
                      />
                      {errors.preferredTime && (
                        <p role="alert" className="mt-1.5 text-[12px] font-medium text-[#B42318] dark:text-[#F97066]">
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={booking.requestPhoto}
                    onChange={(e) => onChangeBooking({ ...booking, requestPhoto: e.target.checked })}
                    className="mt-1 w-4 h-4 accent-[#1F4E43] dark:accent-[#2F7866] cursor-pointer"
                  />
                  <span className="text-[13px] leading-[1.5] text-[#3F4642] dark:text-[#C5CEC9]">
                    {copy.contact.photoCheckbox}
                  </span>
                </label>

                <div>
                  <label htmlFor="booking-notes" className="block text-[13px] font-semibold text-[#1C211F] dark:text-[#E7ECE9] mb-1.5">
                    {copy.contact.notesLabel}
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    value={booking.notes}
                    onChange={(e) => onChangeBooking({ ...booking, notes: e.target.value })}
                    placeholder={copy.contact.notesPlaceholder}
                    className={inputBaseClass}
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-white bg-[#1F4E43] hover:bg-[#163A31] dark:bg-[#2F7866] dark:hover:bg-[#3A8C78] rounded-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1F4E43]"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>{copy.contact.submitButton}</span>
                  </button>
                  <p className="text-[12px] text-[#5B635F] dark:text-[#98A39D]">{copy.contact.directHint}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
