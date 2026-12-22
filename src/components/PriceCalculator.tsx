import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Home,
  MessageCircle,
  Sofa,
  Sparkles,
  Building2,
} from 'lucide-react';
import {
  EXACT_PRICING,
  WHATSAPP_NUMBER_DISPLAY,
  buildBookingMessage,
  buildWhatsAppUrl,
  formatINR,
  type PropertySize,
  type PropertyType,
} from '../data/jalsaData';
import { Reveal } from './Reveal';

interface PriceCalculatorProps {
  propertySize: PropertySize;
  propertyType: PropertyType;
  onChangeSize: (size: PropertySize) => void;
  onChangeType: (type: PropertyType) => void;
}

const SIZES: { value: PropertySize; label: string; detail: string }[] = [
  { value: '1 BHK', label: '1 BHK', detail: 'Compact apartment' },
  { value: '2 BHK', label: '2 BHK', detail: 'Standard family home' },
  { value: '3 BHK', label: '3 BHK', detail: 'Spacious residence' },
  { value: '4 BHK', label: '4 BHK', detail: 'Large luxury home' },
];

const TYPES: {
  value: PropertyType;
  label: string;
  detail: string;
  icon: 'sofa' | 'building';
}[] = [
  {
    value: 'Furnished',
    label: 'Furnished',
    detail: 'With furniture, beds, wardrobes & sofas',
    icon: 'sofa',
  },
  {
    value: 'Unfurnished',
    label: 'Unfurnished',
    detail: 'Empty apartment ready to move in or out',
    icon: 'building',
  },
];

