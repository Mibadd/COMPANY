import React, { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiCheckCircle, FiClock, FiMail, FiMapPin } from 'react-icons/fi';
import type { ServiceCategory } from '../data/studioData';

type InquiryTopic = ServiceCategory | 'Kolaborasi Penuh';

const TOPICS: InquiryTopic[] = [
  'Web Development',
  'Mobile App',
  'UI/UX Design',
  'Kolaborasi Penuh',
];

type FieldName = 'name' | 'email' | 'message';
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = ['name', 'email', 'message'];

interface ContactFormProps {
  selectedService?: ServiceCategory | null;
}

const ContactForm: React.FC<ContactFormProps> = ({ selectedService }) => {
  const [topic, setTopic] = useState<InquiryTopic>('Web Development');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    company: string;
    topic: InquiryTopic;
  } | null>(null);
  const submitTimerRef = useRef<number | null>(null);
  const topicRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    return () => {
      if (submitTimerRef.current !== null) window.clearTimeout(submitTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (selectedService) {
      setTopic(selectedService);
      setSubmittedData(null);
    }
  }, [selectedService]);

  const handleTopicKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const nextIdx = (idx + step + TOPICS.length) % TOPICS.length;
    setTopic(TOPICS[nextIdx]);
    topicRefs.current[nextIdx]?.focus();
  };

  const clearFieldError = (field: FieldName) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const nextErrors: FieldErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = 'Masukkan nama lengkap minimal 2 karakter.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Format email belum tepat, contoh: nama@perusahaan.com.';
    }
    if (trimmedMessage.length < 15) {
      nextErrors.message = 'Tuliskan gambaran proyek minimal 15 karakter.';
    }

    setErrors(nextErrors);
    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setIsSubmitting(true);
    // Situs demo: tidak ada backend, pengiriman hanya disimulasikan.
    submitTimerRef.current = window.setTimeout(() => {
      submitTimerRef.current = null;
      setIsSubmitting(false);
      setSubmittedData({
        name: trimmedName,
        email: trimmedEmail,
        company: company.trim(),
        topic,
      });
      setName('');
      setEmail('');
      setCompany('');
      setMessage('');
    }, 450);
  };

  const inputClass = (field?: FieldName) =>
    `w-full px-4 py-3 rounded-xl bg-paper border text-ink placeholder:text-pewter focus:outline-none focus:border-cobalt transition-colors ${
      field && errors[field] ? 'border-red-600' : 'border-hairline'
    }`;

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[field]}
      </p>
    ) : null;

  const fieldA11y = (field: FieldName) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  });

  return (
    <section id="contact" className="bg-paper py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Kolom Kiri: Informasi Konsultasi & Kontak Langsung */}
          <div className="lg:col-span-5">
            <h2
              id="contact-title"
              tabIndex={-1}
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-ink leading-[1.12] focus:outline-none"
            >
              Ceritakan proyek Anda. Kami balas dalam 1 hari kerja.
            </h2>

            <p className="mt-5 text-graphite text-base sm:text-lg leading-relaxed">
              Tulis apa yang ingin dibangun, kendala yang sedang dihadapi, dan target rilisnya.
              Kami akan membalas dengan langkah awal dan perkiraan durasi.
            </p>

            <div className="mt-10 pt-8 border-t border-hairline space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-canvas border border-hairline text-ink inline-flex items-center justify-center shrink-0">
                  <FiMail size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-pewter">Email</p>
                  <a
                    href="mailto:halo@arkastudio.example"
                    className="tabular-nums text-sm font-medium text-ink hover:text-cobalt transition-colors"
                  >
                    halo@arkastudio.example
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-canvas border border-hairline text-ink inline-flex items-center justify-center shrink-0">
                  <FiMapPin size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-pewter">Lokasi</p>
                  <p className="text-sm font-medium text-ink">
                    Jakarta Selatan, bisa bekerja jarak jauh dengan klien di seluruh Indonesia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-canvas border border-hairline text-ink inline-flex items-center justify-center shrink-0">
                  <FiClock size={18} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-pewter">Waktu balasan</p>
                  <p className="tabular-nums text-sm text-ink">Senin–Jumat, paling lambat 1 hari kerja</p>
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Formulir Interaktif */}
          <div className="lg:col-span-7 bg-canvas rounded-2xl border border-hairline p-6 sm:p-9">
            {submittedData ? (
              <div className="py-8 flex flex-col items-start" role="status" aria-live="polite">
                <span className="w-12 h-12 rounded-2xl bg-cobalt-tint text-cobalt inline-flex items-center justify-center">
                  <FiCheckCircle size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display font-extrabold text-2xl sm:text-3xl text-ink">
                  Rincian proyek terkirim.
                </h3>
                <p className="mt-3 text-graphite text-base leading-relaxed max-w-[56ch]">
                  Terima kasih, <strong className="text-ink">{submittedData.name}</strong>
                  {submittedData.company && (
                    <>
                      {' '}dari <strong className="text-ink">{submittedData.company}</strong>
                    </>
                  )}
                  . Rincian kebutuhan{' '}
                  <strong className="text-ink">{submittedData.topic}</strong> sudah kami terima.
                </p>
                <p className="mt-3 text-sm text-pewter leading-relaxed max-w-[56ch]">
                  Catatan: ini situs demo, jadi data tidak benar-benar dikirim dan tidak ada email
                  yang dikirim ke{' '}
                  <span className="tabular-nums text-ink">{submittedData.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="mt-7 inline-flex items-center gap-2 bg-ink hover:bg-ink-elevated text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer"
                >
                  Kirim rincian proyek lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div>
                  <span
                    id="topic-group-label"
                    className="block text-sm font-semibold text-ink mb-3"
                  >
                    Kebutuhan utama
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="topic-group-label"
                    className="flex flex-wrap gap-2"
                  >
                    {TOPICS.map((item, idx) => {
                      const isSelected = topic === item;
                      return (
                        <button
                          key={item}
                          ref={(el) => {
                            topicRefs.current[idx] = el;
                          }}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          onClick={() => setTopic(item)}
                          onKeyDown={(e) => handleTopicKeyDown(e, idx)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-cobalt text-white'
                              : 'bg-paper text-graphite hover:text-ink border border-hairline'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-ink mb-2">
                      Nama lengkap
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      placeholder="Mis. Nadia Pratama"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        clearFieldError('name');
                      }}
                      className={inputClass('name')}
                      required
                      {...fieldA11y('name')}
                    />
                    {fieldError('name')}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-ink mb-2">
                      Email kerja
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      placeholder="nadia@perusahaan.id"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        clearFieldError('email');
                      }}
                      className={inputClass('email')}
                      required
                      {...fieldA11y('email')}
                    />
                    {fieldError('email')}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="company" className="block text-sm font-semibold text-ink mb-2">
                    Nama perusahaan <span className="font-normal text-pewter">(opsional)</span>
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Mis. PT Nusantara Digital"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className={inputClass()}
                  />
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="block text-sm font-semibold text-ink mb-2">
                    Gambaran proyek &amp; target waktu
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Ceritakan produk yang ingin dibangun atau ditingkatkan, fitur utama, serta perkiraan jadwal rilis..."
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      clearFieldError('message');
                    }}
                    className={`${inputClass('message')} resize-y`}
                    required
                    {...fieldA11y('message')}
                  />
                  {fieldError('message')}
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-pewter">
                    Formulir demo: data tidak dikirim atau disimpan ke mana pun.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-deep disabled:opacity-60 text-white font-semibold py-3.5 px-7 rounded-full transition-colors cursor-pointer"
                  >
                    {isSubmitting ? 'Mengirim…' : 'Kirim rincian proyek'}
                    <FiArrowUpRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