export function PriceCalculator({
  propertySize,
  propertyType,
  onChangeSize,
  onChangeType,
}: PriceCalculatorProps) {
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [copied, setCopied] = useState(false);

  const step2Ref = useRef<HTMLDivElement | null>(null);
  const step3Ref = useRef<HTMLDivElement | null>(null);

  const scrollToStep = (el: HTMLElement | null) => {
    if (!el) return;
    window.setTimeout(() => {
      const header = document.querySelector('header');
      const headerHeight = header ? header.getBoundingClientRect().height : 72;
      const offset = headerHeight + 16;
      const targetTop = el.getBoundingClientRect().top + window.scrollY - offset;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    }, 90);
  };

  const handleSelectSize = (size: PropertySize) => {
    onChangeSize(size);
    scrollToStep(step2Ref.current);
  };

  const handleSelectType = (type: PropertyType) => {
    onChangeType(type);
    scrollToStep(step3Ref.current);
  };

  const totalPrice = EXACT_PRICING[propertySize][propertyType];
  const formattedPrice = formatINR(totalPrice);
  const message = buildBookingMessage({
    property: propertySize,
    propertyType,
    location,
    preferredDate,
  });
  const whatsappUrl = buildWhatsAppUrl(message);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="pricing"
      className="relative py-20 sm:py-28 bg-[#051329] text-white overflow-hidden"
    >
      {/* Subtle Brand Radial Ambient Light */}
      <div
        className="absolute top-0 right-0 w-[40rem] h-[40rem] rounded-full bg-[#0066E0]/16 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-0 w-[34rem] h-[34rem] rounded-full bg-[#00BCE8]/12 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl pb-12">
            <p className="text-sm font-semibold text-[#7AEFFF] mb-2">
              Interactive Price Calculator
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white tracking-tight leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Get your exact cleaning price in seconds
            </h2>
            <p className="mt-4 text-base text-white/75 leading-relaxed">
              Select your property size and furnishing type below. No extra fees, no hidden add-ons — just clear flat pricing ready to book on WhatsApp.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Selection Controls */}
            <div className="lg:col-span-7 flex flex-col gap-9">
              {/* Step 1: Property Size */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0066E0] text-white text-xs font-bold">
                    1
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Select property size
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SIZES.map((item) => {
                    const active = propertySize === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleSelectSize(item.value)}
                        aria-pressed={active}
                        className={`relative text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] ${
                          active
                            ? 'bg-[#0C2D5E] border-[#29E3FF] shadow-[0_0_0_1px_rgba(41,227,255,0.4),0_14px_30px_rgba(0,102,224,0.28)]'
                            : 'bg-[#082042]/75 border-white/12 hover:border-[#1B88FF]/60 hover:bg-[#0A264E]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <Home
                            className={`w-5 h-5 ${
                              active ? 'text-[#29E3FF]' : 'text-white/55'
                            }`}
                          />
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-full border transition-colors ${
                              active
                                ? 'bg-[#29E3FF] border-[#29E3FF] text-[#051329]'
                                : 'border-white/25 bg-transparent'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                        </div>
                        <p className="font-display text-2xl font-bold text-white tracking-tight">
                          {item.label}
                        </p>
                        <div className="mt-2 space-y-1 text-sm font-medium text-[#7AEFFF] tabular-nums">
                          <p>
                            Unfurnished: {formatINR(EXACT_PRICING[item.value].Unfurnished)}
                          </p>
                          <p>
                            Furnished: {formatINR(EXACT_PRICING[item.value].Furnished)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Property Type */}
              <div ref={step2Ref} className="scroll-mt-24">
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0066E0] text-white text-xs font-bold">
                    2
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Select property type
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {TYPES.map((item) => {
                    const active = propertyType === item.value;
                    const priceForChoice = formatINR(EXACT_PRICING[propertySize][item.value]);
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => handleSelectType(item.value)}
                        aria-pressed={active}
                        className={`relative text-left p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] ${
                          active
                            ? 'bg-[#0C2D5E] border-[#29E3FF] shadow-[0_0_0_1px_rgba(41,227,255,0.4),0_14px_30px_rgba(0,102,224,0.28)]'
                            : 'bg-[#082042]/75 border-white/12 hover:border-[#1B88FF]/60 hover:bg-[#0A264E]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-3">
                          {item.icon === 'sofa' ? (
                            <Sofa
                              className={`w-5 h-5 ${
                                active ? 'text-[#29E3FF]' : 'text-white/55'
                              }`}
                            />
                          ) : (
                            <Building2
                              className={`w-5 h-5 ${
                                active ? 'text-[#29E3FF]' : 'text-white/55'
                              }`}
                            />
                          )}
                          <span
                            className={`inline-flex items-center justify-center w-5 h-5 rounded-full border transition-colors ${
                              active
                                ? 'bg-[#29E3FF] border-[#29E3FF] text-[#051329]'
                                : 'border-white/25 bg-transparent'
                            }`}
                          >
                            {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>
                        </div>
                        <div className="flex items-baseline justify-between gap-3">
                          <p className="font-display text-xl font-bold text-white">
                            {item.label}
                          </p>
                          <p className="font-display text-lg font-bold text-[#7AEFFF] tabular-nums">
                            {priceForChoice}
                          </p>
                        </div>
                        <p className="mt-1.5 text-sm text-white/65 leading-snug">
                          {item.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Optional Details to prefill WhatsApp message */}
              <div
                ref={step3Ref}
                className="pt-6 border-t border-white/10 scroll-mt-24"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#0066E0] text-white text-xs font-bold">
                    3
                  </span>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Optional booking details
                  </h3>
                </div>
                <p className="text-sm text-white/65 mb-3.5">
                  Add your location and preferred date to prefill your WhatsApp message, or book directly from your summary.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-white/65 mb-1.5">
                      Location / Area
                    </span>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Andheri West, Bandra"
                      className="w-full px-4 py-3 rounded-xl bg-[#082042] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#29E3FF] focus:ring-1 focus:ring-[#29E3FF] transition-colors"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium text-white/65 mb-1.5">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#082042] border border-white/15 text-sm text-white [color-scheme:dark] focus:outline-none focus:border-[#29E3FF] focus:ring-1 focus:ring-[#29E3FF] transition-colors"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Right Estimate Summary Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex flex-col flex-1 rounded-3xl bg-white text-[#051329] p-6 sm:p-8 shadow-[0_24px_60px_rgba(3,13,28,0.45)]">
                <div className="flex items-center justify-between pb-5 border-b border-[#E2EBF5]">
                  <div>
                    <p className="text-xs font-semibold text-[#0066E0] tracking-wide">
                      Instant Estimate
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#051329] mt-0.5">
                      Your Cleaning Summary
                    </h3>
                  </div>
                  <Sparkles className="w-6 h-6 text-[#00BCE8] shrink-0" />
                </div>

                {/* Selected Details */}
                <dl className="mt-6 space-y-3.5 text-sm">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#4A607D]">Selected BHK</dt>
                    <dd className="font-display font-bold text-[#051329] text-base">
                      {propertySize}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#4A607D]">Property Type</dt>
                    <dd className="font-display font-bold text-[#051329] text-base">
                      {propertyType}
                    </dd>
                  </div>
                  {location.trim() && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-[#4A607D] shrink-0">Location</dt>
                      <dd className="font-medium text-[#051329] text-right truncate">
                        {location.trim()}
                      </dd>
                    </div>
                  )}
                  {preferredDate && (
                    <div className="flex items-center justify-between">
                      <dt className="text-[#4A607D]">Preferred Date</dt>
                      <dd className="font-medium text-[#051329] tabular-nums">
                        {preferredDate}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Total Animated Price */}
                <div className="mt-6 py-6 border-t border-b border-[#E2EBF5] flex flex-col items-start">
                  <span className="text-xs font-semibold text-[#4A607D]">
                    Estimated Cleaning Price
                  </span>
                  <span
                    key={`${propertySize}-${propertyType}`}
                    className="mt-1 font-display text-4xl sm:text-5xl font-extrabold text-[#0052B8] tracking-tight tabular-nums animate-price-pop"
                  >
                    {formattedPrice}
                  </span>
                </div>

                {/* Live WhatsApp Message Preview */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#4A607D] mb-2">
                    WhatsApp message preview
                  </p>
                  <pre className="p-3.5 rounded-xl bg-[#F4F8FC] border border-[#DCE7F4] text-xs font-sans text-[#1E3554] whitespace-pre-wrap leading-relaxed">
                    {message}
                  </pre>
                </div>

                {/* Actions */}
                <div className="mt-auto pt-6 space-y-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#0066E0] hover:bg-[#0052B8] text-white font-semibold text-base shadow-[0_12px_28px_rgba(0,102,224,0.34)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00BCE8]"
                  >
                    <MessageCircle className="w-5 h-5 text-[#7AEFFF]" />
                    <span>Book via WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-[#D8E5F3] bg-white hover:bg-[#F4F8FC] text-[#0A1D37] text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#0066E0]" />
                        <span>Message copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#4A607D]" />
                        <span>Copy booking message</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-[#4A607D]">
                    WhatsApp: <span className="font-semibold text-[#051329] tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Transparent Rate Overview Table */}
          <div className="mt-12 rounded-2xl border border-white/12 bg-[#082042]/60 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-white/65">
                    <th className="py-3.5 px-5 font-medium">Property Size</th>
                    <th className="py-3.5 px-5 font-medium">Unfurnished</th>
                    <th className="py-3.5 px-5 font-medium">Furnished</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-white">
                  {SIZES.map((s) => (
                    <tr
                      key={s.value}
                      className={`transition-colors ${
                        propertySize === s.value ? 'bg-[#0C2D5E]/80' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-display font-semibold">
                        {s.label}
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-white/90">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeSize(s.value);
                            onChangeType('Unfurnished');
                          }}
                          className={`cursor-pointer hover:text-[#7AEFFF] transition-colors ${
                            propertySize === s.value && propertyType === 'Unfurnished'
                              ? 'text-[#29E3FF] font-bold underline underline-offset-4'
                              : ''
                          }`}
                        >
                          {formatINR(EXACT_PRICING[s.value].Unfurnished)}
                        </button>
                      </td>
                      <td className="py-3.5 px-5 tabular-nums text-white/90">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeSize(s.value);
                            onChangeType('Furnished');
                          }}
                          className={`cursor-pointer hover:text-[#7AEFFF] transition-colors ${
                            propertySize === s.value && propertyType === 'Furnished'
                              ? 'text-[#29E3FF] font-bold underline underline-offset-4'
                              : ''
                          }`}
                        >
                          {formatINR(EXACT_PRICING[s.value].Furnished)}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
